// scripts/logs.mjs が recorded/ep59 から作る。手で直さない。
export const LOGS = {
  "arc": [
    [
      "$ cargo run",
      "   Compiling shared-state v0.1.0 (<work>/shared-state)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.36s",
      "     Running `target/debug/shared-state`",
      "Result: 10"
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
  ],
  "refcell": [
    [
      "$ cargo run",
      "   Compiling shared-state v0.1.0 (<work>/shared-state)",
      "error[E0277]: `RefCell<i32>` cannot be shared between threads safely",
      "   --> src/main.rs:11:36",
      "    |",
      " 11 |           let handle = thread::spawn(move || {",
      "    |  ______________________-------------_^",
      "    | |                      |",
      "    | |                      required by a bound introduced by this call",
      " 12 | |             let mut num = counter.borrow_mut();",
      " 13 | |",
      " 14 | |             *num += 1;",
      " 15 | |         });",
      "    | |_________^ `RefCell<i32>` cannot be shared between threads safely",
      "    |",
      "    = help: the trait `Sync` is not implemented for `RefCell<i32>`",
      "    = note: if you want to do aliasing and mutation between multiple threads, use `std::sync::RwLock` instead",
      "    = note: required for `Arc<RefCell<i32>>` to implement `Send`",
      "note: required because `counter` is used within this closure",
      "   --> src/main.rs:12:27",
      "    |",
      " 12 |             let mut num = counter.borrow_mut();",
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
