// scripts/logs.mjs が recorded/ep10 から作る。手で直さない。
export const LOGS = {
  "change_build": [
    [
      "$ cargo run",
      "   Compiling ownership v0.1.0 (<work>/ownership)",
      "error[E0596]: cannot borrow `*some_string` as mutable, as it is behind a `&` reference",
      " --> src/main.rs:8:5",
      "  |",
      "8 |     some_string.push_str(\", world\");",
      "  |     ^^^^^^^^^^^ `some_string` is a `&` reference, so it cannot be borrowed as mutable",
      "  |",
      "help: consider changing this to be a mutable reference",
      "  |",
      "7 | fn change(some_string: &mut String) {",
      "  |                         +++",
      "For more information about this error, try `rustc --explain E0596`.",
      "error: could not compile `ownership` (bin \"ownership\") due to 1 previous error"
    ]
  ],
  "dangle_build": [
    [
      "$ cargo run",
      "   Compiling ownership v0.1.0 (<work>/ownership)",
      "error[E0106]: missing lifetime specifier",
      " --> src/main.rs:5:16",
      "  |",
      "5 | fn dangle() -> &String {",
      "  |                ^ expected named lifetime parameter",
      "  |",
      "  = help: this function's return type contains a borrowed value, but there is no value for it to be borrowed from",
      "help: consider using the `'static` lifetime, but this is uncommon unless you're returning a borrowed value from a `const` or a `static`",
      "  |",
      "5 | fn dangle() -> &'static String {",
      "  |                 +++++++",
      "help: instead, you are more likely to want to return an owned value",
      "  |",
      "5 - fn dangle() -> &String {",
      "5 + fn dangle() -> String {",
      "  |",
      "For more information about this error, try `rustc --explain E0106`.",
      "error: could not compile `ownership` (bin \"ownership\") due to 1 previous error"
    ]
  ],
  "mixed_build": [
    [
      "$ cargo run",
      "   Compiling ownership v0.1.0 (<work>/ownership)",
      "error[E0502]: cannot borrow `s` as mutable because it is also borrowed as immutable",
      " --> src/main.rs:7:14",
      "  |",
      "5 |     let r1 = &s; // no problem",
      "  |              -- immutable borrow occurs here",
      "6 |     let r2 = &s; // no problem",
      "7 |     let r3 = &mut s; // BIG PROBLEM",
      "  |              ^^^^^^ mutable borrow occurs here",
      "8 |",
      "9 |     println!(\"{r1}, {r2}, and {r3}\");",
      "  |                -- immutable borrow later used here",
      "For more information about this error, try `rustc --explain E0502`.",
      "error: could not compile `ownership` (bin \"ownership\") due to 1 previous error"
    ]
  ],
  "mut_ref_run": [
    [
      "$ cargo run",
      "   Compiling ownership v0.1.0 (<work>/ownership)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.27s",
      "     Running `target/debug/ownership`"
    ]
  ],
  "no_dangle_run": [
    [
      "$ cargo run",
      "   Compiling ownership v0.1.0 (<work>/ownership)",
      "warning: unused variable: `string`",
      " --> src/main.rs:2:9",
      "  |",
      "2 |     let string = no_dangle();",
      "  |         ^^^^^^ help: if this is intentional, prefix it with an underscore: `_string`",
      "  |",
      "  = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default",
      "warning: `ownership` (bin \"ownership\") generated 1 warning (run `cargo fix --bin \"ownership\" -p ownership` to apply 1 suggestion)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.33s",
      "     Running `target/debug/ownership`"
    ]
  ],
  "reference_run": [
    [
      "$ cargo run",
      "   Compiling ownership v0.1.0 (<work>/ownership)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 2.04s",
      "     Running `target/debug/ownership`",
      "The length of 'hello' is 5."
    ]
  ],
  "scope_ends_run": [
    [
      "$ cargo run",
      "   Compiling ownership v0.1.0 (<work>/ownership)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.28s",
      "     Running `target/debug/ownership`",
      "hello and hello",
      "hello"
    ]
  ],
  "separate_scopes_run": [
    [
      "$ cargo run",
      "   Compiling ownership v0.1.0 (<work>/ownership)",
      "warning: unused variable: `r1`",
      " --> src/main.rs:6:13",
      "  |",
      "6 |         let r1 = &mut s;",
      "  |             ^^ help: if this is intentional, prefix it with an underscore: `_r1`",
      "  |",
      "  = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default",
      "warning: unused variable: `r2`",
      " --> src/main.rs:9:9",
      "  |",
      "9 |     let r2 = &mut s;",
      "  |         ^^ help: if this is intentional, prefix it with an underscore: `_r2`",
      "warning: `ownership` (bin \"ownership\") generated 2 warnings (run `cargo fix --bin \"ownership\" -p ownership` to apply 2 suggestions)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.57s",
      "     Running `target/debug/ownership`"
    ]
  ],
  "two_mut_build": [
    [
      "$ cargo run",
      "   Compiling ownership v0.1.0 (<work>/ownership)",
      "error[E0499]: cannot borrow `s` as mutable more than once at a time",
      " --> src/main.rs:6:14",
      "  |",
      "5 |     let r1 = &mut s;",
      "  |              ------ first mutable borrow occurs here",
      "6 |     let r2 = &mut s;",
      "  |              ^^^^^^ second mutable borrow occurs here",
      "7 |",
      "8 |     println!(\"{r1}, {r2}\");",
      "  |                -- first borrow later used here",
      "For more information about this error, try `rustc --explain E0499`.",
      "error: could not compile `ownership` (bin \"ownership\") due to 1 previous error"
    ]
  ]
} as const;
