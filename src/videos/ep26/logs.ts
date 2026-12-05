// scripts/logs.mjs が recorded/ep26 から作る。手で直さない。
export const LOGS = {
  "abort": [
    [
      "$ cargo run --release",
      "   Compiling panic v0.1.0 (<work>/panic)",
      "    Finished `release` profile [optimized] target(s) in 0.11s",
      "     Running `target/release/panic`",
      "thread 'main' (534931716) panicked at src/main.rs:2:5:",
      "crash and burn",
      "note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace"
    ],
    [
      "$ echo $?",
      "134"
    ]
  ],
  "crash": [
    [
      "$ cargo run",
      "   Compiling panic v0.1.0 (<work>/panic)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.10s",
      "     Running `target/debug/panic`",
      "thread 'main' (534931380) panicked at src/main.rs:2:5:",
      "crash and burn",
      "note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace"
    ],
    [
      "$ echo $?",
      "101"
    ]
  ],
  "l901": [
    [
      "$ cargo run",
      "   Compiling panic v0.1.0 (<work>/panic)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.11s",
      "     Running `target/debug/panic`",
      "thread 'main' (534931506) panicked at src/main.rs:4:6:",
      "index out of bounds: the len is 3 but the index is 99",
      "note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace"
    ]
  ],
  "l902": [
    [
      "$ RUST_BACKTRACE=1 cargo run",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.00s",
      "     Running `target/debug/panic`",
      "thread 'main' (534931529) panicked at src/main.rs:4:6:",
      "index out of bounds: the len is 3 but the index is 99",
      "stack backtrace:",
      "   0: __rustc::rust_begin_unwind",
      "             at /rustc/20ddd01716a87c0fcf06ae4752d85a4abc15bcdf/library/std/src/panicking.rs:676:5",
      "   1: core::panicking::panic_fmt",
      "             at /rustc/20ddd01716a87c0fcf06ae4752d85a4abc15bcdf/library/core/src/panicking.rs:80:14",
      "   2: core::panicking::panic_bounds_check",
      "             at /rustc/20ddd01716a87c0fcf06ae4752d85a4abc15bcdf/library/core/src/panicking.rs:271:5",
      "   3: <usize as core::slice::index::SliceIndex<[i32]>>::index",
      "             at ~/.rustup/toolchains/stable-aarch64-apple-darwin/lib/rustlib/src/rust/library/core/src/slice/index.rs:238:10",
      "   4: <[i32] as core::ops::index::Index<usize>>::index",
      "             at ~/.rustup/toolchains/stable-aarch64-apple-darwin/lib/rustlib/src/rust/library/core/src/slice/index.rs:19:15",
      "   5: <alloc::vec::Vec<i32> as core::ops::index::Index<usize>>::index",
      "             at ~/.rustup/toolchains/stable-aarch64-apple-darwin/lib/rustlib/src/rust/library/alloc/src/vec/mod.rs:3896:9",
      "   6: panic::main",
      "             at ./src/main.rs:4:6",
      "   7: <fn() as core::ops::function::FnOnce<()>>::call_once",
      "             at ~/.rustup/toolchains/stable-aarch64-apple-darwin/lib/rustlib/src/rust/library/core/src/ops/function.rs:250:5",
      "note: Some details are omitted, run with `RUST_BACKTRACE=full` for a verbose backtrace."
    ]
  ],
  "release": [
    [
      "$ RUST_BACKTRACE=1 cargo run --release",
      "   Compiling panic v0.1.0 (<work>/panic)",
      "    Finished `release` profile [optimized] target(s) in 0.07s",
      "     Running `target/release/panic`",
      "thread 'main' (534931595) panicked at src/main.rs:4:6:",
      "index out of bounds: the len is 3 but the index is 99",
      "stack backtrace:",
      "   0: __rustc::rust_begin_unwind",
      "   1: core::panicking::panic_fmt",
      "   2: core::panicking::panic_bounds_check",
      "   3: panic::main",
      "note: Some details are omitted, run with `RUST_BACKTRACE=full` for a verbose backtrace."
    ]
  ]
} as const;
