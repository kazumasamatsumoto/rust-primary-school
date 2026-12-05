/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep26/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const CRASH: Snippet = {
  label: 'src/main.rs（本文の例）',
  file: 'listings/ch09-error-handling/no-listing-01-panic/src/main.rs',
  start: 1,
  code: `fn main() {
    panic!("crash and burn");
}`,
};

export const TOML: Snippet = {
  label: 'Cargo.toml（手元。本文の 2 行を足した）',
  repo: 'recorded',
  file: 'ep26/abort-Cargo.toml',
  start: 1,
  code: `[package]
name = "panic"
version = "0.1.0"
edition = "2024"

[dependencies]

[profile.release]
panic = 'abort'`,
};

export const L901: Snippet = {
  label: 'Listing 9-1  src/main.rs',
  file: 'listings/ch09-error-handling/listing-09-01/src/main.rs',
  start: 1,
  code: `fn main() {
    let v = vec![1, 2, 3];

    v[99];
}`,
};
