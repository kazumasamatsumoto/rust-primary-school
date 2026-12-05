// scripts/logs.mjs が recorded/ep31 から作る。手で直さない。
export const LOGS = {
  "l1016": [
    [
      "$ cargo run",
      "   Compiling chapter10 v0.1.0 (<work>/chapter10)",
      "error[E0597]: `x` does not live long enough",
      " --> src/main.rs:6:13",
      "  |",
      "5 |         let x = 5;",
      "  |             - binding `x` declared here",
      "6 |         r = &x;",
      "  |             ^^ borrowed value does not live long enough",
      "7 |     }",
      "  |     - `x` dropped here while still borrowed",
      "8 |",
      "9 |     println!(\"r: {r}\");",
      "  |                   - borrow later used here",
      "For more information about this error, try `rustc --explain E0597`.",
      "error: could not compile `chapter10` (bin \"chapter10\") due to 1 previous error"
    ]
  ],
  "l1018": [
    [
      "$ cargo run",
      "   Compiling chapter10 v0.1.0 (<work>/chapter10)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.17s",
      "     Running `target/debug/chapter10`",
      "r: 5"
    ]
  ],
  "l1020": [
    [
      "$ cargo run",
      "   Compiling chapter10 v0.1.0 (<work>/chapter10)",
      "error[E0106]: missing lifetime specifier",
      "  --> src/main.rs:10:33",
      "   |",
      "10 | fn longest(x: &str, y: &str) -> &str {",
      "   |               ----     ----     ^ expected named lifetime parameter",
      "   |",
      "   = help: this function's return type contains a borrowed value, but the signature does not say whether it is borrowed from `x` or `y`",
      "help: consider introducing a named lifetime parameter",
      "   |",
      "10 | fn longest<'a>(x: &'a str, y: &'a str) -> &'a str {",
      "   |           ++++     ++          ++          ++",
      "For more information about this error, try `rustc --explain E0106`.",
      "error: could not compile `chapter10` (bin \"chapter10\") due to 1 previous error"
    ]
  ],
  "l1021": [
    [
      "$ cargo run",
      "   Compiling chapter10 v0.1.0 (<work>/chapter10)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.13s",
      "     Running `target/debug/chapter10`",
      "The longest string is abcd"
    ]
  ],
  "l1022": [
    [
      "$ cargo run",
      "   Compiling chapter10 v0.1.0 (<work>/chapter10)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.12s",
      "     Running `target/debug/chapter10`",
      "The longest string is long string is long"
    ]
  ],
  "l1023": [
    [
      "$ cargo run",
      "   Compiling chapter10 v0.1.0 (<work>/chapter10)",
      "error[E0597]: `string2` does not live long enough",
      " --> src/main.rs:7:44",
      "  |",
      "6 |         let string2 = String::from(\"xyz\");",
      "  |             ------- binding `string2` declared here",
      "7 |         result = longest(string1.as_str(), string2.as_str());",
      "  |                                            ^^^^^^^ borrowed value does not live long enough",
      "8 |     }",
      "  |     - `string2` dropped here while still borrowed",
      "9 |     println!(\"The longest string is {result}\");",
      "  |                                      ------ borrow later used here",
      "For more information about this error, try `rustc --explain E0597`.",
      "error: could not compile `chapter10` (bin \"chapter10\") due to 1 previous error"
    ]
  ],
  "l1024": [
    [
      "$ cargo run",
      "   Compiling chapter10 v0.1.0 (<work>/chapter10)",
      "warning: unused variable: `i`",
      " --> src/main.rs:8:9",
      "  |",
      "8 |     let i = ImportantExcerpt {",
      "  |         ^ help: if this is intentional, prefix it with an underscore: `_i`",
      "  |",
      "  = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default",
      "warning: field `part` is never read",
      " --> src/main.rs:2:5",
      "  |",
      "1 | struct ImportantExcerpt<'a> {",
      "  |        ---------------- field in this struct",
      "2 |     part: &'a str,",
      "  |     ^^^^",
      "  |",
      "  = note: `#[warn(dead_code)]` (part of `#[warn(unused)]`) on by default",
      "warning: `chapter10` (bin \"chapter10\") generated 2 warnings (run `cargo fix --bin \"chapter10\" -p chapter10` to apply 1 suggestion)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.13s",
      "     Running `target/debug/chapter10`"
    ]
  ],
  "l1025": [
    [
      "$ cargo run",
      "   Compiling ownership v0.1.0 (<work>/chapter10)",
      "warning: unused variable: `word`",
      "  --> src/main.rs:19:9",
      "   |",
      "19 |     let word = first_word(&my_string[..]);",
      "   |         ^^^^ help: if this is intentional, prefix it with an underscore: `_word`",
      "   |",
      "   = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default",
      "warning: unused variable: `word`",
      "  --> src/main.rs:24:9",
      "   |",
      "24 |     let word = first_word(&my_string_literal[..]);",
      "   |         ^^^^ help: if this is intentional, prefix it with an underscore: `_word`",
      "warning: unused variable: `word`",
      "  --> src/main.rs:28:9",
      "   |",
      "28 |     let word = first_word(my_string_literal);",
      "   |         ^^^^ help: if this is intentional, prefix it with an underscore: `_word`",
      "warning: `ownership` (bin \"ownership\") generated 3 warnings (run `cargo fix --bin \"ownership\" -p ownership` to apply 3 suggestions)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.13s",
      "     Running `target/debug/ownership`"
    ]
  ],
  "n08": [
    [
      "$ cargo run",
      "   Compiling chapter10 v0.1.0 (<work>/chapter10)",
      "warning: unused variable: `y`",
      "  --> src/main.rs:10:28",
      "   |",
      "10 | fn longest<'a>(x: &'a str, y: &str) -> &'a str {",
      "   |                            ^ help: if this is intentional, prefix it with an underscore: `_y`",
      "   |",
      "   = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default",
      "warning: `chapter10` (bin \"chapter10\") generated 1 warning (run `cargo fix --bin \"chapter10\" -p chapter10` to apply 1 suggestion)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.11s",
      "     Running `target/debug/chapter10`",
      "The longest string is abcd"
    ]
  ],
  "n09": [
    [
      "$ cargo run",
      "   Compiling chapter10 v0.1.0 (<work>/chapter10)",
      "error[E0515]: cannot return value referencing local variable `result`",
      "  --> src/main.rs:12:5",
      "   |",
      "12 |     result.as_str()",
      "   |     ------^^^^^^^^^",
      "   |     |",
      "   |     returns a value referencing data owned by the current function",
      "   |     `result` is borrowed here",
      "warning: unused variable: `x`",
      "  --> src/main.rs:10:16",
      "   |",
      "10 | fn longest<'a>(x: &str, y: &str) -> &'a str {",
      "   |                ^ help: if this is intentional, prefix it with an underscore: `_x`",
      "   |",
      "   = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default",
      "warning: unused variable: `y`",
      "  --> src/main.rs:10:25",
      "   |",
      "10 | fn longest<'a>(x: &str, y: &str) -> &'a str {",
      "   |                         ^ help: if this is intentional, prefix it with an underscore: `_y`",
      "For more information about this error, try `rustc --explain E0515`.",
      "warning: `chapter10` (bin \"chapter10\") generated 2 warnings",
      "error: could not compile `chapter10` (bin \"chapter10\") due to 1 previous error; 2 warnings emitted"
    ]
  ],
  "n10": [
    [
      "$ cargo run",
      "   Compiling chapter10 v0.1.0 (<work>/chapter10)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.12s",
      "     Running `target/debug/chapter10`",
      "level: 3",
      "Attention please: Here is a quote",
      "part: Call me Ishmael"
    ]
  ],
  "n11": [
    [
      "$ cargo run",
      "   Compiling chapter10 v0.1.0 (<work>/chapter10)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.12s",
      "     Running `target/debug/chapter10`",
      "Announcement! Today is someone's birthday!",
      "The longest string is abcd"
    ]
  ]
} as const;
