// scripts/logs.mjs が recorded/ep05 から作る。手で直さない。
export const LOGS = {
  "invalid_index_run": [
    [
      "$ cargo run",
      "   Compiling arrays v0.1.0 (<work>/arrays)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.31s",
      "     Running `target/debug/arrays`",
      "Please enter an array index.",
      "10",
      "thread 'main' (496229389) panicked at src/main.rs:19:19:",
      "index out of bounds: the len is 5 but the index is 10",
      "note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace"
    ],
    [
      "$ cargo run",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.00s",
      "     Running `target/debug/arrays`",
      "Please enter an array index.",
      "2",
      "The value of the element at index 2 is: 3"
    ]
  ],
  "no_type_annotations": [
    [
      "$ cargo build",
      "   Compiling no_type_annotations v0.1.0 (<work>/no_type_annotations)",
      "error[E0284]: type annotations needed",
      "    --> src/main.rs:2:9",
      "     |",
      "   2 |     let guess = \"42\".parse().expect(\"Not a number!\");",
      "     |         ^^^^^        ----- type must be known at this point",
      "     |",
      "     = note: cannot satisfy `<_ as FromStr>::Err == _`",
      "     = note: the type must also implement `FromStr`",
      "note: required by a bound in `core::str::<impl str>::parse`",
      "    --> ~/.rustup/toolchains/stable-aarch64-apple-darwin/lib/rustlib/src/rust/library/core/src/str/mod.rs:2776:21",
      "     |",
      " 131 | impl str {",
      "...",
      "2776 |     pub fn parse<F: FromStr>(&self) -> Result<F, F::Err> {",
      "     |                     ^^^^^^^ required by this bound in `core::str::<impl str>::parse`",
      "help: consider giving `guess` an explicit type",
      "     |",
      "   2 |     let guess: /* Type */ = \"42\".parse().expect(\"Not a number!\");",
      "     |              ++++++++++++",
      "For more information about this error, try `rustc --explain E0284`.",
      "error: could not compile `no_type_annotations` (bin \"no_type_annotations\") due to 1 previous error"
    ]
  ],
  "numeric_run": [
    [
      "$ cargo run",
      "   Compiling numeric-operations v0.1.0 (<work>/numeric-operations)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.27s",
      "     Running `target/debug/numeric-operations`",
      "15 91.2 120 1.7608695652173911 -1 3"
    ]
  ],
  "tuples_run": [
    [
      "$ cargo run",
      "   Compiling tuples v0.1.0 (<work>/tuples)",
      "warning: unused variable: `x`",
      " --> src/main.rs:4:10",
      "  |",
      "4 |     let (x, y, z) = tup;",
      "  |          ^ help: if this is intentional, prefix it with an underscore: `_x`",
      "  |",
      "  = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default",
      "warning: unused variable: `z`",
      " --> src/main.rs:4:16",
      "  |",
      "4 |     let (x, y, z) = tup;",
      "  |                ^ help: if this is intentional, prefix it with an underscore: `_z`",
      "warning: `tuples` (bin \"tuples\") generated 2 warnings (run `cargo fix --bin \"tuples\" -p tuples` to apply 2 suggestions)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.63s",
      "     Running `target/debug/tuples`",
      "The value of y is: 6.4"
    ]
  ]
} as const;
