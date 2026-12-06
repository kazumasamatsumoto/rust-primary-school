// scripts/logs.mjs が recorded/ep61 から作る。手で直さない。
export const LOGS = {
  "channel": [
    [
      "$ cargo run",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.05s",
      "     Running `target/debug/hello-async`",
      "received 'hi'"
    ]
  ],
  "handle": [
    [
      "$ cargo run",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.05s",
      "     Running `target/debug/hello-async`",
      "hi number 1 from the first task!",
      "hi number 1 from the second task!",
      "hi number 2 from the second task!",
      "hi number 2 from the first task!",
      "hi number 3 from the second task!",
      "hi number 3 from the first task!",
      "hi number 4 from the second task!",
      "hi number 4 from the first task!",
      "hi number 5 from the first task!",
      "hi number 6 from the first task!",
      "hi number 7 from the first task!",
      "hi number 8 from the first task!",
      "hi number 9 from the first task!"
    ]
  ],
  "join": [
    [
      "$ cargo run",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.05s",
      "     Running `target/debug/hello-async`",
      "hi number 1 from the first task!",
      "hi number 1 from the second task!",
      "hi number 2 from the first task!",
      "hi number 2 from the second task!",
      "hi number 3 from the first task!",
      "hi number 3 from the second task!",
      "hi number 4 from the first task!",
      "hi number 4 from the second task!",
      "hi number 5 from the first task!",
      "hi number 6 from the first task!",
      "hi number 7 from the first task!",
      "hi number 8 from the first task!",
      "hi number 9 from the first task!"
    ]
  ],
  "many": [
    [
      "$ cargo run -q | perl stamp.pl",
      "2.4s  received 'hi'",
      "2.4s  received 'from'",
      "2.4s  received 'the'",
      "2.4s  received 'future'"
    ]
  ],
  "move": [
    [
      "$ cargo run -q | perl stamp.pl",
      "0.4s  received 'hi'",
      "0.9s  received 'from'",
      "1.4s  received 'the'",
      "1.9s  received 'future'"
    ]
  ],
  "multi": [
    [
      "$ cargo run -q | perl stamp.pl",
      "0.4s  received 'hi'",
      "0.4s  received 'more'",
      "0.9s  received 'from'",
      "1.4s  received 'the'",
      "1.9s  received 'messages'",
      "1.9s  received 'future'",
      "3.4s  received 'for'",
      "4.9s  received 'you'"
    ]
  ],
  "spawn": [
    [
      "$ cargo run",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.05s",
      "     Running `target/debug/hello-async`",
      "hi number 1 from the second task!",
      "hi number 1 from the first task!",
      "hi number 2 from the second task!",
      "hi number 2 from the first task!",
      "hi number 3 from the second task!",
      "hi number 3 from the first task!",
      "hi number 4 from the second task!",
      "hi number 4 from the first task!",
      "hi number 5 from the first task!"
    ]
  ],
  "two-blocks": [
    [
      "$ cargo run -q | perl stamp.pl",
      "0.4s  received 'hi'",
      "0.9s  received 'from'",
      "1.4s  received 'the'",
      "1.9s  received 'future'"
    ]
  ]
} as const;
