// scripts/logs.mjs が recorded/ep69 から作る。手で直さない。
export const LOGS = {
  "color": [
    [
      "$ cargo run",
      "   Compiling patterns v0.1.0 (<work>/l03)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.11s",
      "     Running `target/debug/patterns`",
      "Using purple as the background color"
    ]
  ],
  "coords": [
    [
      "$ cargo run",
      "   Compiling patterns v0.1.0 (<work>/l07)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.11s",
      "     Running `target/debug/patterns`",
      "Current location: (3, 5)"
    ]
  ],
  "forloop": [
    [
      "$ cargo run",
      "   Compiling patterns v0.1.0 (<work>/l05)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.12s",
      "     Running `target/debug/patterns`",
      "a is at index 0",
      "b is at index 1",
      "c is at index 2"
    ]
  ],
  "nomatch": [
    [
      "$ cargo run",
      "   Compiling patterns v0.1.0 (<work>/nomatch)",
      "error[E0004]: non-exhaustive patterns: `None` not covered",
      "   --> src/main.rs:4:11",
      "    |",
      "  4 |     match x {",
      "    |           ^ pattern `None` not covered",
      "    |",
      "note: `Option<i32>` defined here",
      "   --> ~/.rustup/toolchains/stable-aarch64-apple-darwin/lib/rustlib/src/rust/library/core/src/option.rs:598:1",
      "    |",
      "598 | pub enum Option<T> {",
      "    | ^^^^^^^^^^^^^^^^^^",
      "...",
      "602 |     None,",
      "    |     ---- not covered",
      "    = note: the matched value is of type `Option<i32>`",
      "help: ensure that all possible cases are being handled by adding a match arm with a wildcard pattern or an explicit pattern as shown",
      "    |",
      "  5 ~         Some(i) => println!(\"{i}\"),",
      "  6 ~         None => todo!(),",
      "    |",
      "For more information about this error, try `rustc --explain E0004`.",
      "error: could not compile `patterns` (bin \"patterns\") due to 1 previous error"
    ]
  ],
  "tuple": [
    [
      "$ cargo run",
      "   Compiling patterns v0.1.0 (<work>/l02)",
      "error[E0308]: mismatched types",
      " --> src/main.rs:3:9",
      "  |",
      "3 |     let (x, y) = (1, 2, 3);",
      "  |         ^^^^^^   --------- this expression has type `({integer}, {integer}, {integer})`",
      "  |         |",
      "  |         expected a tuple with 3 elements, found one with 2 elements",
      "  |",
      "  = note: expected tuple `({integer}, {integer}, {integer})`",
      "             found tuple `(_, _)`",
      "For more information about this error, try `rustc --explain E0308`.",
      "error: could not compile `patterns` (bin \"patterns\") due to 1 previous error"
    ]
  ],
  "whilelet": [
    [
      "$ cargo run",
      "   Compiling patterns v0.1.0 (<work>/l04)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.24s",
      "     Running `target/debug/patterns`",
      "1",
      "2",
      "3"
    ]
  ]
} as const;
