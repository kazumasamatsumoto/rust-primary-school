/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep47/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const WSTOML: Snippet = {
  label: 'Cargo.toml',
  file: 'listings/ch14-more-about-cargo/no-listing-01-workspace/add/Cargo.toml',
  start: 1,
  code: `[workspace]
resolver = "3"`,
};

export const ADDONE: Snippet = {
  label: 'add_one/src/lib.rs',
  file: 'listings/ch14-more-about-cargo/no-listing-02-workspace-with-two-crates/add/add_one/src/lib.rs',
  start: 1,
  code: `pub fn add_one(x: i32) -> i32 {
    x + 1
}`,
};

export const PATHDEP: Snippet = {
  label: 'adder/Cargo.toml',
  file: 'listings/ch14-more-about-cargo/no-listing-02-workspace-with-two-crates/add/adder/Cargo.toml',
  start: 6,
  code: `[dependencies]
add_one = { path = "../add_one" }`,
};

export const MAIN: Snippet = {
  label: 'adder/src/main.rs（Listing 14-7）',
  file: 'listings/ch14-more-about-cargo/listing-14-07/add/adder/src/main.rs',
  start: 1,
  code: `fn main() {
    let num = 10;
    println!("Hello, world! {num} plus one is {}!", add_one::add_one(num));
}`,
};

export const RANDDEP: Snippet = {
  label: 'add_one/Cargo.toml',
  file: 'listings/ch14-more-about-cargo/no-listing-03-workspace-with-external-dependency/add/add_one/Cargo.toml',
  start: 6,
  code: `[dependencies]
rand = "0.10.1"`,
};

export const USERAND: Snippet = {
  label: 'adder/src/main.rs',
  file: 'listings/ch14-more-about-cargo/output-only-03-use-rand/add/adder/src/main.rs',
  start: 1,
  code: `use add_one;
use rand;`,
};

export const TEST: Snippet = {
  label: 'add_one/src/lib.rs',
  file: 'listings/ch14-more-about-cargo/no-listing-04-workspace-with-tests/add/add_one/src/lib.rs',
  start: 1,
  code: `pub fn add_one(x: i32) -> i32 {
    x + 1
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn it_works() {
        assert_eq!(3, add_one(2));
    }
}`,
};
