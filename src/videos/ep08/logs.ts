// scripts/logs.mjs が recorded/ep08 から作る。手で直さない。
export const LOGS = {
  "arms_build": [
    [
      "$ cargo run",
      "   Compiling branches v0.1.0 (<work>/branches)",
      "error[E0308]: `if` and `else` have incompatible types",
      " --> src/main.rs:4:44",
      "  |",
      "4 |     let number = if condition { 5 } else { \"six\" };",
      "  |                                 -          ^^^^^ expected integer, found `&str`",
      "  |                                 |",
      "  |                                 expected because of this",
      "For more information about this error, try `rustc --explain E0308`.",
      "error: could not compile `branches` (bin \"branches\") due to 1 previous error"
    ]
  ],
  "bool_build": [
    [
      "$ cargo run",
      "   Compiling branches v0.1.0 (<work>/branches)",
      "error[E0308]: mismatched types",
      " --> src/main.rs:4:8",
      "  |",
      "4 |     if number {",
      "  |        ^^^^^^ expected `bool`, found integer",
      "For more information about this error, try `rustc --explain E0308`.",
      "error: could not compile `branches` (bin \"branches\") due to 1 previous error"
    ]
  ],
  "break_value_run": [
    [
      "$ cargo run",
      "   Compiling loops v0.1.0 (<work>/loops)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.13s",
      "     Running `target/debug/loops`",
      "The result is 20"
    ]
  ],
  "else_if_run": [
    [
      "$ cargo run",
      "   Compiling branches v0.1.0 (<work>/branches)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.06s",
      "     Running `target/debug/branches`",
      "number is divisible by 3"
    ]
  ],
  "for_range_run": [
    [
      "$ cargo run",
      "   Compiling loops v0.1.0 (<work>/loops)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.42s",
      "     Running `target/debug/loops`",
      "3!",
      "2!",
      "1!",
      "LIFTOFF!!!"
    ]
  ],
  "for_run": [
    [
      "$ cargo run",
      "   Compiling loops v0.1.0 (<work>/loops)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.12s",
      "     Running `target/debug/loops`",
      "the value is: 10",
      "the value is: 20",
      "the value is: 30",
      "the value is: 40",
      "the value is: 50"
    ]
  ],
  "if_false_run": [
    [
      "$ cargo run",
      "   Compiling branches v0.1.0 (<work>/branches)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.09s",
      "     Running `target/debug/branches`",
      "condition was false"
    ]
  ],
  "if_true_run": [
    [
      "$ cargo run",
      "   Compiling branches v0.1.0 (<work>/branches)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 3.17s",
      "     Running `target/debug/branches`",
      "condition was true"
    ]
  ],
  "labels_run": [
    [
      "$ cargo run",
      "   Compiling loops v0.1.0 (<work>/loops)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.08s",
      "     Running `target/debug/loops`",
      "count = 0",
      "remaining = 10",
      "remaining = 9",
      "count = 1",
      "remaining = 10",
      "remaining = 9",
      "count = 2",
      "remaining = 10",
      "End count = 2"
    ]
  ],
  "let_if_run": [
    [
      "$ cargo run",
      "   Compiling branches v0.1.0 (<work>/branches)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.08s",
      "     Running `target/debug/branches`",
      "The value of number is: 5"
    ]
  ],
  "not_zero_run": [
    [
      "$ cargo run",
      "   Compiling branches v0.1.0 (<work>/branches)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.07s",
      "     Running `target/debug/branches`",
      "number was something other than zero"
    ]
  ],
  "while_array_run": [
    [
      "$ cargo run",
      "   Compiling loops v0.1.0 (<work>/loops)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.06s",
      "     Running `target/debug/loops`",
      "the value is: 10",
      "the value is: 20",
      "the value is: 30",
      "the value is: 40",
      "the value is: 50"
    ]
  ],
  "while_run": [
    [
      "$ cargo run",
      "   Compiling loops v0.1.0 (<work>/loops)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.06s",
      "     Running `target/debug/loops`",
      "3!",
      "2!",
      "1!",
      "LIFTOFF!!!"
    ]
  ]
} as const;
