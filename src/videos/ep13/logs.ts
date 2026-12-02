// scripts/logs.mjs が recorded/ep13 から作る。手で直さない。
export const LOGS = {
  "dbg_run": [
    [
      "$ cargo run",
      "   Compiling rectangles v0.1.0 (<work>/rectangles)",
      "warning: fields `width` and `height` are never read",
      " --> src/main.rs:3:5",
      "  |",
      "2 | struct Rectangle {",
      "  |        --------- fields in this struct",
      "3 |     width: u32,",
      "  |     ^^^^^",
      "4 |     height: u32,",
      "  |     ^^^^^^",
      "  |",
      "  = note: `Rectangle` has a derived impl for the trait `Debug`, but this is intentionally ignored during dead code analysis",
      "  = note: `#[warn(dead_code)]` (part of `#[warn(unused)]`) on by default",
      "warning: `rectangles` (bin \"rectangles\") generated 1 warning",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.07s",
      "     Running `target/debug/rectangles`",
      "[src/main.rs:10:16] 30 * scale = 60",
      "[src/main.rs:14:5] &rect1 = Rectangle {",
      "    width: 60,",
      "    height: 50,",
      "}"
    ]
  ],
  "debug_error": [
    [
      "$ cargo run",
      "   Compiling rectangles v0.1.0 (<work>/rectangles)",
      "error[E0277]: `Rectangle` doesn't implement `Debug`",
      "  --> src/main.rs:12:31",
      "   |",
      "12 |     println!(\"rect1 is {:?}\", rect1);",
      "   |                        ----   ^^^^^ `Rectangle` cannot be formatted using `{:?}` because it doesn't implement `Debug`",
      "   |                        |",
      "   |                        required by this formatting parameter",
      "   |",
      "   = help: the trait `Debug` is not implemented for `Rectangle`",
      "help: consider annotating `Rectangle` with `#[derive(Debug)]`",
      "   |",
      " 1 + #[derive(Debug)]",
      " 2 | struct Rectangle {",
      "   |",
      "For more information about this error, try `rustc --explain E0277`.",
      "error: could not compile `rectangles` (bin \"rectangles\") due to 1 previous error"
    ]
  ],
  "derive_run": [
    [
      "$ cargo run",
      "   Compiling rectangles v0.1.0 (<work>/rectangles)",
      "warning: fields `width` and `height` are never read",
      " --> src/main.rs:3:5",
      "  |",
      "2 | struct Rectangle {",
      "  |        --------- fields in this struct",
      "3 |     width: u32,",
      "  |     ^^^^^",
      "4 |     height: u32,",
      "  |     ^^^^^^",
      "  |",
      "  = note: `Rectangle` has a derived impl for the trait `Debug`, but this is intentionally ignored during dead code analysis",
      "  = note: `#[warn(dead_code)]` (part of `#[warn(unused)]`) on by default",
      "warning: `rectangles` (bin \"rectangles\") generated 1 warning",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.07s",
      "     Running `target/debug/rectangles`",
      "rect1 is Rectangle { width: 30, height: 50 }"
    ]
  ],
  "display_error": [
    [
      "$ cargo run",
      "   Compiling rectangles v0.1.0 (<work>/rectangles)",
      "error[E0277]: `Rectangle` doesn't implement `std::fmt::Display`",
      "  --> src/main.rs:12:24",
      "   |",
      "12 |     println!(\"rect1 is {rect1}\");",
      "   |                        ^^^^^^^ `Rectangle` cannot be formatted with the default formatter",
      "   |",
      "help: the trait `std::fmt::Display` is not implemented for `Rectangle`",
      "  --> src/main.rs:1:1",
      "   |",
      " 1 | struct Rectangle {",
      "   | ^^^^^^^^^^^^^^^^",
      "   = note: in format strings you may be able to use `{:?}` (or `{:#?}` for pretty-print) instead",
      "For more information about this error, try `rustc --explain E0277`.",
      "error: could not compile `rectangles` (bin \"rectangles\") due to 1 previous error"
    ]
  ],
  "pretty_run": [
    [
      "$ cargo run",
      "   Compiling rectangles v0.1.0 (<work>/rectangles)",
      "warning: fields `width` and `height` are never read",
      " --> src/main.rs:3:5",
      "  |",
      "2 | struct Rectangle {",
      "  |        --------- fields in this struct",
      "3 |     width: u32,",
      "  |     ^^^^^",
      "4 |     height: u32,",
      "  |     ^^^^^^",
      "  |",
      "  = note: `Rectangle` has a derived impl for the trait `Debug`, but this is intentionally ignored during dead code analysis",
      "  = note: `#[warn(dead_code)]` (part of `#[warn(unused)]`) on by default",
      "warning: `rectangles` (bin \"rectangles\") generated 1 warning",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.07s",
      "     Running `target/debug/rectangles`",
      "rect1 is Rectangle {",
      "    width: 30,",
      "    height: 50,",
      "}"
    ]
  ],
  "separate_run": [
    [
      "$ cargo run",
      "   Compiling rectangles v0.1.0 (<work>/rectangles)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.57s",
      "     Running `target/debug/rectangles`",
      "The area of the rectangle is 1500 square pixels."
    ]
  ],
  "struct_run": [
    [
      "$ cargo run",
      "   Compiling rectangles v0.1.0 (<work>/rectangles)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.07s",
      "     Running `target/debug/rectangles`",
      "The area of the rectangle is 1500 square pixels."
    ]
  ],
  "tuple_run": [
    [
      "$ cargo run",
      "   Compiling rectangles v0.1.0 (<work>/rectangles)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.09s",
      "     Running `target/debug/rectangles`",
      "The area of the rectangle is 1500 square pixels."
    ]
  ]
} as const;
