// scripts/logs.mjs が recorded/ep27 から作る。手で直さない。
export const LOGS = {
  "expect": [
    [
      "$ cargo run",
      "   Compiling error-handling v0.1.0 (<work>/error-handling)",
      "warning: unused variable: `greeting_file`",
      " --> src/main.rs:4:9",
      "  |",
      "4 |     let greeting_file = File::open(\"hello.txt\")",
      "  |         ^^^^^^^^^^^^^ help: if this is intentional, prefix it with an underscore: `_greeting_file`",
      "  |",
      "  = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default",
      "warning: `error-handling` (bin \"error-handling\") generated 1 warning (run `cargo fix --bin \"error-handling\" -p error-handling` to apply 1 suggestion)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.07s",
      "     Running `target/debug/error-handling`",
      "thread 'main' (534999509) panicked at src/main.rs:5:10:",
      "hello.txt should be included in this project: Os { code: 2, kind: NotFound, message: \"No such file or directory\" }",
      "note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace"
    ]
  ],
  "l904": [
    [
      "$ cargo run",
      "   Compiling error-handling v0.1.0 (<work>/error-handling)",
      "warning: unused variable: `greeting_file`",
      " --> src/main.rs:6:9",
      "  |",
      "6 |     let greeting_file = match greeting_file_result {",
      "  |         ^^^^^^^^^^^^^ help: if this is intentional, prefix it with an underscore: `_greeting_file`",
      "  |",
      "  = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default",
      "warning: `error-handling` (bin \"error-handling\") generated 1 warning (run `cargo fix --bin \"error-handling\" -p error-handling` to apply 1 suggestion)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.17s",
      "     Running `target/debug/error-handling`",
      "thread 'main' (534999181) panicked at src/main.rs:8:23:",
      "Problem opening the file: Os { code: 2, kind: NotFound, message: \"No such file or directory\" }",
      "note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace"
    ]
  ],
  "l905": [
    [
      "$ ls",
      "Cargo.lock",
      "Cargo.toml",
      "src",
      "target"
    ],
    [
      "$ cargo run",
      "   Compiling error-handling v0.1.0 (<work>/error-handling)",
      "warning: unused variable: `greeting_file`",
      " --> src/main.rs:7:9",
      "  |",
      "7 |     let greeting_file = match greeting_file_result {",
      "  |         ^^^^^^^^^^^^^ help: if this is intentional, prefix it with an underscore: `_greeting_file`",
      "  |",
      "  = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default",
      "warning: `error-handling` (bin \"error-handling\") generated 1 warning (run `cargo fix --bin \"error-handling\" -p error-handling` to apply 1 suggestion)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.08s",
      "     Running `target/debug/error-handling`"
    ],
    [
      "$ ls",
      "Cargo.lock",
      "Cargo.toml",
      "hello.txt",
      "src",
      "target"
    ]
  ],
  "l907": [
    [
      "$ cargo run",
      "   Compiling error-handling v0.1.0 (<work>/error-handling)",
      "warning: unused variable: `username`",
      "  --> src/main.rs:14:9",
      "   |",
      "14 |     let username = read_username_from_file().expect(\"Unable to get username\");",
      "   |         ^^^^^^^^ help: if this is intentional, prefix it with an underscore: `_username`",
      "   |",
      "   = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default",
      "warning: `error-handling` (bin \"error-handling\") generated 1 warning (run `cargo fix --bin \"error-handling\" -p error-handling` to apply 1 suggestion)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.09s",
      "     Running `target/debug/error-handling`",
      "thread 'main' (534999610) panicked at src/main.rs:14:46:",
      "Unable to get username: Os { code: 2, kind: NotFound, message: \"No such file or directory\" }",
      "note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace"
    ]
  ],
  "l910": [
    [
      "$ cargo run",
      "   Compiling error-handling v0.1.0 (<work>/error-handling)",
      "error[E0277]: the `?` operator can only be used in a function that returns `Result` or `Option` (or another type that implements `FromResidual`)",
      " --> src/main.rs:4:48",
      "  |",
      "3 | fn main() {",
      "  | --------- this function should return `Result` or `Option` to accept `?`",
      "4 |     let greeting_file = File::open(\"hello.txt\")?;",
      "  |                                                ^ cannot use the `?` operator in a function that returns `()`",
      "  |",
      "help: consider adding return type",
      "  |",
      "3 ~ fn main() -> Result<(), Box<dyn std::error::Error>> {",
      "4 |     let greeting_file = File::open(\"hello.txt\")?;",
      "5 +     Ok(())",
      "  |",
      "For more information about this error, try `rustc --explain E0277`.",
      "error: could not compile `error-handling` (bin \"error-handling\") due to 1 previous error"
    ]
  ],
  "l911": [
    [
      "$ cargo run",
      "   Compiling error-handling v0.1.0 (<work>/error-handling)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.10s",
      "     Running `target/debug/error-handling`"
    ]
  ],
  "l912": [
    [
      "$ cargo run",
      "   Compiling error-handling v0.1.0 (<work>/error-handling)",
      "warning: unused variable: `greeting_file`",
      " --> src/main.rs:5:9",
      "  |",
      "5 |     let greeting_file = File::open(\"hello.txt\")?;",
      "  |         ^^^^^^^^^^^^^ help: if this is intentional, prefix it with an underscore: `_greeting_file`",
      "  |",
      "  = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default",
      "warning: `error-handling` (bin \"error-handling\") generated 1 warning (run `cargo fix --bin \"error-handling\" -p error-handling` to apply 1 suggestion)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.12s",
      "     Running `target/debug/error-handling`",
      "Error: Os { code: 2, kind: NotFound, message: \"No such file or directory\" }"
    ],
    [
      "$ echo $?",
      "1"
    ],
    [
      "$ echo Ferris > hello.txt"
    ],
    [
      "$ cargo run",
      "warning: unused variable: `greeting_file`",
      " --> src/main.rs:5:9",
      "  |",
      "5 |     let greeting_file = File::open(\"hello.txt\")?;",
      "  |         ^^^^^^^^^^^^^ help: if this is intentional, prefix it with an underscore: `_greeting_file`",
      "  |",
      "  = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default",
      "warning: `error-handling` (bin \"error-handling\") generated 1 warning (run `cargo fix --bin \"error-handling\" -p error-handling` to apply 1 suggestion)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.00s",
      "     Running `target/debug/error-handling`"
    ],
    [
      "$ echo $?",
      "0"
    ]
  ],
  "unwrap": [
    [
      "$ cargo run",
      "   Compiling error-handling v0.1.0 (<work>/error-handling)",
      "warning: unused variable: `greeting_file`",
      " --> src/main.rs:4:9",
      "  |",
      "4 |     let greeting_file = File::open(\"hello.txt\").unwrap();",
      "  |         ^^^^^^^^^^^^^ help: if this is intentional, prefix it with an underscore: `_greeting_file`",
      "  |",
      "  = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default",
      "warning: `error-handling` (bin \"error-handling\") generated 1 warning (run `cargo fix --bin \"error-handling\" -p error-handling` to apply 1 suggestion)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.08s",
      "     Running `target/debug/error-handling`",
      "thread 'main' (534999364) panicked at src/main.rs:4:49:",
      "called `Result::unwrap()` on an `Err` value: Os { code: 2, kind: NotFound, message: \"No such file or directory\" }",
      "note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace"
    ]
  ]
} as const;
