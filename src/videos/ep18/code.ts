/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep18/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const LIB: Snippet = {
  label: 'src/lib.rs（手元で足した）',
  repo: 'recorded',
  file: 'ep18/lib.rs',
  start: 1,
  code: `pub fn greet() {
    println!("Hello from the library crate!");
}`,
};

export const SECOND: Snippet = {
  label: 'src/bin/second.rs（手元で足した）',
  repo: 'recorded',
  file: 'ep18/second.rs',
  start: 1,
  code: `fn main() {
    my_project::greet();
}`,
};
