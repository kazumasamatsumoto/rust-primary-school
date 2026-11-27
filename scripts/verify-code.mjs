// 画面に出すコード（src/videos/*/code.ts）が、実物の行と一字一句同じかを確かめる。
// 使い方: node scripts/verify-code.mjs
//   repo: 'book'（既定）は book/（rust-lang/book の複製）、'recorded' は recorded/。
import { readFileSync, readdirSync, existsSync } from 'node:fs';

const ROOTS = { book: 'book/', recorded: 'recorded/' };
let bad = 0;
for (const v of readdirSync('src/videos')) {
  const p = `src/videos/${v}/code.ts`;
  if (!existsSync(p)) continue;
  const src = readFileSync(p, 'utf8');
  const bases = Object.fromEntries([...src.matchAll(/const (\w+) = '([^']+)';/g)].map((m) => [m[1], m[2]]));
  const re = /(?:repo: '([\w-]+)',\s*)?file: (?:(\w+) \+ )?'([^']+)',\s*start: (\d+),\s*code: `([\s\S]*?)`,\n\};/g;
  for (const m of src.matchAll(re)) {
    const repo = m[1] ?? 'book';
    const file = (m[2] ? bases[m[2]] : '') + m[3];
    const code = m[5].replace(/\\`/g, '`').replace(/\\\$\{/g, '${').replace(/\\\\/g, '\\');
    const lines = readFileSync(ROOTS[repo] + file, 'utf8').split('\n');
    const n = code.split('\n').length;
    const want = lines.slice(+m[4] - 1, +m[4] - 1 + n).join('\n');
    const ok = want === code;
    if (!ok) bad++;
    console.log(ok ? '一致  ' : '不一致', v, repo, file.split('/').slice(-2).join('/'), m[4]);
  }
}
console.log(bad ? `不一致 ${bad} か所` : 'すべて一致');
process.exit(bad ? 1 : 0);
