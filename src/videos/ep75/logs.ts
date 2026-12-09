// scripts/logs.mjs が recorded/ep75 から作る。手で直さない。
export const LOGS = {
  "cap": [
    [
      "$ cargo run",
      "   Compiling functions-example v0.1.0 (<work>/cap)",
      "error[E0308]: mismatched types",
      " --> src/main.rs:8:29",
      "  |",
      "8 |     println!(\"{}\", do_twice(|x| x + n, 5));",
      "  |                    -------- ^^^^^^^^^ expected fn pointer, found closure",
      "  |                    |",
      "  |                    arguments to this function are incorrect",
      "  |",
      "  = note: expected fn pointer `fn(i32) -> i32`",
      "                found closure `{closure@src/main.rs:8:29: 8:32}`",
      "note: closures can only be coerced to `fn` types if they do not capture any variables",
      " --> src/main.rs:8:37",
      "  |",
      "8 |     println!(\"{}\", do_twice(|x| x + n, 5));",
      "  |                                     ^ `n` captured here",
      "note: function defined here",
      " --> src/main.rs:1:4",
      "  |",
      "1 | fn do_twice(f: fn(i32) -> i32, arg: i32) -> i32 {",
      "  |    ^^^^^^^^ -----------------",
      "For more information about this error, try `rustc --explain E0308`.",
      "error: could not compile `functions-example` (bin \"functions-example\") due to 1 previous error"
    ]
  ],
  "gen": [
    [
      "$ cargo run",
      "   Compiling functions-example v0.1.0 (<work>/gen)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.12s",
      "     Running `target/debug/functions-example`",
      "12",
      "30"
    ]
  ],
  "l2028": [
    [
      "$ cargo run",
      "   Compiling functions-example v0.1.0 (<work>/l2028)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.54s",
      "     Running `target/debug/functions-example`",
      "The answer is: 12"
    ]
  ],
  "l2033": [
    [
      "$ cargo run",
      "   Compiling functions-example v0.1.0 (<work>/l2033)",
      "error[E0308]: mismatched types",
      "  --> src/main.rs:2:44",
      "   |",
      " 2 |     let handlers = vec![returns_closure(), returns_initialized_closure(123)];",
      "   |                                            ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ expected opaque type, found a different opaque type",
      "...",
      " 9 | fn returns_closure() -> impl Fn(i32) -> i32 {",
      "   |                         ------------------- the expected opaque type",
      "...",
      "13 | fn returns_initialized_closure(init: i32) -> impl Fn(i32) -> i32 {",
      "   |                                              ------------------- the found opaque type",
      "   |",
      "   = note: expected opaque type `impl Fn(i32) -> i32`",
      "              found opaque type `impl Fn(i32) -> i32`",
      "   = note: distinct uses of `impl Trait` result in different opaque types",
      "For more information about this error, try `rustc --explain E0308`.",
      "error: could not compile `functions-example` (bin \"functions-example\") due to 1 previous error"
    ]
  ],
  "l2034": [
    [
      "$ cargo run",
      "   Compiling functions-example v0.1.0 (<work>/l2034)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.12s",
      "     Running `target/debug/functions-example`",
      "6",
      "128"
    ]
  ],
  "map": [
    [
      "$ cargo run",
      "   Compiling functions-example v0.1.0 (<work>/map)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.17s",
      "     Running `target/debug/functions-example`",
      "[\"1\", \"2\", \"3\"]",
      "[\"1\", \"2\", \"3\"]"
    ]
  ],
  "ret": [
    [
      "$ cargo run",
      "   Compiling functions-example v0.1.0 (<work>/ret)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.11s",
      "     Running `target/debug/functions-example`",
      "6"
    ]
  ],
  "retfn": [
    [
      "$ cargo run",
      "   Compiling functions-example v0.1.0 (<work>/retfn)",
      "error[E0308]: mismatched types",
      " --> src/main.rs:2:5",
      "  |",
      "1 | fn returns_initialized_closure(init: i32) -> fn(i32) -> i32 {",
      "  |                                              -------------- expected `fn(i32) -> i32` because of return type",
      "2 |     move |x| x + init",
      "  |     ^^^^^^^^^^^^^^^^^ expected fn pointer, found closure",
      "  |",
      "  = note: expected fn pointer `fn(i32) -> i32`",
      "                found closure `{closure@src/main.rs:2:5: 2:13}`",
      "note: closures can only be coerced to `fn` types if they do not capture any variables",
      " --> src/main.rs:2:18",
      "  |",
      "2 |     move |x| x + init",
      "  |                  ^^^^ `init` captured here",
      "help: change the return type to return a type-erased closure instead",
      "  |",
      "1 - fn returns_initialized_closure(init: i32) -> fn(i32) -> i32 {",
      "1 + fn returns_initialized_closure(init: i32) -> impl Fn(i32) -> i32 {",
      "  |",
      "For more information about this error, try `rustc --explain E0308`.",
      "error: could not compile `functions-example` (bin \"functions-example\") due to 1 previous error"
    ]
  ],
  "status": [
    [
      "$ cargo run",
      "   Compiling functions-example v0.1.0 (<work>/status)",
      "warning: field `0` is never read",
      " --> src/main.rs:3:15",
      "  |",
      "3 |         Value(u32),",
      "  |         ----- ^^^",
      "  |         |",
      "  |         field in this variant",
      "  |",
      "  = note: `#[warn(dead_code)]` (part of `#[warn(unused)]`) on by default",
      "help: consider changing the field to be of unit type to suppress this warning while preserving the field numbering, or remove the field",
      "  |",
      "3 -         Value(u32),",
      "3 +         Value(()),",
      "  |",
      "warning: variant `Stop` is never constructed",
      " --> src/main.rs:4:9",
      "  |",
      "2 |     enum Status {",
      "  |          ------ variant in this enum",
      "3 |         Value(u32),",
      "4 |         Stop,",
      "  |         ^^^^",
      "warning: `functions-example` (bin \"functions-example\") generated 2 warnings",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.13s",
      "     Running `target/debug/functions-example`",
      "20"
    ]
  ]
} as const;
