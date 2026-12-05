// scripts/logs.mjs が recorded/ep42 から作る。手で直さない。
export const LOGS = {
  "l1311": [
    [
      "$ cargo run",
      "   Compiling iterators v0.1.0 (<work>/iterators)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.11s",
      "     Running `target/debug/iterators`",
      "Got: 1",
      "Got: 2",
      "Got: 3"
    ]
  ],
  "l1312": [
    [
      "$ cargo test",
      "   Compiling iterators v0.1.0 (<work>/iterators)",
      "    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.14s",
      "     Running unittests src/lib.rs (target/debug/build/iterators/d9b17ee0d38b1a58/out/iterators-d9b17ee0d38b1a58)",
      "running 1 test",
      "test tests::iterator_demonstration ... ok",
      "test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s",
      "   Doc-tests iterators",
      "running 0 tests",
      "test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s"
    ]
  ],
  "l1313": [
    [
      "$ cargo test",
      "   Compiling iterators v0.1.0 (<work>/iterators)",
      "    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.12s",
      "     Running unittests src/lib.rs (target/debug/build/iterators/d9b17ee0d38b1a58/out/iterators-d9b17ee0d38b1a58)",
      "running 1 test",
      "test tests::iterator_sum ... ok",
      "test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s",
      "   Doc-tests iterators",
      "running 0 tests",
      "test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s"
    ]
  ],
  "l1314": [
    [
      "$ cargo run",
      "   Compiling iterators v0.1.0 (<work>/iterators)",
      "warning: unused `Map` that must be used",
      " --> src/main.rs:5:5",
      "  |",
      "5 |     v1.iter().map(|x| x + 1);",
      "  |     ^^^^^^^^^^^^^^^^^^^^^^^^",
      "  |",
      "  = note: iterators are lazy and do nothing unless consumed",
      "  = note: `#[warn(unused_must_use)]` (part of `#[warn(unused)]`) on by default",
      "help: use `let _ = ...` to ignore the resulting value",
      "  |",
      "5 |     let _ = v1.iter().map(|x| x + 1);",
      "  |     +++++++",
      "warning: `iterators` (bin \"iterators\") generated 1 warning",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.12s",
      "     Running `target/debug/iterators`"
    ]
  ],
  "l1315": [
    [
      "$ cargo run",
      "   Compiling iterators v0.1.0 (<work>/iterators)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.13s",
      "     Running `target/debug/iterators`"
    ]
  ],
  "l1316": [
    [
      "$ cargo test",
      "   Compiling shoe_size v0.1.0 (<work>/shoe_size)",
      "warning: struct `Shoe` is never constructed",
      " --> src/lib.rs:2:8",
      "  |",
      "2 | struct Shoe {",
      "  |        ^^^^",
      "  |",
      "  = note: `#[warn(dead_code)]` (part of `#[warn(unused)]`) on by default",
      "warning: function `shoes_in_size` is never used",
      " --> src/lib.rs:7:4",
      "  |",
      "7 | fn shoes_in_size(shoes: Vec<Shoe>, shoe_size: u32) -> Vec<Shoe> {",
      "  |    ^^^^^^^^^^^^^",
      "warning: `shoe_size` (lib) generated 2 warnings",
      "    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.14s",
      "     Running unittests src/lib.rs (target/debug/build/shoe_size/4b4f5733c37d92ed/out/shoe_size-4b4f5733c37d92ed)",
      "running 1 test",
      "test tests::filters_by_size ... ok",
      "test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s",
      "   Doc-tests shoe_size",
      "running 0 tests",
      "test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s"
    ]
  ]
} as const;
