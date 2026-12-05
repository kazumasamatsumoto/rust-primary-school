// scripts/logs.mjs が recorded/ep20 から作る。手で直さない。
export const LOGS = {
  "fruit": [
    [
      "$ cargo build",
      "   Compiling restaurant v0.1.0 (<work>/restaurant)",
      "error[E0616]: field `seasonal_fruit` of struct `Breakfast` is private",
      "  --> src/lib.rs:26:10",
      "   |",
      "26 |     meal.seasonal_fruit = String::from(\"blueberries\");",
      "   |          ^^^^^^^^^^^^^^ private field",
      "For more information about this error, try `rustc --explain E0616`.",
      "error: could not compile `restaurant` (lib) due to 1 previous error"
    ]
  ],
  "l703": [
    [
      "$ cargo new restaurant --lib",
      "    Creating library `restaurant` package",
      "note: see more `Cargo.toml` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html"
    ],
    [
      "$ cargo build",
      "   Compiling restaurant v0.1.0 (<work>/restaurant)",
      "error[E0603]: module `hosting` is private",
      " --> src/lib.rs:9:28",
      "  |",
      "9 |     crate::front_of_house::hosting::add_to_waitlist();",
      "  |                            ^^^^^^^  --------------- function `add_to_waitlist` is not publicly re-exported",
      "  |                            |",
      "  |                            private module",
      "  |",
      "note: the module `hosting` is defined here",
      " --> src/lib.rs:2:5",
      "  |",
      "2 |     mod hosting {",
      "  |     ^^^^^^^^^^^",
      "error[E0603]: module `hosting` is private",
      "  --> src/lib.rs:12:21",
      "   |",
      "12 |     front_of_house::hosting::add_to_waitlist();",
      "   |                     ^^^^^^^  --------------- function `add_to_waitlist` is not publicly re-exported",
      "   |                     |",
      "   |                     private module",
      "   |",
      "note: the module `hosting` is defined here",
      "  --> src/lib.rs:2:5",
      "   |",
      " 2 |     mod hosting {",
      "   |     ^^^^^^^^^^^",
      "For more information about this error, try `rustc --explain E0603`.",
      "error: could not compile `restaurant` (lib) due to 2 previous errors"
    ]
  ],
  "l705": [
    [
      "$ cargo build",
      "   Compiling restaurant v0.1.0 (<work>/restaurant)",
      "error[E0603]: function `add_to_waitlist` is private",
      "  --> src/lib.rs:12:37",
      "   |",
      "12 |     crate::front_of_house::hosting::add_to_waitlist();",
      "   |                                     ^^^^^^^^^^^^^^^ private function",
      "   |",
      "note: the function `add_to_waitlist` is defined here",
      "  --> src/lib.rs:4:9",
      "   |",
      " 4 |         fn add_to_waitlist() {}",
      "   |         ^^^^^^^^^^^^^^^^^^^^",
      "error[E0603]: function `add_to_waitlist` is private",
      "  --> src/lib.rs:15:30",
      "   |",
      "15 |     front_of_house::hosting::add_to_waitlist();",
      "   |                              ^^^^^^^^^^^^^^^ private function",
      "   |",
      "note: the function `add_to_waitlist` is defined here",
      "  --> src/lib.rs:4:9",
      "   |",
      " 4 |         fn add_to_waitlist() {}",
      "   |         ^^^^^^^^^^^^^^^^^^^^",
      "For more information about this error, try `rustc --explain E0603`.",
      "error: could not compile `restaurant` (lib) due to 2 previous errors"
    ]
  ],
  "l707": [
    [
      "$ cargo build",
      "   Compiling restaurant v0.1.0 (<work>/restaurant)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.02s"
    ]
  ],
  "l708": [
    [
      "$ cargo build",
      "   Compiling restaurant v0.1.0 (<work>/restaurant)",
      "warning: function `deliver_order` is never used",
      " --> src/lib.rs:1:4",
      "  |",
      "1 | fn deliver_order() {}",
      "  |    ^^^^^^^^^^^^^",
      "  |",
      "  = note: `#[warn(dead_code)]` (part of `#[warn(unused)]`) on by default",
      "warning: function `fix_incorrect_order` is never used",
      " --> src/lib.rs:4:8",
      "  |",
      "4 |     fn fix_incorrect_order() {",
      "  |        ^^^^^^^^^^^^^^^^^^^",
      "warning: function `cook_order` is never used",
      " --> src/lib.rs:9:8",
      "  |",
      "9 |     fn cook_order() {}",
      "  |        ^^^^^^^^^^",
      "warning: `restaurant` (lib) generated 3 warnings",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.02s"
    ]
  ],
  "l709": [
    [
      "$ cargo build",
      "   Compiling restaurant v0.1.0 (<work>/restaurant)",
      "warning: field `seasonal_fruit` is never read",
      " --> src/lib.rs:4:9",
      "  |",
      "2 |     pub struct Breakfast {",
      "  |                --------- field in this struct",
      "3 |         pub toast: String,",
      "4 |         seasonal_fruit: String,",
      "  |         ^^^^^^^^^^^^^^",
      "  |",
      "  = note: `#[warn(dead_code)]` (part of `#[warn(unused)]`) on by default",
      "warning: `restaurant` (lib) generated 1 warning",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.05s"
    ]
  ],
  "l710": [
    [
      "$ cargo build",
      "   Compiling restaurant v0.1.0 (<work>/restaurant)",
      "warning: unused variable: `order1`",
      " --> src/lib.rs:9:9",
      "  |",
      "9 |     let order1 = back_of_house::Appetizer::Soup;",
      "  |         ^^^^^^ help: if this is intentional, prefix it with an underscore: `_order1`",
      "  |",
      "  = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default",
      "warning: unused variable: `order2`",
      "  --> src/lib.rs:10:9",
      "   |",
      "10 |     let order2 = back_of_house::Appetizer::Salad;",
      "   |         ^^^^^^ help: if this is intentional, prefix it with an underscore: `_order2`",
      "warning: `restaurant` (lib) generated 2 warnings (run `cargo fix --lib -p restaurant` to apply 2 suggestions)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.02s"
    ]
  ]
} as const;
