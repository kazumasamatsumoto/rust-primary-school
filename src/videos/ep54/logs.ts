// scripts/logs.mjs が recorded/ep54 から作る。手で直さない。
export const LOGS = {
  "immut": [
    [
      "$ cargo run",
      "   Compiling borrowing v0.1.0 (<work>/borrowing)",
      "error[E0596]: cannot borrow `x` as mutable, as it is not declared as mutable",
      " --> src/main.rs:3:13",
      "  |",
      "3 |     let y = &mut x;",
      "  |             ^^^^^^ cannot borrow as mutable",
      "  |",
      "help: consider changing this to be mutable",
      "  |",
      "2 |     let mut x = 5;",
      "  |         +++",
      "warning: unused variable: `y`",
      " --> src/main.rs:3:9",
      "  |",
      "3 |     let y = &mut x;",
      "  |         ^ help: if this is intentional, prefix it with an underscore: `_y`",
      "  |",
      "  = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default",
      "For more information about this error, try `rustc --explain E0596`.",
      "warning: `borrowing` (bin \"borrowing\") generated 1 warning",
      "error: could not compile `borrowing` (bin \"borrowing\") due to 1 previous error; 1 warning emitted"
    ]
  ],
  "mock": [
    [
      "$ cargo test",
      "   Compiling limit-tracker v0.1.0 (<work>/limit-tracker)",
      "error[E0596]: cannot borrow `self.sent_messages` as mutable, as it is behind a `&` reference",
      "  --> src/lib.rs:59:13",
      "   |",
      "59 |             self.sent_messages.push(String::from(message));",
      "   |             ^^^^^^^^^^^^^^^^^^ `self` is a `&` reference, so it cannot be borrowed as mutable",
      "   |",
      "help: consider changing this to be a mutable reference in the `impl` method and the `trait` definition",
      "   |",
      " 2 ~     fn send(&mut self, msg: &str);",
      " 3 | }",
      "...",
      "57 |     impl Messenger for MockMessenger {",
      "58 ~         fn send(&mut self, message: &str) {",
      "   |",
      "For more information about this error, try `rustc --explain E0596`.",
      "error: could not compile `limit-tracker` (lib test) due to 1 previous error"
    ]
  ],
  "refcell": [
    [
      "$ cargo test",
      "   Compiling limit-tracker v0.1.0 (<work>/limit-tracker)",
      "    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.38s",
      "     Running unittests src/lib.rs (target/debug/build/limit-tracker/4bf71a610ff5efb5/out/limit_tracker-4bf71a610ff5efb5)",
      "running 1 test",
      "test tests::it_sends_an_over_75_percent_warning_message ... ok",
      "test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s",
      "   Doc-tests limit_tracker",
      "running 0 tests",
      "test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s"
    ]
  ],
  "shared": [
    [
      "$ cargo run",
      "   Compiling cons-list v0.1.0 (<work>/cons-list)",
      "warning: fields `0` and `1` are never read",
      " --> src/main.rs:3:10",
      "  |",
      "3 |     Cons(Rc<RefCell<i32>>, Rc<List>),",
      "  |     ---- ^^^^^^^^^^^^^^^^  ^^^^^^^^",
      "  |     |",
      "  |     fields in this variant",
      "  |",
      "  = note: `List` has a derived impl for the trait `Debug`, but this is intentionally ignored during dead code analysis",
      "  = note: `#[warn(dead_code)]` (part of `#[warn(unused)]`) on by default",
      "help: consider changing the fields to be of unit type to suppress this warning while preserving the field numbering, or remove the fields",
      "  |",
      "3 -     Cons(Rc<RefCell<i32>>, Rc<List>),",
      "3 +     Cons((), ()),",
      "  |",
      "warning: `cons-list` (bin \"cons-list\") generated 1 warning",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.14s",
      "     Running `target/debug/cons-list`",
      "a after = Cons(RefCell { value: 15 }, Nil)",
      "b after = Cons(RefCell { value: 3 }, Cons(RefCell { value: 15 }, Nil))",
      "c after = Cons(RefCell { value: 4 }, Cons(RefCell { value: 15 }, Nil))"
    ]
  ],
  "twice": [
    [
      "$ cargo test",
      "   Compiling limit-tracker v0.1.0 (<work>/limit-tracker)",
      "    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.14s",
      "     Running unittests src/lib.rs (target/debug/build/limit-tracker/4bf71a610ff5efb5/out/limit_tracker-4bf71a610ff5efb5)",
      "running 1 test",
      "test tests::it_sends_an_over_75_percent_warning_message ... FAILED",
      "failures:",
      "---- tests::it_sends_an_over_75_percent_warning_message stdout ----",
      "thread 'tests::it_sends_an_over_75_percent_warning_message' (539210054) panicked at src/lib.rs:61:53:",
      "RefCell already borrowed",
      "note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace",
      "failures:",
      "    tests::it_sends_an_over_75_percent_warning_message",
      "test result: FAILED. 0 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s",
      "error: test failed, to rerun pass `--lib`"
    ]
  ]
} as const;
