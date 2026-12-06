// scripts/logs.mjs が recorded/ep57 から作る。手で直さない。
export const LOGS = {
  "channel": [
    [
      "$ cargo run",
      "   Compiling message-passing v0.1.0 (<work>/message-passing)",
      "error[E0282]: type annotations needed",
      " --> src/main.rs:4:20",
      "  |",
      "4 |     let (tx, rx) = mpsc::channel();",
      "  |                    ^^^^^^^^^^^^^ cannot infer type of the type parameter `T` declared on the function `channel`",
      "  |",
      "help: consider specifying a concrete type for the type parameter `T`",
      "  |",
      "4 |     let (tx, rx) = mpsc::channel::</* Type */>();",
      "  |                                 ++++++++++++++",
      "For more information about this error, try `rustc --explain E0282`.",
      "error: could not compile `message-passing` (bin \"message-passing\") due to 1 previous error"
    ]
  ],
  "multi": [
    [
      "$ cargo run",
      "   Compiling message-passing v0.1.0 (<work>/message-passing)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.11s",
      "     Running `target/debug/message-passing`",
      "Got: hi",
      "Got: from",
      "Got: the",
      "Got: thread"
    ]
  ],
  "producers": [
    [
      "$ cargo run",
      "   Compiling message-passing v0.1.0 (<work>/message-passing)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.12s",
      "     Running `target/debug/message-passing`",
      "Got: hi",
      "Got: more",
      "Got: messages",
      "Got: from",
      "Got: for",
      "Got: the",
      "Got: you",
      "Got: thread"
    ]
  ],
  "recv": [
    [
      "$ cargo run",
      "   Compiling message-passing v0.1.0 (<work>/message-passing)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.12s",
      "     Running `target/debug/message-passing`",
      "Got: hi"
    ]
  ],
  "send": [
    [
      "$ cargo run",
      "   Compiling message-passing v0.1.0 (<work>/message-passing)",
      "warning: unused variable: `rx`",
      " --> src/main.rs:5:14",
      "  |",
      "5 |     let (tx, rx) = mpsc::channel();",
      "  |              ^^ help: if this is intentional, prefix it with an underscore: `_rx`",
      "  |",
      "  = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default",
      "warning: `message-passing` (bin \"message-passing\") generated 1 warning (run `cargo fix --bin \"message-passing\" -p message-passing` to apply 1 suggestion)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.13s",
      "     Running `target/debug/message-passing`"
    ]
  ],
  "useafter": [
    [
      "$ cargo run",
      "   Compiling message-passing v0.1.0 (<work>/message-passing)",
      "error[E0382]: borrow of moved value: `val`",
      "  --> src/main.rs:10:27",
      "   |",
      " 8 |         let val = String::from(\"hi\");",
      "   |             --- move occurs because `val` has type `String`, which does not implement the `Copy` trait",
      " 9 |         tx.send(val).unwrap();",
      "   |                 --- value moved here",
      "10 |         println!(\"val is {val}\");",
      "   |                           ^^^ value borrowed here after move",
      "For more information about this error, try `rustc --explain E0382`.",
      "error: could not compile `message-passing` (bin \"message-passing\") due to 1 previous error"
    ]
  ]
} as const;
