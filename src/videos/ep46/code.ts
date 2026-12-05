/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep46/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const DOC: Snippet = {
  label: 'src/lib.rs（Listing 14-1）',
  file: 'listings/ch14-more-about-cargo/listing-14-01/src/lib.rs',
  start: 1,
  code: `/// Adds one to the number given.
///
/// # Examples
///
/// \`\`\`
/// let arg = 5;
/// let answer = my_crate::add_one(arg);
///
/// assert_eq!(6, answer);
/// \`\`\`
pub fn add_one(x: i32) -> i32 {
    x + 1
}`,
};

export const CRATEDOC: Snippet = {
  label: 'src/lib.rs（Listing 14-2）',
  file: 'listings/ch14-more-about-cargo/listing-14-02/src/lib.rs',
  start: 2,
  code: `//! # My Crate
//!
//! \`my_crate\` is a collection of utilities to make performing certain
//! calculations more convenient.

/// Adds one to the number given.`,
};

export const OLDUSE: Snippet = {
  label: 'src/main.rs（Listing 14-4）',
  file: 'listings/ch14-more-about-cargo/listing-14-04/src/main.rs',
  start: 1,
  code: `use art::kinds::PrimaryColor;
use art::utils::mix;`,
};

export const PUBUSE: Snippet = {
  label: 'src/lib.rs（Listing 14-5）',
  file: 'listings/ch14-more-about-cargo/listing-14-05/src/lib.rs',
  start: 6,
  code: `pub use self::kinds::PrimaryColor;
pub use self::kinds::SecondaryColor;
pub use self::utils::mix;`,
};

export const NEWUSE: Snippet = {
  label: 'src/main.rs（Listing 14-6）',
  file: 'listings/ch14-more-about-cargo/listing-14-06/src/main.rs',
  start: 2,
  code: `use art::PrimaryColor;
use art::mix;`,
};

export const META: Snippet = {
  label: 'Cargo.toml',
  file: 'src/ch14-02-publishing-to-crates-io.md',
  start: 369,
  code: `[package]
name = "guessing_game"
version = "0.1.0"
edition = "2024"
description = "A fun game where you guess what number the computer has chosen."
license = "MIT OR Apache-2.0"

[dependencies]`,
};

export const YANK: Snippet = {
  label: '本の例（Terminal）',
  file: 'src/ch14-02-publishing-to-crates-io.md',
  start: 463,
  code: `$ cargo yank --vers 1.0.1
    Updating crates.io index
        Yank guessing_game@1.0.1`,
};

export const UNYANK: Snippet = {
  label: '本の例（Terminal）',
  file: 'src/ch14-02-publishing-to-crates-io.md',
  start: 472,
  code: `$ cargo yank --vers 1.0.1 --undo
    Updating crates.io index
      Unyank guessing_game@1.0.1`,
};
