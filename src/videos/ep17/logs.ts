// scripts/logs.mjs が recorded/ep17 から作る。手で直さない。
export const LOGS = {
  "iflet_run": [
    [
      "$ cargo run",
      "   Compiling enums v0.1.0 (<work>/enums)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.17s",
      "     Running `target/debug/enums`",
      "The maximum is configured to be 3"
    ]
  ],
  "letelse_run": [
    [
      "$ cargo run",
      "   Compiling enums v0.1.0 (<work>/enums)",
      "warning: variant `Alabama` is never constructed",
      " --> src/main.rs:3:5",
      "  |",
      "2 | enum UsState {",
      "  |      ------- variant in this enum",
      "3 |     Alabama,",
      "  |     ^^^^^^^",
      "  |",
      "  = note: `UsState` has a derived impl for the trait `Debug`, but this is intentionally ignored during dead code analysis",
      "  = note: `#[warn(dead_code)]` (part of `#[warn(unused)]`) on by default",
      "warning: variants `Penny`, `Nickel`, and `Dime` are never constructed",
      "  --> src/main.rs:19:5",
      "   |",
      "18 | enum Coin {",
      "   |      ---- variants in this enum",
      "19 |     Penny,",
      "   |     ^^^^^",
      "20 |     Nickel,",
      "   |     ^^^^^^",
      "21 |     Dime,",
      "   |     ^^^^",
      "warning: `enums` (bin \"enums\") generated 2 warnings",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.19s",
      "     Running `target/debug/enums`",
      "Alaska is relatively new."
    ]
  ],
  "match_run": [
    [
      "$ cargo run",
      "   Compiling enums v0.1.0 (<work>/enums)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.17s",
      "     Running `target/debug/enums`",
      "The maximum is configured to be 3"
    ]
  ]
} as const;
