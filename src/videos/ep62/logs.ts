// scripts/logs.mjs が recorded/ep62 から作る。手で直さない。
export const LOGS = {
  "e0308": [
    [
      "$ cargo build",
      "   Compiling hello-async v0.1.0 (<work>/hello-async)",
      "error[E0308]: mismatched types",
      "  --> src/main.rs:25:34",
      "   |",
      "25 |   ) -> Result<F::Output, Duration> {",
      "   |  __________________________________^",
      "26 | |     // Here is where our implementation will go!",
      "27 | | }",
      "   | |_^ expected `Result<<F as Future>::Output, Duration>`, found `()`",
      "   |",
      "   = note:   expected enum `Result<<F as Future>::Output, Duration>`",
      "           found unit type `()`",
      "For more information about this error, try `rustc --explain E0308`.",
      "error: could not compile `hello-async` (bin \"hello-async\") due to 1 previous error"
    ]
  ],
  "e0425": [
    [
      "$ cargo build",
      "   Compiling hello-async v0.1.0 (<work>/hello-async)",
      "error[E0425]: cannot find function `timeout` in this scope",
      "  --> src/main.rs:13:15",
      "   |",
      "13 |         match timeout(slow, Duration::from_secs(2)).await {",
      "   |               ^^^^^^^ not found in this scope",
      "For more information about this error, try `rustc --explain E0425`.",
      "error: could not compile `hello-async` (bin \"hello-async\") due to 1 previous error"
    ]
  ],
  "nanos": [
    [
      "$ cargo run -q",
      "sleep(1ns) x 1000: 1261.4 ms",
      "yield_now() x 1000: 0.255 ms"
    ],
    [
      "$ cargo run -q",
      "sleep(1ns) x 1000: 1244.1 ms",
      "yield_now() x 1000: 0.592 ms"
    ],
    [
      "$ cargo run -q",
      "sleep(1ns) x 1000: 1253.3 ms",
      "yield_now() x 1000: 0.221 ms"
    ]
  ],
  "nosleep": [
    [
      "$ cargo run",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.05s",
      "     Running `target/debug/hello-async`",
      "'a' started.",
      "'a' ran for 30ms",
      "'a' ran for 10ms",
      "'a' ran for 20ms",
      "'a' finished."
    ]
  ],
  "sleep": [
    [
      "$ cargo run",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.05s",
      "     Running `target/debug/hello-async`",
      "'a' started.",
      "'a' ran for 30ms",
      "'b' started.",
      "'b' ran for 75ms",
      "'a' ran for 10ms",
      "'b' ran for 10ms",
      "'a' ran for 20ms",
      "'b' ran for 15ms",
      "'a' finished."
    ]
  ],
  "slow": [
    [
      "$ cargo run",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.05s",
      "     Running `target/debug/hello-async`",
      "'a' started.",
      "'a' ran for 30ms",
      "'a' ran for 10ms",
      "'a' ran for 20ms",
      "'b' started.",
      "'b' ran for 75ms",
      "'b' ran for 10ms",
      "'b' ran for 15ms",
      "'b' ran for 350ms",
      "'a' finished."
    ]
  ],
  "timeout": [
    [
      "$ cargo run",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.05s",
      "     Running `target/debug/hello-async`",
      "Failed after 2 seconds"
    ]
  ],
  "yield": [
    [
      "$ cargo run",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.05s",
      "     Running `target/debug/hello-async`",
      "'a' started.",
      "'a' ran for 30ms",
      "'b' started.",
      "'b' ran for 75ms",
      "'a' ran for 10ms",
      "'b' ran for 10ms",
      "'a' ran for 20ms",
      "'b' ran for 15ms",
      "'a' finished."
    ]
  ]
} as const;
