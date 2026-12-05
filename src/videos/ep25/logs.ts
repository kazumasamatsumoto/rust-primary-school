// scripts/logs.mjs が recorded/ep25 から作る。手で直さない。
export const LOGS = {
  "iterate": [
    [
      "$ cargo run",
      "   Compiling collections v0.1.0 (<work>/collections)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.15s",
      "     Running `target/debug/collections`",
      "Blue: 10",
      "Yellow: 50"
    ],
    [
      "$ cargo run",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.00s",
      "     Running `target/debug/collections`",
      "Blue: 10",
      "Yellow: 50"
    ],
    [
      "$ cargo run",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.00s",
      "     Running `target/debug/collections`",
      "Blue: 10",
      "Yellow: 50"
    ],
    [
      "$ cargo run",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.00s",
      "     Running `target/debug/collections`",
      "Blue: 10",
      "Yellow: 50"
    ]
  ],
  "l820": [
    [
      "$ cargo run",
      "   Compiling collections v0.1.0 (<work>/collections)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.45s",
      "     Running `target/debug/collections`"
    ]
  ],
  "l821print": [
    [
      "$ cargo run",
      "   Compiling collections v0.1.0 (<work>/collections)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.15s",
      "     Running `target/debug/collections`",
      "Some(10)",
      "10",
      "None",
      "0"
    ]
  ],
  "l822moved": [
    [
      "$ cargo run",
      "   Compiling collections v0.1.0 (<work>/collections)",
      "error[E0382]: borrow of moved value: `field_name`",
      " --> src/main.rs:9:16",
      "  |",
      "4 |     let field_name = String::from(\"Favorite color\");",
      "  |         ---------- move occurs because `field_name` has type `String`, which does not implement the `Copy` trait",
      "...",
      "8 |     map.insert(field_name, field_value);",
      "  |                ---------- value moved here",
      "9 |     println!(\"{field_name}\");",
      "  |                ^^^^^^^^^^ value borrowed here after move",
      "  |",
      "help: consider cloning the value if the performance cost is acceptable",
      "  |",
      "8 |     map.insert(field_name.clone(), field_value);",
      "  |                          ++++++++",
      "For more information about this error, try `rustc --explain E0382`.",
      "error: could not compile `collections` (bin \"collections\") due to 1 previous error"
    ]
  ],
  "l823": [
    [
      "$ cargo run",
      "   Compiling collections v0.1.0 (<work>/collections)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.14s",
      "     Running `target/debug/collections`",
      "{\"Blue\": 25}"
    ]
  ],
  "l824": [
    [
      "$ cargo run",
      "   Compiling collections v0.1.0 (<work>/collections)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.15s",
      "     Running `target/debug/collections`",
      "{\"Blue\": 10, \"Yellow\": 50}"
    ]
  ],
  "l825": [
    [
      "$ cargo run",
      "   Compiling collections v0.1.0 (<work>/collections)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.15s",
      "     Running `target/debug/collections`",
      "{\"wonderful\": 1, \"hello\": 1, \"world\": 2}"
    ],
    [
      "$ cargo run",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.00s",
      "     Running `target/debug/collections`",
      "{\"world\": 2, \"hello\": 1, \"wonderful\": 1}"
    ],
    [
      "$ cargo run",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.00s",
      "     Running `target/debug/collections`",
      "{\"wonderful\": 1, \"hello\": 1, \"world\": 2}"
    ],
    [
      "$ cargo run",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.00s",
      "     Running `target/debug/collections`",
      "{\"world\": 2, \"wonderful\": 1, \"hello\": 1}"
    ],
    [
      "$ cargo run",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.00s",
      "     Running `target/debug/collections`",
      "{\"wonderful\": 1, \"world\": 2, \"hello\": 1}"
    ]
  ]
} as const;
