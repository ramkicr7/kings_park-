import { promises as fs } from 'node:fs';
import path from 'node:path';

const stagedSources = ['activity', 'about'].map((category) => path.join(process.cwd(), '.next', 'standalone', 'public', 'videos', category));
const standalone = path.join(process.cwd(), '.next', 'standalone');
const publicRoot = path.join(process.cwd(), 'public');
try {
  await fs.mkdir(path.join(standalone, 'public'), { recursive: true });
  await fs.cp(publicRoot, path.join(standalone, 'public'), {
    recursive: true,
    force: true,
    filter: (source) => {
      const relative = path.relative(publicRoot, source).split(path.sep);
      return !(relative[0] === 'videos' && ['activity', 'about'].includes(relative[1]));
    },
  });
  await fs.cp(path.join(process.cwd(), '.next', 'static'), path.join(standalone, '.next', 'static'), { recursive: true, force: true });
  for (const source of stagedSources) await fs.rm(source, { recursive: true, force: true });
  console.log('Standalone package includes public assets and .next/static, and excludes public/videos/activity and public/videos/about source videos.');
} catch (error) {
  console.error(`Could not remove source videos from standalone package: ${error.message}`);
  process.exitCode = 1;
}
