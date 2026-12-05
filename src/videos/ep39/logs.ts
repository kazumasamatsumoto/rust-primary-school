// scripts/logs.mjs が recorded/ep39 から作る。手で直さない。
export const LOGS = {
  "l1220": [
    [
      "$ cargo test",
      "   Compiling minigrep v0.1.0 (<work>/minigrep)",
      "error[E0425]: cannot find function `search_case_insensitive` in this scope",
      "  --> src/lib.rs:41:13",
      "   |",
      "41 |             search_case_insensitive(query, contents)",
      "   |             ^^^^^^^^^^^^^^^^^^^^^^^ not found in this scope",
      "For more information about this error, try `rustc --explain E0425`.",
      "error: could not compile `minigrep` (lib test) due to 1 previous error",
      "warning: build failed, waiting for other jobs to finish..."
    ]
  ],
  "l1221": [
    [
      "$ cargo test",
      "   Compiling minigrep v0.1.0 (<work>/minigrep)",
      "    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.18s",
      "     Running unittests src/lib.rs (target/debug/build/minigrep/cd4cde0e1e810ead/out/minigrep-cd4cde0e1e810ead)",
      "running 2 tests",
      "test tests::case_sensitive ... ok",
      "test tests::case_insensitive ... ok",
      "test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s",
      "     Running unittests src/main.rs (target/debug/build/minigrep/77d17d5f5dd2ca0f/out/minigrep-77d17d5f5dd2ca0f)",
      "running 0 tests",
      "test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s",
      "   Doc-tests minigrep",
      "running 0 tests",
      "test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s"
    ]
  ],
  "l1222": [
    [
      "$ cargo build",
      "   Compiling minigrep v0.1.0 (<work>/minigrep)",
      "error[E0063]: missing field `ignore_case` in initializer of `Config`",
      "  --> src/main.rs:44:12",
      "   |",
      "44 |         Ok(Config { query, file_path })",
      "   |            ^^^^^^ missing `ignore_case`",
      "For more information about this error, try `rustc --explain E0063`.",
      "error: could not compile `minigrep` (bin \"minigrep\") due to 1 previous error"
    ]
  ],
  "l1223": [
    [
      "$ cargo run -- to poem.txt",
      "   Compiling minigrep v0.1.0 (<work>/minigrep)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.18s",
      "     Running `target/debug/minigrep to poem.txt`",
      "Are you nobody, too?",
      "How dreary to be somebody!"
    ],
    [
      "$ IGNORE_CASE=1 cargo run -- to poem.txt",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.00s",
      "     Running `target/debug/minigrep to poem.txt`",
      "Are you nobody, too?",
      "How dreary to be somebody!",
      "To tell your name the livelong day",
      "To an admiring bog!"
    ],
    [
      "$ IGNORE_CASE=0 cargo run -- to poem.txt",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.00s",
      "     Running `target/debug/minigrep to poem.txt`",
      "Are you nobody, too?",
      "How dreary to be somebody!",
      "To tell your name the livelong day",
      "To an admiring bog!"
    ]
  ]
} as const;
