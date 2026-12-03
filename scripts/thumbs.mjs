// サムネイル（1280×720 の PNG）を out/thumbs/ に書き出す。
// 使い方: node scripts/thumbs.mjs ep09 ep10 …（回を書かなければ src/thumbs.ts の全部）
import { execFileSync } from 'node:child_process';
import { readFileSync, mkdirSync } from 'node:fs';

const all = [...readFileSync('src/thumbs.ts', 'utf8').matchAll(/^\s+(ep\d+):/gm)].map((m) => m[1]);
const eps = process.argv.slice(2).length ? process.argv.slice(2) : all;
mkdirSync('out/thumbs', { recursive: true });
for (const ep of eps) {
  if (!all.includes(ep)) throw new Error(`${ep} が src/thumbs.ts にない`);
  execFileSync('npx', ['remotion', 'still', `thumb-${ep}`, `out/thumbs/${ep}.png`, '--log=error'], { stdio: 'inherit' });
  console.log(`out/thumbs/${ep}.png`);
}
