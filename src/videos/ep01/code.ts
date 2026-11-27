/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep01/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const INSTALL: Snippet = {
  label: 'Terminal（Linux / macOS）',
  file: 'src/ch01-01-installation.md',
  start: 31,
  code: `$ curl --proto '=https' --tlsv1.2 https://sh.rustup.rs -sSf | sh`,
};

export const HELLO: Snippet = {
  label: 'main.rs',
  file: 'src/ch01-02-hello-world.md',
  start: 61,
  code: `fn main() {
    println!("Hello, world!");
}`,
};

export const CARGO_TOML: Snippet = {
  label: 'Cargo.toml',
  file: 'src/ch01-03-hello-cargo.md',
  start: 64,
  code: `[package]
name = "hello_cargo"
version = "0.1.0"
edition = "2024"

[dependencies]`,
};

export const CARGO_MAIN: Snippet = {
  label: 'src/main.rs',
  file: 'src/ch01-03-hello-cargo.md',
  start: 95,
  code: `fn main() {
    println!("Hello, world!");
}`,
};

export const EDITED: Snippet = {
  label: 'src/main.rs（書き換えた）',
  repo: 'recorded',
  file: 'ep01/main_edited.rs',
  start: 1,
  code: `fn main() {
    println!("Hello, Rust!");
}`,
};
