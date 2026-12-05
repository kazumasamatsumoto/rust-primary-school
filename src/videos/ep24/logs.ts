// scripts/logs.mjs が recorded/ep24 から作る。手で直さない。
export const LOGS = {
  "bytes": [
    [
      "$ cargo run",
      "   Compiling collections v0.1.0 (<work>/collections)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.12s",
      "     Running `target/debug/collections`",
      "208",
      "151",
      "208",
      "180"
    ]
  ],
  "chars": [
    [
      "$ cargo run",
      "   Compiling collections v0.1.0 (<work>/collections)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.11s",
      "     Running `target/debug/collections`",
      "З",
      "д"
    ]
  ],
  "format": [
    [
      "$ cargo run",
      "   Compiling collections v0.1.0 (<work>/collections)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.12s",
      "     Running `target/debug/collections`",
      "tic-tac-toe",
      "tic"
    ]
  ],
  "l811": [
    [
      "$ cargo run",
      "   Compiling collections v0.1.0 (<work>/collections)",
      "warning: variable does not need to be mutable",
      " --> src/main.rs:3:9",
      "  |",
      "3 |     let mut s = String::new();",
      "  |         ----^",
      "  |         |",
      "  |         help: remove this `mut`",
      "  |",
      "  = note: `#[warn(unused_mut)]` (part of `#[warn(unused)]`) on by default",
      "warning: unused variable: `s`",
      " --> src/main.rs:3:9",
      "  |",
      "3 |     let mut s = String::new();",
      "  |         ^^^^^ help: if this is intentional, prefix it with an underscore: `_s`",
      "  |",
      "  = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default",
      "warning: `collections` (bin \"collections\") generated 2 warnings (run `cargo fix --bin \"collections\" -p collections` to apply 2 suggestions)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.48s",
      "     Running `target/debug/collections`"
    ]
  ],
  "l812": [
    [
      "$ cargo run",
      "   Compiling collections v0.1.0 (<work>/collections)",
      "warning: unused variable: `s`",
      " --> src/main.rs:5:9",
      "  |",
      "5 |     let s = data.to_string();",
      "  |         ^ help: if this is intentional, prefix it with an underscore: `_s`",
      "  |",
      "  = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default",
      "warning: unused variable: `s`",
      " --> src/main.rs:8:9",
      "  |",
      "8 |     let s = \"initial contents\".to_string();",
      "  |         ^ help: if this is intentional, prefix it with an underscore: `_s`",
      "warning: `collections` (bin \"collections\") generated 2 warnings (run `cargo fix --bin \"collections\" -p collections` to apply 2 suggestions)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.12s",
      "     Running `target/debug/collections`"
    ]
  ],
  "l813": [
    [
      "$ cargo run",
      "   Compiling collections v0.1.0 (<work>/collections)",
      "warning: unused variable: `s`",
      " --> src/main.rs:3:9",
      "  |",
      "3 |     let s = String::from(\"initial contents\");",
      "  |         ^ help: if this is intentional, prefix it with an underscore: `_s`",
      "  |",
      "  = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default",
      "warning: `collections` (bin \"collections\") generated 1 warning (run `cargo fix --bin \"collections\" -p collections` to apply 1 suggestion)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.11s",
      "     Running `target/debug/collections`"
    ]
  ],
  "l814": [
    [
      "$ cargo run",
      "   Compiling collections v0.1.0 (<work>/collections)",
      "warning: unused variable: `hello`",
      " --> src/main.rs:3:9",
      "  |",
      "3 |     let hello = String::from(\"السلام عليكم\");",
      "  |         ^^^^^ help: if this is intentional, prefix it with an underscore: `_hello`",
      "  |",
      "  = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default",
      "warning: unused variable: `hello`",
      " --> src/main.rs:4:9",
      "  |",
      "4 |     let hello = String::from(\"Dobrý den\");",
      "  |         ^^^^^ help: if this is intentional, prefix it with an underscore: `_hello`",
      "warning: unused variable: `hello`",
      " --> src/main.rs:5:9",
      "  |",
      "5 |     let hello = String::from(\"Hello\");",
      "  |         ^^^^^ help: if this is intentional, prefix it with an underscore: `_hello`",
      "warning: unused variable: `hello`",
      " --> src/main.rs:6:9",
      "  |",
      "6 |     let hello = String::from(\"שלום\");",
      "  |         ^^^^^ help: if this is intentional, prefix it with an underscore: `_hello`",
      "warning: unused variable: `hello`",
      " --> src/main.rs:7:9",
      "  |",
      "7 |     let hello = String::from(\"नमस्ते\");",
      "  |         ^^^^^ help: if this is intentional, prefix it with an underscore: `_hello`",
      "warning: unused variable: `hello`",
      " --> src/main.rs:8:9",
      "  |",
      "8 |     let hello = String::from(\"こんにちは\");",
      "  |         ^^^^^ help: if this is intentional, prefix it with an underscore: `_hello`",
      "warning: unused variable: `hello`",
      " --> src/main.rs:9:9",
      "  |",
      "9 |     let hello = String::from(\"안녕하세요\");",
      "  |         ^^^^^ help: if this is intentional, prefix it with an underscore: `_hello`",
      "warning: unused variable: `hello`",
      "  --> src/main.rs:10:9",
      "   |",
      "10 |     let hello = String::from(\"你好\");",
      "   |         ^^^^^ help: if this is intentional, prefix it with an underscore: `_hello`",
      "warning: unused variable: `hello`",
      "  --> src/main.rs:11:9",
      "   |",
      "11 |     let hello = String::from(\"Olá\");",
      "   |         ^^^^^ help: if this is intentional, prefix it with an underscore: `_hello`",
      "warning: unused variable: `hello`",
      "  --> src/main.rs:13:9",
      "   |",
      "13 |     let hello = String::from(\"Здравствуйте\");",
      "   |         ^^^^^ help: if this is intentional, prefix it with an underscore: `_hello`",
      "warning: unused variable: `hello`",
      "  --> src/main.rs:16:9",
      "   |",
      "16 |     let hello = String::from(\"Hola\");",
      "   |         ^^^^^ help: if this is intentional, prefix it with an underscore: `_hello`",
      "warning: `collections` (bin \"collections\") generated 11 warnings (run `cargo fix --bin \"collections\" -p collections` to apply 11 suggestions)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.11s",
      "     Running `target/debug/collections`"
    ]
  ],
  "l815": [
    [
      "$ cargo run",
      "   Compiling collections v0.1.0 (<work>/collections)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.12s",
      "     Running `target/debug/collections`"
    ]
  ],
  "l816": [
    [
      "$ cargo run",
      "   Compiling collections v0.1.0 (<work>/collections)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.12s",
      "     Running `target/debug/collections`",
      "s2 is bar"
    ]
  ],
  "l817": [
    [
      "$ cargo run",
      "   Compiling collections v0.1.0 (<work>/collections)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.11s",
      "     Running `target/debug/collections`"
    ]
  ],
  "l818": [
    [
      "$ cargo run",
      "   Compiling collections v0.1.0 (<work>/collections)",
      "warning: unused variable: `s3`",
      " --> src/main.rs:5:9",
      "  |",
      "5 |     let s3 = s1 + &s2; // note s1 has been moved here and can no longer be used",
      "  |         ^^ help: if this is intentional, prefix it with an underscore: `_s3`",
      "  |",
      "  = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default",
      "warning: `collections` (bin \"collections\") generated 1 warning (run `cargo fix --bin \"collections\" -p collections` to apply 1 suggestion)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.11s",
      "     Running `target/debug/collections`"
    ]
  ],
  "l818print": [
    [
      "$ cargo run",
      "   Compiling collections v0.1.0 (<work>/collections)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.11s",
      "     Running `target/debug/collections`",
      "Hello, world!",
      "world!"
    ]
  ],
  "l819": [
    [
      "$ cargo run",
      "   Compiling collections v0.1.0 (<work>/collections)",
      "error[E0277]: the type `str` cannot be indexed by `{integer}`",
      "   --> src/main.rs:4:16",
      "    |",
      "  4 |     let h = s1[0];",
      "    |                ^ string indices are ranges of `usize`",
      "    |",
      "    = help: the trait `SliceIndex<str>` is not implemented for `{integer}`",
      "    = note: you can use `.chars().nth()` or `.bytes().nth()`",
      "            for more information, see chapter 8 in The Book: <https://doc.rust-lang.org/book/ch08-02-strings.html#indexing-into-strings>",
      "help: `usize` implements trait `SliceIndex<T>`",
      "   --> ~/.rustup/toolchains/stable-aarch64-apple-darwin/lib/rustlib/src/rust/library/core/src/slice/index.rs:179:1",
      "    |",
      "179 | const unsafe impl<T> SliceIndex<[T]> for usize {",
      "    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ `SliceIndex<[T]>`",
      "    |",
      "   ::: ~/.rustup/toolchains/stable-aarch64-apple-darwin/lib/rustlib/src/rust/library/core/src/bstr/traits.rs:201:1",
      "    |",
      "201 | unsafe impl SliceIndex<ByteStr> for usize {",
      "    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ `SliceIndex<ByteStr>`",
      "    = note: required for `String` to implement `Index<{integer}>`",
      "For more information about this error, try `rustc --explain E0277`.",
      "error: could not compile `collections` (bin \"collections\") due to 1 previous error"
    ]
  ],
  "len": [
    [
      "$ cargo run",
      "   Compiling collections v0.1.0 (<work>/collections)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.11s",
      "     Running `target/debug/collections`",
      "4",
      "24",
      "15"
    ]
  ],
  "notboundary": [
    [
      "$ cargo run",
      "   Compiling collections v0.1.0 (<work>/collections)",
      "warning: unused variable: `s`",
      " --> src/main.rs:4:9",
      "  |",
      "4 |     let s = &hello[0..1];",
      "  |         ^ help: if this is intentional, prefix it with an underscore: `_s`",
      "  |",
      "  = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default",
      "warning: `collections` (bin \"collections\") generated 1 warning (run `cargo fix --bin \"collections\" -p collections` to apply 1 suggestion)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.11s",
      "     Running `target/debug/collections`",
      "thread 'main' panicked at src/main.rs:4:19:",
      "end byte index 1 is not a char boundary; it is inside 'З' (bytes 0..2 of string)",
      "note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace"
    ]
  ],
  "pushprint": [
    [
      "$ cargo run",
      "   Compiling collections v0.1.0 (<work>/collections)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.12s",
      "     Running `target/debug/collections`",
      "foobar",
      "lol"
    ]
  ],
  "s1moved": [
    [
      "$ cargo run",
      "   Compiling collections v0.1.0 (<work>/collections)",
      "error[E0382]: borrow of moved value: `s1`",
      " --> src/main.rs:5:16",
      "  |",
      "2 |     let s1 = String::from(\"Hello, \");",
      "  |         -- move occurs because `s1` has type `String`, which does not implement the `Copy` trait",
      "3 |     let s2 = String::from(\"world!\");",
      "4 |     let s3 = s1 + &s2;",
      "  |              -- value moved here",
      "5 |     println!(\"{s1}\");",
      "  |                ^^ value borrowed here after move",
      "  |",
      "help: consider cloning the value if the performance cost is acceptable",
      "  |",
      "4 |     let s3 = s1.clone() + &s2;",
      "  |                ++++++++",
      "warning: unused variable: `s3`",
      " --> src/main.rs:4:9",
      "  |",
      "4 |     let s3 = s1 + &s2;",
      "  |         ^^ help: if this is intentional, prefix it with an underscore: `_s3`",
      "  |",
      "  = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default",
      "For more information about this error, try `rustc --explain E0382`.",
      "warning: `collections` (bin \"collections\") generated 1 warning",
      "error: could not compile `collections` (bin \"collections\") due to 1 previous error; 1 warning emitted"
    ]
  ],
  "slice": [
    [
      "$ cargo run",
      "   Compiling collections v0.1.0 (<work>/collections)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.11s",
      "     Running `target/debug/collections`",
      "Зд"
    ]
  ]
} as const;
