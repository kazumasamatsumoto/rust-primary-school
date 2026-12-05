// scripts/logs.mjs が recorded/ep43 から作る。手で直さない。
export const LOGS = {
  "l1317": [
    [
      "$ cargo run -- to poem.txt",
      "   Compiling minigrep v0.1.0 (<work>/minigrep)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.18s",
      "     Running `target/debug/minigrep to poem.txt`",
      "Are you nobody, too?",
      "How dreary to be somebody!"
    ]
  ],
  "l1318": [
    [
      "$ cargo build",
      "   Compiling minigrep v0.1.0 (<work>/minigrep)",
      "error[E0308]: mismatched types",
      "  --> src/main.rs:10:32",
      "   |",
      "10 |     let config = Config::build(env::args()).unwrap_or_else(|err| {",
      "   |                  ------------- ^^^^^^^^^^^ expected `&[String]`, found `Args`",
      "   |                  |",
      "   |                  arguments to this function are incorrect",
      "   |",
      "   = note: expected reference `&[String]`",
      "                 found struct `Args`",
      "note: associated function defined here",
      "  --> src/main.rs:33:8",
      "   |",
      "33 |     fn build(args: &[String]) -> Result<Config, &'static str> {",
      "   |        ^^^^^ ---------------",
      "For more information about this error, try `rustc --explain E0308`.",
      "error: could not compile `minigrep` (bin \"minigrep\") due to 1 previous error"
    ]
  ],
  "l1319": [
    [
      "$ cargo build",
      "   Compiling minigrep v0.1.0 (<work>/minigrep)",
      "error[E0599]: no method named `len` found for type parameter `impl Iterator<Item = String>` in the current scope",
      "    --> src/main.rs:33:17",
      "     |",
      "  29 |         mut args: impl Iterator<Item = String>,",
      "     |                   ---------------------------- method `len` not found for this type parameter",
      "...",
      "  33 |         if args.len() < 3 {",
      "     |                 ^^^",
      "     |",
      "     = help: items from traits can only be used if the type parameter is bounded by the trait",
      "help: there is a method `le` with a similar name, but with different arguments",
      "    --> ~/.rustup/toolchains/stable-aarch64-apple-darwin/lib/rustlib/src/rust/library/core/src/iter/traits/iterator.rs:3983:5",
      "     |",
      "3983 | /     fn le<I>(self, other: I) -> bool",
      "3984 | |     where",
      "3985 | |         I: IntoIterator,",
      "3986 | |         Self::Item: PartialOrd<I::Item>,",
      "3987 | |         Self: Sized,",
      "     | |____________________^",
      "help: the following trait defines an item `len`, perhaps you need to restrict type parameter `impl Iterator<Item = String>` with it:",
      "     |",
      "  29 |         mut args: impl Iterator<Item = String> + ExactSizeIterator,",
      "     |                                                +++++++++++++++++++",
      "error[E0608]: cannot index into a value of type `impl Iterator<Item = String>`",
      "  --> src/main.rs:37:25",
      "   |",
      "37 |         let query = args[1].clone();",
      "   |                         ^^^",
      "error[E0608]: cannot index into a value of type `impl Iterator<Item = String>`",
      "  --> src/main.rs:38:29",
      "   |",
      "38 |         let file_path = args[2].clone();",
      "   |                             ^^^",
      "Some errors have detailed explanations: E0599, E0608.",
      "For more information about an error, try `rustc --explain E0599`.",
      "error: could not compile `minigrep` (bin \"minigrep\") due to 3 previous errors"
    ]
  ],
  "l1320": [
    [
      "$ cargo run -- to poem.txt",
      "   Compiling minigrep v0.1.0 (<work>/minigrep)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.17s",
      "     Running `target/debug/minigrep to poem.txt`",
      "Are you nobody, too?",
      "How dreary to be somebody!"
    ],
    [
      "$ cargo run",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.00s",
      "     Running `target/debug/minigrep`",
      "Problem parsing arguments: Didn't get a query string"
    ],
    [
      "$ cargo run -- to",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.00s",
      "     Running `target/debug/minigrep to`",
      "Problem parsing arguments: Didn't get a file path"
    ]
  ],
  "l1322": [
    [
      "$ cargo test",
      "   Compiling minigrep v0.1.0 (<work>/minigrep)",
      "    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.19s",
      "     Running unittests src/lib.rs (target/debug/build/minigrep/cd4cde0e1e810ead/out/minigrep-cd4cde0e1e810ead)",
      "running 2 tests",
      "test tests::case_insensitive ... ok",
      "test tests::case_sensitive ... ok",
      "test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s",
      "     Running unittests src/main.rs (target/debug/build/minigrep/77d17d5f5dd2ca0f/out/minigrep-77d17d5f5dd2ca0f)",
      "running 0 tests",
      "test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s",
      "   Doc-tests minigrep",
      "running 0 tests",
      "test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s"
    ],
    [
      "$ cargo run -- to poem.txt",
      "   Compiling minigrep v0.1.0 (<work>/minigrep)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.08s",
      "     Running `target/debug/minigrep to poem.txt`",
      "Are you nobody, too?",
      "How dreary to be somebody!"
    ]
  ]
} as const;
