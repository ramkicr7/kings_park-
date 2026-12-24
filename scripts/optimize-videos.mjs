import { createRequire } from 'node:module';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { spawn } from 'node:child_process';

const require = createRequire(import.meta.url);
const root = process.cwd();
const outputRoot = path.join(root, 'public', 'videos');
const sourceRoot = outputRoot;
const metadataPath = path.join(root, 'src', 'data', 'videos.generated.json');
const titlesPath = path.join(root, 'src', 'data', 'video-titles.json');
const categories = ['activity', 'about'];
const regenerateThumbnails = process.env.VIDEO_REGENERATE_THUMBNAILS === '1';
let ffmpeg;
let ffprobe;
const lockPath = path.join(root, '.video-optimization.lock');
const activeChildren = new Set();
let shuttingDown = false;

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => {
    shuttingDown = true;
    for (const child of activeChildren) child.kill(signal);
  });
}

function run(command, args, options = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, { stdio: ['ignore', 'pipe', 'pipe'], ...options });
    activeChildren.add(child);
    let stdout = '', stderr = '';
    child.stdout?.on('data', (data) => { stdout += data; });
    child.stderr?.on('data', (data) => { stderr += data; });
    child.on('error', (error) => { activeChildren.delete(child); reject(error); });
    child.on('close', (code) => {
      activeChildren.delete(child);
      if (code === 0) resolve({ stdout, stderr });
      else reject(new Error(`${path.basename(command)} exited ${code}: ${stderr.slice(-1200)}`));
    });
  });
}

async function probe(file) {
  const { stdout } = await run(ffprobe, ['-v', 'error', '-show_streams', '-show_format', '-of', 'json', file]);
  const data = JSON.parse(stdout);
  const video = data.streams.find((stream) => stream.codec_type === 'video');
  if (!video) throw new Error('No video stream found');
  const rotation = Number(video.tags?.rotate || video.side_data_list?.find((item) => item.rotation !== undefined)?.rotation || 0);
  const swapped = Math.abs(rotation % 180) === 90;
  const width = Number(swapped ? video.height : video.width);
  const height = Number(swapped ? video.width : video.height);
  return {
    width, height,
    duration: Number(data.format.duration || video.duration || 0),
    hasAudio: data.streams.some((stream) => stream.codec_type === 'audio'),
    videoCodec: video.codec_name,
    pixelFormat: video.pix_fmt,
    fps: parseRate(video.avg_frame_rate || video.r_frame_rate),
    audioCodec: data.streams.find((stream) => stream.codec_type === 'audio')?.codec_name,
    audioBitrate: Number(data.streams.find((stream) => stream.codec_type === 'audio')?.bit_rate || 0),
  };
}

function parseRate(rate) {
  if (!rate || rate === '0/0') return 0;
  const [a, b] = rate.split('/').map(Number);
  return b ? a / b : a;
}

async function stableFile(file) {
  let previous = -1, same = 0;
  while (same < 3) {
    const { size } = await fs.stat(file);
    same = size > 0 && size === previous ? same + 1 : 0;
    previous = size;
    await new Promise((resolve) => setTimeout(resolve, 900));
  }
}

async function hashFile(file) {
  const hash = createHash('sha256');
  for await (const chunk of (await import('node:fs')).createReadStream(file)) hash.update(chunk);
  return hash.digest('hex');
}

async function listSources(category) {
  const dir = path.join(sourceRoot, category);
  try {
    const names = await fs.readdir(dir);
    return names.filter((name) => path.extname(name).toLowerCase() === '.mp4').sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' })).map((name) => path.join(dir, name));
  } catch (error) {
    if (error.code === 'ENOENT') return [];
    throw error;
  }
}

async function makeThumbnail(source, target, duration) {
  const temporary = `${target}.tmp-${process.pid}.jpg`;
  const webpTemporary = `${target}.tmp-${process.pid}.webp`;
  try {
    await fs.rm(temporary, { force: true });
    await fs.rm(webpTemporary, { force: true });
    const seek = Math.max(0, Math.min(duration * 0.22, Math.max(0, duration - 1)));
    await run(ffmpeg, ['-hide_banner', '-loglevel', 'error', '-y', '-ss', String(seek), '-i', source, '-vf', "thumbnail=40,scale=w='min(720,iw)':h='min(720,ih)':force_original_aspect_ratio=decrease", '-frames:v', '1', '-an', '-q:v', '3', temporary]);
    const sharp = (await import('sharp')).default;
    await sharp(temporary).webp({ quality: 78, effort: 5 }).toFile(webpTemporary);
    const stat = await fs.stat(webpTemporary);
    if (!stat.size) throw new Error('Thumbnail output is empty');
    await fs.rename(webpTemporary, target);
  } finally {
    await fs.rm(temporary, { force: true });
    await fs.rm(webpTemporary, { force: true });
  }
}

