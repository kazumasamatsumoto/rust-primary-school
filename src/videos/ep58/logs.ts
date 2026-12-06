// scripts/logs.mjs が recorded/ep58 から作る。手で直さない。
export const LOGS = {
  "arc": [
    [
      "$ cargo run",
      "   Compiling shared-state v0.1.0 (<work>/shared-state)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.10s",
      "     Running `target/debug/shared-state`",
      "Result: 10"
    ]
  ],
  "lock": [
    [
      "$ cargo run",
      "   Compiling shared-state v0.1.0 (<work>/shared-state)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.12s",
      "     Running `target/debug/shared-state`",
      "m = Mutex { data: 6, poisoned: false, .. }"
    ]
  ],
  "moved": [
    [
      "$ cargo run",
      "   Compiling shared-state v0.1.0 (<work>/shared-state)",
      "error[E0382]: borrow of moved value: `counter`",
      "  --> src/main.rs:21:29",
      "   |",
      " 5 |     let counter = Mutex::new(0);",
      "   |         ------- move occurs because `counter` has type `std::sync::Mutex<i32>`, which does not implement the `Copy` trait",
      "...",
      " 8 |     for _ in 0..10 {",
      "   |     -------------- inside of this loop",
      " 9 |         let handle = thread::spawn(move || {",
      "   |                                    ------- value moved into closure here, in previous iteration of loop",
      "...",
      "21 |     println!(\"Result: {}\", *counter.lock().unwrap());",
      "   |                             ^^^^^^^ value borrowed here after move",
      "For more information about this error, try `rustc --explain E0382`.",
      "error: could not compile `shared-state` (bin \"shared-state\") due to 1 previous error"
    ]
  ],
  "rc": [
    [
      "$ cargo run",
      "   Compiling shared-state v0.1.0 (<work>/shared-state)",
      "error[E0277]: `Rc<std::sync::Mutex<i32>>` cannot be sent between threads safely",
      "   --> src/main.rs:11:36",
      "    |",
      " 11 |           let handle = thread::spawn(move || {",
      "    |                        ------------- ^------",
      "    |                        |             |",
      "    |  ______________________|_____________within this `{closure@src/main.rs:11:36: 11:43}`",
      "    | |                      |",
      "    | |                      required by a bound introduced by this call",
      " 12 | |             let mut num = counter.lock().unwrap();",
      " 13 | |",
      " 14 | |             *num += 1;",
      " 15 | |         });",
      "    | |_________^ `Rc<std::sync::Mutex<i32>>` cannot be sent between threads safely",
      "    |",
      "    = help: within `{closure@src/main.rs:11:36: 11:43}`, the trait `Send` is not implemented for `Rc<std::sync::Mutex<i32>>`",
      "note: required because `counter` is used within this closure",
      "   --> src/main.rs:12:27",
      "    |",
      " 12 |             let mut num = counter.lock().unwrap();",
      "    |                           ^^^^^^^",
      "note: required by a bound in `spawn`",
      "   --> ~/.rustup/toolchains/stable-aarch64-apple-darwin/lib/rustlib/src/rust/library/std/src/thread/functions.rs:128:8",
      "    |",
      "125 | pub fn spawn<F, T>(f: F) -> JoinHandle<T>",
      "...",
      "128 |     F: Send + 'static,",
      "    |        ^^^^ required by this bound in `spawn`",
      "For more information about this error, try `rustc --explain E0277`.",
      "error: could not compile `shared-state` (bin \"shared-state\") due to 1 previous error"
    ]
  ]
} as const;
