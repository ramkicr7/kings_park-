import { spawn } from 'node:child_process';
import { promises as fs, watch } from 'node:fs';
import path from 'node:path';

const sourceRoot = path.join(process.cwd(), 'public', 'videos');
const script = path.join(process.cwd(), 'scripts', 'optimize-videos.mjs');
let running = false;
let pending = false;
let debounce;
let activeChild;
let shuttingDown = false;
const watchers = [];

async function optimize() {
  if (running) { pending = true; return; }
  running = true;
  const child = spawn(process.execPath, [script], { stdio: 'inherit' });
  activeChild = child;
  child.on('error', (error) => console.error(`Video optimizer could not start: ${error.message}`));
  child.on('close', async (code) => {
    activeChild = undefined;
    running = false;
    if (code) console.error(`Video optimization exited with code ${code}.`);
    if (shuttingDown) process.exit(code === 0 ? 0 : 1);
    if (pending) { pending = false; await optimize(); }
  });
}

for (const category of ['activity', 'about']) {
  const dir = path.join(sourceRoot, category);
  await fs.mkdir(dir, { recursive: true });
  const onChange = (extension) => (_event, filename) => {
    if (filename && path.extname(String(filename)).toLowerCase() !== extension) return;
    clearTimeout(debounce);
    debounce = setTimeout(() => void optimize(), 1400);
  };
  watchers.push(watch(dir, { persistent: true }, onChange('.mp4')));
  const thumbnails = path.join(sourceRoot, 'thumbnails', category);
  await fs.mkdir(thumbnails, { recursive: true });
  watchers.push(watch(thumbnails, { persistent: true }, onChange('.webp')));
}

for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => {
  shuttingDown = true;
  clearTimeout(debounce);
  for (const watcher of watchers) watcher.close();
  if (activeChild) activeChild.kill(signal);
  else process.exit(0);
});

console.log('Watching public/videos/activity and public/videos/about for MP4s, and video thumbnails for WebP changes.');
await optimize();
