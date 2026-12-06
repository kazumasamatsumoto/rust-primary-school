// scripts/logs.mjs が recorded/ep60 から作る。手で直さない。
export const LOGS = {
  "lazy": [
    [
      "$ cargo run -- \"https://www.rust-lang.org\"",
      "   Compiling hello-async v0.1.0 (<work>/hello-async)",
      "warning: unused implementer of `Future` that must be used",
      "  --> src/main.rs:10:9",
      "   |",
      "10 |         page_title(url); // await を付けない",
      "   |         ^^^^^^^^^^^^^^^",
      "   |",
      "   = note: futures do nothing unless you `.await` or poll them",
      "   = note: `#[warn(unused_must_use)]` (part of `#[warn(unused)]`) on by default",
      "warning: `hello-async` (bin \"hello-async\") generated 1 warning",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.25s",
      "     Running `target/debug/hello-async 'https://www.rust-lang.org'`",
      "page_title(https://www.rust-lang.org) を呼んだ"
    ]
  ],
  "no-runtime": [
    [
      "$ cargo build",
      "   Compiling hello-async v0.1.0 (<work>/hello-async)",
      "error[E0752]: `main` function is not allowed to be `async`",
      " --> src/main.rs:6:1",
      "  |",
      "6 | async fn main() {",
      "  | ^^^^^^^^^^^^^^^ `main` function is not allowed to be `async`",
      "For more information about this error, try `rustc --explain E0752`.",
      "error: could not compile `hello-async` (bin \"hello-async\") due to 1 previous error"
    ]
  ],
  "one-page": [
    [
      "$ cargo run -- \"https://www.rust-lang.org\"",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.06s",
      "     Running `target/debug/hello-async 'https://www.rust-lang.org'`",
      "The title for https://www.rust-lang.org was",
      "            Rust Programming Language"
    ]
  ],
  "race": [
    [
      "$ cargo run -- \"https://www.rust-lang.org\" \"https://doc.rust-lang.org\"",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.05s",
      "     Running `target/debug/hello-async 'https://www.rust-lang.org' 'https://doc.rust-lang.org'`",
      "https://doc.rust-lang.org returned first",
      "Its page title was: 'Rust Documentation'"
    ]
  ]
} as const;
