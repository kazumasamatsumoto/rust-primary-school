// scripts/logs.mjs が recorded/ep35 から作る。手で直さない。
export const LOGS = {
  "l1201": [
    [
      "$ cargo run",
      "   Compiling minigrep v0.1.0 (<work>/minigrep)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.38s",
      "     Running `target/debug/minigrep`",
      "[src/main.rs:5:5] args = [",
      "    \"target/debug/minigrep\",",
      "]"
    ],
    [
      "$ cargo run -- needle haystack",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.00s",
      "     Running `target/debug/minigrep needle haystack`",
      "[src/main.rs:5:5] args = [",
      "    \"target/debug/minigrep\",",
      "    \"needle\",",
      "    \"haystack\",",
      "]"
    ]
  ],
  "l1202": [
    [
      "$ cargo run -- test sample.txt",
      "   Compiling minigrep v0.1.0 (<work>/minigrep)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.08s",
      "     Running `target/debug/minigrep test sample.txt`",
      "Searching for test",
      "In file sample.txt"
    ]
  ],
  "new": [
    [
      "$ cargo new minigrep",
      "    Creating binary (application) `minigrep` package",
      "note: see more `Cargo.toml` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html"
    ]
  ],
  "noargs": [
    [
      "$ cargo run",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.00s",
      "     Running `target/debug/minigrep`",
      "thread 'main' (535733026) panicked at src/main.rs:6:22:",
      "index out of bounds: the len is 1 but the index is 1",
      "note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace"
    ]
  ]
} as const;
