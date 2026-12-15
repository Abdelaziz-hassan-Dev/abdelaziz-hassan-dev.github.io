import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/**
 * Syncs binary/downloadable assets from `assets/` (single source of truth per docs/assets-manifest.md)
 * into `public/` before `astro dev` / `astro build` without duplicating large files in Git.
 * Missing assets never break the build — <AssetFrame /> renders a placeholder automatically.
 */
const syncTargets = [
  {
    from: 'assets/cv/cv.pdf',
    to: 'public/cv.pdf',
  },
  {
    from: 'assets/projects/fire-monitoring/demo.mp4',
    to: 'public/media/projects/fire-monitoring/demo.mp4',
  },
  {
    from: 'assets/projects/ball-balancing/demo.mp4',
    to: 'public/media/projects/ball-balancing/demo.mp4',
  },
];

for (const item of syncTargets) {
  const srcPath = path.join(rootDir, item.from);
  const destPath = path.join(rootDir, item.to);

  if (!fs.existsSync(srcPath)) {
    console.log(`[sync-public] Optional/pending asset not found (placeholder active): ${item.from}`);
    continue;
  }

  fs.mkdirSync(path.dirname(destPath), { recursive: true });
  fs.copyFileSync(srcPath, destPath);
  console.log(`[sync-public] Synced ${item.from} -> ${item.to}`);
}
