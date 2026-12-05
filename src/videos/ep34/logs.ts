// scripts/logs.mjs が recorded/ep34 から作る。手で直さない。
export const LOGS = {
  "common": [
    [
      "$ cargo test",
      "   Compiling adder v0.1.0 (<work>/adder)",
      "    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.17s",
      "     Running unittests src/lib.rs (target/debug/build/adder/2fa8a1f731f0667e/out/adder-2fa8a1f731f0667e)",
      "running 1 test",
      "test tests::internal ... ok",
      "test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s",
      "     Running tests/common.rs (target/debug/build/adder/12b41ab1ff331063/out/common-12b41ab1ff331063)",
      "running 0 tests",
      "test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s",
      "     Running tests/integration_test.rs (target/debug/build/adder/d189072ae8c7d824/out/integration_test-d189072ae8c7d824)",
      "running 1 test",
      "test it_adds_two ... ok",
      "test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s",
      "   Doc-tests adder",
      "running 0 tests",
      "test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s"
    ]
  ],
  "fixed": [
    [
      "$ cargo test",
      "   Compiling adder v0.1.0 (<work>/adder)",
      "    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.15s",
      "     Running unittests src/lib.rs (target/debug/build/adder/2fa8a1f731f0667e/out/adder-2fa8a1f731f0667e)",
      "running 1 test",
      "test tests::internal ... ok",
      "test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s",
      "     Running tests/integration_test.rs (target/debug/build/adder/d189072ae8c7d824/out/integration_test-d189072ae8c7d824)",
      "running 1 test",
      "test it_adds_two ... ok",
      "test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s",
      "   Doc-tests adder",
      "running 0 tests",
      "test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s"
    ]
  ],
  "l1112": [
    [
      "$ cargo test",
      "   Compiling adder v0.1.0 (<work>/adder)",
      "    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.12s",
      "     Running unittests src/lib.rs (target/debug/build/adder/2fa8a1f731f0667e/out/adder-2fa8a1f731f0667e)",
      "running 1 test",
      "test tests::internal ... ok",
      "test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s",
      "   Doc-tests adder",
      "running 0 tests",
      "test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s"
    ]
  ],
  "l1113": [
    [
      "$ cargo test",
      "   Compiling adder v0.1.0 (<work>/adder)",
      "    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.15s",
      "     Running unittests src/lib.rs (target/debug/build/adder/2fa8a1f731f0667e/out/adder-2fa8a1f731f0667e)",
      "running 1 test",
      "test tests::internal ... ok",
      "test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s",
      "     Running tests/integration_test.rs (target/debug/build/adder/d189072ae8c7d824/out/integration_test-d189072ae8c7d824)",
      "running 1 test",
      "test it_adds_two ... ok",
      "test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s",
      "   Doc-tests adder",
      "running 0 tests",
      "test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s"
    ]
  ],
  "onlyint": [
    [
      "$ cargo test --test integration_test",
      "   Compiling adder v0.1.0 (<work>/adder)",
      "    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.14s",
      "     Running tests/integration_test.rs (target/debug/build/adder/d189072ae8c7d824/out/integration_test-d189072ae8c7d824)",
      "running 1 test",
      "test it_adds_two ... ok",
      "test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s"
    ]
  ]
} as const;
