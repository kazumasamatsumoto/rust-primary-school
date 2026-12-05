// scripts/logs.mjs が recorded/ep36 から作る。手で直さない。
export const LOGS = {
  "l1204": [
    [
      "$ cargo run -- the poem.txt",
      "   Compiling minigrep v0.1.0 (<work>/minigrep)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.41s",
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
  "nofile": [
    [
      "$ cargo run -- the nofile.txt",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.00s",
      "     Running `target/debug/minigrep the nofile.txt`",
      "Searching for the",
      "In file nofile.txt",
      "thread 'main' (535802241) panicked at src/main.rs:18:10:",
      "Should have been able to read the file: Os { code: 2, kind: NotFound, message: \"No such file or directory\" }",
      "note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace"
    ]
  ],
  "subdir": [
    [
      "$ cd src"
    ],
    [
      "$ cargo run -- the poem.txt",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.00s",
      "     Running `<work>/minigrep/target/debug/minigrep the poem.txt`",
      "Searching for the",
      "In file poem.txt",
      "thread 'main' (535803954) panicked at src/main.rs:18:10:",
      "Should have been able to read the file: Os { code: 2, kind: NotFound, message: \"No such file or directory\" }",
      "note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace"
    ]
  ]
} as const;
