// scripts/logs.mjs が recorded/ep04 から作る。手で直さない。
export const LOGS = {
  "adding_mut": [
    [
      "$ cargo run",
      "   Compiling variables v0.1.0 (<work>/variables)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.15s",
      "     Running `target/debug/variables`",
      "The value of x is: 5",
      "The value of x is: 6"
    ]
  ],
  "constant_run": [
    [
      "$ cargo run",
      "   Compiling variables v0.1.0 (<work>/variables)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.22s",
      "     Running `target/debug/variables`",
      "10800"
    ]
  ],
  "immutable_error": [
    [
      "$ cargo run",
      "   Compiling variables v0.1.0 (<work>/variables)",
      "error[E0384]: cannot assign twice to immutable variable `x`",
      " --> src/main.rs:4:5",
      "  |",
      "2 |     let x = 5;",
      "  |         - first assignment to `x`",
      "3 |     println!(\"The value of x is: {x}\");",
      "4 |     x = 6;",
      "  |     ^^^^^ cannot assign twice to immutable variable",
      "  |",
      "help: consider making this binding mutable",
      "  |",
      "2 |     let mut x = 5;",
      "  |         +++",
      "For more information about this error, try `rustc --explain E0384`.",
      "error: could not compile `variables` (bin \"variables\") due to 1 previous error"
    ]
  ],
  "mut_cant_change_types": [
    [
      "$ cargo run",
      "   Compiling variables v0.1.0 (<work>/variables)",
      "error[E0308]: mismatched types",
      " --> src/main.rs:4:14",
      "  |",
      "3 |     let mut spaces = \"   \";",
      "  |                      ----- expected due to this value",
      "4 |     spaces = spaces.len();",
      "  |              ^^^^^^^^^^^^ expected `&str`, found `usize`",
      "For more information about this error, try `rustc --explain E0308`.",
      "error: could not compile `variables` (bin \"variables\") due to 1 previous error"
    ]
  ],
  "shadowing": [
    [
      "$ cargo run",
      "   Compiling variables v0.1.0 (<work>/variables)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.24s",
      "     Running `target/debug/variables`",
      "The value of x in the inner scope is: 12",
      "The value of x is: 6"
    ]
  ],
  "spaces_run": [
    [
      "$ cargo run",
      "   Compiling variables v0.1.0 (<work>/variables)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.20s",
      "     Running `target/debug/variables`",
      "spaces: 3"
    ]
  ]
} as const;
