// scripts/logs.mjs が recorded/ep44 から作る。手で直さない。
export const LOGS = {
  "l1219": [
    [
      "$ cargo test",
      "   Compiling minigrep v0.1.0 (<work>/minigrep)",
      "    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.18s",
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
      "$ cargo run -- the poem.txt",
      "   Compiling minigrep v0.1.0 (<work>/minigrep)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.08s",
      "     Running `target/debug/minigrep the poem.txt`",
      "Then there's a pair of us - don't tell!",
      "To tell your name the livelong day"
    ]
  ],
  "l1322": [
    [
      "$ cargo test",
      "   Compiling minigrep v0.1.0 (<work>/minigrep)",
      "    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.18s",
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
      "$ cargo run -- the poem.txt",
      "   Compiling minigrep v0.1.0 (<work>/minigrep)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.08s",
      "     Running `target/debug/minigrep the poem.txt`",
      "Then there's a pair of us - don't tell!",
      "To tell your name the livelong day"
    ]
  ]
} as const;
