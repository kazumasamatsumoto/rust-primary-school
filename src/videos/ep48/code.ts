/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep48/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const BOOKOUT: Snippet = {
  label: '本文の出力の例（ch14-04-installing-binaries.md）',
  file: 'src/ch14-04-installing-binaries.md',
  start: 33,
  code: `$ cargo install ripgrep
    Updating crates.io index
  Downloaded ripgrep v14.1.1
  Downloaded 1 crate (213.6 KB) in 0.40s
  Installing ripgrep v14.1.1
--snip--
   Compiling grep v0.3.2
    Finished \`release\` profile [optimized + debuginfo] target(s) in 6.73s
  Installing ~/.cargo/bin/rg
   Installed package \`ripgrep v14.1.1\` (executable \`rg\`)`,
};
