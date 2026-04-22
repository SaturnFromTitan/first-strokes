import fs from 'node:fs';
import path from 'node:path';

import sharp from 'sharp';

// Source of truth for all site assets. `public/` is generated from here.
const ASSETS_DIR = path.resolve(import.meta.dirname, '../assets');
const PUBLIC_DIR = path.resolve(import.meta.dirname, '../public');

const WEBP_QUALITY = 80;

interface OptimizeTask {
  kind: 'optimize';
  src: string;
  dest: string;
  width: number;
}

interface CopyTask {
  kind: 'copy';
  src: string;
  dest: string;
}

type Task = OptimizeTask | CopyTask;

function collectTasks(): Task[] {
  const tasks: Task[] = [];

  // Mascot variants — 512px wide WebP.
  const mascotDir = path.join(ASSETS_DIR, 'images', 'mascot');
  if (fs.existsSync(mascotDir)) {
    const imageExts = new Set(['.png', '.jpg', '.jpeg', '.webp']);
    for (const file of fs.readdirSync(mascotDir)) {
      const ext = path.extname(file);
      if (!imageExts.has(ext.toLowerCase())) continue;
      const variant = path.basename(file, ext);
      tasks.push({
        kind: 'optimize',
        src: path.join(mascotDir, file),
        dest: path.join(
          PUBLIC_DIR,
          'assets',
          'images',
          'mascot',
          `${variant}.webp`,
        ),
        width: 512,
      });
    }
  }

  // Landing-page screenshots — 800px wide WebP.
  const screenshotsDir = path.join(ASSETS_DIR, 'images', 'screenshots');
  if (fs.existsSync(screenshotsDir)) {
    const imageExts = new Set(['.png', '.jpg', '.jpeg', '.webp']);
    for (const file of fs.readdirSync(screenshotsDir)) {
      const ext = path.extname(file);
      if (!imageExts.has(ext.toLowerCase())) continue;
      const name = path.basename(file, ext);
      tasks.push({
        kind: 'optimize',
        src: path.join(screenshotsDir, file),
        dest: path.join(
          PUBLIC_DIR,
          'assets',
          'images',
          'screenshots',
          `${name}.webp`,
        ),
        width: 800,
      });
    }
  }

  // Favicon — copy as-is.
  const favicon = path.join(ASSETS_DIR, 'favicon.ico');
  if (fs.existsSync(favicon)) {
    tasks.push({
      kind: 'copy',
      src: favicon,
      dest: path.join(PUBLIC_DIR, 'favicon.ico'),
    });
  }

  return tasks;
}

async function runOptimize(task: OptimizeTask): Promise<void> {
  const input = await fs.promises.readFile(task.src);
  const output = await sharp(input)
    .resize(task.width, undefined, { fit: 'inside', withoutEnlargement: true })
    .webp({ quality: WEBP_QUALITY })
    .toBuffer();

  await fs.promises.writeFile(task.dest, output);

  const srcSize = (input.length / 1024).toFixed(0);
  const destSize = (output.length / 1024).toFixed(0);
  console.log(
    `  ${path.relative(ASSETS_DIR, task.src)} → ${path.relative(PUBLIC_DIR, task.dest)}  (${srcSize}KB → ${destSize}KB)`,
  );
}

async function runCopy(task: CopyTask): Promise<void> {
  await fs.promises.copyFile(task.src, task.dest);
  const size = (await fs.promises.stat(task.src)).size;
  const sizeKB = (size / 1024).toFixed(0);
  console.log(
    `  ${path.relative(ASSETS_DIR, task.src)} → ${path.relative(PUBLIC_DIR, task.dest)}  (${sizeKB}KB, copied)`,
  );
}

function runTask(task: Task): Promise<void> {
  switch (task.kind) {
    case 'optimize':
      return runOptimize(task);
    case 'copy':
      return runCopy(task);
    default: {
      const _exhaustive: never = task;
      throw new Error(`Unknown task kind: ${JSON.stringify(_exhaustive)}`);
    }
  }
}

async function main() {
  const tasks = collectTasks();

  // Ensure output directories exist.
  const dirs = new Set(tasks.map((t) => path.dirname(t.dest)));
  for (const dir of dirs) {
    fs.mkdirSync(dir, { recursive: true });
  }

  console.log(`Building ${tasks.length} assets…`);

  await Promise.all(tasks.map(runTask));

  console.log('Done.');
}

main().catch((err) => {
  console.error('Asset build failed:', err);
  process.exit(1);
});
