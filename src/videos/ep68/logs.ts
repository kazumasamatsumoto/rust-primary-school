// scripts/logs.mjs が recorded/ep68 から作る。手で直さない。
export const LOGS = {
  "noasref": [
    [
      "$ cargo run",
      "   Compiling blog v0.1.0 (<work>/noasref/blog)",
      "error[E0507]: cannot move out of `self.state` which is behind a shared reference",
      "    --> src/lib.rs:19:9",
      "     |",
      "  19 |         self.state.unwrap().content(self)",
      "     |         ^^^^^^^^^^ -------- `self.state` moved due to this method call",
      "     |         |",
      "     |         move occurs because `self.state` has type `Option<Box<dyn State>>`, which does not implement the `Copy` trait",
      "     |",
      "note: `std::option::Option::<T>::unwrap` takes ownership of the receiver `self`, which moves `self.state`",
      "    --> ~/.rustup/toolchains/stable-aarch64-apple-darwin/lib/rustlib/src/rust/library/core/src/option.rs:1013:25",
      "     |",
      "1013 |     pub const fn unwrap(self) -> T {",
      "     |                         ^^^^",
      "help: consider calling `.as_ref()` to borrow the value's contents",
      "     |",
      "  19 |         self.state.as_ref().unwrap().content(self)",
      "     |                   +++++++++",
      "help: consider calling `.as_mut()` to mutably borrow the value's contents",
      "     |",
      "  19 |         self.state.as_mut().unwrap().content(self)",
      "     |                   +++++++++",
      "help: you could `clone` the value and consume it, if the following trait bounds could be satisfied: `dyn State: Sized` and `dyn State: Clone`",
      "     |",
      "  19 |         <Option<Box<dyn State>> as Clone>::clone(&self.state).unwrap().content(self)",
      "     |         ++++++++++++++++++++++++++++++++++++++++++          +",
      "warning: unused variable: `post`",
      "  --> src/lib.rs:43:27",
      "   |",
      "43 |     fn content<'a>(&self, post: &'a Post) -> &'a str {",
      "   |                           ^^^^ help: if this is intentional, prefix it with an underscore: `_post`",
      "   |",
      "   = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default",
      "For more information about this error, try `rustc --explain E0507`.",
      "warning: `blog` (lib) generated 1 warning",
      "error: could not compile `blog` (lib) due to 1 previous error; 1 warning emitted"
    ]
  ],
  "print": [
    [
      "$ cargo run",
      "   Compiling blog v0.1.0 (<work>/print/blog)",
      "warning: unused variable: `post`",
      "  --> src/lib.rs:43:27",
      "   |",
      "43 |     fn content<'a>(&self, post: &'a Post) -> &'a str {",
      "   |                           ^^^^ help: if this is intentional, prefix it with an underscore: `_post`",
      "   |",
      "   = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default",
      "warning: `blog` (lib) generated 1 warning (run `cargo fix --lib -p blog` to apply 1 suggestion)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.15s",
      "     Running `target/debug/blog`",
      "draft:     []",
      "approve:   []",
      "review:    []",
      "published: [I ate a salad for lunch today]"
    ]
  ],
  "typed": [
    [
      "$ cargo run",
      "   Compiling blog v0.1.0 (<work>/ty/blog)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.13s",
      "     Running `target/debug/blog`"
    ]
  ],
  "typeerr": [
    [
      "$ cargo run",
      "   Compiling blog v0.1.0 (<work>/tyerr/blog)",
      "error[E0599]: no method named `content` found for struct `DraftPost` in the current scope",
      " --> src/main.rs:7:25",
      "  |",
      "7 |     println!(\"{}\", post.content());",
      "  |                         ^^^^^^^ private field, not a method",
      "For more information about this error, try `rustc --explain E0599`.",
      "error: could not compile `blog` (bin \"blog\") due to 1 previous error"
    ]
  ]
} as const;
