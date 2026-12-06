// scripts/logs.mjs が recorded/ep56 から作る。手で直さない。
export const LOGS = {
  "borrow": [
    [
      "$ cargo run",
      "   Compiling threads v0.1.0 (<work>/threads)",
      "error[E0373]: closure may outlive the current function, but it borrows `v`, which is owned by the current function",
      " --> src/main.rs:6:32",
      "  |",
      "6 |     let handle = thread::spawn(|| {",
      "  |                                ^^ may outlive borrowed value `v`",
      "7 |         println!(\"Here's a vector: {v:?}\");",
      "  |                                     - `v` is borrowed here",
      "  |",
      "note: function requires argument type to outlive `'static`",
      " --> src/main.rs:6:18",
      "  |",
      "6 |       let handle = thread::spawn(|| {",
      "  |  __________________^",
      "7 | |         println!(\"Here's a vector: {v:?}\");",
      "8 | |     });",
      "  | |______^",
      "help: to force the closure to take ownership of `v` (and any other referenced variables), use the `move` keyword",
      "  |",
      "6 |     let handle = thread::spawn(move || {",
      "  |                                ++++",
      "For more information about this error, try `rustc --explain E0373`.",
      "error: could not compile `threads` (bin \"threads\") due to 1 previous error"
    ]
  ],
  "early": [
    [
      "$ cargo run",
      "   Compiling threads v0.1.0 (<work>/threads)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.15s",
      "     Running `target/debug/threads`",
      "hi number 1 from the spawned thread!",
      "hi number 2 from the spawned thread!",
      "hi number 3 from the spawned thread!",
      "hi number 4 from the spawned thread!",
      "hi number 5 from the spawned thread!",
      "hi number 6 from the spawned thread!",
      "hi number 7 from the spawned thread!",
      "hi number 8 from the spawned thread!",
      "hi number 9 from the spawned thread!",
      "hi number 1 from the main thread!",
      "hi number 2 from the main thread!",
      "hi number 3 from the main thread!",
      "hi number 4 from the main thread!"
    ]
  ],
  "join": [
    [
      "$ cargo run",
      "   Compiling threads v0.1.0 (<work>/threads)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.15s",
      "     Running `target/debug/threads`",
      "hi number 1 from the main thread!",
      "hi number 1 from the spawned thread!",
      "hi number 2 from the main thread!",
      "hi number 2 from the spawned thread!",
      "hi number 3 from the main thread!",
      "hi number 3 from the spawned thread!",
      "hi number 4 from the main thread!",
      "hi number 4 from the spawned thread!",
      "hi number 5 from the spawned thread!",
      "hi number 6 from the spawned thread!",
      "hi number 7 from the spawned thread!",
      "hi number 8 from the spawned thread!",
      "hi number 9 from the spawned thread!"
    ]
  ],
  "move": [
    [
      "$ cargo run",
      "   Compiling threads v0.1.0 (<work>/threads)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.14s",
      "     Running `target/debug/threads`",
      "Here's a vector: [1, 2, 3]"
    ]
  ],
  "movedrop": [
    [
      "$ cargo run",
      "   Compiling threads v0.1.0 (<work>/threads)",
      "error[E0382]: use of moved value: `v`",
      "  --> src/main.rs:10:10",
      "   |",
      " 4 |     let v = vec![1, 2, 3];",
      "   |         - move occurs because `v` has type `Vec<i32>`, which does not implement the `Copy` trait",
      " 5 |",
      " 6 |     let handle = thread::spawn(move || {",
      "   |                                ------- value moved into closure here",
      " 7 |         println!(\"Here's a vector: {v:?}\");",
      "   |                                     - variable moved due to use in closure",
      "...",
      "10 |     drop(v); // oh no!",
      "   |          ^ value used here after move",
      "   |",
      "help: consider cloning the value before moving it into the closure",
      "   |",
      " 6 ~     let value = v.clone();",
      " 7 ~     let handle = thread::spawn(move || {",
      " 8 ~         println!(\"Here's a vector: {value:?}\");",
      "   |",
      "For more information about this error, try `rustc --explain E0382`.",
      "error: could not compile `threads` (bin \"threads\") due to 1 previous error"
    ]
  ],
  "spawn": [
    [
      "$ cargo run",
      "   Compiling threads v0.1.0 (<work>/threads)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.14s",
      "     Running `target/debug/threads`",
      "hi number 1 from the main thread!",
      "hi number 1 from the spawned thread!",
      "hi number 2 from the main thread!",
      "hi number 2 from the spawned thread!",
      "hi number 3 from the main thread!",
      "hi number 3 from the spawned thread!",
      "hi number 4 from the main thread!",
      "hi number 4 from the spawned thread!"
    ]
  ]
} as const;
