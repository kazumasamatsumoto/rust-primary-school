// 画面に出すコードを、本物のファイルから行範囲で切り出して src/videos/<回>/code.ts を作る。手で写さない。
// 使い方: node scripts/code.mjs <回（例: ep01）>
//   切り出す範囲は src/videos/<回>/snippets.json に [名前, repo, ファイル, 開始行, 終了行, 窓の名前] で書く。
//   repo: book は book/（rust-lang/book の複製）、recorded は recorded/（手元で録った記録）。
import { readFileSync, writeFileSync } from 'node:fs';

const name = process.argv[2];
if (!name) throw new Error('回の名前を渡す（例: ep01）');
const ROOTS = { book: 'book/', recorded: 'recorded/' };
const S = JSON.parse(readFileSync(`src/videos/${name}/snippets.json`, 'utf8'));
const esc = (s) => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
let out = `/**\n * 画面に出すコード。scripts/code.mjs が src/videos/${name}/snippets.json から作る。手で直さない。\n * scripts/verify-code.mjs で実物と照合する。\n */\nimport type { Snippet } from '../../parts/snippet';\n`;
for (const [key, repo, file, a, b, label] of S) {
  const code = readFileSync(ROOTS[repo] + file, 'utf8').split('\n').slice(a - 1, b).join('\n');
  out += `\nexport const ${key}: Snippet = {\n${label ? `  label: '${label}',\n` : ''}${repo !== 'book' ? `  repo: '${repo}',\n` : ''}  file: '${file}',\n  start: ${a},\n  code: \`${esc(code)}\`,\n};\n`;
}
writeFileSync(`src/videos/${name}/code.ts`, out);
console.log(S.length, 'snippets');
