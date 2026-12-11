// scripts/logs.mjs が recorded/ep79 から作る。手で直さない。
export const LOGS = {
  "ctrlc": [
    [
      "$ cargo run",
      "warning: field `workers` is never read",
      " --> src/lib.rs:7:5",
      "  |",
      "6 | pub struct ThreadPool {",
      "  |            ---------- field in this struct",
      "7 |     workers: Vec<Worker>,",
      "  |     ^^^^^^^",
      "  |",
      "  = note: `#[warn(dead_code)]` (part of `#[warn(unused)]`) on by default",
      "warning: fields `id` and `thread` are never read",
      "  --> src/lib.rs:48:5",
      "   |",
      "47 | struct Worker {",
      "   |        ------ fields in this struct",
      "48 |     id: usize,",
      "   |     ^^",
      "49 |     thread: thread::JoinHandle<()>,",
      "   |     ^^^^^^",
      "warning: `hello` (lib) generated 2 warnings",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.00s",
      "     Running `target/debug/hello`",
      "Worker 2 got a job; executing.",
      "^C"
    ],
    [
      "$ curl -s -S -o /dev/null -w \"/sleep %{http_code} %{time_total}s\\n\" http://127.0.0.1:7878/sleep",
      "curl: (52) Empty reply from server",
      "/sleep 000 1.072246s"
    ]
  ],
  "hang": [
    [
      "$ cargo run",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.00s",
      "     Running `target/debug/hello`",
      "Worker 0 got a job; executing.",
      "Shutting down.",
      "Shutting down worker 0",
      "Worker 3 got a job; executing."
    ],
    [
      "$ curl -s -S -o /dev/null -w \"%{http_code}\\n\" http://127.0.0.1:7878/",
      "200"
    ],
    [
      "$ curl -s -S -o /dev/null -w \"%{http_code}\\n\" http://127.0.0.1:7878/",
      "200"
    ],
    [
      "$ curl -s -S -m 3 -o /dev/null -w \"%{http_code}\\n\" http://127.0.0.1:7878/",
      "curl: (28) Operation timed out after 3076 milliseconds with 0 bytes received",
      "000"
    ]
  ],
  "l2122": [
    [
      "$ cargo check",
      "    Checking hello v0.1.0 (<work>/hello)",
      "error[E0507]: cannot move out of `worker.thread` which is behind a mutable reference",
      "   --> src/lib.rs:53:13",
      "    |",
      " 53 |             worker.thread.join().unwrap();",
      "    |             ^^^^^^^^^^^^^ ------ `worker.thread` moved due to this method call",
      "    |             |",
      "    |             move occurs because `worker.thread` has type `JoinHandle<()>`, which does not implement the `Copy` trait",
      "    |",
      "note: `std::thread::JoinHandle::<T>::join` takes ownership of the receiver `self`, which moves `worker.thread`",
      "   --> ~/.rustup/toolchains/stable-aarch64-apple-darwin/lib/rustlib/src/rust/library/std/src/thread/join_handle.rs:149:17",
      "    |",
      "149 |     pub fn join(self) -> Result<T> {",
      "    |                 ^^^^",
      "For more information about this error, try `rustc --explain E0507`.",
      "error: could not compile `hello` (lib) due to 1 previous error"
    ]
  ],
  "l2123": [
    [
      "$ cargo check",
      "    Checking hello v0.1.0 (<work>/hello)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.05s"
    ]
  ],
  "l2123run": [
    [
      "$ cargo run",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.00s",
      "     Running `target/debug/hello`",
      "Worker 0 got a job; executing.",
      "Shutting down.",
      "Shutting down worker 0",
      "Worker 2 got a job; executing.",
      "thread '<unnamed>' (565663994) panicked at src/lib.rs:82:59:",
      "called `Result::unwrap()` on an `Err` value: RecvError",
      "note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace",
      "thread '<unnamed>' (565663992) panicked at src/lib.rs:82:43:",
      "called `Result::unwrap()` on an `Err` value: PoisonError { .. }",
      "thread '<unnamed>' (565663991) panicked at src/lib.rs:82:43:",
      "called `Result::unwrap()` on an `Err` value: PoisonError { .. }",
      "thread '<unnamed>' (565663993) panicked at src/lib.rs:82:43:",
      "called `Result::unwrap()` on an `Err` value: PoisonError { .. }",
      "thread 'main' (565663882) panicked at src/lib.rs:67:34:",
      "called `Result::unwrap()` on an `Err` value: Any { .. }"
    ],
    [
      "$ curl -s -S -o /dev/null -w \"%{http_code}\\n\" http://127.0.0.1:7878/",
      "200"
    ],
    [
      "$ curl -s -S -o /dev/null -w \"%{http_code}\\n\" http://127.0.0.1:7878/",
      "200"
    ],
    [
      "$ curl -s -S -o /dev/null -w \"%{http_code}\\n\" http://127.0.0.1:7878/",
      "curl: (7) Failed to connect to 127.0.0.1 port 7878 after 0 ms: Couldn't connect to server",
      "000"
    ]
  ],
  "l2124": [
    [
      "$ cargo check",
      "    Checking hello v0.1.0 (<work>/hello)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.04s"
    ]
  ],
  "l2125": [
    [
      "$ cargo run",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.00s",
      "     Running `target/debug/hello`",
      "Worker 2 got a job; executing.",
      "Shutting down.",
      "Shutting down worker 0",
      "Worker 1 disconnected; shutting down.",
      "Worker 3 disconnected; shutting down.",
      "Worker 0 got a job; executing.",
      "Worker 2 disconnected; shutting down.",
      "Worker 0 disconnected; shutting down.",
      "Shutting down worker 1",
      "Shutting down worker 2",
      "Shutting down worker 3"
    ],
    [
      "$ curl -s -S -o /dev/null -w \"%{http_code}\\n\" http://127.0.0.1:7878/",
      "200"
    ],
    [
      "$ curl -s -S -o /dev/null -w \"%{http_code}\\n\" http://127.0.0.1:7878/",
      "200"
    ],
    [
      "$ curl -s -S -o /dev/null -w \"%{http_code}\\n\" http://127.0.0.1:7878/",
      "curl: (7) Failed to connect to 127.0.0.1 port 7878 after 0 ms: Couldn't connect to server",
      "000"
    ]
  ],
  "nl04": [
    [
      "$ cargo check",
      "    Checking hello v0.1.0 (<work>/hello)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.04s"
    ]
  ]
} as const;
