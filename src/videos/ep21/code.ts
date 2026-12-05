/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep21/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const L711: Snippet = {
  label: 'Listing 7-11 src/lib.rs',
  file: 'listings/ch07-managing-growing-projects/listing-07-11/src/lib.rs',
  start: 1,
  code: `mod front_of_house {
    pub mod hosting {
        pub fn add_to_waitlist() {}
    }
}

use crate::front_of_house::hosting;

pub fn eat_at_restaurant() {
    hosting::add_to_waitlist();
}`,
};

export const L712: Snippet = {
  label: 'Listing 7-12 src/lib.rs',
  file: 'listings/ch07-managing-growing-projects/listing-07-12/src/lib.rs',
  start: 1,
  code: `mod front_of_house {
    pub mod hosting {
        pub fn add_to_waitlist() {}
    }
}

use crate::front_of_house::hosting;

mod customer {
    pub fn eat_at_restaurant() {
        hosting::add_to_waitlist();
    }
}`,
};

export const FIX: Snippet = {
  label: 'src/lib.rs（手元で super::hosting にした）',
  repo: 'recorded',
  file: 'ep21/fix.rs',
  start: 1,
  code: `mod front_of_house {
    pub mod hosting {
        pub fn add_to_waitlist() {}
    }
}

use crate::front_of_house::hosting;

mod customer {
    pub fn eat_at_restaurant() {
        super::hosting::add_to_waitlist();
    }
}`,
};

export const L713: Snippet = {
  label: 'Listing 7-13 src/lib.rs',
  file: 'listings/ch07-managing-growing-projects/listing-07-13/src/lib.rs',
  start: 1,
  code: `mod front_of_house {
    pub mod hosting {
        pub fn add_to_waitlist() {}
    }
}

use crate::front_of_house::hosting::add_to_waitlist;

pub fn eat_at_restaurant() {
    add_to_waitlist();
}`,
};

export const L714: Snippet = {
  label: 'Listing 7-14 src/main.rs',
  file: 'listings/ch07-managing-growing-projects/listing-07-14/src/main.rs',
  start: 1,
  code: `use std::collections::HashMap;

fn main() {
    let mut map = HashMap::new();
    map.insert(1, 2);
}`,
};

export const L715: Snippet = {
  label: 'Listing 7-15 src/lib.rs',
  file: 'listings/ch07-managing-growing-projects/listing-07-15/src/lib.rs',
  start: 2,
  code: `use std::fmt;
use std::io;

fn function1() -> fmt::Result {
    // --snip--`,
};

export const L715B: Snippet = {
  label: 'Listing 7-15 src/lib.rs（続き）',
  file: 'listings/ch07-managing-growing-projects/listing-07-15/src/lib.rs',
  start: 12,
  code: `fn function2() -> io::Result<()> {
    // --snip--`,
};

export const DUP: Snippet = {
  label: 'src/lib.rs（手元で Result を 2 つ use した）',
  repo: 'recorded',
  file: 'ep21/dup.rs',
  start: 1,
  code: `use std::fmt::Result;
use std::io::Result;

fn function1() -> Result {
    Ok(())
}`,
};

export const L716: Snippet = {
  label: 'Listing 7-16 src/lib.rs',
  file: 'listings/ch07-managing-growing-projects/listing-07-16/src/lib.rs',
  start: 2,
  code: `use std::fmt::Result;
use std::io::Result as IoResult;

fn function1() -> Result {
    // --snip--`,
};

export const L716B: Snippet = {
  label: 'Listing 7-16 src/lib.rs（続き）',
  file: 'listings/ch07-managing-growing-projects/listing-07-16/src/lib.rs',
  start: 12,
  code: `fn function2() -> IoResult<()> {
    // --snip--`,
};

export const L717: Snippet = {
  label: 'Listing 7-17 src/lib.rs',
  file: 'listings/ch07-managing-growing-projects/listing-07-17/src/lib.rs',
  start: 1,
  code: `mod front_of_house {
    pub mod hosting {
        pub fn add_to_waitlist() {}
    }
}

pub use crate::front_of_house::hosting;

pub fn eat_at_restaurant() {
    hosting::add_to_waitlist();
}`,
};

export const CARGO: Snippet = {
  label: 'Cargo.toml',
  file: 'listings/ch02-guessing-game-tutorial/listing-02-02/Cargo.toml',
  start: 8,
  code: `[dependencies]
rand = "0.10.1"`,
};

export const RANDU: Snippet = {
  label: 'src/main.rs',
  file: 'listings/ch02-guessing-game-tutorial/listing-02-03/src/main.rs',
  start: 5,
  code: `use rand::prelude::*;`,
};

export const RANDC: Snippet = {
  label: 'src/main.rs（続き）',
  file: 'listings/ch02-guessing-game-tutorial/listing-02-03/src/main.rs',
  start: 12,
  code: `    let secret_number = rand::rng().random_range(1..=100);`,
};

export const HASH: Snippet = {
  label: 'std の HashMap を持ち込む',
  file: 'src/ch07-04-bringing-paths-into-scope-with-the-use-keyword.md',
  start: 217,
  code: `use std::collections::HashMap;`,
};

export const UNNEST: Snippet = {
  label: 'src/main.rs',
  file: 'listings/ch07-managing-growing-projects/no-listing-01-use-std-unnested/src/main.rs',
  start: 3,
  code: `use std::cmp::Ordering;
use std::io;`,
};

export const L718: Snippet = {
  label: 'Listing 7-18 src/main.rs',
  file: 'listings/ch07-managing-growing-projects/listing-07-18/src/main.rs',
  start: 4,
  code: `use std::{cmp::Ordering, io};`,
};

export const L719: Snippet = {
  label: 'Listing 7-19 src/lib.rs',
  file: 'listings/ch07-managing-growing-projects/listing-07-19/src/lib.rs',
  start: 1,
  code: `use std::io;
use std::io::Write;`,
};

export const L720: Snippet = {
  label: 'Listing 7-20 src/lib.rs',
  file: 'listings/ch07-managing-growing-projects/listing-07-20/src/lib.rs',
  start: 1,
  code: `use std::io::{self, Write};`,
};

export const GLOB: Snippet = {
  label: 'glob 演算子',
  file: 'src/ch07-04-bringing-paths-into-scope-with-the-use-keyword.md',
  start: 296,
  code: `use std::collections::*;`,
};
