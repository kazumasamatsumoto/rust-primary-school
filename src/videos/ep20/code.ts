/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep20/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const L703: Snippet = {
  label: 'Listing 7-3 src/lib.rs',
  file: 'listings/ch07-managing-growing-projects/listing-07-03/src/lib.rs',
  start: 1,
  code: `mod front_of_house {
    mod hosting {
        fn add_to_waitlist() {}
    }
}

pub fn eat_at_restaurant() {
    // Absolute path
    crate::front_of_house::hosting::add_to_waitlist();

    // Relative path
    front_of_house::hosting::add_to_waitlist();
}`,
};

export const L705: Snippet = {
  label: 'Listing 7-5 src/lib.rs',
  file: 'listings/ch07-managing-growing-projects/listing-07-05/src/lib.rs',
  start: 2,
  code: `mod front_of_house {
    pub mod hosting {
        fn add_to_waitlist() {}
    }
}

// -- snip --`,
};

export const L707: Snippet = {
  label: 'Listing 7-7 src/lib.rs',
  file: 'listings/ch07-managing-growing-projects/listing-07-07/src/lib.rs',
  start: 2,
  code: `mod front_of_house {
    pub mod hosting {
        pub fn add_to_waitlist() {}
    }
}

// -- snip --`,
};

export const L708: Snippet = {
  label: 'Listing 7-8 src/lib.rs',
  file: 'listings/ch07-managing-growing-projects/listing-07-08/src/lib.rs',
  start: 1,
  code: `fn deliver_order() {}

mod back_of_house {
    fn fix_incorrect_order() {
        cook_order();
        super::deliver_order();
    }

    fn cook_order() {}
}`,
};

export const L709: Snippet = {
  label: 'Listing 7-9 src/lib.rs',
  file: 'listings/ch07-managing-growing-projects/listing-07-09/src/lib.rs',
  start: 1,
  code: `mod back_of_house {
    pub struct Breakfast {
        pub toast: String,
        seasonal_fruit: String,
    }

    impl Breakfast {
        pub fn summer(toast: &str) -> Breakfast {
            Breakfast {
                toast: String::from(toast),
                seasonal_fruit: String::from("peaches"),
            }
        }
    }
}

pub fn eat_at_restaurant() {
    // Order a breakfast in the summer with Rye toast.
    let mut meal = back_of_house::Breakfast::summer("Rye");
    // Change our mind about what bread we'd like.
    meal.toast = String::from("Wheat");
    println!("I'd like {} toast please", meal.toast);

    // The next line won't compile if we uncomment it; we're not allowed
    // to see or modify the seasonal fruit that comes with the meal.
    // meal.seasonal_fruit = String::from("blueberries");
}`,
};

export const FRUIT: Snippet = {
  label: 'src/lib.rs（手元でコメントを外した）',
  repo: 'recorded',
  file: 'ep20/fruit.rs',
  start: 1,
  code: `mod back_of_house {
    pub struct Breakfast {
        pub toast: String,
        seasonal_fruit: String,
    }

    impl Breakfast {
        pub fn summer(toast: &str) -> Breakfast {
            Breakfast {
                toast: String::from(toast),
                seasonal_fruit: String::from("peaches"),
            }
        }
    }
}

pub fn eat_at_restaurant() {
    // Order a breakfast in the summer with Rye toast.
    let mut meal = back_of_house::Breakfast::summer("Rye");
    // Change our mind about what bread we'd like.
    meal.toast = String::from("Wheat");
    println!("I'd like {} toast please", meal.toast);

    // The next line won't compile if we uncomment it; we're not allowed
    // to see or modify the seasonal fruit that comes with the meal.
    meal.seasonal_fruit = String::from("blueberries");
}`,
};

export const L710: Snippet = {
  label: 'Listing 7-10 src/lib.rs',
  file: 'listings/ch07-managing-growing-projects/listing-07-10/src/lib.rs',
  start: 1,
  code: `mod back_of_house {
    pub enum Appetizer {
        Soup,
        Salad,
    }
}

pub fn eat_at_restaurant() {
    let order1 = back_of_house::Appetizer::Soup;
    let order2 = back_of_house::Appetizer::Salad;
}`,
};
