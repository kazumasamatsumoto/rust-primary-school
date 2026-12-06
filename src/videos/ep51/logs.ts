// scripts/logs.mjs が recorded/ep51 から作る。手で直さない。
export const LOGS = {
  "box": [
    [
      "$ cargo run",
      "   Compiling deref-example v0.1.0 (<work>/deref-example)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.10s",
      "     Running `target/debug/deref-example`"
    ]
  ],
  "deref": [
    [
      "$ cargo run",
      "   Compiling deref-example v0.1.0 (<work>/deref-example)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.07s",
      "     Running `target/debug/deref-example`"
    ]
  ],
  "hello": [
    [
      "$ cargo run",
      "   Compiling deref-example v0.1.0 (<work>/deref-example)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.10s",
      "     Running `target/debug/deref-example`",
      "Hello, Rust!"
    ]
  ],
  "hellomanual": [
    [
      "$ cargo run",
      "   Compiling deref-example v0.1.0 (<work>/deref-example)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.10s",
      "     Running `target/debug/deref-example`",
      "Hello, Rust!"
    ]
  ],
  "mybox": [
    [
      "$ cargo run",
      "   Compiling deref-example v0.1.0 (<work>/deref-example)",
      "error[E0614]: type `MyBox<{integer}>` cannot be dereferenced",
      "  --> src/main.rs:15:19",
      "   |",
      "15 |     assert_eq!(5, *y);",
      "   |                   ^^ can't be dereferenced",
      "For more information about this error, try `rustc --explain E0614`.",
      "error: could not compile `deref-example` (bin \"deref-example\") due to 1 previous error"
    ]
  ],
  "ref": [
    [
      "$ cargo run",
      "   Compiling deref-example v0.1.0 (<work>/deref-example)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.12s",
      "     Running `target/debug/deref-example`"
    ]
  ],
  "refcmp": [
    [
      "$ cargo run",
      "   Compiling deref-example v0.1.0 (<work>/deref-example)",
      "error[E0277]: can't compare `{integer}` with `&{integer}`",
      " --> src/main.rs:6:5",
      "  |",
      "6 |     assert_eq!(5, y);",
      "  |     ^^^^^^^^^^^^^^^^ no implementation for `{integer} == &{integer}`",
      "  |",
      "  = help: the trait `PartialEq<&{integer}>` is not implemented for `{integer}`",
      "  = help: the following other types implement trait `PartialEq<Rhs>`:",
      "            f128",
      "            f16",
      "            f32",
      "            f64",
      "            i128",
      "            i16",
      "            i32",
      "            i64",
      "          and 8 others",
      "For more information about this error, try `rustc --explain E0277`.",
      "error: could not compile `deref-example` (bin \"deref-example\") due to 1 previous error"
    ]
  ]
} as const;
