// scripts/logs.mjs が recorded/ep06 から作る。手で直さない。
export const LOGS = {
  "block_run": [
    [
      "$ cargo run",
      "   Compiling functions v0.1.0 (<work>/functions)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.07s",
      "     Running `target/debug/functions`",
      "The value of y is: 4"
    ]
  ],
  "five_run": [
    [
      "$ cargo run",
      "   Compiling functions v0.1.0 (<work>/functions)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.07s",
      "     Running `target/debug/functions`",
      "The value of x is: 5"
    ]
  ],
  "hello_run": [
    [
      "$ cargo run",
      "   Compiling functions v0.1.0 (<work>/functions)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.65s",
      "     Running `target/debug/functions`",
      "Hello, world!",
      "Another function."
    ]
  ],
  "let_let_build": [
    [
      "$ cargo run",
      "   Compiling functions v0.1.0 (<work>/functions)",
      "error: expected expression, found `let` statement",
      " --> src/main.rs:2:14",
      "  |",
      "2 |     let x = (let y = 6);",
      "  |              ^^^",
      "  |",
      "  = note: only supported directly in conditions of `if` and `while` expressions",
      "warning: unnecessary parentheses around assigned value",
      " --> src/main.rs:2:13",
      "  |",
      "2 |     let x = (let y = 6);",
      "  |             ^         ^",
      "  |",
      "  = note: `#[warn(unused_parens)]` (part of `#[warn(unused)]`) on by default",
      "help: remove these parentheses",
      "  |",
      "2 -     let x = (let y = 6);",
      "2 +     let x = let y = 6;",
      "  |",
      "warning: `functions` (bin \"functions\") generated 1 warning",
      "error: could not compile `functions` (bin \"functions\") due to 1 previous error; 1 warning emitted"
    ]
  ],
  "multi_run": [
    [
      "$ cargo run",
      "   Compiling functions v0.1.0 (<work>/functions)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.07s",
      "     Running `target/debug/functions`",
      "The measurement is: 5h"
    ]
  ],
  "param_run": [
    [
      "$ cargo run",
      "   Compiling functions v0.1.0 (<work>/functions)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.10s",
      "     Running `target/debug/functions`",
      "The value of x is: 5"
    ]
  ],
  "plus_one_run": [
    [
      "$ cargo run",
      "   Compiling functions v0.1.0 (<work>/functions)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.07s",
      "     Running `target/debug/functions`",
      "The value of x is: 6"
    ]
  ],
  "semicolon_build": [
    [
      "$ cargo run",
      "   Compiling functions v0.1.0 (<work>/functions)",
      "error[E0308]: mismatched types",
      " --> src/main.rs:7:24",
      "  |",
      "7 | fn plus_one(x: i32) -> i32 {",
      "  |    --------            ^^^ expected `i32`, found `()`",
      "  |    |",
      "  |    implicitly returns `()` as its body has no tail or `return` expression",
      "8 |     x + 1;",
      "  |          - help: remove this semicolon to return this value",
      "For more information about this error, try `rustc --explain E0308`.",
      "error: could not compile `functions` (bin \"functions\") due to 1 previous error"
    ]
  ]
} as const;
