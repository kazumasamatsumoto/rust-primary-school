// scripts/logs.mjs が recorded/ep74 から作る。手で直さない。
export const LOGS = {
  "arms": [
    [
      "$ cargo run",
      "   Compiling types-example v0.1.0 (<work>/arms)",
      "error[E0308]: `match` arms have incompatible types",
      " --> src/main.rs:6:19",
      "  |",
      "4 |       let guess = match guess.trim().parse() {",
      "  |  _________________-",
      "5 | |         Ok(_) => 5,",
      "  | |                  - this is found to be of type `{integer}`",
      "6 | |         Err(_) => \"hello\",",
      "  | |                   ^^^^^^^ expected integer, found `&str`",
      "7 | |     };",
      "  | |_____- `match` arms have incompatible types",
      "For more information about this error, try `rustc --explain E0308`.",
      "error: could not compile `types-example` (bin \"types-example\") due to 1 previous error"
    ]
  ],
  "km": [
    [
      "$ cargo run",
      "   Compiling types-example v0.1.0 (<work>/km)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.59s",
      "     Running `target/debug/types-example`",
      "x + y = 10"
    ]
  ],
  "l2025": [
    [
      "$ cargo run",
      "   Compiling types-example v0.1.0 (<work>/l2025)",
      "warning: unused variable: `f`",
      " --> src/main.rs:3:9",
      "  |",
      "3 |     let f: Box<dyn Fn() + Send + 'static> = Box::new(|| println!(\"hi\"));",
      "  |         ^ help: if this is intentional, prefix it with an underscore: `_f`",
      "  |",
      "  = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default",
      "warning: unused variable: `f`",
      " --> src/main.rs:5:24",
      "  |",
      "5 |     fn takes_long_type(f: Box<dyn Fn() + Send + 'static>) {",
      "  |                        ^ help: if this is intentional, prefix it with an underscore: `_f`",
      "warning: function `takes_long_type` is never used",
      " --> src/main.rs:5:8",
      "  |",
      "5 |     fn takes_long_type(f: Box<dyn Fn() + Send + 'static>) {",
      "  |        ^^^^^^^^^^^^^^^",
      "  |",
      "  = note: `#[warn(dead_code)]` (part of `#[warn(unused)]`) on by default",
      "warning: function `returns_long_type` is never used",
      " --> src/main.rs:9:8",
      "  |",
      "9 |     fn returns_long_type() -> Box<dyn Fn() + Send + 'static> {",
      "  |        ^^^^^^^^^^^^^^^^^",
      "warning: `types-example` (bin \"types-example\") generated 4 warnings (run `cargo fix --bin \"types-example\" -p types-example` to apply 2 suggestions)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.17s",
      "     Running `target/debug/types-example`"
    ]
  ],
  "l2026": [
    [
      "$ cargo run",
      "   Compiling types-example v0.1.0 (<work>/l2026)",
      "warning: unused variable: `f`",
      " --> src/main.rs:5:9",
      "  |",
      "5 |     let f: Thunk = Box::new(|| println!(\"hi\"));",
      "  |         ^ help: if this is intentional, prefix it with an underscore: `_f`",
      "  |",
      "  = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default",
      "warning: unused variable: `f`",
      " --> src/main.rs:7:24",
      "  |",
      "7 |     fn takes_long_type(f: Thunk) {",
      "  |                        ^ help: if this is intentional, prefix it with an underscore: `_f`",
      "warning: function `takes_long_type` is never used",
      " --> src/main.rs:7:8",
      "  |",
      "7 |     fn takes_long_type(f: Thunk) {",
      "  |        ^^^^^^^^^^^^^^^",
      "  |",
      "  = note: `#[warn(dead_code)]` (part of `#[warn(unused)]`) on by default",
      "warning: function `returns_long_type` is never used",
      "  --> src/main.rs:11:8",
      "   |",
      "11 |     fn returns_long_type() -> Thunk {",
      "   |        ^^^^^^^^^^^^^^^^^",
      "warning: `types-example` (bin \"types-example\") generated 4 warnings (run `cargo fix --bin \"types-example\" -p types-example` to apply 2 suggestions)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.13s",
      "     Running `target/debug/types-example`"
    ]
  ],
  "maybe": [
    [
      "$ cargo run",
      "   Compiling types-example v0.1.0 (<work>/maybe)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.11s",
      "     Running `target/debug/types-example`",
      "12"
    ]
  ],
  "mixup": [
    [
      "$ cargo run",
      "   Compiling types-example v0.1.0 (<work>/mixup)",
      "error[E0308]: mismatched types",
      " --> src/main.rs:9:14",
      "  |",
      "9 |     print_mm(Meters(2));",
      "  |     -------- ^^^^^^^^^ expected `Millimeters`, found `Meters`",
      "  |     |",
      "  |     arguments to this function are incorrect",
      "  |",
      "note: function defined here",
      " --> src/main.rs:4:4",
      "  |",
      "4 | fn print_mm(mm: Millimeters) {",
      "  |    ^^^^^^^^ ---------------",
      "For more information about this error, try `rustc --explain E0308`.",
      "error: could not compile `types-example` (bin \"types-example\") due to 1 previous error"
    ]
  ],
  "nostr": [
    [
      "$ cargo run",
      "   Compiling types-example v0.1.0 (<work>/nostr)",
      "error[E0308]: mismatched types",
      " --> src/main.rs:3:19",
      "  |",
      "3 |     let s1: str = \"Hello there!\";",
      "  |             ---   ^^^^^^^^^^^^^^ expected `str`, found `&str`",
      "  |             |",
      "  |             expected due to this",
      "error[E0308]: mismatched types",
      " --> src/main.rs:4:19",
      "  |",
      "4 |     let s2: str = \"How's it going?\";",
      "  |             ---   ^^^^^^^^^^^^^^^^^ expected `str`, found `&str`",
      "  |             |",
      "  |             expected due to this",
      "error[E0277]: the size for values of type `str` cannot be known at compilation time",
      " --> src/main.rs:3:9",
      "  |",
      "3 |     let s1: str = \"Hello there!\";",
      "  |         ^^ doesn't have a size known at compile-time",
      "  |",
      "  = help: the trait `Sized` is not implemented for `str`",
      "  = note: all local variables must have a statically known size",
      "help: consider borrowing here",
      "  |",
      "3 |     let s1: &str = \"Hello there!\";",
      "  |             +",
      "error[E0277]: the size for values of type `str` cannot be known at compilation time",
      " --> src/main.rs:4:9",
      "  |",
      "4 |     let s2: str = \"How's it going?\";",
      "  |         ^^ doesn't have a size known at compile-time",
      "  |",
      "  = help: the trait `Sized` is not implemented for `str`",
      "  = note: all local variables must have a statically known size",
      "help: consider borrowing here",
      "  |",
      "4 |     let s2: &str = \"How's it going?\";",
      "  |             +",
      "Some errors have detailed explanations: E0277, E0308.",
      "For more information about an error, try `rustc --explain E0277`.",
      "error: could not compile `types-example` (bin \"types-example\") due to 4 previous errors"
    ]
  ],
  "size": [
    [
      "$ cargo run",
      "   Compiling types-example v0.1.0 (<work>/size)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.11s",
      "     Running `target/debug/types-example`",
      "usize: 8",
      "&u8:   8",
      "&str:  16"
    ]
  ],
  "sized": [
    [
      "$ cargo run",
      "   Compiling types-example v0.1.0 (<work>/sized)",
      "error[E0277]: the size for values of type `str` cannot be known at compilation time",
      " --> src/main.rs:6:13",
      "  |",
      "6 |     generic(\"Hello there!\");",
      "  |     ------- ^^^^^^^^^^^^^^ doesn't have a size known at compile-time",
      "  |     |",
      "  |     required by a bound introduced by this call",
      "  |",
      "  = help: the trait `Sized` is not implemented for `str`",
      "note: required by an implicit `Sized` bound in `generic`",
      " --> src/main.rs:1:12",
      "  |",
      "1 | fn generic<T>(t: &T) {",
      "  |            ^ required by the implicit `Sized` requirement on this type parameter in `generic`",
      "help: consider relaxing the implicit `Sized` restriction",
      "  |",
      "1 | fn generic<T: ?Sized>(t: &T) {",
      "  |             ++++++++",
      "For more information about this error, try `rustc --explain E0277`.",
      "error: could not compile `types-example` (bin \"types-example\") due to 1 previous error"
    ]
  ],
  "skip": [
    [
      "$ cargo run",
      "   Compiling types-example v0.1.0 (<work>/skip)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.13s",
      "     Running `target/debug/types-example`",
      "You guessed: 3",
      "You guessed: 7"
    ]
  ]
} as const;
