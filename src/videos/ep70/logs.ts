// scripts/logs.mjs が recorded/ep70 から作る。手で直さない。
export const LOGS = {
  "forsome": [
    [
      "$ cargo run",
      "   Compiling patterns v0.1.0 (<work>/forsome)",
      "error[E0005]: refutable pattern in `for` loop binding",
      " --> src/main.rs:4:9",
      "  |",
      "4 |     for Some(x) in v {",
      "  |         ^^^^^^^ pattern `None` not covered",
      "  |",
      "  = note: the matched value is of type `Option<i32>`",
      "For more information about this error, try `rustc --explain E0005`.",
      "error: could not compile `patterns` (bin \"patterns\") due to 1 previous error"
    ]
  ],
  "iflet": [
    [
      "$ cargo run",
      "   Compiling patterns v0.1.0 (<work>/iflet)",
      "warning: irrefutable `if let` pattern",
      " --> src/main.rs:2:8",
      "  |",
      "2 |     if let x = 5 {",
      "  |        ^^^^^^^^^",
      "  |",
      "  = note: this pattern will always match, so the `if let` is useless",
      "  = help: consider replacing the `if let` with a `let`",
      "  = note: `#[warn(irrefutable_let_patterns)]` on by default",
      "warning: `patterns` (bin \"patterns\") generated 1 warning",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.12s",
      "     Running `target/debug/patterns`",
      "5"
    ]
  ],
  "lastarm": [
    [
      "$ cargo run",
      "   Compiling patterns v0.1.0 (<work>/lastarm)",
      "warning: unreachable pattern",
      " --> src/main.rs:6:9",
      "  |",
      "5 |         x => println!(\"{x:?}\"),",
      "  |         - matches any value",
      "6 |         None => println!(\"none\"),",
      "  |         ^^^^ no value can reach this",
      "  |",
      "  = note: `#[warn(unreachable_patterns)]` (part of `#[warn(unused)]`) on by default",
      "warning: `patterns` (bin \"patterns\") generated 1 warning",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.12s",
      "     Running `target/debug/patterns`",
      "Some(5)"
    ]
  ],
  "letelse": [
    [
      "$ cargo run",
      "   Compiling patterns v0.1.0 (<work>/letelse)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.12s",
      "     Running `target/debug/patterns`",
      "x = 3",
      "no value"
    ]
  ],
  "letsome": [
    [
      "$ cargo run",
      "   Compiling patterns v0.1.0 (<work>/l08)",
      "error[E0005]: refutable pattern in local binding",
      " --> src/main.rs:4:9",
      "  |",
      "4 |     let Some(x) = some_option_value;",
      "  |         ^^^^^^^ pattern `None` not covered",
      "  |",
      "  = note: `let` bindings require an \"irrefutable pattern\", like a `struct` or an `enum` with only one variant",
      "  = note: for more information, visit https://doc.rust-lang.org/book/ch19-02-refutability.html",
      "  = note: the matched value is of type `Option<i32>`",
      "help: you might want to use `let...else` to handle the variant that isn't matched",
      "  |",
      "4 |     let Some(x) = some_option_value else { todo!() };",
      "  |                                     ++++++++++++++++",
      "For more information about this error, try `rustc --explain E0005`.",
      "error: could not compile `patterns` (bin \"patterns\") due to 1 previous error"
    ]
  ],
  "letx": [
    [
      "$ cargo run",
      "   Compiling patterns v0.1.0 (<work>/l10)",
      "warning: unreachable `else` clause",
      " --> src/main.rs:3:15",
      "  |",
      "3 |     let x = 5 else {",
      "  |     --------- ^^^^",
      "  |     |",
      "  |     assigning to binding pattern will always succeed",
      "  |",
      "  = note: this pattern always matches, so the else clause is unreachable",
      "  = note: `#[warn(irrefutable_let_patterns)]` on by default",
      "warning: unused variable: `x`",
      " --> src/main.rs:3:9",
      "  |",
      "3 |     let x = 5 else {",
      "  |         ^ help: if this is intentional, prefix it with an underscore: `_x`",
      "  |",
      "  = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default",
      "warning: `patterns` (bin \"patterns\") generated 2 warnings (run `cargo fix --bin \"patterns\" -p patterns` to apply 1 suggestion)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.11s",
      "     Running `target/debug/patterns`"
    ]
  ],
  "onearm": [
    [
      "$ cargo run",
      "   Compiling patterns v0.1.0 (<work>/onearm)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.11s",
      "     Running `target/debug/patterns`",
      "5"
    ]
  ],
  "param": [
    [
      "$ cargo run",
      "   Compiling patterns v0.1.0 (<work>/param)",
      "error[E0005]: refutable pattern in function argument",
      " --> src/main.rs:1:16",
      "  |",
      "1 | fn print_value(Some(x): Option<i32>) {",
      "  |                ^^^^^^^ pattern `None` not covered",
      "  |",
      "  = note: the matched value is of type `Option<i32>`",
      "For more information about this error, try `rustc --explain E0005`.",
      "error: could not compile `patterns` (bin \"patterns\") due to 1 previous error"
    ]
  ]
} as const;
