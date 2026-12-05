/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep22/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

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

export const L721: Snippet = {
  label: 'Listing 7-21 src/lib.rs',
  file: 'listings/ch07-managing-growing-projects/listing-07-21-and-22/src/lib.rs',
  start: 1,
  code: `mod front_of_house;

pub use crate::front_of_house::hosting;

pub fn eat_at_restaurant() {
    hosting::add_to_waitlist();
}`,
};

export const L722: Snippet = {
  label: 'Listing 7-22 src/front_of_house.rs',
  file: 'listings/ch07-managing-growing-projects/listing-07-21-and-22/src/front_of_house.rs',
  start: 1,
  code: `pub mod hosting {
    pub fn add_to_waitlist() {}
}`,
};

export const FOH: Snippet = {
  label: 'src/front_of_house.rs',
  file: 'listings/ch07-managing-growing-projects/no-listing-02-extracting-hosting/src/front_of_house.rs',
  start: 1,
  code: `pub mod hosting;`,
};

export const HOST: Snippet = {
  label: 'src/front_of_house/hosting.rs',
  file: 'listings/ch07-managing-growing-projects/no-listing-02-extracting-hosting/src/front_of_house/hosting.rs',
  start: 1,
  code: `pub fn add_to_waitlist() {}`,
};

export const LIB: Snippet = {
  label: 'src/lib.rs（分けたあと）',
  file: 'listings/ch07-managing-growing-projects/no-listing-02-extracting-hosting/src/lib.rs',
  start: 1,
  code: `mod front_of_house;

pub use crate::front_of_house::hosting;

pub fn eat_at_restaurant() {
    hosting::add_to_waitlist();
}`,
};
