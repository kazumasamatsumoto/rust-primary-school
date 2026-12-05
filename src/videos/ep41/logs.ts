// scripts/logs.mjs が recorded/ep41 から作る。手で直さない。
export const LOGS = {
  "l1301": [
    [
      "$ cargo run",
      "   Compiling shirt-company v0.1.0 (<work>/shirt-company)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.12s",
      "     Running `target/debug/shirt-company`",
      "The user with preference Some(Red) gets Red",
      "The user with preference None gets Blue"
    ]
  ],
  "l1303": [
    [
      "$ cargo run",
      "   Compiling closure-example v0.1.0 (<work>/closure-example)",
      "error[E0308]: mismatched types",
      " --> src/main.rs:6:29",
      "  |",
      "6 |     let n = example_closure(5);",
      "  |             --------------- ^ expected `String`, found integer",
      "  |             |",
      "  |             arguments to this function are incorrect",
      "  |",
      "note: expected because the closure was earlier called with an argument of type `String`",
      " --> src/main.rs:5:29",
      "  |",
      "5 |     let s = example_closure(String::from(\"hello\"));",
      "  |             --------------- ^^^^^^^^^^^^^^^^^^^^^ expected because this argument is of type `String`",
      "  |             |",
      "  |             in this closure call",
      "note: closure parameter defined here",
      " --> src/main.rs:3:28",
      "  |",
      "3 |     let example_closure = |x| x;",
      "  |                            ^",
      "help: try using a conversion method",
      "  |",
      "6 |     let n = example_closure(5.to_string());",
      "  |                              ++++++++++++",
      "For more information about this error, try `rustc --explain E0308`.",
      "error: could not compile `closure-example` (bin \"closure-example\") due to 1 previous error"
    ]
  ],
  "l1304": [
    [
      "$ cargo run",
      "   Compiling closure-example v0.1.0 (<work>/closure-example)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.12s",
      "     Running `target/debug/closure-example`",
      "Before defining closure: [1, 2, 3]",
      "Before calling closure: [1, 2, 3]",
      "From closure: [1, 2, 3]",
      "After calling closure: [1, 2, 3]"
    ]
  ],
  "l1305": [
    [
      "$ cargo run",
      "   Compiling closure-example v0.1.0 (<work>/closure-example)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.13s",
      "     Running `target/debug/closure-example`",
      "Before defining closure: [1, 2, 3]",
      "After calling closure: [1, 2, 3, 7]"
    ]
  ],
  "l1306": [
    [
      "$ cargo run",
      "   Compiling closure-example v0.1.0 (<work>/closure-example)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.16s",
      "     Running `target/debug/closure-example`",
      "Before defining closure: [1, 2, 3]",
      "From thread: [1, 2, 3]"
    ]
  ],
  "l1307": [
    [
      "$ cargo run",
      "   Compiling rectangles v0.1.0 (<work>/rectangles)",
      "warning: field `height` is never read",
      " --> src/main.rs:4:5",
      "  |",
      "2 | struct Rectangle {",
      "  |        --------- field in this struct",
      "3 |     width: u32,",
      "4 |     height: u32,",
      "  |     ^^^^^^",
      "  |",
      "  = note: `Rectangle` has a derived impl for the trait `Debug`, but this is intentionally ignored during dead code analysis",
      "  = note: `#[warn(dead_code)]` (part of `#[warn(unused)]`) on by default",
      "warning: `rectangles` (bin \"rectangles\") generated 1 warning",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.15s",
      "     Running `target/debug/rectangles`",
      "[",
      "    Rectangle {",
      "        width: 3,",
      "        height: 5,",
      "    },",
      "    Rectangle {",
      "        width: 7,",
      "        height: 12,",
      "    },",
      "    Rectangle {",
      "        width: 10,",
      "        height: 1,",
      "    },",
      "]"
    ]
  ],
  "l1308": [
    [
      "$ cargo run",
      "   Compiling rectangles v0.1.0 (<work>/rectangles)",
      "error[E0507]: cannot move out of `value`, a captured variable in an `FnMut` closure",
      "   --> src/main.rs:18:30",
      "    |",
      " 15 |     let value = String::from(\"closure called\");",
      "    |         -----   ------------------------------ move occurs because `value` has type `String`, which does not implement the `Copy` trait",
      "    |         |",
      "    |         captured outer variable",
      " 16 |",
      " 17 |     list.sort_by_key(|r| {",
      "    |                      --- captured by this `FnMut` closure",
      " 18 |         sort_operations.push(value);",
      "    |                              ^^^^^ `value` is moved here",
      "    |",
      "help: `Fn` and `FnMut` closures require captured values to be able to be consumed multiple times, but `FnOnce` closures may consume them only once",
      "   --> ~/.rustup/toolchains/stable-aarch64-apple-darwin/lib/rustlib/src/rust/library/alloc/src/slice.rs:249:12",
      "    |",
      "249 |         F: FnMut(&T) -> K,",
      "    |            ^^^^^^^^^^^^^^",
      "help: consider cloning the value if the performance cost is acceptable",
      "    |",
      " 18 |         sort_operations.push(value.clone());",
      "    |                                   ++++++++",
      "For more information about this error, try `rustc --explain E0507`.",
      "error: could not compile `rectangles` (bin \"rectangles\") due to 1 previous error"
    ]
  ],
  "l1309": [
    [
      "$ cargo run",
      "   Compiling rectangles v0.1.0 (<work>/rectangles)",
      "warning: field `height` is never read",
      " --> src/main.rs:4:5",
      "  |",
      "2 | struct Rectangle {",
      "  |        --------- field in this struct",
      "3 |     width: u32,",
      "4 |     height: u32,",
      "  |     ^^^^^^",
      "  |",
      "  = note: `Rectangle` has a derived impl for the trait `Debug`, but this is intentionally ignored during dead code analysis",
      "  = note: `#[warn(dead_code)]` (part of `#[warn(unused)]`) on by default",
      "warning: `rectangles` (bin \"rectangles\") generated 1 warning",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.13s",
      "     Running `target/debug/rectangles`",
      "[",
      "    Rectangle {",
      "        width: 3,",
      "        height: 5,",
      "    },",
      "    Rectangle {",
      "        width: 7,",
      "        height: 12,",
      "    },",
      "    Rectangle {",
      "        width: 10,",
      "        height: 1,",
      "    },",
      "], sorted in 6 operations"
    ]
  ]
} as const;
