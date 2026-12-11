// scripts/logs.mjs が recorded/ep78 から作る。手で直さない。
export const LOGS = {
  "l2110c": [
    [
      "$ curl -s -o /dev/null -w \"/sleep %{http_code} %{time_total}s\\n\" http://127.0.0.1:7878/sleep & sleep 1; curl -s -o /dev/null -w \"/      %{http_code} %{time_total}s\\n\" http://127.0.0.1:7878/; wait",
      "/sleep 200 5.152362s",
      "/      200 4.129435s"
    ]
  ],
  "l2111c": [
    [
      "$ curl -s -o /dev/null -w \"/sleep %{http_code} %{time_total}s\\n\" http://127.0.0.1:7878/sleep & sleep 1; curl -s -o /dev/null -w \"/      %{http_code} %{time_total}s\\n\" http://127.0.0.1:7878/; wait",
      "/      200 0.001596s",
      "/sleep 200 5.123734s"
    ]
  ],
  "l2112": [
    [
      "$ cargo check",
      "    Checking hello v0.1.0 (<work>/hello)",
      "error[E0433]: cannot find type `ThreadPool` in this scope",
      "  --> src/main.rs:12:16",
      "   |",
      "12 |     let pool = ThreadPool::new(4);",
      "   |                ^^^^^^^^^^ use of undeclared type `ThreadPool`",
      "For more information about this error, try `rustc --explain E0433`.",
      "error: could not compile `hello` (bin \"hello\") due to 1 previous error"
    ]
  ],
  "l2117": [
    [
      "$ cargo check",
      "    Checking hello v0.1.0 (<work>/hello)",
      "error[E0382]: use of moved value: `receiver`",
      "  --> src/lib.rs:30:42",
      "   |",
      "25 |         let (sender, receiver) = mpsc::channel();",
      "   |                      -------- move occurs because `receiver` has type `std::sync::mpsc::Receiver<Job>`, which does not implement the `Copy` trait",
      "...",
      "29 |         for id in 0..size {",
      "   |         ----------------- inside of this loop",
      "30 |             workers.push(Worker::new(id, receiver));",
      "   |                                          ^^^^^^^^ value moved here, in previous iteration of loop",
      "   |",
      "note: consider changing this parameter type in method `new` to borrow instead if owning the value isn't necessary",
      "  --> src/lib.rs:57:33",
      "   |",
      "57 |     fn new(id: usize, receiver: mpsc::Receiver<Job>) -> Worker {",
      "   |        --- in this method       ^^^^^^^^^^^^^^^^^^^ this parameter takes ownership of the value",
      "warning: unused variable: `f`",
      "  --> src/lib.rs:38:30",
      "   |",
      "38 |     pub fn execute<F>(&self, f: F)",
      "   |                              ^ help: if this is intentional, prefix it with an underscore: `_f`",
      "   |",
      "   = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default",
      "For more information about this error, try `rustc --explain E0382`.",
      "warning: `hello` (lib) generated 1 warning",
      "error: could not compile `hello` (lib) due to 1 previous error; 1 warning emitted"
    ]
  ],
  "l2118": [
    [
      "$ cargo check",
      "    Checking hello v0.1.0 (<work>/hello)",
      "warning: unused variable: `f`",
      "  --> src/lib.rs:47:30",
      "   |",
      "47 |     pub fn execute<F>(&self, f: F)",
      "   |                              ^ help: if this is intentional, prefix it with an underscore: `_f`",
      "   |",
      "   = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default",
      "warning: fields `workers` and `sender` are never read",
      "  --> src/lib.rs:10:5",
      "   |",
      " 9 | pub struct ThreadPool {",
      "   |            ---------- fields in this struct",
      "10 |     workers: Vec<Worker>,",
      "   |     ^^^^^^^",
      "11 |     sender: mpsc::Sender<Job>,",
      "   |     ^^^^^^",
      "   |",
      "   = note: `#[warn(dead_code)]` (part of `#[warn(unused)]`) on by default",
      "warning: fields `id` and `thread` are never read",
      "  --> src/lib.rs:59:5",
      "   |",
      "58 | struct Worker {",
      "   |        ------ fields in this struct",
      "59 |     id: usize,",
      "   |     ^^",
      "60 |     thread: thread::JoinHandle<()>,",
      "   |     ^^^^^^",
      "warning: path statement drops value",
      "  --> src/lib.rs:69:13",
      "   |",
      "69 |             receiver;",
      "   |             ^^^^^^^^^ help: use `drop` to clarify the intent: `drop(receiver);`",
      "   |",
      "   = note: `#[warn(path_statements)]` (part of `#[warn(unused)]`) on by default",
      "warning: `hello` (lib) generated 4 warnings (run `cargo fix --lib -p hello` to apply 2 suggestions)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.09s"
    ]
  ],
  "l2120": [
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
      "Worker 0 got a job; executing.",
      "Worker 2 got a job; executing.",
      "Worker 1 got a job; executing.",
      "Worker 3 got a job; executing.",
      "Worker 0 got a job; executing.",
      "Worker 2 got a job; executing.",
      "Worker 1 got a job; executing.",
      "Worker 3 got a job; executing."
    ]
  ],
  "l2120c": [
    [
      "$ for i in 1 2 3 4 5 6; do curl -s -o /dev/null -w \"%{http_code} \" http://127.0.0.1:7878/; done; echo",
      "200 200 200 200 200 200"
    ],
    [
      "$ curl -s -o /dev/null -w \"/sleep %{http_code} %{time_total}s\\n\" http://127.0.0.1:7878/sleep & sleep 1; curl -s -o /dev/null -w \"/      %{http_code} %{time_total}s\\n\" http://127.0.0.1:7878/; wait",
      "/      200 0.000715s",
      "/sleep 200 5.150956s"
    ]
  ],
  "l2121c": [
    [
      "$ curl -s -o /dev/null -w \"/sleep %{http_code} %{time_total}s\\n\" http://127.0.0.1:7878/sleep & sleep 1; curl -s -o /dev/null -w \"/      %{http_code} %{time_total}s\\n\" http://127.0.0.1:7878/; wait",
      "/sleep 200 5.099853s",
      "/      200 3.988301s"
    ]
  ],
  "nl01": [
    [
      "$ cargo check",
      "    Checking hello v0.1.0 (<work>/hello)",
      "error[E0599]: no associated function or constant named `new` found for struct `ThreadPool` in the current scope",
      "  --> src/main.rs:14:28",
      "   |",
      "14 |     let pool = ThreadPool::new(4);",
      "   |                            ^^^ associated function or constant not found in `ThreadPool`",
      "For more information about this error, try `rustc --explain E0599`.",
      "error: could not compile `hello` (bin \"hello\") due to 1 previous error"
    ]
  ],
  "nl02": [
    [
      "$ cargo check",
      "    Checking hello v0.1.0 (<work>/hello)",
      "warning: unused variable: `size`",
      " --> src/lib.rs:4:16",
      "  |",
      "4 |     pub fn new(size: usize) -> ThreadPool {",
      "  |                ^^^^ help: if this is intentional, prefix it with an underscore: `_size`",
      "  |",
      "  = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default",
      "warning: `hello` (lib) generated 1 warning (run `cargo fix --lib -p hello` to apply 1 suggestion)",
      "error[E0599]: no method named `execute` found for struct `ThreadPool` in the current scope",
      "  --> src/main.rs:17:14",
      "   |",
      "17 |         pool.execute(|| {",
      "   |              ^^^^^^^ method not found in `ThreadPool`",
      "For more information about this error, try `rustc --explain E0599`.",
      "error: could not compile `hello` (bin \"hello\") due to 1 previous error"
    ]
  ],
  "nl03": [
    [
      "$ cargo check",
      "    Checking hello v0.1.0 (<work>/hello)",
      "warning: unused variable: `size`",
      " --> src/lib.rs:7:16",
      "  |",
      "7 |     pub fn new(size: usize) -> ThreadPool {",
      "  |                ^^^^ help: if this is intentional, prefix it with an underscore: `_size`",
      "  |",
      "  = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default",
      "warning: unused variable: `f`",
      "  --> src/lib.rs:12:30",
      "   |",
      "12 |     pub fn execute<F>(&self, f: F)",
      "   |                              ^ help: if this is intentional, prefix it with an underscore: `_f`",
      "warning: `hello` (lib) generated 2 warnings (run `cargo fix --lib -p hello` to apply 2 suggestions)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.09s"
    ]
  ],
  "nl03c": [
    [
      "$ curl -sS http://127.0.0.1:7878/",
      "curl: (56) Recv failure: Connection reset by peer"
    ]
  ],
  "zero": [
    [
      "$ grep -n 'ThreadPool::new' src/main.rs",
      "12:    let pool = ThreadPool::new(0);"
    ],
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
      "thread 'main' (565533310) panicked at src/lib.rs:22:9:",
      "assertion failed: size > 0",
      "note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace"
    ]
  ]
} as const;
