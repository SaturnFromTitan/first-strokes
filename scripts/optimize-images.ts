import fs from 'node:fs';
import path from 'node:path';

import sharp from 'sharp';

const SOURCE_DIR = path.resolve(import.meta.dirname, '../assets/images');
const OUTPUT_DIR = path.resolve(import.meta.dirname, '../public/assets/images');

const WEBP_QUALITY = 80;

interface ImageTask {
  src: string;
  dest: string;
  width: number;
}

function collectTasks(): ImageTask[] {
  const tasks: ImageTask[] = [];

  // Mascot & logo — 512px wide
  for (const name of ['mascot', 'logo']) {
    const srcFile = fs.readdirSync(SOURCE_DIR).find((f) => f.startsWith(name));
    if (srcFile) {
      tasks.push({
        src: path.join(SOURCE_DIR, srcFile),
        dest: path.join(OUTPUT_DIR, `${name}.webp`),
        width: 512,
      });
    }
  }

  // Default avatars — 600px wide
  const avatarDir = path.join(SOURCE_DIR, 'avatars');
  if (fs.existsSync(avatarDir)) {
    for (const file of fs.readdirSync(avatarDir)) {
      const ext = path.extname(file);
      const base = path.basename(file, ext);
      tasks.push({
        src: path.join(avatarDir, file),
        dest: path.join(OUTPUT_DIR, 'avatars', `${base}.webp`),
        width: 600,
      });
    }
  }

  // Reward images — 576px wide
  const rewardDir = path.join(SOURCE_DIR, 'rewards');
  if (fs.existsSync(rewardDir)) {
    for (const file of fs.readdirSync(rewardDir)) {
      const ext = path.extname(file);
      const base = path.basename(file, ext);
      tasks.push({
        src: path.join(rewardDir, file),
        dest: path.join(OUTPUT_DIR, 'rewards', `${base}.webp`),
        width: 576,
      });
    }
  }

  return tasks;
}

async function main() {
  const tasks = collectTasks();

  // Ensure output directories exist
  const dirs = new Set(tasks.map((t) => path.dirname(t.dest)));
  for (const dir of dirs) {
    fs.mkdirSync(dir, { recursive: true });
  }

  console.log(`Optimizing ${tasks.length} images…`);

  await Promise.all(
    tasks.map(async ({ src, dest, width }) => {
      const input = await fs.promises.readFile(src);
      const output = await sharp(input)
        .resize(width, undefined, { fit: 'inside', withoutEnlargement: true })
        .webp({ quality: WEBP_QUALITY })
        .toBuffer();

      await fs.promises.writeFile(dest, output);

      const srcSize = (input.length / 1024).toFixed(0);
      const destSize = (output.length / 1024).toFixed(0);
      console.log(
        `  ${path.relative(SOURCE_DIR, src)} → ${path.relative(OUTPUT_DIR, dest)}  (${srcSize}KB → ${destSize}KB)`,
      );
    }),
  );

  console.log('Done.');
}

main().catch((err) => {
  console.error('Image optimization failed:', err);
  process.exit(1);
});
