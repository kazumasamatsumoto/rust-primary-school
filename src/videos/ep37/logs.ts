// scripts/logs.mjs が recorded/ep37 から作る。手で直さない。
export const LOGS = {
  "l1207": [
    [
      "$ cargo run",
      "   Compiling minigrep v0.1.0 (<work>/minigrep)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.41s",
      "     Running `target/debug/minigrep`",
      "thread 'main' (535859882) panicked at src/main.rs:34:21:",
      "index out of bounds: the len is 1 but the index is 1",
      "note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace"
    ]
  ],
  "l1208": [
    [
      "$ cargo run",
      "   Compiling minigrep v0.1.0 (<work>/minigrep)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.12s",
      "     Running `target/debug/minigrep`",
      "thread 'main' (535861390) panicked at src/main.rs:28:13:",
      "not enough arguments",
      "note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace"
    ],
    [
      "$ echo $?",
      "101"
    ]
  ],
  "l1210": [
    [
      "$ cargo run",
      "   Compiling minigrep v0.1.0 (<work>/minigrep)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.12s",
      "     Running `target/debug/minigrep`",
      "Problem parsing arguments: not enough arguments"
    ],
    [
      "$ echo $?",
      "1"
    ]
  ],
  "l1212": [
    [
      "$ cargo run -- the poem.txt",
      "   Compiling minigrep v0.1.0 (<work>/minigrep)",
      "warning: unused `Result` that must be used",
      "  --> src/main.rs:22:5",
      "   |",
      "22 |     run(config);",
      "   |     ^^^^^^^^^^^",
      "   |",
      "   = note: this `Result` may be an `Err` variant, which should be handled",
      "   = note: `#[warn(unused_must_use)]` (part of `#[warn(unused)]`) on by default",
      "help: use `let _ = ...` to ignore the resulting value",
      "   |",
      "22 |     let _ = run(config);",
      "   |     +++++++",
      "warning: `minigrep` (bin \"minigrep\") generated 1 warning",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.15s",
      "     Running `target/debug/minigrep the poem.txt`",
      "Searching for the",
      "In file poem.txt",
      "With text:",
      "I'm nobody! Who are you?",
      "Are you nobody, too?",
      "Then there's a pair of us - don't tell!",
      "They'd banish us, you know.",
      "How dreary to be somebody!",
      "How public, like a frog",
      "To tell your name the livelong day",
      "To an admiring bog!"
    ]
  ],
  "nl01": [
    [
      "$ cargo run",
      "   Compiling minigrep v0.1.0 (<work>/minigrep)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.13s",
      "     Running `target/debug/minigrep`",
      "Problem parsing arguments: not enough arguments"
    ],
    [
      "$ echo $?",
      "1"
    ],
    [
      "$ cargo run -- the nofile.txt",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.00s",
      "     Running `target/debug/minigrep the nofile.txt`",
      "Searching for the",
      "In file nofile.txt",
      "Application error: No such file or directory (os error 2)"
    ],
    [
      "$ echo $?",
      "1"
    ]
  ]
} as const;
