// scripts/logs.mjs が recorded/ep65 から作る。手で直さない。
export const LOGS = {
  "nomove": [
    [
      "$ cargo build",
      "   Compiling nomove v0.1.0 (<work>/nomove)",
      "error[E0373]: closure may outlive the current function, but it borrows `tx`, which is owned by the current function",
      "  --> src/main.rs:6:19",
      "   |",
      " 6 |     thread::spawn(|| {",
      "   |                   ^^ may outlive borrowed value `tx`",
      " 7 |         for i in 1..11 {",
      " 8 |             tx.send(i).unwrap();",
      "   |             -- `tx` is borrowed here",
      "   |",
      "note: function requires argument type to outlive `'static`",
      "  --> src/main.rs:6:5",
      "   |",
      " 6 | /     thread::spawn(|| {",
      " 7 | |         for i in 1..11 {",
      " 8 | |             tx.send(i).unwrap();",
      " 9 | |             thread::sleep(Duration::from_secs(1));",
      "10 | |         }",
      "11 | |     });",
      "   | |______^",
      "help: to force the closure to take ownership of `tx` (and any other referenced variables), use the `move` keyword",
      "   |",
      " 6 |     thread::spawn(move || {",
      "   |                   ++++",
      "For more information about this error, try `rustc --explain E0373`.",
      "error: could not compile `nomove` (bin \"nomove\") due to 1 previous error"
    ]
  ],
  "run": [
    [
      "$ cargo run",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.05s",
      "     Running `target/debug/mix`",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9",
      "10"
    ]
  ],
  "where": [
    [
      "$ cargo run",
      "   Compiling which-thread v0.1.0 (<work>/which-thread)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.20s",
      "     Running `target/debug/which-thread`",
      "block_on: Some(\"main\") ThreadId(1)",
      "task 1: Some(\"tokio-rt-worker\") ThreadId(2)",
      "task 3: Some(\"tokio-rt-worker\") ThreadId(2)",
      "task 2: Some(\"tokio-rt-worker\") ThreadId(10)",
      "task 4: Some(\"tokio-rt-worker\") ThreadId(2)"
    ],
    [
      "$ cargo run",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.06s",
      "     Running `target/debug/which-thread`",
      "block_on: Some(\"main\") ThreadId(1)",
      "task 1: Some(\"tokio-rt-worker\") ThreadId(11)",
      "task 2: Some(\"tokio-rt-worker\") ThreadId(10)",
      "task 3: Some(\"tokio-rt-worker\") ThreadId(11)",
      "task 4: Some(\"tokio-rt-worker\") ThreadId(6)"
    ]
  ]
} as const;
