// scripts/logs.mjs が recorded/ep14 から作る。手で直さない。
export const LOGS = {
  "area_run": [
    [
      "$ cargo run",
      "   Compiling rectangles v0.1.0 (<work>/rectangles)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.70s",
      "     Running `target/debug/rectangles`",
      "The area of the rectangle is 1500 square pixels."
    ]
  ],
  "field_run": [
    [
      "$ cargo run",
      "   Compiling rectangles v0.1.0 (<work>/rectangles)",
      "warning: field `height` is never read",
      " --> src/main.rs:4:5",
      "  |",
      "2 | struct Rectangle {",
      "  |        --------- field in this struct",
      "3 |     width: u32,",
      "4 |     height: u32,",
      "  |     ^^^^^^",
      "  |",
      "  = note: `Rectangle` has a derived impl for the trait `Debug`, but this is intentionally ignored during dead code analysis",
      "  = note: `#[warn(dead_code)]` (part of `#[warn(unused)]`) on by default",
      "warning: `rectangles` (bin \"rectangles\") generated 1 warning",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.12s",
      "     Running `target/debug/rectangles`",
      "The rectangle has a nonzero width; it is 30"
    ]
  ],
  "hold_run": [
    [
      "$ cargo run",
      "   Compiling rectangles v0.1.0 (<work>/rectangles)",
      "warning: method `area` is never used",
      " --> src/main.rs:9:8",
      "  |",
      "8 | impl Rectangle {",
      "  | -------------- method in this implementation",
      "9 |     fn area(&self) -> u32 {",
      "  |        ^^^^",
      "  |",
      "  = note: `#[warn(dead_code)]` (part of `#[warn(unused)]`) on by default",
      "warning: `rectangles` (bin \"rectangles\") generated 1 warning",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.11s",
      "     Running `target/debug/rectangles`",
      "Can rect1 hold rect2? true",
      "Can rect1 hold rect3? false"
    ]
  ],
  "multi_run": [
    [
      "$ cargo run",
      "   Compiling rectangles v0.1.0 (<work>/rectangles)",
      "warning: method `area` is never used",
      " --> src/main.rs:9:8",
      "  |",
      "8 | impl Rectangle {",
      "  | -------------- method in this implementation",
      "9 |     fn area(&self) -> u32 {",
      "  |        ^^^^",
      "  |",
      "  = note: `#[warn(dead_code)]` (part of `#[warn(unused)]`) on by default",
      "warning: `rectangles` (bin \"rectangles\") generated 1 warning",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.12s",
      "     Running `target/debug/rectangles`",
      "Can rect1 hold rect2? true",
      "Can rect1 hold rect3? false"
    ]
  ]
} as const;
