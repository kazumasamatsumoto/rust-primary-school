// scripts/logs.mjs が recorded/ep47 から作る。手で直さない。
export const LOGS = {
  "rand": [
    [
      "$ cat add_one/Cargo.toml",
      "[package]",
      "name = \"add_one\"",
      "version = \"0.1.0\"",
      "edition = \"2024\"",
      "[dependencies]",
      "rand = \"0.10.1\""
    ],
    [
      "$ cargo build",
      "    Updating crates.io index",
      "     Locking 8 packages to highest Rust 1.100.1 compatible versions",
      "      Adding cfg-if v1.0.5",
      "      Adding chacha20 v0.10.2",
      "      Adding cpufeatures v0.3.1",
      "      Adding getrandom v0.4.3",
      "      Adding libc v0.2.191",
      "      Adding r-efi v6.0.0",
      "      Adding rand v0.10.4",
      "      Adding rand_core v0.10.1",
      "   Compiling libc v0.2.191",
      "   Compiling getrandom v0.4.3",
      "   Compiling cfg-if v1.0.5",
      "   Compiling rand_core v0.10.1",
      "   Compiling chacha20 v0.10.2",
      "   Compiling rand v0.10.4",
      "   Compiling add_one v0.1.0 (<work>/add/add_one)",
      "warning: unused import: `rand`",
      " --> add_one/src/lib.rs:1:5",
      "  |",
      "1 | use rand;",
      "  |     ^^^^",
      "  |",
      "  = note: `#[warn(unused_imports)]` (part of `#[warn(unused)]`) on by default",
      "warning: `add_one` (lib) generated 1 warning (run `cargo fix --lib -p add_one` to apply 1 suggestion)",
      "   Compiling adder v0.1.0 (<work>/add/adder)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.92s"
    ],
    [
      "$ grep -A1 \"name = \\\"rand\\\"\" Cargo.lock",
      "name = \"rand\"",
      "version = \"0.10.4\""
    ],
    [
      "$ find . -name Cargo.lock -not -path \"./target/*\"",
      "./Cargo.lock"
    ],
    [
      "$ cargo build",
      "warning: unused import: `rand`",
      " --> add_one/src/lib.rs:1:5",
      "  |",
      "1 | use rand;",
      "  |     ^^^^",
      "  |",
      "  = note: `#[warn(unused_imports)]` (part of `#[warn(unused)]`) on by default",
      "warning: `add_one` (lib) generated 1 warning (run `cargo fix --lib -p add_one` to apply 1 suggestion)",
      "   Compiling adder v0.1.0 (<work>/add/adder)",
      "error[E0432]: unresolved import `rand`",
      " --> adder/src/main.rs:2:5",
      "  |",
      "2 | use rand;",
      "  |     ^^^^ no external crate `rand`",
      "For more information about this error, try `rustc --explain E0432`.",
      "error: could not compile `adder` (bin \"adder\") due to 1 previous error"
    ],
    [
      "$ cat adder/Cargo.toml",
      "[package]",
      "name = \"adder\"",
      "version = \"0.1.0\"",
      "edition = \"2024\"",
      "[dependencies]",
      "add_one = { path = \"../add_one\" }",
      "rand = \"0.10.1\""
    ],
    [
      "$ cargo build",
      "warning: unused import: `rand`",
      " --> add_one/src/lib.rs:1:5",
      "  |",
      "1 | use rand;",
      "  |     ^^^^",
      "  |",
      "  = note: `#[warn(unused_imports)]` (part of `#[warn(unused)]`) on by default",
      "warning: `add_one` (lib) generated 1 warning (run `cargo fix --lib -p add_one` to apply 1 suggestion)",
      "   Compiling adder v0.1.0 (<work>/add/adder)",
      "warning: unused import: `rand`",
      " --> adder/src/main.rs:2:5",
      "  |",
      "2 | use rand;",
      "  |     ^^^^",
      "  |",
      "  = note: `#[warn(unused_imports)]` (part of `#[warn(unused)]`) on by default",
      "warning: `adder` (bin \"adder\") generated 1 warning (run `cargo fix --bin \"adder\" -p adder` to apply 1 suggestion)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.06s"
    ],
    [
      "$ grep -A1 \"name = \\\"rand\\\"\" Cargo.lock",
      "name = \"rand\"",
      "version = \"0.10.4\""
    ],
    [
      "$ grep -c \"name = \\\"rand\\\"\" Cargo.lock",
      "1"
    ]
  ],
  "test": [
    [
      "$ cargo test",
      "   Compiling add_one v0.1.0 (<work>/add/add_one)",
      "   Compiling adder v0.1.0 (<work>/add/adder)",
      "    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.08s",
      "     Running unittests src/lib.rs (target/debug/build/add_one/c5610d57911ec869/out/add_one-c5610d57911ec869)",
      "running 1 test",
      "test tests::it_works ... ok",
      "test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s",
      "     Running unittests src/main.rs (target/debug/build/adder/46af2ebb712ffe50/out/adder-46af2ebb712ffe50)",
      "running 0 tests",
      "test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s",
      "   Doc-tests add_one",
      "running 0 tests",
      "test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s"
    ],
    [
      "$ cargo test -p add_one",
      "    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.00s",
      "     Running unittests src/lib.rs (target/debug/build/add_one/c5610d57911ec869/out/add_one-c5610d57911ec869)",
      "running 1 test",
      "test tests::it_works ... ok",
      "test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s",
      "   Doc-tests add_one",
      "running 0 tests",
      "test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s"
    ]
  ],
  "ws": [
    [
      "$ mkdir add"
    ],
    [
      "$ cat Cargo.toml",
      "[workspace]",
      "resolver = \"3\""
    ],
    [
      "$ cargo new adder",
      "    Creating binary (application) `adder` package",
      "      Adding `adder` as member of workspace at `<work>/add`",
      "note: see more `Cargo.toml` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html"
    ],
    [
      "$ cat Cargo.toml",
      "[workspace]",
      "resolver = \"3\"",
      "members = [\"adder\"]"
    ],
    [
      "$ cargo build",
      "   Compiling adder v0.1.0 (<work>/add/adder)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.10s"
    ],
    [
      "$ find . -name \".*\" ! -name . -prune -o -path ./target -print -prune -o -print | sort",
      ".",
      "./Cargo.lock",
      "./Cargo.toml",
      "./adder",
      "./adder/Cargo.toml",
      "./adder/src",
      "./adder/src/main.rs",
      "./target"
    ],
    [
      "$ cargo new add_one --lib",
      "    Creating library `add_one` package",
      "      Adding `add_one` as member of workspace at `<work>/add`",
      "note: see more `Cargo.toml` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html"
    ],
    [
      "$ cat Cargo.toml",
      "[workspace]",
      "resolver = \"3\"",
      "members = [\"add_one\",\"adder\"]"
    ],
    [
      "$ find . -name \".*\" ! -name . -prune -o -path ./target -print -prune -o -print | sort",
      ".",
      "./Cargo.lock",
      "./Cargo.toml",
      "./add_one",
      "./add_one/Cargo.toml",
      "./add_one/src",
      "./add_one/src/lib.rs",
      "./adder",
      "./adder/Cargo.toml",
      "./adder/src",
      "./adder/src/main.rs",
      "./target"
    ],
    [
      "$ cat adder/src/main.rs",
      "fn main() {",
      "    let num = 10;",
      "    println!(\"Hello, world! {num} plus one is {}!\", add_one::add_one(num));",
      "}"
    ],
    [
      "$ cargo build",
      "   Compiling add_one v0.1.0 (<work>/add/add_one)",
      "   Compiling adder v0.1.0 (<work>/add/adder)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.07s"
    ],
    [
      "$ cargo run -p adder",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.00s",
      "     Running `target/debug/adder`",
      "Hello, world! 10 plus one is 11!"
    ],
    [
      "$ cargo clean",
      "     Removed 72 files, 1.7MiB total"
    ],
    [
      "$ cd adder && cargo build; cd ..",
      "   Compiling add_one v0.1.0 (<work>/add/add_one)",
      "   Compiling adder v0.1.0 (<work>/add/adder)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.13s"
    ],
    [
      "$ ls adder",
      "Cargo.toml",
      "src"
    ],
    [
      "$ ls",
      "Cargo.lock",
      "Cargo.toml",
      "add_one",
      "adder",
      "target"
    ]
  ]
} as const;
