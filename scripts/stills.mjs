// 書き出した動画から、各場面の 85% の位置の静止画を out/stills/<回>/ に出す（目で確かめる用）。
// 使い方: node scripts/stills.mjs <回>
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { timeline, FPS } from './timeline.mjs';

const name = process.argv[2];
if (!name) throw new Error('回の名前を渡す（例: ep01）');
mkdirSync(`out/stills/${name}`, { recursive: true });
timeline(name).forEach((r, i) => {
  const sec = ((r.start + r.len * 0.85) / FPS).toFixed(2);
  const png = `out/stills/${name}/${String(i + 1).padStart(2, '0')}-${r.id}.png`;
  execFileSync('npx', ['remotion', 'ffmpeg', '-y', '-loglevel', 'error', '-ss', sec, '-i', `out/${name}.mp4`, '-frames:v', '1', '-vf', 'scale=960:-1', png]);
  console.log(png);
});
