// 次の公開枠を n 個出す: node scripts/next-slots.mjs [n]
// 枠は毎日 7:30 と 19:30（JST）。PUBLISH-SCHEDULE.json の最後の枠の次から。
// 最後の枠が過去なら、今から 2 時間より後の最初の枠から（YouTube の予約は先の時刻しか入れられない）。
import { readFileSync } from 'node:fs';
const SLOTS = [[7, 30], [19, 30]];
const n = Number(process.argv[2] ?? 1);
const list = JSON.parse(readFileSync(new URL('../PUBLISH-SCHEDULE.json', import.meta.url), 'utf8'));
const JST = 9 * 3600e3;
const last = list.length ? Date.parse(list[list.length - 1].at) : 0;
let t = Math.max(last, Date.now() + 2 * 3600e3);
const out = [];
// JST の暦で枠を順に見る
let d = new Date(t + JST); d.setUTCHours(0, 0, 0, 0);
while (out.length < n) {
  for (const [h, m] of SLOTS) {
    const at = d.getTime() + (h * 60 + m) * 60e3 - JST;
    if (at > t && out.length < n) out.push(at);
  }
  d = new Date(d.getTime() + 86400e3);
}
for (const at of out) {
  const j = new Date(at + JST);
  const p = (x) => String(x).padStart(2, '0');
  console.log(`${j.getUTCFullYear()}-${p(j.getUTCMonth() + 1)}-${p(j.getUTCDate())}T${p(j.getUTCHours())}:${p(j.getUTCMinutes())}:00+09:00`);
}
