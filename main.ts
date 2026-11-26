// World News Thursday 26 November 2026 — make.fun entry hand-in program (Node 22 stdlib).
import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const sourceImage = join(rootDir, 'entry.png');
const targetImage = join(outputDir, 'entry.png');

const header = readFileSync(sourceImage).subarray(0, 8);
const isPng = header[0] === 0x89 && header[1] === 0x50 && header[2] === 0x4e && header[3] === 0x47;
const isJpeg = header[0] === 0xff && header[1] === 0xd8 && header[2] === 0xff;
if (!isPng && !isJpeg) {
  throw new Error('entry.png must be a valid PNG or JPEG');
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(sourceImage, targetImage);

const bytes = statSync(targetImage).size;
if (bytes > 1048576) {
  throw new Error(`entry.png exceeds 1 MiB (${bytes} bytes)`);
}
