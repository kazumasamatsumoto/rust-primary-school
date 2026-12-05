// recorded/<回>/*.txt（手元で本当に動かして録ったターミナルの出力）を、コマンドごとの塊に分けて
// src/videos/<回>/logs.ts を作る。手で直さない。
// 使い方: node scripts/logs.mjs <回（例: ep01）>
//   LOGS.<ファイル名>[n] は、n 番目の「$ コマンド」とその出力の行。
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';

const name = process.argv[2];
if (!name) throw new Error('回の名前を渡す（例: ep01）');
const out = {};
for (const f of readdirSync(`recorded/${name}`).filter((f) => f.endsWith('.txt')).sort()) {
  const text = readFileSync(`recorded/${name}/${f}`, 'utf8');
  // 個人のパスが記録に残っていたら止める（<work> に置き換えてから録り直す）
  if (/\/Users\/|\/private\/tmp|\/var\/folders|scratchpad|@[\w.-]+\.[A-Za-z]{2,}/.test(text)) throw new Error(`${f} に個人のパスかメールアドレスが残っている`);
  const blocks = [];
  for (const l of text.split('\n').map((l) => l.replace(/\s+$/, ''))) {
    if (l.startsWith('$ ')) blocks.push([l]);
    else if (l !== '' && blocks.length) blocks.at(-1).push(l);
  }
  out[f.replace(/\.txt$/, '')] = blocks;
}
writeFileSync(`src/videos/${name}/logs.ts`, `// scripts/logs.mjs が recorded/${name} から作る。手で直さない。\nexport const LOGS = ${JSON.stringify(out, null, 2)} as const;\n`);
console.log(Object.fromEntries(Object.entries(out).map(([k, v]) => [k, v.map((b) => b[0])])));
