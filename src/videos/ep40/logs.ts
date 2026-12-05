// scripts/logs.mjs が recorded/ep40 から作る。手で直さない。
export const LOGS = {
  "l1223": [
    [
      "$ cargo run > output.txt",
      "   Compiling minigrep v0.1.0 (<work>/minigrep)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.18s",
      "     Running `target/debug/minigrep`"
    ],
    [
      "$ cat output.txt",
      "Problem parsing arguments: not enough arguments"
    ]
  ],
  "l1224": [
    [
      "$ cargo run > output.txt",
      "   Compiling minigrep v0.1.0 (<work>/minigrep)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.19s",
      "     Running `target/debug/minigrep`",
      "Problem parsing arguments: not enough arguments"
    ],
    [
      "$ cat output.txt"
    ],
    [
      "$ cargo run -- to poem.txt > output.txt",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.00s",
      "     Running `target/debug/minigrep to poem.txt`"
    ],
    [
      "$ cat output.txt",
      "Are you nobody, too?",
      "How dreary to be somebody!"
    ]
  ]
} as const;