async function ensureThumbnail(source, target, duration) {
  if (!regenerateThumbnails && await exists(target)) return false;
  await makeThumbnail(source, target, duration);
  return true;
}

async function thumbnailDetails(category, filename) {
  const thumbnail = path.join(outputRoot, 'thumbnails', category, filename);
  const fingerprint = await hashFile(thumbnail);
  return {
    fingerprint,
    url: `/videos/thumbnails/${category}/${encodeURIComponent(filename)}?v=${fingerprint}`,
  };
}

async function optimize(source, category, order, previous, titles) {
  await stableFile(source);
  const name = path.basename(source);
  const base = path.parse(name).name;
  const id = `${category}-${base}`;
  const fingerprint = await hashFile(source);
  const optimized = path.join(outputRoot, 'optimized', category, `${base}.mp4`);
  const thumbnail = path.join(outputRoot, 'thumbnails', category, `${base}.webp`);
  await fs.mkdir(path.dirname(optimized), { recursive: true });
  await fs.mkdir(path.dirname(thumbnail), { recursive: true });
  if (previous?.fingerprint === fingerprint && await exists(optimized)) {
    console.log(`SKIP ${name}: unchanged; optimized ${formatBytes(previous.fileSize)}`);
    const sourceInfo = await probe(source);
    const fileSize = (await fs.stat(optimized)).size;
    const generatedThumbnail = await ensureThumbnail(source, thumbnail, sourceInfo.duration);
    const thumbnailInfo = await thumbnailDetails(category, `${base}.webp`);
    console.log(`${generatedThumbnail ? 'THUMBNAIL GENERATED' : 'THUMBNAIL PRESERVED'} ${category}/${base}.webp`);
    return {
      ...previous,
      videoUrl: `/videos/optimized/${category}/${encodeURIComponent(`${base}.mp4`)}?v=${fingerprint.slice(0, 12)}`,
      thumbnailUrl: thumbnailInfo.url,
      thumbnailFingerprint: thumbnailInfo.fingerprint,
      sourceWidth: sourceInfo.width, sourceHeight: sourceInfo.height, fileSize, order,
      title: titles[id] || undefined,
    };
  }
  const originalSize = (await fs.stat(source)).size;
  const original = await probe(source);
  const orientation = original.width === original.height ? 'square' : original.width > original.height ? 'landscape' : 'portrait';
  const max = orientation === 'landscape' ? [1280, 720] : orientation === 'portrait' ? [720, 1280] : [720, 720];
  const temporary = `${optimized}.tmp-${process.pid}.mp4`;
  await fs.rm(temporary, { force: true });
  const canCopy = original.videoCodec === 'h264' && original.pixelFormat === 'yuv420p' && original.width <= max[0] && original.height <= max[1] && original.fps <= 30 && (!original.hasAudio || (original.audioCodec === 'aac' && original.audioBitrate <= 110000));
  try {
    if (canCopy) await fs.copyFile(source, temporary);
    else {
      const scale = `scale=w='min(${max[0]},iw)':h='min(${max[1]},ih)':force_original_aspect_ratio=decrease:force_divisible_by=2,fps=30`;
      const args = ['-hide_banner', '-loglevel', 'error', '-y', '-i', source, '-map', '0:v:0', '-map', '0:a:0?', '-vf', scale, '-c:v', 'libx264', '-preset', 'medium', '-crf', '24', '-pix_fmt', 'yuv420p', '-r', '30', '-movflags', '+faststart'];
      if (original.hasAudio) args.push('-c:a', 'aac', '-b:a', '96k');
      else args.push('-an');
      args.push(temporary);
      await run(ffmpeg, args);
    }
    const result = await probe(temporary);
    if (result.width < 1 || result.height < 1 || result.duration <= 0) throw new Error('Output validation failed');
    const outputSize = (await fs.stat(temporary)).size;
    if (outputSize > originalSize && canCopy) console.log(`INFO ${name}: compatible source retained (no size increase from re-encoding)`);
    const generatedThumbnail = await ensureThumbnail(source, thumbnail, original.duration);
    await fs.rename(temporary, optimized);
    const optimizedProbe = await probe(optimized);
    const thumbnailInfo = await thumbnailDetails(category, `${base}.webp`);
    const fileSize = (await fs.stat(optimized)).size;
    const reduction = Math.round((1 - fileSize / originalSize) * 100);
    console.log(`DONE ${name} | ${formatBytes(originalSize)} → ${formatBytes(fileSize)} (${reduction}% ${reduction < 0 ? 'increase' : 'smaller'}) | thumbnail ${generatedThumbnail ? 'generated' : 'preserved'}`);
    return {
      id, category, videoUrl: `/videos/optimized/${category}/${encodeURIComponent(`${base}.mp4`)}?v=${fingerprint.slice(0, 12)}`,
      thumbnailUrl: thumbnailInfo.url, thumbnailFingerprint: thumbnailInfo.fingerprint,
      duration: Number(optimizedProbe.duration.toFixed(2)), width: optimizedProbe.width, height: optimizedProbe.height,
      sourceWidth: original.width, sourceHeight: original.height,
      orientation: optimizedProbe.width === optimizedProbe.height ? 'square' : optimizedProbe.width > optimizedProbe.height ? 'landscape' : 'portrait',
      fileSize, originalFileSize: originalSize, order, fingerprint,
      ...(titles[id] ? { title: titles[id] } : {}),
    };
  } catch (error) {
    await fs.rm(temporary, { force: true });
    console.error(`ERROR ${name}: ${error.message}`);
    throw error;
  }
}

