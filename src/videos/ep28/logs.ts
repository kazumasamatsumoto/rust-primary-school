// scripts/logs.mjs が recorded/ep28 から作る。手で直さない。
export const LOGS = {
  "ip": [
    [
      "$ cargo run",
      "   Compiling error-handling v0.1.0 (<work>/error-handling)",
      "warning: unused variable: `home`",
      " --> src/main.rs:5:9",
      "  |",
      "5 |     let home: IpAddr = \"127.0.0.1\"",
      "  |         ^^^^ help: if this is intentional, prefix it with an underscore: `_home`",
      "  |",
      "  = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default",
      "warning: `error-handling` (bin \"error-handling\") generated 1 warning (run `cargo fix --bin \"error-handling\" -p error-handling` to apply 1 suggestion)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.06s",
      "     Running `target/debug/error-handling`"
    ]
  ],
  "l913": [
    [
      "$ cargo run",
      "   Compiling guessing_game v0.1.0 (<work>/guessing_game)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.08s",
      "     Running `target/debug/guessing_game`",
      "Guess the number!",
      "Please input your guess.",
      "50",
      "Too big!",
      "Please input your guess.",
      "200",
      "thread 'main' (535099975) panicked at src/guessing_game.rs:8:13:",
      "Guess value must be between 1 and 100, got 200.",
      "note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace"
    ],
    [
      "$ echo $?",
      "101"
    ]
  ],
  "noexpect": [
    [
      "$ cargo build",
      "   Compiling error-handling v0.1.0 (<work>/error-handling)",
      "error[E0308]: mismatched types",
      " --> src/main.rs:5:24",
      "  |",
      "5 |     let home: IpAddr = \"127.0.0.1\".parse();",
      "  |               ------   ^^^^^^^^^^^^^^^^^^^ expected `IpAddr`, found `Result<_, _>`",
      "  |               |",
      "  |               expected due to this",
      "  |",
      "  = note: expected enum `IpAddr`",
      "             found enum `Result<_, _>`",
      "help: consider using `Result::expect` to unwrap the `Result<_, _>` value, panicking if the value is a `Result::Err`",
      "  |",
      "5 |     let home: IpAddr = \"127.0.0.1\".parse().expect(\"REASON\");",
      "  |                                           +++++++++++++++++",
      "For more information about this error, try `rustc --explain E0308`.",
      "error: could not compile `error-handling` (bin \"error-handling\") due to 1 previous error"
    ]
  ],
  "range": [
    [
      "$ cargo run",
      "   Compiling guessing_game v0.1.0 (<work>/guessing_game)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.08s",
      "     Running `target/debug/guessing_game`",
      "Guess the number!",
      "Please input your guess.",
      "200",
      "The secret number will be between 1 and 100.",
      "Please input your guess.",
      "-5",
      "The secret number will be between 1 and 100.",
      "Please input your guess.",
      "abc",
      "Please input your guess.",
      "50",
      "Too small!",
      "Please input your guess.",
      "75",
      "Too big!",
      "Please input your guess.",
      "62",
      "Too big!",
      "Please input your guess.",
      "56",
      "Too big!",
      "Please input your guess.",
      "53",
      "Too big!",
      "Please input your guess.",
      "51",
      "You win!"
    ],
    [
      "$ echo $?",
      "0"
    ]
  ]
} as const;
