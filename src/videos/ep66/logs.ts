// scripts/logs.mjs が recorded/ep66 から作る。手で直さない。
export const LOGS = {
  "outside": [
    [
      "$ cargo build",
      "   Compiling avg v0.1.0 (<work>/avg)",
      "error[E0451]: fields `list` and `average` of struct `AveragedCollection` are private",
      " --> src/main.rs:5:9",
      "  |",
      "4 |     let _c = AveragedCollection {",
      "  |              ------------------ in this type",
      "5 |         list: vec![1, 2, 3],",
      "  |         ^^^^ private field",
      "6 |         average: 2.0,",
      "  |         ^^^^^^^ private field",
      "For more information about this error, try `rustc --explain E0451`.",
      "error: could not compile `avg` (bin \"avg\") due to 1 previous error"
    ]
  ],
  "reach": [
    [
      "$ cargo build",
      "   Compiling avg v0.1.0 (<work>/avg)",
      "error[E0616]: field `list` of struct `AveragedCollection` is private",
      " --> src/main.rs:6:7",
      "  |",
      "6 |     c.list.push(100);",
      "  |       ^^^^ private field",
      "For more information about this error, try `rustc --explain E0616`.",
      "error: could not compile `avg` (bin \"avg\") due to 1 previous error"
    ]
  ],
  "summary": [
    [
      "$ cargo run",
      "   Compiling summary v0.1.0 (<work>/summary)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.16s",
      "     Running `target/debug/summary`",
      "(Read more...)",
      "horse_ebooks: of course, as you probably already know, people"
    ]
  ],
  "use": [
    [
      "$ cargo run",
      "   Compiling avg v0.1.0 (<work>/avg)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.28s",
      "     Running `target/debug/avg`",
      "average: 3",
      "removed: Some(6)",
      "average: 1.5"
    ]
  ]
} as const;