async function exists(file) { try { await fs.access(file); return true; } catch { return false; } }
function formatBytes(size) { return `${(size / 1024 / 1024).toFixed(1)} MB`; }

async function writeMetadataAtomic(videos) {
  const temporary = `${metadataPath}.tmp-${process.pid}`;
  await fs.writeFile(temporary, `${JSON.stringify({ videos }, null, 2)}\n`);
  await fs.rename(temporary, metadataPath);
}

async function metadataAssetsExist(video) {
  if (!video?.videoUrl || !video?.thumbnailUrl) return false;
  const localPath = (url) => decodeURIComponent(url.split('?')[0]).replace(/^\//, '');
  return await exists(path.join(root, 'public', localPath(video.videoUrl))) && await exists(path.join(root, 'public', localPath(video.thumbnailUrl)));
}

async function recoverFromOptimizedAssets(titles) {
  try {
    const executable = await getExecutables();
    ffmpeg = executable.ffmpeg;
    ffprobe = executable.ffprobe;
    const videos = [];
    for (const category of categories) {
      const directory = path.join(outputRoot, 'optimized', category);
      let names = [];
      try { names = await fs.readdir(directory); } catch (error) { if (error.code !== 'ENOENT') throw error; }
      names = names.filter((name) => path.extname(name).toLowerCase() === '.mp4').sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }));
      for (const [index, name] of names.entries()) {
        const base = path.parse(name).name;
        const optimized = path.join(directory, name);
        const thumbnail = path.join(outputRoot, 'thumbnails', category, `${base}.webp`);
        try {
          const info = await probe(optimized);
          const generatedThumbnail = await ensureThumbnail(optimized, thumbnail, info.duration);
          const thumbnailInfo = await thumbnailDetails(category, `${base}.webp`);
          const fingerprint = await hashFile(optimized);
          const fileSize = (await fs.stat(optimized)).size;
          const id = `${category}-${base}`;
          videos.push({
            id, category,
            videoUrl: `/videos/optimized/${category}/${encodeURIComponent(name)}?v=${fingerprint.slice(0, 12)}`,
            thumbnailUrl: thumbnailInfo.url, thumbnailFingerprint: thumbnailInfo.fingerprint,
            duration: Number(info.duration.toFixed(2)), width: info.width, height: info.height,
            sourceWidth: info.width, sourceHeight: info.height,
            orientation: info.width === info.height ? 'square' : info.width > info.height ? 'landscape' : 'portrait',
            fileSize, originalFileSize: fileSize, order: index + 1, fingerprint,
            ...(titles[id] ? { title: titles[id] } : {}),
          });
          console.log(`RECOVER ${name}: optimized video restored; thumbnail ${generatedThumbnail ? 'generated' : 'preserved'}.`);
        } catch (error) {
          console.error(`RECOVERY ERROR ${name}: ${error.message}`);
        }
      }
    }
    return videos;
  } catch (error) {
    console.error(`Could not inspect existing optimized videos: ${error.message}`);
    return [];
  }
}

async function getExecutables() {
  const searchPath = (process.env.PATH || '').split(path.delimiter);
  const find = async (name) => {
    for (const directory of searchPath) {
      const candidate = path.join(directory, name);
      try { await fs.access(candidate, (await import('node:fs')).constants.X_OK); return candidate; } catch {}
    }
    return undefined;
  };
  const systemFfmpeg = await find(process.platform === 'win32' ? 'ffmpeg.exe' : 'ffmpeg');
  const systemFfprobe = await find(process.platform === 'win32' ? 'ffprobe.exe' : 'ffprobe');
  const ffmpegPath = systemFfmpeg || require('@ffmpeg-installer/ffmpeg').path;
  const ffprobePath = systemFfprobe || require('@ffprobe-installer/ffprobe').path;
  await run(ffmpegPath, ['-version']);
  await run(ffprobePath, ['-version']);
  console.log(`FFmpeg: ${ffmpegPath}`);
  console.log(`FFprobe: ${ffprobePath}`);
  return { ffmpeg: ffmpegPath, ffprobe: ffprobePath };
}

