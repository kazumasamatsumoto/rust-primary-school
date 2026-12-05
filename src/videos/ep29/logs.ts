// scripts/logs.mjs が recorded/ep29 から作る。手で直さない。
export const LOGS = {
  "dist": [
    [
      "$ cargo run",
      "   Compiling chapter10 v0.1.0 (<work>/chapter10)",
      "warning: method `x` is never used",
      " --> src/main.rs:7:8",
      "  |",
      "6 | impl<T> Point<T> {",
      "  | ---------------- method in this implementation",
      "7 |     fn x(&self) -> &T {",
      "  |        ^",
      "  |",
      "  = note: `#[warn(dead_code)]` (part of `#[warn(unused)]`) on by default",
      "warning: `chapter10` (bin \"chapter10\") generated 1 warning",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.05s",
      "     Running `target/debug/chapter10`",
      "distance = 5"
    ],
    [
      "$ cargo run",
      "   Compiling chapter10 v0.1.0 (<work>/chapter10)",
      "error[E0599]: no method named `distance_from_origin` found for struct `Point<{integer}>` in the current scope",
      "  --> src/main.rs:23:33",
      "   |",
      " 1 | struct Point<T> {",
      "   | --------------- method `distance_from_origin` not found for this struct",
      "...",
      "23 |     println!(\"distance = {}\", p.distance_from_origin());",
      "   |                                 ^^^^^^^^^^^^^^^^^^^^ method not found in `Point<{integer}>`",
      "   |",
      "   = note: the method was found for `Point<f32>`",
      "For more information about this error, try `rustc --explain E0599`.",
      "error: could not compile `chapter10` (bin \"chapter10\") due to 1 previous error"
    ]
  ],
  "fix": [
    [
      "$ cargo run",
      "   Compiling chapter10 v0.1.0 (<work>/chapter10)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.06s",
      "     Running `target/debug/chapter10`",
      "The largest number is 100",
      "The largest char is y"
    ]
  ],
  "l1004": [
    [
      "$ cargo run",
      "   Compiling chapter10 v0.1.0 (<work>/chapter10)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.37s",
      "     Running `target/debug/chapter10`",
      "The largest number is 100",
      "The largest char is y"
    ]
  ],
  "l1005": [
    [
      "$ cargo run",
      "   Compiling chapter10 v0.1.0 (<work>/chapter10)",
      "error[E0369]: binary operation `>` cannot be applied to type `&T`",
      " --> src/main.rs:5:17",
      "  |",
      "5 |         if item > largest {",
      "  |            ---- ^ ------- &T",
      "  |            |",
      "  |            &T",
      "  |",
      "help: consider restricting type parameter `T` with trait `PartialOrd`",
      "  |",
      "1 | fn largest<T: std::cmp::PartialOrd>(list: &[T]) -> &T {",
      "  |             ++++++++++++++++++++++",
      "For more information about this error, try `rustc --explain E0369`.",
      "error: could not compile `chapter10` (bin \"chapter10\") due to 1 previous error"
    ]
  ],
  "l1007": [
    [
      "$ cargo run",
      "   Compiling chapter10 v0.1.0 (<work>/chapter10)",
      "error[E0308]: mismatched types",
      " --> src/main.rs:7:38",
      "  |",
      "7 |     let wont_work = Point { x: 5, y: 4.0 };",
      "  |                                      ^^^ expected integer, found floating-point number",
      "For more information about this error, try `rustc --explain E0308`.",
      "error: could not compile `chapter10` (bin \"chapter10\") due to 1 previous error"
    ]
  ],
  "l1008": [
    [
      "$ cargo build",
      "   Compiling chapter10 v0.1.0 (<work>/chapter10)",
      "warning: unused variable: `both_integer`",
      " --> src/main.rs:7:9",
      "  |",
      "7 |     let both_integer = Point { x: 5, y: 10 };",
      "  |         ^^^^^^^^^^^^ help: if this is intentional, prefix it with an underscore: `_both_integer`",
      "  |",
      "  = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default",
      "warning: unused variable: `both_float`",
      " --> src/main.rs:8:9",
      "  |",
      "8 |     let both_float = Point { x: 1.0, y: 4.0 };",
      "  |         ^^^^^^^^^^ help: if this is intentional, prefix it with an underscore: `_both_float`",
      "warning: unused variable: `integer_and_float`",
      " --> src/main.rs:9:9",
      "  |",
      "9 |     let integer_and_float = Point { x: 5, y: 4.0 };",
      "  |         ^^^^^^^^^^^^^^^^^ help: if this is intentional, prefix it with an underscore: `_integer_and_float`",
      "warning: fields `x` and `y` are never read",
      " --> src/main.rs:2:5",
      "  |",
      "1 | struct Point<T, U> {",
      "  |        ----- fields in this struct",
      "2 |     x: T,",
      "  |     ^",
      "3 |     y: U,",
      "  |     ^",
      "  |",
      "  = note: `#[warn(dead_code)]` (part of `#[warn(unused)]`) on by default",
      "warning: `chapter10` (bin \"chapter10\") generated 4 warnings (run `cargo fix --bin \"chapter10\" -p chapter10` to apply 3 suggestions)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.06s"
    ]
  ],
  "l1009": [
    [
      "$ cargo run",
      "   Compiling chapter10 v0.1.0 (<work>/chapter10)",
      "warning: field `y` is never read",
      " --> src/main.rs:3:5",
      "  |",
      "1 | struct Point<T> {",
      "  |        ----- field in this struct",
      "2 |     x: T,",
      "3 |     y: T,",
      "  |     ^",
      "  |",
      "  = note: `#[warn(dead_code)]` (part of `#[warn(unused)]`) on by default",
      "warning: `chapter10` (bin \"chapter10\") generated 1 warning",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.06s",
      "     Running `target/debug/chapter10`",
      "p.x = 5"
    ]
  ],
  "l1011": [
    [
      "$ cargo run",
      "   Compiling chapter10 v0.1.0 (<work>/chapter10)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.07s",
      "     Running `target/debug/chapter10`",
      "p3.x = 5, p3.y = c"
    ]
  ]
} as const;
