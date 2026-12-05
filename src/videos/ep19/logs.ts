// scripts/logs.mjs が recorded/ep19 から作る。手で直さない。
export const LOGS = {
  "backyard": [
    [
      "$ cargo new backyard",
      "    Creating binary (application) `backyard` package",
      "note: see more `Cargo.toml` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html"
    ],
    [
      "$ find src | sort",
      "src",
      "src/garden",
      "src/garden.rs",
      "src/garden/vegetables.rs",
      "src/main.rs"
    ],
    [
      "$ cargo run",
      "   Compiling backyard v0.1.0 (<work>/backyard)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.13s",
      "     Running `target/debug/backyard`",
      "I'm growing Asparagus!"
    ]
  ],
  "private": [
    [
      "$ cargo run",
      "   Compiling backyard v0.1.0 (<work>/backyard)",
      "error[E0603]: struct `Asparagus` is private",
      " --> src/main.rs:1:32",
      "  |",
      "1 | use crate::garden::vegetables::Asparagus;",
      "  |                                ^^^^^^^^^ private struct",
      "  |",
      "note: the struct `Asparagus` is defined here",
      " --> src/garden/vegetables.rs:2:1",
      "  |",
      "2 | struct Asparagus {}",
      "  | ^^^^^^^^^^^^^^^^",
      "For more information about this error, try `rustc --explain E0603`.",
      "error: could not compile `backyard` (bin \"backyard\") due to 1 previous error"
    ]
  ],
  "restaurant": [
    [
      "$ cargo new restaurant --lib",
      "    Creating library `restaurant` package",
      "note: see more `Cargo.toml` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html"
    ],
    [
      "$ cargo build",
      "   Compiling restaurant v0.1.0 (<work>/restaurant)",
      "warning: function `add_to_waitlist` is never used",
      " --> src/lib.rs:3:12",
      "  |",
      "3 |         fn add_to_waitlist() {}",
      "  |            ^^^^^^^^^^^^^^^",
      "  |",
      "  = note: `#[warn(dead_code)]` (part of `#[warn(unused)]`) on by default",
      "warning: function `seat_at_table` is never used",
      " --> src/lib.rs:5:12",
      "  |",
      "5 |         fn seat_at_table() {}",
      "  |            ^^^^^^^^^^^^^",
      "warning: function `take_order` is never used",
      " --> src/lib.rs:9:12",
      "  |",
      "9 |         fn take_order() {}",
      "  |            ^^^^^^^^^^",
      "warning: function `serve_order` is never used",
      "  --> src/lib.rs:11:12",
      "   |",
      "11 |         fn serve_order() {}",
      "   |            ^^^^^^^^^^^",
      "warning: function `take_payment` is never used",
      "  --> src/lib.rs:13:12",
      "   |",
      "13 |         fn take_payment() {}",
      "   |            ^^^^^^^^^^^^",
      "warning: `restaurant` (lib) generated 5 warnings",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.07s"
    ]
  ]
} as const;
