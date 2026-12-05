/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep19/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const TREE_FILES: Snippet = {
  label: 'backyard のファイル',
  file: 'src/ch07-02-defining-modules-to-control-scope-and-privacy.md',
  start: 58,
  code: `backyard
├── Cargo.lock
├── Cargo.toml
└── src
    ├── garden
    │   └── vegetables.rs
    ├── garden.rs
    └── main.rs`,
};

export const MAIN: Snippet = {
  label: 'src/main.rs',
  file: 'listings/ch07-managing-growing-projects/quick-reference-example/src/main.rs',
  start: 1,
  code: `use crate::garden::vegetables::Asparagus;

pub mod garden;

fn main() {
    let plant = Asparagus {};
    println!("I'm growing {plant:?}!");
}`,
};

export const GARDEN: Snippet = {
  label: 'src/garden.rs',
  file: 'listings/ch07-managing-growing-projects/quick-reference-example/src/garden.rs',
  start: 1,
  code: `pub mod vegetables;`,
};

export const VEG: Snippet = {
  label: 'src/garden/vegetables.rs',
  file: 'listings/ch07-managing-growing-projects/quick-reference-example/src/garden/vegetables.rs',
  start: 1,
  code: `#[derive(Debug)]
pub struct Asparagus {}`,
};

export const VEG_PRIV: Snippet = {
  label: 'src/garden/vegetables.rs（手元で pub を外した）',
  repo: 'recorded',
  file: 'ep19/vegetables-private.rs',
  start: 1,
  code: `#[derive(Debug)]
struct Asparagus {}`,
};

export const L701: Snippet = {
  label: 'Listing 7-1 src/lib.rs',
  file: 'listings/ch07-managing-growing-projects/listing-07-01/src/lib.rs',
  start: 1,
  code: `mod front_of_house {
    mod hosting {
        fn add_to_waitlist() {}

        fn seat_at_table() {}
    }

    mod serving {
        fn take_order() {}

        fn serve_order() {}

        fn take_payment() {}
    }
}`,
};

export const TREE: Snippet = {
  label: 'Listing 7-2 モジュールツリー',
  file: 'src/ch07-02-defining-modules-to-control-scope-and-privacy.md',
  start: 156,
  code: `crate
 └── front_of_house
     ├── hosting
     │   ├── add_to_waitlist
     │   └── seat_at_table
     └── serving
         ├── take_order
         ├── serve_order
         └── take_payment`,
};
