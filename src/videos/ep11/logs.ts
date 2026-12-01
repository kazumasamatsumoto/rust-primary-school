// scripts/logs.mjs が recorded/ep11 から作る。手で直さない。
export const LOGS = {
  "array_run": [
    [
      "$ cargo run",
      "   Compiling ownership v0.1.0 (<work>/ownership)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.49s",
      "     Running `target/debug/ownership`"
    ]
  ],
  "index_run": [
    [
      "$ cargo run",
      "   Compiling ownership v0.1.0 (<work>/ownership)",
      "warning: unused variable: `word`",
      "  --> src/main.rs:17:9",
      "   |",
      "17 |     let word = first_word(&s); // word will get the value 5",
      "   |         ^^^^ help: if this is intentional, prefix it with an underscore: `_word`",
      "   |",
      "   = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default",
      "warning: `ownership` (bin \"ownership\") generated 1 warning (run `cargo fix --bin \"ownership\" -p ownership` to apply 1 suggestion)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 2.88s",
      "     Running `target/debug/ownership`"
    ]
  ],
  "slice_error_build": [
    [
      "$ cargo run",
      "   Compiling ownership v0.1.0 (<work>/ownership)",
      "error[E0502]: cannot borrow `s` as mutable because it is also borrowed as immutable",
      "  --> src/main.rs:19:5",
      "   |",
      "17 |     let word = first_word(&s);",
      "   |                           -- immutable borrow occurs here",
      "18 |",
      "19 |     s.clear(); // error!",
      "   |     ^^^^^^^^^ mutable borrow occurs here",
      "20 |",
      "21 |     println!(\"the first word is: {word}\");",
      "   |                                   ---- immutable borrow later used here",
      "For more information about this error, try `rustc --explain E0502`.",
      "error: could not compile `ownership` (bin \"ownership\") due to 1 previous error"
    ]
  ],
  "slice_run": [
    [
      "$ cargo run",
      "   Compiling ownership v0.1.0 (<work>/ownership)",
      "warning: unused variable: `hello`",
      " --> src/main.rs:5:9",
      "  |",
      "5 |     let hello = &s[0..5];",
      "  |         ^^^^^ help: if this is intentional, prefix it with an underscore: `_hello`",
      "  |",
      "  = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default",
      "warning: unused variable: `world`",
      " --> src/main.rs:6:9",
      "  |",
      "6 |     let world = &s[6..11];",
      "  |         ^^^^^ help: if this is intentional, prefix it with an underscore: `_world`",
      "warning: `ownership` (bin \"ownership\") generated 2 warnings (run `cargo fix --bin \"ownership\" -p ownership` to apply 2 suggestions)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.42s",
      "     Running `target/debug/ownership`"
    ]
  ],
  "usage_run": [
    [
      "$ cargo run",
      "   Compiling ownership v0.1.0 (<work>/ownership)",
      "warning: unused variable: `word`",
      "  --> src/main.rs:20:9",
      "   |",
      "20 |     let word = first_word(&my_string[0..6]);",
      "   |         ^^^^ help: if this is intentional, prefix it with an underscore: `_word`",
      "   |",
      "   = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default",
      "warning: unused variable: `word`",
      "  --> src/main.rs:21:9",
      "   |",
      "21 |     let word = first_word(&my_string[..]);",
      "   |         ^^^^ help: if this is intentional, prefix it with an underscore: `_word`",
      "warning: unused variable: `word`",
      "  --> src/main.rs:24:9",
      "   |",
      "24 |     let word = first_word(&my_string);",
      "   |         ^^^^ help: if this is intentional, prefix it with an underscore: `_word`",
      "warning: unused variable: `word`",
      "  --> src/main.rs:30:9",
      "   |",
      "30 |     let word = first_word(&my_string_literal[0..6]);",
      "   |         ^^^^ help: if this is intentional, prefix it with an underscore: `_word`",
      "warning: unused variable: `word`",
      "  --> src/main.rs:31:9",
      "   |",
      "31 |     let word = first_word(&my_string_literal[..]);",
      "   |         ^^^^ help: if this is intentional, prefix it with an underscore: `_word`",
      "warning: unused variable: `word`",
      "  --> src/main.rs:35:9",
      "   |",
      "35 |     let word = first_word(my_string_literal);",
      "   |         ^^^^ help: if this is intentional, prefix it with an underscore: `_word`",
      "warning: `ownership` (bin \"ownership\") generated 6 warnings (run `cargo fix --bin \"ownership\" -p ownership` to apply 6 suggestions)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.46s",
      "     Running `target/debug/ownership`"
    ]
  ]
} as const;
