// scripts/logs.mjs が recorded/ep38 から作る。手で直さない。
export const LOGS = {
  "l1215": [
    [
      "$ cargo test",
      "   Compiling minigrep v0.1.0 (<work>/minigrep)",
      "warning: unused variable: `query`",
      " --> src/lib.rs:1:19",
      "  |",
      "1 | pub fn search<'a>(query: &str, contents: &'a str) -> Vec<&'a str> {",
      "  |                   ^^^^^ help: if this is intentional, prefix it with an underscore: `_query`",
      "  |",
      "  = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default",
      "warning: unused variable: `contents`",
      " --> src/lib.rs:1:32",
      "  |",
      "1 | pub fn search<'a>(query: &str, contents: &'a str) -> Vec<&'a str> {",
      "  |                                ^^^^^^^^ help: if this is intentional, prefix it with an underscore: `_contents`",
      "warning: `minigrep` (lib) generated 2 warnings (run `cargo fix --lib -p minigrep` to apply 2 suggestions)",
      "warning: `minigrep` (lib test) generated 2 warnings (2 duplicates)",
      "    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.65s",
      "     Running unittests src/lib.rs (target/debug/build/minigrep/cd4cde0e1e810ead/out/minigrep-cd4cde0e1e810ead)",
      "running 1 test",
      "test tests::one_result ... FAILED",
      "failures:",
      "---- tests::one_result stdout ----",
      "thread 'tests::one_result' (537080554) panicked at src/lib.rs:2:5:",
      "not implemented",
      "note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace",
      "failures:",
      "    tests::one_result",
      "test result: FAILED. 0 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s",
      "error: test failed, to rerun pass `--lib`"
    ]
  ],
  "l1216": [
    [
      "$ cargo test",
      "   Compiling minigrep v0.1.0 (<work>/minigrep)",
      "warning: unused variable: `query`",
      " --> src/lib.rs:2:19",
      "  |",
      "2 | pub fn search<'a>(query: &str, contents: &'a str) -> Vec<&'a str> {",
      "  |                   ^^^^^ help: if this is intentional, prefix it with an underscore: `_query`",
      "  |",
      "  = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default",
      "warning: unused variable: `contents`",
      " --> src/lib.rs:2:32",
      "  |",
      "2 | pub fn search<'a>(query: &str, contents: &'a str) -> Vec<&'a str> {",
      "  |                                ^^^^^^^^ help: if this is intentional, prefix it with an underscore: `_contents`",
      "warning: `minigrep` (lib) generated 2 warnings (run `cargo fix --lib -p minigrep` to apply 2 suggestions)",
      "warning: `minigrep` (lib test) generated 2 warnings (2 duplicates)",
      "    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.14s",
      "     Running unittests src/lib.rs (target/debug/build/minigrep/cd4cde0e1e810ead/out/minigrep-cd4cde0e1e810ead)",
      "running 1 test",
      "test tests::one_result ... FAILED",
      "failures:",
      "---- tests::one_result stdout ----",
      "thread 'tests::one_result' (537080796) panicked at src/lib.rs:19:9:",
      "assertion `left == right` failed",
      "  left: [\"safe, fast, productive.\"]",
      " right: []",
      "note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace",
      "failures:",
      "    tests::one_result",
      "test result: FAILED. 0 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s",
      "error: test failed, to rerun pass `--lib`"
    ]
  ],
  "l1217": [
    [
      "$ cargo build",
      "   Compiling minigrep v0.1.0 (<work>/minigrep)",
      "error[E0308]: mismatched types",
      " --> src/lib.rs:3:5",
      "  |",
      "2 |   pub fn search<'a>(query: &str, contents: &'a str) -> Vec<&'a str> {",
      "  |                                                        ------------ expected `Vec<&'a str>` because of return type",
      "3 | /     for line in contents.lines() {",
      "4 | |         // do something with line",
      "5 | |     }",
      "  | |_____^ expected `Vec<&str>`, found `()`",
      "  |",
      "  = note: expected struct `Vec<&'a str>`",
      "          found unit type `()`",
      "  = note: `for` loops evaluate to unit type `()`",
      "help: consider returning a value here",
      "  |",
      "5 ~     }",
      "6 +     /* `Vec<&'a str>` value */",
      "  |",
      "For more information about this error, try `rustc --explain E0308`.",
      "error: could not compile `minigrep` (lib) due to 1 previous error"
    ]
  ],
  "l1219": [
    [
      "$ cargo test",
      "   Compiling minigrep v0.1.0 (<work>/minigrep)",
      "    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.19s",
      "     Running unittests src/lib.rs (target/debug/build/minigrep/cd4cde0e1e810ead/out/minigrep-cd4cde0e1e810ead)",
      "running 1 test",
      "test tests::one_result ... ok",
      "test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s",
      "     Running unittests src/main.rs (target/debug/build/minigrep/77d17d5f5dd2ca0f/out/minigrep-77d17d5f5dd2ca0f)",
      "running 0 tests",
      "test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s",
      "   Doc-tests minigrep",
      "running 0 tests",
      "test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s"
    ],
    [
      "$ cargo run -- frog poem.txt",
      "   Compiling minigrep v0.1.0 (<work>/minigrep)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.09s",
      "     Running `target/debug/minigrep frog poem.txt`",
      "How public, like a frog"
    ],
    [
      "$ cargo run -- body poem.txt",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.00s",
      "     Running `target/debug/minigrep body poem.txt`",
      "I'm nobody! Who are you?",
      "Are you nobody, too?",
      "How dreary to be somebody!"
    ],
    [
      "$ cargo run -- monomorphization poem.txt",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.00s",
      "     Running `target/debug/minigrep monomorphization poem.txt`"
    ]
  ],
  "ol02": [
    [
      "$ cargo build",
      "   Compiling minigrep v0.1.0 (<work>/minigrep)",
      "error[E0106]: missing lifetime specifier",
      " --> src/lib.rs:1:51",
      "  |",
      "1 | pub fn search(query: &str, contents: &str) -> Vec<&str> {",
      "  |                      ----            ----         ^ expected named lifetime parameter",
      "  |",
      "  = help: this function's return type contains a borrowed value, but the signature does not say whether it is borrowed from `query` or `contents`",
      "help: consider introducing a named lifetime parameter",
      "  |",
      "1 | pub fn search<'a>(query: &'a str, contents: &'a str) -> Vec<&'a str> {",
      "  |              ++++         ++                 ++              ++",
      "For more information about this error, try `rustc --explain E0106`.",
      "error: could not compile `minigrep` (lib) due to 1 previous error"
    ]
  ]
} as const;
