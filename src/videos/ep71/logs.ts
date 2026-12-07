// scripts/logs.mjs が recorded/ep71 から作る。手で直さない。
export const LOGS = {
  "chars": [
    [
      "$ cargo run",
      "   Compiling patterns v0.1.0 (<work>/chars)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.12s",
      "     Running `target/debug/patterns`",
      "early ASCII letter"
    ]
  ],
  "l1911": [
    [
      "$ cargo run",
      "   Compiling patterns v0.1.0 (<work>/l1911)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.14s",
      "     Running `target/debug/patterns`",
      "Matched, y = 5",
      "at the end: x = Some(5), y = 10"
    ]
  ],
  "l1912": [
    [
      "$ cargo run",
      "   Compiling patterns v0.1.0 (<work>/l1912)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.14s",
      "     Running `target/debug/patterns`"
    ]
  ],
  "l1913": [
    [
      "$ cargo run",
      "   Compiling patterns v0.1.0 (<work>/l1913)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.12s",
      "     Running `target/debug/patterns`"
    ]
  ],
  "l1914": [
    [
      "$ cargo run",
      "   Compiling patterns v0.1.0 (<work>/l1914)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.12s",
      "     Running `target/debug/patterns`",
      "On the y axis at 7"
    ]
  ],
  "l1915": [
    [
      "$ cargo run",
      "   Compiling patterns v0.1.0 (<work>/l1915)",
      "warning: variants `Quit`, `Move`, and `Write` are never constructed",
      " --> src/main.rs:2:5",
      "  |",
      "1 | enum Message {",
      "  |      ------- variants in this enum",
      "2 |     Quit,",
      "  |     ^^^^",
      "3 |     Move { x: i32, y: i32 },",
      "  |     ^^^^",
      "4 |     Write(String),",
      "  |     ^^^^^",
      "  |",
      "  = note: `#[warn(dead_code)]` (part of `#[warn(unused)]`) on by default",
      "warning: `patterns` (bin \"patterns\") generated 1 warning",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.14s",
      "     Running `target/debug/patterns`",
      "Change color to red 0, green 160, and blue 255"
    ]
  ],
  "l1916": [
    [
      "$ cargo run",
      "   Compiling patterns v0.1.0 (<work>/l1916)",
      "warning: variant `Rgb` is never constructed",
      " --> src/main.rs:2:5",
      "  |",
      "1 | enum Color {",
      "  |      ----- variant in this enum",
      "2 |     Rgb(i32, i32, i32),",
      "  |     ^^^",
      "  |",
      "  = note: `#[warn(dead_code)]` (part of `#[warn(unused)]`) on by default",
      "warning: variants `Quit`, `Move`, and `Write` are never constructed",
      " --> src/main.rs:7:5",
      "  |",
      "6 | enum Message {",
      "  |      ------- variants in this enum",
      "7 |     Quit,",
      "  |     ^^^^",
      "8 |     Move { x: i32, y: i32 },",
      "  |     ^^^^",
      "9 |     Write(String),",
      "  |     ^^^^^",
      "warning: `patterns` (bin \"patterns\") generated 2 warnings",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.12s",
      "     Running `target/debug/patterns`",
      "Change color to hue 0, saturation 160, value 255"
    ]
  ],
  "l1917": [
    [
      "$ cargo run",
      "   Compiling patterns v0.1.0 (<work>/l1917)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.12s",
      "     Running `target/debug/patterns`",
      "This code only uses the y parameter: 4"
    ]
  ],
  "l1918": [
    [
      "$ cargo run",
      "   Compiling patterns v0.1.0 (<work>/l1918)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.12s",
      "     Running `target/debug/patterns`",
      "Can't overwrite an existing customized value",
      "setting is Some(5)"
    ]
  ],
  "l1919": [
    [
      "$ cargo run",
      "   Compiling patterns v0.1.0 (<work>/l1919)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.13s",
      "     Running `target/debug/patterns`",
      "Some numbers: 2, 8, 32"
    ]
  ],
  "l1920": [
    [
      "$ cargo run",
      "   Compiling patterns v0.1.0 (<work>/l1920)",
      "warning: unused variable: `y`",
      " --> src/main.rs:3:9",
      "  |",
      "3 |     let y = 10;",
      "  |         ^ help: if this is intentional, prefix it with an underscore: `_y`",
      "  |",
      "  = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default",
      "warning: `patterns` (bin \"patterns\") generated 1 warning (run `cargo fix --bin \"patterns\" -p patterns` to apply 1 suggestion)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.12s",
      "     Running `target/debug/patterns`"
    ]
  ],
  "l1921": [
    [
      "$ cargo run",
      "   Compiling patterns v0.1.0 (<work>/l1921)",
      "error[E0382]: borrow of partially moved value: `s`",
      " --> src/main.rs:9:16",
      "  |",
      "5 |     if let Some(_s) = s {",
      "  |                 -- value partially moved here",
      "...",
      "9 |     println!(\"{s:?}\");",
      "  |                ^ value borrowed here after partial move",
      "  |",
      "  = note: partial move occurs because value has type `String`, which does not implement the `Copy` trait",
      "help: borrow this binding in the pattern to avoid moving the value",
      "  |",
      "5 |     if let Some(ref _s) = s {",
      "  |                 +++",
      "For more information about this error, try `rustc --explain E0382`.",
      "error: could not compile `patterns` (bin \"patterns\") due to 1 previous error"
    ]
  ],
  "l1922": [
    [
      "$ cargo run",
      "   Compiling patterns v0.1.0 (<work>/l1922)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.13s",
      "     Running `target/debug/patterns`",
      "found a string",
      "Some(\"Hello!\")"
    ]
  ],
  "l1923": [
    [
      "$ cargo run",
      "   Compiling patterns v0.1.0 (<work>/l1923)",
      "warning: fields `y` and `z` are never read",
      " --> src/main.rs:5:9",
      "  |",
      "3 |     struct Point {",
      "  |            ----- fields in this struct",
      "4 |         x: i32,",
      "5 |         y: i32,",
      "  |         ^",
      "6 |         z: i32,",
      "  |         ^",
      "  |",
      "  = note: `#[warn(dead_code)]` (part of `#[warn(unused)]`) on by default",
      "warning: `patterns` (bin \"patterns\") generated 1 warning",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.12s",
      "     Running `target/debug/patterns`",
      "x is 0"
    ]
  ],
  "l1924": [
    [
      "$ cargo run",
      "   Compiling patterns v0.1.0 (<work>/l1924)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.12s",
      "     Running `target/debug/patterns`",
      "Some numbers: 2, 32"
    ]
  ],
  "l1925": [
    [
      "$ cargo run",
      "   Compiling patterns v0.1.0 (<work>/l1925)",
      "error: `..` can only be used once per tuple pattern",
      " --> src/main.rs:5:22",
      "  |",
      "5 |         (.., second, ..) => {",
      "  |          --          ^^ can only be used once per tuple pattern",
      "  |          |",
      "  |          previously used here",
      "error: could not compile `patterns` (bin \"patterns\") due to 1 previous error"
    ]
  ],
  "l1926": [
    [
      "$ cargo run",
      "   Compiling patterns v0.1.0 (<work>/l1926)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.11s",
      "     Running `target/debug/patterns`",
      "The number 4 is even"
    ]
  ],
  "l1927": [
    [
      "$ cargo run",
      "   Compiling patterns v0.1.0 (<work>/l1927)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.12s",
      "     Running `target/debug/patterns`",
      "Default case, x = Some(5)",
      "at the end: x = Some(5), y = 10"
    ]
  ],
  "l1928": [
    [
      "$ cargo run",
      "   Compiling patterns v0.1.0 (<work>/l1928)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.12s",
      "     Running `target/debug/patterns`",
      "no"
    ]
  ],
  "l1929": [
    [
      "$ cargo run",
      "   Compiling patterns v0.1.0 (<work>/l1929)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.13s",
      "     Running `target/debug/patterns`",
      "Found an id in range: 5"
    ]
  ],
  "literals": [
    [
      "$ cargo run",
      "   Compiling patterns v0.1.0 (<work>/literals)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.53s",
      "     Running `target/debug/patterns`",
      "one"
    ]
  ],
  "multi": [
    [
      "$ cargo run",
      "   Compiling patterns v0.1.0 (<work>/multi)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.12s",
      "     Running `target/debug/patterns`",
      "one or two"
    ]
  ],
  "nested": [
    [
      "$ cargo run",
      "   Compiling patterns v0.1.0 (<work>/nested)",
      "warning: unused variable: `feet`",
      " --> src/main.rs:8:11",
      "  |",
      "8 |     let ((feet, inches), Point { x, y }) = ((3, 10), Point { x: 3, y: -10 });",
      "  |           ^^^^ help: if this is intentional, prefix it with an underscore: `_feet`",
      "  |",
      "  = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default",
      "warning: unused variable: `inches`",
      " --> src/main.rs:8:17",
      "  |",
      "8 |     let ((feet, inches), Point { x, y }) = ((3, 10), Point { x: 3, y: -10 });",
      "  |                 ^^^^^^ help: if this is intentional, prefix it with an underscore: `_inches`",
      "warning: unused variable: `x`",
      " --> src/main.rs:8:34",
      "  |",
      "8 |     let ((feet, inches), Point { x, y }) = ((3, 10), Point { x: 3, y: -10 });",
      "  |                                  ^ help: try ignoring the field: `x: _`",
      "warning: unused variable: `y`",
      " --> src/main.rs:8:37",
      "  |",
      "8 |     let ((feet, inches), Point { x, y }) = ((3, 10), Point { x: 3, y: -10 });",
      "  |                                     ^ help: try ignoring the field: `y: _`",
      "warning: `patterns` (bin \"patterns\") generated 4 warnings (run `cargo fix --bin \"patterns\" -p patterns` to apply 4 suggestions)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.12s",
      "     Running `target/debug/patterns`"
    ]
  ],
  "ranges": [
    [
      "$ cargo run",
      "   Compiling patterns v0.1.0 (<work>/ranges)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.12s",
      "     Running `target/debug/patterns`",
      "one through five"
    ]
  ]
} as const;
