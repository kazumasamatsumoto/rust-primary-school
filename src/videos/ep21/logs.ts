// scripts/logs.mjs が recorded/ep21 から作る。手で直さない。
export const LOGS = {
  "dup": [
    [
      "$ cargo build",
      "   Compiling restaurant v0.1.0 (<work>/restaurant)",
      "error[E0252]: the name `Result` is defined multiple times",
      " --> src/lib.rs:2:5",
      "  |",
      "1 | use std::fmt::Result;",
      "  |     ---------------- previous import of the type `Result` here",
      "2 | use std::io::Result;",
      "  |     ^^^^^^^^^^^^^^^ `Result` reimported here",
      "  |",
      "  = note: `Result` must be defined only once in the type namespace of this module",
      "help: you can use `as` to change the binding name of the import",
      "  |",
      "2 | use std::io::Result as OtherResult;",
      "  |                     ++++++++++++++",
      "For more information about this error, try `rustc --explain E0252`.",
      "error: could not compile `restaurant` (lib) due to 1 previous error"
    ]
  ],
  "fix": [
    [
      "$ cargo build",
      "   Compiling restaurant v0.1.0 (<work>/restaurant)",
      "warning: function `add_to_waitlist` is never used",
      " --> src/lib.rs:3:16",
      "  |",
      "3 |         pub fn add_to_waitlist() {}",
      "  |                ^^^^^^^^^^^^^^^",
      "  |",
      "  = note: `#[warn(dead_code)]` (part of `#[warn(unused)]`) on by default",
      "warning: function `eat_at_restaurant` is never used",
      "  --> src/lib.rs:10:12",
      "   |",
      "10 |     pub fn eat_at_restaurant() {",
      "   |            ^^^^^^^^^^^^^^^^^",
      "warning: `restaurant` (lib) generated 2 warnings",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.06s"
    ]
  ],
  "l711": [
    [
      "$ cargo build",
      "   Compiling restaurant v0.1.0 (<work>/restaurant)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.07s"
    ]
  ],
  "l712": [
    [
      "$ cargo build",
      "   Compiling restaurant v0.1.0 (<work>/restaurant)",
      "error[E0433]: cannot find module or crate `hosting` in this scope",
      "  --> src/lib.rs:11:9",
      "   |",
      "11 |         hosting::add_to_waitlist();",
      "   |         ^^^^^^^ use of unresolved module or unlinked crate `hosting`",
      "   |",
      "   = help: if you wanted to use a crate named `hosting`, use `cargo add hosting` to add it to your `Cargo.toml`",
      "help: consider importing this module through its public re-export",
      "   |",
      "10 +     use crate::hosting;",
      "   |",
      "warning: unused import: `crate::front_of_house::hosting`",
      " --> src/lib.rs:7:5",
      "  |",
      "7 | use crate::front_of_house::hosting;",
      "  |     ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^",
      "  |",
      "  = note: `#[warn(unused_imports)]` (part of `#[warn(unused)]`) on by default",
      "For more information about this error, try `rustc --explain E0433`.",
      "warning: `restaurant` (lib) generated 1 warning",
      "error: could not compile `restaurant` (lib) due to 1 previous error; 1 warning emitted"
    ]
  ],
  "l713": [
    [
      "$ cargo build",
      "   Compiling restaurant v0.1.0 (<work>/restaurant)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.06s"
    ]
  ],
  "l714": [
    [
      "$ cargo run",
      "   Compiling restaurant v0.1.0 (<work>/restaurant)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.17s",
      "     Running `target/debug/restaurant`"
    ]
  ],
  "l715": [
    [
      "$ cargo build",
      "   Compiling restaurant v0.1.0 (<work>/restaurant)",
      "warning: function `function1` is never used",
      " --> src/lib.rs:5:4",
      "  |",
      "5 | fn function1() -> fmt::Result {",
      "  |    ^^^^^^^^^",
      "  |",
      "  = note: `#[warn(dead_code)]` (part of `#[warn(unused)]`) on by default",
      "warning: function `function2` is never used",
      "  --> src/lib.rs:12:4",
      "   |",
      "12 | fn function2() -> io::Result<()> {",
      "   |    ^^^^^^^^^",
      "warning: `restaurant` (lib) generated 2 warnings",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.08s"
    ]
  ],
  "l716": [
    [
      "$ cargo build",
      "   Compiling restaurant v0.1.0 (<work>/restaurant)",
      "warning: function `function1` is never used",
      " --> src/lib.rs:5:4",
      "  |",
      "5 | fn function1() -> Result {",
      "  |    ^^^^^^^^^",
      "  |",
      "  = note: `#[warn(dead_code)]` (part of `#[warn(unused)]`) on by default",
      "warning: function `function2` is never used",
      "  --> src/lib.rs:12:4",
      "   |",
      "12 | fn function2() -> IoResult<()> {",
      "   |    ^^^^^^^^^",
      "warning: `restaurant` (lib) generated 2 warnings",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.06s"
    ]
  ],
  "l717": [
    [
      "$ cargo build",
      "   Compiling restaurant v0.1.0 (<work>/restaurant)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.06s"
    ]
  ]
} as const;
