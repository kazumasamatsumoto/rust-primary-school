// 説明欄のチャプター（0:00 から）を出す。章カード（id が ch + 数字）の開始が各章の時刻。
// 使い方: node scripts/chapters.mjs <回>
import { timeline, mmss } from './timeline.mjs';

const name = process.argv[2];
if (!name) throw new Error('回の名前を渡す（例: ep01）');
const t = timeline(name);
const rows = [['0:00', 'はじめに']];
for (const r of t) if (/^ch\d/.test(r.id)) rows.push([mmss(r.start), r.text.replace(/^\d+\.\s*/, '')]);
const recap = t.find((r) => r.id === 'recap');
if (recap) rows.push([mmss(recap.start), 'まとめ']);
for (const [a, b] of rows) console.log(`${a} ${b}`);
console.log(`\n長さ ${mmss(t.at(-1).start + t.at(-1).len)}`);
