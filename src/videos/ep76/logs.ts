// scripts/logs.mjs が recorded/ep76 から作る。手で直さない。
export const LOGS = {
  "l2039": [
    [
      "$ cargo run",
      "   Compiling hello_macro v0.1.0 (<work>/l2039/hello_macro)",
      "   Compiling pancakes v0.1.0 (<work>/l2039/pancakes)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.13s",
      "     Running `target/debug/pancakes`",
      "Hello, Macro! My name is Pancakes!"
    ]
  ],
  "order": [
    [
      "$ cargo run",
      "   Compiling macros-example v0.1.0 (<work>/order)",
      "error: cannot find macro `say_hello` in this scope",
      " --> src/main.rs:2:5",
      "  |",
      "2 |     say_hello!();",
      "  |     ^^^^^^^^^ consider moving the definition of `say_hello` before this call",
      "  |",
      "note: a macro with the same name exists, but it appears later",
      " --> src/main.rs:5:14",
      "  |",
      "5 | macro_rules! say_hello {",
      "  |              ^^^^^^^^^",
      "warning: unused macro definition: `say_hello`",
      " --> src/main.rs:5:14",
      "  |",
      "5 | macro_rules! say_hello {",
      "  |              ^^^^^^^^^",
      "  |",
      "  = note: `#[warn(unused_macros)]` (part of `#[warn(unused)]`) on by default",
      "warning: `macros-example` (bin \"macros-example\") generated 1 warning",
      "error: could not compile `macros-example` (bin \"macros-example\") due to 1 previous error; 1 warning emitted"
    ]
  ],
  "pancakes": [
    [
      "$ cargo run",
      "   Compiling proc-macro2 v1.0.80",
      "   Compiling unicode-ident v1.0.12",
      "   Compiling hello_macro v0.1.0 (<work>/hello_macro)",
      "   Compiling quote v1.0.36",
      "   Compiling syn v2.0.59",
      "   Compiling hello_macro_derive v0.1.0 (<work>/hello_macro/hello_macro_derive)",
      "   Compiling pancakes v0.1.0 (<work>/pancakes)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 1.24s",
      "     Running `target/debug/pancakes`",
      "Hello, Macro! My name is Pancakes!"
    ]
  ],
  "semi": [
    [
      "$ cargo run",
      "   Compiling macros-example v0.1.0 (<work>/semi)",
      "error: no rules expected `;`",
      " --> src/main.rs:2:45",
      "  |",
      "2 |     let v: Vec<u32> = macros_example::vec![0; 3];",
      "  |                                             ^ no rules expected this token in macro call",
      "  |",
      "  = note: while trying to match `,`",
      "error: could not compile `macros-example` (bin \"macros-example\") due to 1 previous error"
    ]
  ],
  "strfy": [
    [
      "$ cargo run",
      "   Compiling macros-example v0.1.0 (<work>/strfy)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.12s",
      "     Running `target/debug/macros-example`",
      "1 + 2",
      "3"
    ]
  ],
  "vecrun": [
    [
      "$ cargo run",
      "   Compiling macros-example v0.1.0 (<work>/vecrun)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.13s",
      "     Running `target/debug/macros-example`",
      "[1, 2, 3]",
      "[\"a\", \"b\", \"c\", \"d\", \"e\"]"
    ]
  ],
  "waffles": [
    [
      "$ cargo run",
      "   Compiling proc-macro2 v1.0.80",
      "   Compiling unicode-ident v1.0.12",
      "   Compiling hello_macro v0.1.0 (<work>/waffles/hello_macro)",
      "   Compiling quote v1.0.36",
      "   Compiling syn v2.0.59",
      "   Compiling hello_macro_derive v0.1.0 (<work>/waffles/hello_macro/hello_macro_derive)",
      "   Compiling pancakes v0.1.0 (<work>/waffles/pancakes)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 1.46s",
      "     Running `target/debug/pancakes`",
      "Hello, Macro! My name is Pancakes!",
      "Hello, Macro! My name is Waffles!"
    ]
  ]
} as const;
