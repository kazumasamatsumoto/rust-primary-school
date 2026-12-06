// scripts/logs.mjs が recorded/ep50 から作る。手で直さない。
export const LOGS = {
  "box": [
    [
      "$ cargo run",
      "   Compiling box-example v0.1.0 (<work>/box-example)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.40s",
      "     Running `target/debug/box-example`",
      "b = 5"
    ]
  ],
  "cons": [
    [
      "$ cargo run",
      "   Compiling cons-list v0.1.0 (<work>/cons-list)",
      "error[E0072]: recursive type `List` has infinite size",
      " --> src/main.rs:1:1",
      "  |",
      "1 | enum List {",
      "  | ^^^^^^^^^",
      "2 |     Cons(i32, List),",
      "  |               ---- recursive without indirection",
      "  |",
      "help: insert some indirection (e.g., a `Box`, `Rc`, or `&`) to break the cycle",
      "  |",
      "2 |     Cons(i32, Box<List>),",
      "  |               ++++    +",
      "For more information about this error, try `rustc --explain E0072`.",
      "error: could not compile `cons-list` (bin \"cons-list\") due to 1 previous error"
    ]
  ],
  "consbox": [
    [
      "$ cargo run",
      "   Compiling cons-list v0.1.0 (<work>/cons-list)",
      "warning: unused variable: `list`",
      " --> src/main.rs:9:9",
      "  |",
      "9 |     let list = Cons(1, Box::new(Cons(2, Box::new(Cons(3, Box::new(Nil))))));",
      "  |         ^^^^ help: if this is intentional, prefix it with an underscore: `_list`",
      "  |",
      "  = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default",
      "warning: fields `0` and `1` are never read",
      " --> src/main.rs:2:10",
      "  |",
      "2 |     Cons(i32, Box<List>),",
      "  |     ---- ^^^  ^^^^^^^^^",
      "  |     |",
      "  |     fields in this variant",
      "  |",
      "  = note: `#[warn(dead_code)]` (part of `#[warn(unused)]`) on by default",
      "help: consider changing the fields to be of unit type to suppress this warning while preserving the field numbering, or remove the fields",
      "  |",
      "2 -     Cons(i32, Box<List>),",
      "2 +     Cons((), ()),",
      "  |",
      "warning: `cons-list` (bin \"cons-list\") generated 2 warnings (run `cargo fix --bin \"cons-list\" -p cons-list` to apply 1 suggestion)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.13s",
      "     Running `target/debug/cons-list`"
    ]
  ],
  "size": [
    [
      "$ cargo run",
      "   Compiling size v0.1.0 (<work>/size)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.13s",
      "     Running `target/debug/size`",
      "i32:       4 bytes",
      "Box<List>: 8 bytes",
      "List:      16 bytes"
    ]
  ]
} as const;
