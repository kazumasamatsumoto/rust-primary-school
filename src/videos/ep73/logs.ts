// scripts/logs.mjs が recorded/ep73 から作る。手で直さない。
export const LOGS = {
  "addout": [
    [
      "$ cargo run",
      "   Compiling traits-example v0.1.0 (<work>/addout)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.56s",
      "     Running `target/debug/traits-example`",
      "Point { x: 3, y: 3 }"
    ]
  ],
  "ambig": [
    [
      "$ cargo run",
      "   Compiling traits-example v0.1.0 (<work>/ambig)",
      "error[E0283]: type annotations needed for `Option<_>`",
      "  --> src/main.rs:25:9",
      "   |",
      "25 |     let n = counter.next();",
      "   |         ^           ---- type must be known at this point",
      "   |",
      "note: multiple `impl`s satisfying `Counter: Iterator<_>` found",
      "  --> src/main.rs:9:1",
      "   |",
      " 9 | impl Iterator<u32> for Counter {",
      "   | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^",
      "...",
      "16 | impl Iterator<String> for Counter {",
      "   | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^",
      "help: consider giving `n` an explicit type, where the type for type parameter `T` is specified",
      "   |",
      "25 |     let n: Option<T> = counter.next();",
      "   |          +++++++++++",
      "For more information about this error, try `rustc --explain E0283`.",
      "error: could not compile `traits-example` (bin \"traits-example\") due to 1 previous error"
    ]
  ],
  "display": [
    [
      "$ cargo run",
      "   Compiling traits-example v0.1.0 (<work>/display)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.14s",
      "     Running `target/debug/traits-example`",
      "**********",
      "*        *",
      "* (1, 3) *",
      "*        *",
      "**********"
    ]
  ],
  "l2015": [
    [
      "$ cargo run",
      "   Compiling traits-example v0.1.0 (<work>/l2015)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.13s",
      "     Running `target/debug/traits-example`"
    ]
  ],
  "l2018": [
    [
      "$ cargo run",
      "   Compiling traits-example v0.1.0 (<work>/l2018)",
      "warning: trait `Pilot` is never used",
      " --> src/main.rs:1:7",
      "  |",
      "1 | trait Pilot {",
      "  |       ^^^^^",
      "  |",
      "  = note: `#[warn(dead_code)]` (part of `#[warn(unused)]`) on by default",
      "warning: trait `Wizard` is never used",
      " --> src/main.rs:5:7",
      "  |",
      "5 | trait Wizard {",
      "  |       ^^^^^^",
      "warning: `traits-example` (bin \"traits-example\") generated 2 warnings",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.12s",
      "     Running `target/debug/traits-example`",
      "*waving arms furiously*"
    ]
  ],
  "l2019": [
    [
      "$ cargo run",
      "   Compiling traits-example v0.1.0 (<work>/l2019)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.12s",
      "     Running `target/debug/traits-example`",
      "This is your captain speaking.",
      "Up!",
      "*waving arms furiously*"
    ]
  ],
  "l2020": [
    [
      "$ cargo run",
      "   Compiling traits-example v0.1.0 (<work>/l2020)",
      "warning: trait `Animal` is never used",
      " --> src/main.rs:1:7",
      "  |",
      "1 | trait Animal {",
      "  |       ^^^^^^",
      "  |",
      "  = note: `#[warn(dead_code)]` (part of `#[warn(unused)]`) on by default",
      "warning: `traits-example` (bin \"traits-example\") generated 1 warning",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.13s",
      "     Running `target/debug/traits-example`",
      "A baby dog is called a Spot"
    ]
  ],
  "l2021": [
    [
      "$ cargo run",
      "   Compiling traits-example v0.1.0 (<work>/l2021)",
      "error[E0790]: cannot call associated function on trait without specifying the corresponding `impl` type",
      "  --> src/main.rs:21:43",
      "   |",
      " 2 |     fn baby_name() -> String;",
      "   |     ------------------------- `Animal::baby_name` defined here",
      "...",
      "21 |     println!(\"A baby dog is called a {}\", Animal::baby_name());",
      "   |                                           ^^^^^^^^^^^^^^^^^^^ cannot call associated function of trait",
      "   |",
      "help: use the fully-qualified path to the only available implementation",
      "   |",
      "21 |     println!(\"A baby dog is called a {}\", <Dog as Animal>::baby_name());",
      "   |                                           +++++++       +",
      "For more information about this error, try `rustc --explain E0790`.",
      "error: could not compile `traits-example` (bin \"traits-example\") due to 1 previous error"
    ]
  ],
  "l2022": [
    [
      "$ cargo run",
      "   Compiling traits-example v0.1.0 (<work>/l2022)",
      "warning: associated function `baby_name` is never used",
      " --> src/main.rs:8:8",
      "  |",
      "7 | impl Dog {",
      "  | -------- associated function in this implementation",
      "8 |     fn baby_name() -> String {",
      "  |        ^^^^^^^^^",
      "  |",
      "  = note: `#[warn(dead_code)]` (part of `#[warn(unused)]`) on by default",
      "warning: `traits-example` (bin \"traits-example\") generated 1 warning",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.11s",
      "     Running `target/debug/traits-example`",
      "A baby dog is called a puppy"
    ]
  ],
  "l2024": [
    [
      "$ cargo run",
      "   Compiling traits-example v0.1.0 (<work>/l2024)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.16s",
      "     Running `target/debug/traits-example`",
      "w = [hello, world]"
    ]
  ],
  "mmout": [
    [
      "$ cargo run",
      "   Compiling traits-example v0.1.0 (<work>/mmout)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.13s",
      "     Running `target/debug/traits-example`",
      "2500 mm"
    ]
  ],
  "nodisplay": [
    [
      "$ cargo run",
      "   Compiling traits-example v0.1.0 (<work>/nodisplay)",
      "error[E0277]: `Point` doesn't implement `std::fmt::Display`",
      "  --> src/main.rs:21:23",
      "   |",
      "21 | impl OutlinePrint for Point {}",
      "   |                       ^^^^^ unsatisfied trait bound",
      "   |",
      "help: the trait `std::fmt::Display` is not implemented for `Point`",
      "  --> src/main.rs:16:1",
      "   |",
      "16 | struct Point {",
      "   | ^^^^^^^^^^^^",
      "note: required by a bound in `OutlinePrint`",
      "  --> src/main.rs:3:21",
      "   |",
      " 3 | trait OutlinePrint: fmt::Display {",
      "   |                     ^^^^^^^^^^^^ required by this bound in `OutlinePrint`",
      "error[E0277]: `Point` doesn't implement `std::fmt::Display`",
      "  --> src/main.rs:26:7",
      "   |",
      "26 |     p.outline_print();",
      "   |       ^^^^^^^^^^^^^ unsatisfied trait bound",
      "   |",
      "help: the trait `std::fmt::Display` is not implemented for `Point`",
      "  --> src/main.rs:16:1",
      "   |",
      "16 | struct Point {",
      "   | ^^^^^^^^^^^^",
      "note: required by a bound in `OutlinePrint::outline_print`",
      "  --> src/main.rs:3:21",
      "   |",
      " 3 | trait OutlinePrint: fmt::Display {",
      "   |                     ^^^^^^^^^^^^ required by this bound in `OutlinePrint::outline_print`",
      " 4 |     fn outline_print(&self) {",
      "   |",
      "For more information about this error, try `rustc --explain E0277`.",
      "error: could not compile `traits-example` (bin \"traits-example\") due to 2 previous errors"
    ]
  ],
  "orphan": [
    [
      "$ cargo run",
      "   Compiling traits-example v0.1.0 (<work>/orphan)",
      "error[E0117]: only traits defined in the current crate can be implemented for types defined outside of the crate",
      " --> src/main.rs:3:1",
      "  |",
      "3 | impl fmt::Display for Vec<String> {",
      "  | ^^^^^^^^^^^^^^^^^^^^^^-----------",
      "  |                       |",
      "  |                       `Vec` is not defined in the current crate",
      "  |",
      "  = note: impl doesn't have any local type before any uncovered type parameters",
      "  = note: for more information see https://doc.rust-lang.org/reference/items/implementations.html#orphan-rules",
      "  = note: define and implement a trait or new type instead",
      "For more information about this error, try `rustc --explain E0117`.",
      "error: could not compile `traits-example` (bin \"traits-example\") due to 1 previous error"
    ]
  ],
  "reverse": [
    [
      "$ cargo run",
      "   Compiling traits-example v0.1.0 (<work>/reverse)",
      "error[E0369]: cannot add `Millimeters` to `Meters`",
      "  --> src/main.rs:15:27",
      "   |",
      "15 |     let total = Meters(2) + Millimeters(500);",
      "   |                 --------- ^ ---------------- Millimeters",
      "   |                 |",
      "   |                 Meters",
      "   |",
      "note: an implementation of `Add<Millimeters>` might be missing for `Meters`",
      "  --> src/main.rs:4:1",
      "   |",
      " 4 | struct Meters(u32);",
      "   | ^^^^^^^^^^^^^ must implement `Add<Millimeters>`",
      "note: the trait `Add` must be implemented",
      "  --> <rustup>/lib/rustlib/src/rust/library/core/src/ops/arith.rs:76:1",
      "   |",
      "76 | pub const trait Add<Rhs = Self> {",
      "   | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^",
      "For more information about this error, try `rustc --explain E0369`.",
      "error: could not compile `traits-example` (bin \"traits-example\") due to 1 previous error"
    ]
  ]
} as const;
