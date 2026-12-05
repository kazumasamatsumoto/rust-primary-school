// scripts/logs.mjs が recorded/ep23 から作る。手で直さない。
export const LOGS = {
  "l801": [
    [
      "$ cargo run",
      "   Compiling collections v0.1.0 (<work>/collections)",
      "warning: unused variable: `v`",
      " --> src/main.rs:3:9",
      "  |",
      "3 |     let v: Vec<i32> = Vec::new();",
      "  |         ^ help: if this is intentional, prefix it with an underscore: `_v`",
      "  |",
      "  = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default",
      "warning: `collections` (bin \"collections\") generated 1 warning (run `cargo fix --bin \"collections\" -p collections` to apply 1 suggestion)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.17s",
      "     Running `target/debug/collections`"
    ]
  ],
  "l802": [
    [
      "$ cargo run",
      "   Compiling collections v0.1.0 (<work>/collections)",
      "warning: unused variable: `v`",
      " --> src/main.rs:3:9",
      "  |",
      "3 |     let v = vec![1, 2, 3];",
      "  |         ^ help: if this is intentional, prefix it with an underscore: `_v`",
      "  |",
      "  = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default",
      "warning: `collections` (bin \"collections\") generated 1 warning (run `cargo fix --bin \"collections\" -p collections` to apply 1 suggestion)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.13s",
      "     Running `target/debug/collections`"
    ]
  ],
  "l803": [
    [
      "$ cargo run",
      "   Compiling collections v0.1.0 (<work>/collections)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.12s",
      "     Running `target/debug/collections`"
    ]
  ],
  "l804": [
    [
      "$ cargo run",
      "   Compiling collections v0.1.0 (<work>/collections)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.13s",
      "     Running `target/debug/collections`",
      "The third element is 3",
      "The third element is 3"
    ]
  ],
  "l805": [
    [
      "$ cargo run",
      "   Compiling collections v0.1.0 (<work>/collections)",
      "warning: unused variable: `does_not_exist`",
      " --> src/main.rs:5:9",
      "  |",
      "5 |     let does_not_exist = &v[100];",
      "  |         ^^^^^^^^^^^^^^ help: if this is intentional, prefix it with an underscore: `_does_not_exist`",
      "  |",
      "  = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default",
      "warning: unused variable: `does_not_exist`",
      " --> src/main.rs:6:9",
      "  |",
      "6 |     let does_not_exist = v.get(100);",
      "  |         ^^^^^^^^^^^^^^ help: if this is intentional, prefix it with an underscore: `_does_not_exist`",
      "warning: `collections` (bin \"collections\") generated 2 warnings (run `cargo fix --bin \"collections\" -p collections` to apply 2 suggestions)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.12s",
      "     Running `target/debug/collections`",
      "thread 'main' (534389011) panicked at src/main.rs:5:28:",
      "index out of bounds: the len is 5 but the index is 100",
      "note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace"
    ]
  ],
  "l806": [
    [
      "$ cargo run",
      "   Compiling collections v0.1.0 (<work>/collections)",
      "error[E0502]: cannot borrow `v` as mutable because it is also borrowed as immutable",
      " --> src/main.rs:7:5",
      "  |",
      "5 |     let first = &v[0];",
      "  |                  - immutable borrow occurs here",
      "6 |",
      "7 |     v.push(6);",
      "  |     ^^^^^^^^^ mutable borrow occurs here",
      "8 |",
      "9 |     println!(\"The first element is: {first}\");",
      "  |                                      ----- immutable borrow later used here",
      "For more information about this error, try `rustc --explain E0502`.",
      "error: could not compile `collections` (bin \"collections\") due to 1 previous error"
    ]
  ],
  "l807": [
    [
      "$ cargo run",
      "   Compiling collections v0.1.0 (<work>/collections)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.12s",
      "     Running `target/debug/collections`",
      "100",
      "32",
      "57"
    ]
  ],
  "l808": [
    [
      "$ cargo run",
      "   Compiling collections v0.1.0 (<work>/collections)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.12s",
      "     Running `target/debug/collections`"
    ]
  ],
  "l808print": [
    [
      "$ cargo run",
      "   Compiling collections v0.1.0 (<work>/collections)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.11s",
      "     Running `target/debug/collections`",
      "[150, 82, 107]"
    ]
  ],
  "l809": [
    [
      "$ cargo run",
      "   Compiling collections v0.1.0 (<work>/collections)",
      "warning: unused variable: `row`",
      " --> src/main.rs:9:9",
      "  |",
      "9 |     let row = vec![",
      "  |         ^^^ help: if this is intentional, prefix it with an underscore: `_row`",
      "  |",
      "  = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default",
      "warning: field `0` is never read",
      " --> src/main.rs:4:13",
      "  |",
      "4 |         Int(i32),",
      "  |         --- ^^^",
      "  |         |",
      "  |         field in this variant",
      "  |",
      "  = note: `#[warn(dead_code)]` (part of `#[warn(unused)]`) on by default",
      "help: consider changing the field to be of unit type to suppress this warning while preserving the field numbering, or remove the field",
      "  |",
      "4 -         Int(i32),",
      "4 +         Int(()),",
      "  |",
      "warning: field `0` is never read",
      " --> src/main.rs:5:15",
      "  |",
      "5 |         Float(f64),",
      "  |         ----- ^^^",
      "  |         |",
      "  |         field in this variant",
      "  |",
      "help: consider changing the field to be of unit type to suppress this warning while preserving the field numbering, or remove the field",
      "  |",
      "5 -         Float(f64),",
      "5 +         Float(()),",
      "  |",
      "warning: field `0` is never read",
      " --> src/main.rs:6:14",
      "  |",
      "6 |         Text(String),",
      "  |         ---- ^^^^^^",
      "  |         |",
      "  |         field in this variant",
      "  |",
      "help: consider changing the field to be of unit type to suppress this warning while preserving the field numbering, or remove the field",
      "  |",
      "6 -         Text(String),",
      "6 +         Text(()),",
      "  |",
      "warning: `collections` (bin \"collections\") generated 4 warnings (run `cargo fix --bin \"collections\" -p collections` to apply 1 suggestion)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.13s",
      "     Running `target/debug/collections`"
    ]
  ],
  "l810": [
    [
      "$ cargo run",
      "   Compiling collections v0.1.0 (<work>/collections)",
      "warning: unused variable: `v`",
      " --> src/main.rs:4:13",
      "  |",
      "4 |         let v = vec![1, 2, 3, 4];",
      "  |             ^ help: if this is intentional, prefix it with an underscore: `_v`",
      "  |",
      "  = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default",
      "warning: `collections` (bin \"collections\") generated 1 warning (run `cargo fix --bin \"collections\" -p collections` to apply 1 suggestion)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.12s",
      "     Running `target/debug/collections`"
    ]
  ],
  "looppush": [
    [
      "$ cargo run",
      "   Compiling collections v0.1.0 (<work>/collections)",
      "error[E0502]: cannot borrow `v` as mutable because it is also borrowed as immutable",
      " --> src/main.rs:4:9",
      "  |",
      "3 |       for i in &v {",
      "  |       -        --",
      "  |       |        |",
      "  |       |        immutable borrow occurs here",
      "  |  _____|        immutable borrow later used here",
      "  | |",
      "4 | |         v.push(*i);",
      "  | |         ^^^^^^^^^^ mutable borrow occurs here",
      "5 | |     }",
      "  | |_____- this for loop borrows `v` immutably, preventing mutation within its body",
      "  |",
      "  = help: consider using an index-based loop instead, or collecting modifications into a separate collection",
      "For more information about this error, try `rustc --explain E0502`.",
      "error: could not compile `collections` (bin \"collections\") due to 1 previous error"
    ]
  ],
  "noanno": [
    [
      "$ cargo run",
      "   Compiling collections v0.1.0 (<work>/collections)",
      "error[E0282]: type annotations needed for `Vec<_>`",
      " --> src/main.rs:2:9",
      "  |",
      "2 |     let v = Vec::new();",
      "  |         ^   ---------- type must be known at this point",
      "  |",
      "help: consider giving `v` an explicit type, where the type for type parameter `T` is specified",
      "  |",
      "2 |     let v: Vec<T> = Vec::new();",
      "  |          ++++++++",
      "For more information about this error, try `rustc --explain E0282`.",
      "error: could not compile `collections` (bin \"collections\") due to 1 previous error"
    ]
  ]
} as const;
