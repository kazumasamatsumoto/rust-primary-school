// scripts/logs.mjs が recorded/ep46 から作る。手で直さない。
export const LOGS = {
  "art": [
    [
      "$ cat src/main.rs",
      "use art::kinds::PrimaryColor;",
      "use art::utils::mix;",
      "fn main() {",
      "    let red = PrimaryColor::Red;",
      "    let yellow = PrimaryColor::Yellow;",
      "    mix(red, yellow);",
      "}"
    ],
    [
      "$ cargo build",
      "   Compiling art v0.1.0 (<work>/art_long)",
      "warning: unused variable: `c1`",
      "  --> src/lib.rs:30:16",
      "   |",
      "30 |     pub fn mix(c1: PrimaryColor, c2: PrimaryColor) -> SecondaryColor {",
      "   |                ^^ help: if this is intentional, prefix it with an underscore: `_c1`",
      "   |",
      "   = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default",
      "warning: unused variable: `c2`",
      "  --> src/lib.rs:30:34",
      "   |",
      "30 |     pub fn mix(c1: PrimaryColor, c2: PrimaryColor) -> SecondaryColor {",
      "   |                                  ^^ help: if this is intentional, prefix it with an underscore: `_c2`",
      "warning: `art` (lib) generated 2 warnings (run `cargo fix --lib -p art` to apply 2 suggestions)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.13s"
    ],
    [
      "$ cargo build",
      "   Compiling art v0.1.0 (<work>/art_short)",
      "warning: unused variable: `c1`",
      "  --> src/lib.rs:30:16",
      "   |",
      "30 |     pub fn mix(c1: PrimaryColor, c2: PrimaryColor) -> SecondaryColor {",
      "   |                ^^ help: if this is intentional, prefix it with an underscore: `_c1`",
      "   |",
      "   = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default",
      "warning: unused variable: `c2`",
      "  --> src/lib.rs:30:34",
      "   |",
      "30 |     pub fn mix(c1: PrimaryColor, c2: PrimaryColor) -> SecondaryColor {",
      "   |                                  ^^ help: if this is intentional, prefix it with an underscore: `_c2`",
      "warning: `art` (lib) generated 2 warnings (run `cargo fix --lib -p art` to apply 2 suggestions)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.13s"
    ]
  ],
  "doc": [
    [
      "$ cargo new my_crate --lib",
      "    Creating library `my_crate` package",
      "note: see more `Cargo.toml` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html"
    ],
    [
      "$ cargo test",
      "   Compiling my_crate v0.1.0 (<work>/my_crate)",
      "    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.10s",
      "     Running unittests src/lib.rs (target/debug/build/my_crate/cb21f4581ef4f60e/out/my_crate-cb21f4581ef4f60e)",
      "running 0 tests",
      "test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s",
      "   Doc-tests my_crate",
      "running 1 test",
      "test src/lib.rs - add_one (line 5) ... ok",
      "test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s",
      "all doctests ran in 0.44s; merged doctests compilation took 0.12s"
    ],
    [
      "$ cargo doc",
      " Documenting my_crate v0.1.0 (<work>/my_crate)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.10s",
      "   Generated <work>/my_crate/target/doc/my_crate/index.html"
    ]
  ],
  "docfail": [
    [
      "$ sed -n 11,13p src/lib.rs",
      "pub fn add_one(x: i32) -> i32 {",
      "    x + 2",
      "}"
    ],
    [
      "$ cargo test",
      "   Compiling my_crate v0.1.0 (<work>/my_crate)",
      "    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.06s",
      "     Running unittests src/lib.rs (target/debug/build/my_crate/cb21f4581ef4f60e/out/my_crate-cb21f4581ef4f60e)",
      "running 0 tests",
      "test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s",
      "   Doc-tests my_crate",
      "running 1 test",
      "test src/lib.rs - add_one (line 5) ... FAILED",
      "failures:",
      "---- src/lib.rs - add_one (line 5) stdout ----",
      "Test executable failed (exit status: 101).",
      "stderr:",
      "thread 'main' (538387631) panicked at <tmp>/rustdoctestRYIciU/doctest_bundle_2024.rs:9:1:",
      "assertion `left == right` failed",
      "  left: 6",
      " right: 7",
      "note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace",
      "failures:",
      "    src/lib.rs - add_one (line 5)",
      "test result: FAILED. 0 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s",
      "all doctests ran in 0.48s; merged doctests compilation took 0.11s",
      "error: doctest failed, to rerun pass `--doc`"
    ]
  ],
  "publish": [
    [
      "$ cat Cargo.toml",
      "[package]",
      "name = \"guessing_game\"",
      "version = \"0.1.0\"",
      "edition = \"2024\"",
      "[dependencies]"
    ],
    [
      "$ cargo publish --dry-run",
      "    Updating crates.io index",
      "warning: crate guessing_game@0.1.0 already exists on crates.io index",
      "warning: manifest has no description, license, license-file, documentation, homepage or repository",
      "  |",
      "  = note: see https://doc.rust-lang.org/cargo/reference/manifest.html#package-metadata for more info",
      "   Packaging guessing_game v0.1.0 (<work>/guessing_game)",
      "    Packaged 6 files, 1.1KiB (859B compressed)",
      "   Verifying guessing_game v0.1.0 (<work>/guessing_game)",
      "   Compiling guessing_game v0.1.0 (<work>/guessing_game/target/package/guessing_game-0.1.0)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.75s",
      "   Uploading guessing_game v0.1.0 (<work>/guessing_game)",
      "warning: aborting upload due to dry run"
    ],
    [
      "$ cat Cargo.toml",
      "[package]",
      "name = \"guessing_game\"",
      "version = \"0.1.0\"",
      "edition = \"2024\"",
      "description = \"A fun game where you guess what number the computer has chosen.\"",
      "license = \"MIT OR Apache-2.0\"",
      "[dependencies]"
    ],
    [
      "$ cargo publish --dry-run",
      "    Updating crates.io index",
      "warning: crate guessing_game@0.1.0 already exists on crates.io index",
      "warning: manifest has no documentation, homepage or repository",
      "  |",
      "  = note: see https://doc.rust-lang.org/cargo/reference/manifest.html#package-metadata for more info",
      "   Packaging guessing_game v0.1.0 (<work>/guessing_game)",
      "    Packaged 6 files, 1.3KiB (932B compressed)",
      "   Verifying guessing_game v0.1.0 (<work>/guessing_game)",
      "   Compiling guessing_game v0.1.0 (<work>/guessing_game/target/package/guessing_game-0.1.0)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.10s",
      "   Uploading guessing_game v0.1.0 (<work>/guessing_game)",
      "warning: aborting upload due to dry run"
    ]
  ]
} as const;
