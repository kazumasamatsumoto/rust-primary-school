// scripts/logs.mjs が recorded/ep09 から作る。手で直さない。
export const LOGS = {
  "clone_run": [
    [
      "$ cargo run",
      "   Compiling ownership v0.1.0 (<work>/ownership)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.08s",
      "     Running `target/debug/ownership`",
      "s1 = hello, s2 = hello"
    ]
  ],
  "copy_run": [
    [
      "$ cargo run",
      "   Compiling ownership v0.1.0 (<work>/ownership)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.07s",
      "     Running `target/debug/ownership`",
      "x = 5, y = 5"
    ]
  ],
  "functions_run": [
    [
      "$ cargo run",
      "   Compiling ownership v0.1.0 (<work>/ownership)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.09s",
      "     Running `target/debug/ownership`",
      "hello",
      "5"
    ]
  ],
  "move_build": [
    [
      "$ cargo run",
      "   Compiling ownership v0.1.0 (<work>/ownership)",
      "error[E0382]: borrow of moved value: `s1`",
      " --> src/main.rs:6:16",
      "  |",
      "3 |     let s1 = String::from(\"hello\");",
      "  |         -- move occurs because `s1` has type `String`, which does not implement the `Copy` trait",
      "4 |     let s2 = s1;",
      "  |              -- value moved here",
      "5 |",
      "6 |     println!(\"{s1}, world!\");",
      "  |                ^^ value borrowed here after move",
      "  |",
      "help: consider cloning the value if the performance cost is acceptable",
      "  |",
      "4 |     let s2 = s1.clone();",
      "  |                ++++++++",
      "warning: unused variable: `s2`",
      " --> src/main.rs:4:9",
      "  |",
      "4 |     let s2 = s1;",
      "  |         ^^ help: if this is intentional, prefix it with an underscore: `_s2`",
      "  |",
      "  = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default",
      "For more information about this error, try `rustc --explain E0382`.",
      "warning: `ownership` (bin \"ownership\") generated 1 warning",
      "error: could not compile `ownership` (bin \"ownership\") due to 1 previous error; 1 warning emitted"
    ]
  ],
  "mutate_run": [
    [
      "$ cargo run",
      "   Compiling ownership v0.1.0 (<work>/ownership)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.77s",
      "     Running `target/debug/ownership`",
      "hello, world!"
    ]
  ],
  "replace_run": [
    [
      "$ cargo run",
      "   Compiling ownership v0.1.0 (<work>/ownership)",
      "warning: value assigned to `s` is never read",
      " --> src/main.rs:3:17",
      "  |",
      "3 |     let mut s = String::from(\"hello\");",
      "  |                 ^^^^^^^^^^^^^^^^^^^^^ this value is reassigned later and never used",
      "4 |     s = String::from(\"ahoy\");",
      "  |     - `s` is overwritten here before the previous value is read",
      "  |",
      "  = note: `#[warn(unused_assignments)]` (part of `#[warn(unused)]`) on by default",
      "warning: `ownership` (bin \"ownership\") generated 1 warning",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.10s",
      "     Running `target/debug/ownership`",
      "ahoy, world!"
    ]
  ],
  "tuple_run": [
    [
      "$ cargo run",
      "   Compiling ownership v0.1.0 (<work>/ownership)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.07s",
      "     Running `target/debug/ownership`",
      "The length of 'hello' is 5."
    ]
  ]
} as const;
