// scripts/logs.mjs が recorded/ep52 から作る。手で直さない。
export const LOGS = {
  "created": [
    [
      "$ cargo run",
      "   Compiling drop-example v0.1.0 (<work>/drop-example)",
      "warning: unused variable: `c`",
      "  --> src/main.rs:12:9",
      "   |",
      "12 |     let c = CustomSmartPointer {",
      "   |         ^ help: if this is intentional, prefix it with an underscore: `_c`",
      "   |",
      "   = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default",
      "warning: unused variable: `d`",
      "  --> src/main.rs:15:9",
      "   |",
      "15 |     let d = CustomSmartPointer {",
      "   |         ^ help: if this is intentional, prefix it with an underscore: `_d`",
      "warning: `drop-example` (bin \"drop-example\") generated 2 warnings (run `cargo fix --bin \"drop-example\" -p drop-example` to apply 2 suggestions)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.62s",
      "     Running `target/debug/drop-example`",
      "CustomSmartPointers created",
      "Dropping CustomSmartPointer with data `other stuff`!",
      "Dropping CustomSmartPointer with data `my stuff`!"
    ]
  ],
  "early": [
    [
      "$ cargo run",
      "   Compiling drop-example v0.1.0 (<work>/drop-example)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.07s",
      "     Running `target/debug/drop-example`",
      "CustomSmartPointer created",
      "Dropping CustomSmartPointer with data `some data`!",
      "CustomSmartPointer dropped before the end of main"
    ]
  ],
  "manual": [
    [
      "$ cargo run",
      "   Compiling drop-example v0.1.0 (<work>/drop-example)",
      "error[E0040]: explicit use of destructor method",
      "  --> src/main.rs:17:7",
      "   |",
      "17 |     c.drop();",
      "   |       ^^^^ explicit destructor calls not allowed",
      "   |",
      "help: consider using `drop` function",
      "   |",
      "17 -     c.drop();",
      "17 +     drop(c);",
      "   |",
      "For more information about this error, try `rustc --explain E0040`.",
      "error: could not compile `drop-example` (bin \"drop-example\") due to 1 previous error"
    ]
  ]
} as const;