async function main() {
  await fs.mkdir(path.dirname(metadataPath), { recursive: true });
  for (const dir of categories) {
    await fs.mkdir(path.join(sourceRoot, dir), { recursive: true });
    await fs.mkdir(path.join(outputRoot, 'optimized', dir), { recursive: true });
    await fs.mkdir(path.join(outputRoot, 'thumbnails', dir), { recursive: true });
  }
  const titles = JSON.parse(await fs.readFile(titlesPath, 'utf8').catch(() => '{}'));
  let metadata = { videos: [] };
  try {
    const parsed = JSON.parse(await fs.readFile(metadataPath, 'utf8'));
    if (Array.isArray(parsed.videos)) metadata = parsed;
  } catch (error) { console.error(`Generated metadata is missing or invalid; recovering from optimized outputs: ${error.message}`); }
  const retained = [];
  for (const video of metadata.videos) {
    if (!await metadataAssetsExist(video)) continue;
    const thumbnailName = path.basename(decodeURIComponent(video.thumbnailUrl.split('?')[0]));
    const thumbnailInfo = await thumbnailDetails(video.category, thumbnailName);
    retained.push({ ...video, thumbnailUrl: thumbnailInfo.url, thumbnailFingerprint: thumbnailInfo.fingerprint });
  }
  const sources = Object.fromEntries(await Promise.all(categories.map(async (category) => [category, await listSources(category)])));
  const anySources = Object.values(sources).some((files) => files.length > 0);
  const recovered = retained.length || (!anySources && regenerateThumbnails) ? [] : await recoverFromOptimizedAssets(titles);
  const baseline = retained.length ? retained : recovered;
  if (!anySources) {
    if (regenerateThumbnails) {
      const regenerated = await recoverFromOptimizedAssets(titles);
      if (regenerated.length) await writeMetadataAtomic(regenerated);
      console.log(`Explicit thumbnail regeneration finished for ${regenerated.length} video(s).`);
    } else if (recovered.length) await writeMetadataAtomic(recovered);
    else if (retained.length && (retained.length !== metadata.videos.length || retained.some((video, index) => video.thumbnailUrl !== metadata.videos[index]?.thumbnailUrl))) await writeMetadataAtomic(retained);
    else if (!retained.length) console.log('No source or optimized videos are available; keeping the existing metadata file unchanged.');
    console.log(`Gallery metadata available: ${baseline.length} video(s); no source files need optimization.`);
    return;
  }
  try {
    const executable = await getExecutables();
    ffmpeg = executable.ffmpeg;
    ffprobe = executable.ffprobe;
  } catch (error) {
    console.error(`FFmpeg/FFprobe unavailable; existing videos and metadata are preserved. macOS: brew install ffmpeg. Ubuntu: sudo apt update && sudo apt install ffmpeg. ${error.message}`);
    return;
  }
  let lock;
  try { lock = await fs.open(lockPath, 'wx'); } catch (error) {
    if (error.code !== 'EEXIST') throw error;
    const owner = Number(await fs.readFile(lockPath, 'utf8').catch(() => '0'));
    let ownerAlive = false;
    if (owner) { try { process.kill(owner, 0); ownerAlive = true; } catch (checkError) { ownerAlive = checkError.code === 'EPERM'; } }
    if (ownerAlive) { console.log('Another video optimization process is active; skipping this run.'); return; }
    await fs.rm(lockPath, { force: true });
    lock = await fs.open(lockPath, 'wx');
  }
  try {
    await lock.writeFile(String(process.pid));
    const previous = new Map(baseline.map((video) => [video.id, video]));
    const next = new Map(previous);
    let failures = 0;
    for (const category of categories) {
      const files = sources[category];
      if (!files.length) continue;
      for (let index = 0; index < files.length; index++) {
        if (shuttingDown) break;
        const source = files[index];
        try {
          const video = await optimize(source, category, index + 1, previous.get(`${category}-${path.parse(source).name}`), titles);
          next.set(video.id, video);
        }
        catch {
          failures++;
          if (shuttingDown) break;
        }
      }
    }
    const videos = [...next.values()].sort((a, b) => a.category.localeCompare(b.category) || a.order - b.order);
    if (!failures || videos.length) await writeMetadataAtomic(videos);
    else console.error('Metadata was not replaced because every source failed and no previously valid output was available.');
    console.log(`Video metadata updated: ${videos.length} video(s), ${failures} error(s).`);
  } finally {
    await lock.close();
    await fs.rm(lockPath, { force: true });
  }
}

await main();
