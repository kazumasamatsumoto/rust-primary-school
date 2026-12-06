// scripts/logs.mjs が recorded/ep67 から作る。手で直さない。
export const LOGS = {
  "draw": [
    [
      "$ cargo run",
      "   Compiling gui v0.1.0 (<work>/gui)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.16s",
      "     Running `target/debug/gui`",
      "SelectBox 75x10 [\"Yes\", \"Maybe\", \"No\"]",
      "Button 50x10 [OK]"
    ]
  ],
  "generic": [
    [
      "$ cargo run",
      "   Compiling gui v0.1.0 (<work>/gui)",
      "error[E0308]: mismatched types",
      "  --> src/main.rs:25:13",
      "   |",
      "25 | /             Button {",
      "26 | |                 width: 50,",
      "27 | |                 height: 10,",
      "28 | |                 label: String::from(\"OK\"),",
      "29 | |             },",
      "   | |_____________^ expected `SelectBox`, found `Button`",
      "For more information about this error, try `rustc --explain E0308`.",
      "error: could not compile `gui` (bin \"gui\") due to 1 previous error"
    ]
  ],
  "run": [
    [
      "$ cargo run",
      "   Compiling gui v0.1.0 (<work>/gui)",
      "warning: fields `width`, `height`, and `options` are never read",
      " --> src/main.rs:4:5",
      "  |",
      "3 | struct SelectBox {",
      "  |        --------- fields in this struct",
      "4 |     width: u32,",
      "  |     ^^^^^",
      "5 |     height: u32,",
      "  |     ^^^^^^",
      "6 |     options: Vec<String>,",
      "  |     ^^^^^^^",
      "  |",
      "  = note: `#[warn(dead_code)]` (part of `#[warn(unused)]`) on by default",
      "warning: `gui` (bin \"gui\") generated 1 warning",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.65s",
      "     Running `target/debug/gui`"
    ]
  ],
  "string": [
    [
      "$ cargo run",
      "   Compiling gui v0.1.0 (<work>/gui)",
      "error[E0277]: the trait bound `String: Draw` is not satisfied",
      "  --> src/main.rs:5:26",
      "   |",
      " 5 |         components: vec![Box::new(String::from(\"Hi\"))],",
      "   |                          ^^^^^^^^^^^^^^^^^^^^^^^^^^^^ the trait `Draw` is not implemented for `String`",
      "   |",
      "help: the trait `Draw` is implemented for `Button`",
      "  --> src/lib.rs:23:1",
      "   |",
      "23 | impl Draw for Button {",
      "   | ^^^^^^^^^^^^^^^^^^^^",
      "   = note: required for the cast from `Box<String>` to `Box<dyn Draw>`",
      "For more information about this error, try `rustc --explain E0277`.",
      "error: could not compile `gui` (bin \"gui\") due to 1 previous error"
    ]
  ]
} as const;
