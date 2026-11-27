// YouTube Studio へ Chrome から上げるため、10MB 未満に縮める（Chrome の file_upload は 1 回 10MB まで）。
// 使い方: node scripts/shrink.mjs <回>  → out/<回>-upload.mp4
import { execFileSync } from 'node:child_process';
import { statSync, rmSync } from 'node:fs';

const name = process.argv[2];
if (!name) throw new Error('回の名前を渡す（例: ep01）');
const src = `out/${name}.mp4`;
const dst = `out/${name}-upload.mp4`;
const ff = (...args) => execFileSync('npx', ['remotion', 'ffmpeg', '-y', '-loglevel', 'error', ...args], { stdio: 'inherit' });
const probe = execFileSync('npx', ['remotion', 'ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', src], { encoding: 'utf8' });
const sec = Number(probe.trim());
const kbps = Math.floor((9.3 * 1024 * 8) / sec - 64);
console.log(`長さ ${sec.toFixed(1)} 秒 → 映像 ${kbps}k`);
const v = ['-c:v', 'libx264', '-preset', 'slow', '-b:v', `${kbps}k`];
ff('-i', src, ...v, '-pass', '1', '-passlogfile', `out/${name}-pass`, '-an', '-f', 'mp4', '/dev/null');
ff('-i', src, ...v, '-pass', '2', '-passlogfile', `out/${name}-pass`, '-c:a', 'aac', '-b:a', '64k', '-movflags', '+faststart', dst);
for (const f of [`out/${name}-pass-0.log`, `out/${name}-pass-0.log.mbtree`]) rmSync(f, { force: true });
const mb = statSync(dst).size / 1024 / 1024;
console.log(`${dst} ${mb.toFixed(2)} MB`);
if (mb >= 10) throw new Error('10MB を超えた。kbps を下げて作り直す');
