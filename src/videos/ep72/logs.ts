// scripts/logs.mjs が recorded/ep72 から作る。手で直さない。
export const LOGS = {
  "derefout": [
    [
      "$ cargo run",
      "   Compiling unsafe-example v0.1.0 (<work>/derefout)",
      "error[E0133]: dereference of raw pointer is unsafe and requires unsafe block",
      " --> src/main.rs:6:27",
      "  |",
      "6 |     println!(\"r1 is: {}\", *r1);",
      "  |                           ^^^ dereference of raw pointer",
      "  |",
      "  = note: raw pointers may be null, dangling or unaligned; they can violate aliasing rules and cause data races: all of these are undefined behavior",
      "For more information about this error, try `rustc --explain E0133`.",
      "error: could not compile `unsafe-example` (bin \"unsafe-example\") due to 1 previous error"
    ]
  ],
  "l2001": [
    [
      "$ cargo run",
      "   Compiling unsafe-example v0.1.0 (<work>/l2001)",
      "warning: unused variable: `r1`",
      " --> src/main.rs:5:9",
      "  |",
      "5 |     let r1 = &raw const num;",
      "  |         ^^ help: if this is intentional, prefix it with an underscore: `_r1`",
      "  |",
      "  = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default",
      "warning: unused variable: `r2`",
      " --> src/main.rs:6:9",
      "  |",
      "6 |     let r2 = &raw mut num;",
      "  |         ^^ help: if this is intentional, prefix it with an underscore: `_r2`",
      "warning: `unsafe-example` (bin \"unsafe-example\") generated 2 warnings (run `cargo fix --bin \"unsafe-example\" -p unsafe-example` to apply 2 suggestions)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.10s",
      "     Running `target/debug/unsafe-example`"
    ]
  ],
  "l2002": [
    [
      "$ cargo run",
      "   Compiling unsafe-example v0.1.0 (<work>/l2002)",
      "warning: unused variable: `r`",
      " --> src/main.rs:4:9",
      "  |",
      "4 |     let r = address as *const i32;",
      "  |         ^ help: if this is intentional, prefix it with an underscore: `_r`",
      "  |",
      "  = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default",
      "warning: `unsafe-example` (bin \"unsafe-example\") generated 1 warning (run `cargo fix --bin \"unsafe-example\" -p unsafe-example` to apply 1 suggestion)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.12s",
      "     Running `target/debug/unsafe-example`"
    ]
  ],
  "l2003": [
    [
      "$ cargo run",
      "   Compiling unsafe-example v0.1.0 (<work>/l2003)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.13s",
      "     Running `target/debug/unsafe-example`",
      "r1 is: 5",
      "r2 is: 5"
    ]
  ],
  "l2004": [
    [
      "$ cargo run",
      "   Compiling unsafe-example v0.1.0 (<work>/l2004)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.13s",
      "     Running `target/debug/unsafe-example`"
    ]
  ],
  "l2005": [
    [
      "$ cargo run",
      "   Compiling unsafe-example v0.1.0 (<work>/l2005)",
      "error[E0499]: cannot borrow `*values` as mutable more than once at a time",
      " --> src/main.rs:7:31",
      "  |",
      "2 | fn split_at_mut(values: &mut [i32], mid: usize) -> (&mut [i32], &mut [i32]) {",
      "  |                         - let's call the lifetime of this reference `'1`",
      "...",
      "7 |     (&mut values[..mid], &mut values[mid..])",
      "  |     --------------------------^^^^^^--------",
      "  |     |     |                   |",
      "  |     |     |                   second mutable borrow occurs here",
      "  |     |     first mutable borrow occurs here",
      "  |     returning this value requires that `*values` is borrowed for `'1`",
      "  |",
      "  = help: use `.split_at_mut(position)` to obtain two mutable non-overlapping sub-slices",
      "warning: unused variable: `left`",
      "  --> src/main.rs:13:10",
      "   |",
      "13 |     let (left, right) = split_at_mut(&mut vector, 3);",
      "   |          ^^^^ help: if this is intentional, prefix it with an underscore: `_left`",
      "   |",
      "   = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default",
      "warning: unused variable: `right`",
      "  --> src/main.rs:13:16",
      "   |",
      "13 |     let (left, right) = split_at_mut(&mut vector, 3);",
      "   |                ^^^^^ help: if this is intentional, prefix it with an underscore: `_right`",
      "For more information about this error, try `rustc --explain E0499`.",
      "warning: `unsafe-example` (bin \"unsafe-example\") generated 2 warnings",
      "error: could not compile `unsafe-example` (bin \"unsafe-example\") due to 1 previous error; 2 warnings emitted"
    ]
  ],
  "l2006": [
    [
      "$ cargo run",
      "   Compiling unsafe-example v0.1.0 (<work>/l2006)",
      "warning: unused variable: `left`",
      "  --> src/main.rs:21:10",
      "   |",
      "21 |     let (left, right) = split_at_mut(&mut vector, 3);",
      "   |          ^^^^ help: if this is intentional, prefix it with an underscore: `_left`",
      "   |",
      "   = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default",
      "warning: unused variable: `right`",
      "  --> src/main.rs:21:16",
      "   |",
      "21 |     let (left, right) = split_at_mut(&mut vector, 3);",
      "   |                ^^^^^ help: if this is intentional, prefix it with an underscore: `_right`",
      "warning: `unsafe-example` (bin \"unsafe-example\") generated 2 warnings (run `cargo fix --bin \"unsafe-example\" -p unsafe-example` to apply 2 suggestions)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.11s",
      "     Running `target/debug/unsafe-example`"
    ]
  ],
  "l2007": [
    [
      "$ cargo run",
      "   Compiling unsafe-example v0.1.0 (<work>/l2007)",
      "warning: unused variable: `values`",
      " --> src/main.rs:8:9",
      "  |",
      "8 |     let values: &[i32] = unsafe { slice::from_raw_parts_mut(r, 10000) };",
      "  |         ^^^^^^ help: if this is intentional, prefix it with an underscore: `_values`",
      "  |",
      "  = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default",
      "warning: `unsafe-example` (bin \"unsafe-example\") generated 1 warning (run `cargo fix --bin \"unsafe-example\" -p unsafe-example` to apply 1 suggestion)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.12s",
      "     Running `target/debug/unsafe-example`"
    ]
  ],
  "l2008": [
    [
      "$ cargo run",
      "   Compiling unsafe-example v0.1.0 (<work>/l2008)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.12s",
      "     Running `target/debug/unsafe-example`",
      "Absolute value of -3 according to C: 3"
    ]
  ],
  "l2009": [
    [
      "$ cargo run",
      "   Compiling unsafe-example v0.1.0 (<work>/l2009)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.12s",
      "     Running `target/debug/unsafe-example`",
      "Absolute value of -3 according to C: 3"
    ]
  ],
  "l2010": [
    [
      "$ cargo run",
      "   Compiling unsafe-example v0.1.0 (<work>/l2010)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.12s",
      "     Running `target/debug/unsafe-example`",
      "value is: Hello, world!"
    ]
  ],
  "l2011": [
    [
      "$ cargo run",
      "   Compiling unsafe-example v0.1.0 (<work>/l2011)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.12s",
      "     Running `target/debug/unsafe-example`",
      "COUNTER: 3"
    ]
  ],
  "l2012": [
    [
      "$ cargo run",
      "   Compiling unsafe-example v0.1.0 (<work>/l2012)",
      "warning: trait `Foo` is never used",
      " --> src/main.rs:2:14",
      "  |",
      "2 | unsafe trait Foo {",
      "  |              ^^^",
      "  |",
      "  = note: `#[warn(dead_code)]` (part of `#[warn(unused)]`) on by default",
      "warning: `unsafe-example` (bin \"unsafe-example\") generated 1 warning",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.12s",
      "     Running `target/debug/unsafe-example`"
    ]
  ],
  "missing": [
    [
      "$ cargo run",
      "   Compiling unsafe-example v0.1.0 (<work>/missing)",
      "error[E0133]: call to unsafe function `dangerous` is unsafe and requires unsafe block",
      " --> src/main.rs:5:5",
      "  |",
      "5 |     dangerous();",
      "  |     ^^^^^^^^^^^ call to unsafe function",
      "  |",
      "  = note: consult the function's documentation for information on how to avoid undefined behavior",
      "For more information about this error, try `rustc --explain E0133`.",
      "error: could not compile `unsafe-example` (bin \"unsafe-example\") due to 1 previous error"
    ]
  ],
  "staticref": [
    [
      "$ cargo run",
      "   Compiling unsafe-example v0.1.0 (<work>/staticref)",
      "error: creating a shared reference to mutable static",
      "  --> src/main.rs:16:33",
      "   |",
      "16 |         println!(\"COUNTER: {}\", COUNTER);",
      "   |                                 ^^^^^^^ shared reference to mutable static",
      "   |",
      "   = note: shared references to mutable statics are dangerous; it's undefined behavior if the static is mutated or if a mutable reference is created for it while the shared reference lives",
      "   = help: use a type that relies on \"interior mutability\" instead; to read more on this, visit <https://doc.rust-lang.org/reference/interior-mutability.html>",
      "   = note: for more information, see <https://doc.rust-lang.org/edition-guide/rust-2024/static-mut-references.html>",
      "   = note: `#[deny(static_mut_refs)]` (part of `#[deny(rust_2024_compatibility)]`) on by default",
      "error: could not compile `unsafe-example` (bin \"unsafe-example\") due to 1 previous error"
    ]
  ],
  "unsafefn": [
    [
      "$ cargo run",
      "   Compiling unsafe-example v0.1.0 (<work>/unsafefn)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.10s",
      "     Running `target/debug/unsafe-example`"
    ]
  ]
} as const;
