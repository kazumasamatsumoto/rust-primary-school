// scripts/logs.mjs が recorded/ep07 から作る。手で直さない。
export const LOGS = {
  "above_run": [
    [
      "$ cargo run",
      "   Compiling comments v0.1.0 (<work>/comments)",
      "warning: unused variable: `lucky_number`",
      " --> src/main.rs:3:9",
      "  |",
      "3 |     let lucky_number = 7;",
      "  |         ^^^^^^^^^^^^ help: if this is intentional, prefix it with an underscore: `_lucky_number`",
      "  |",
      "  = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default",
      "warning: `comments` (bin \"comments\") generated 1 warning (run `cargo fix --bin \"comments\" -p comments` to apply 1 suggestion)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.07s",
      "     Running `target/debug/comments`"
    ]
  ],
  "block_run": [
    [
      "$ cargo run",
      "   Compiling comments v0.1.0 (<work>/comments)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.07s",
      "     Running `target/debug/comments`",
      "block"
    ]
  ],
  "eol_run": [
    [
      "$ cargo run",
      "   Compiling comments v0.1.0 (<work>/comments)",
      "warning: unused variable: `lucky_number`",
      " --> src/main.rs:2:9",
      "  |",
      "2 |     let lucky_number = 7; // I'm feeling lucky today",
      "  |         ^^^^^^^^^^^^ help: if this is intentional, prefix it with an underscore: `_lucky_number`",
      "  |",
      "  = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default",
      "warning: `comments` (bin \"comments\") generated 1 warning (run `cargo fix --bin \"comments\" -p comments` to apply 1 suggestion)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.58s",
      "     Running `target/debug/comments`"
    ]
  ],
  "forget_build": [
    [
      "$ cargo run",
      "   Compiling comments v0.1.0 (<work>/comments)",
      "error: expected one of `!`, `.`, `::`, `;`, `?`, `{`, `}`, or an operator, found `lines`",
      " --> src/main.rs:3:14",
      "  |",
      "3 |     multiple lines of comments to do it! Whew! Hopefully, this comment will",
      "  |              ^^^^^ expected one of 8 possible tokens",
      "error: could not compile `comments` (bin \"comments\") due to 1 previous error"
    ]
  ],
  "ignored_run": [
    [
      "$ cargo run",
      "   Compiling comments v0.1.0 (<work>/comments)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.09s",
      "     Running `target/debug/comments`",
      "one",
      "// four"
    ]
  ]
} as const;
