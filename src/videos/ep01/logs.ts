// scripts/logs.mjs が recorded/ep01 から作る。手で直さない。
export const LOGS = {
  "cargo_more": [
    [
      "$ ls",
      "Cargo.lock",
      "Cargo.toml",
      "src",
      "target"
    ],
    [
      "$ ls target/debug",
      "build",
      "deps",
      "examples",
      "hello_cargo",
      "hello_cargo.d",
      "incremental"
    ],
    [
      "$ ls target/release",
      "build",
      "deps",
      "examples",
      "hello_cargo",
      "hello_cargo.d",
      "incremental"
    ],
    [
      "$ cargo run",
      "   Compiling hello_cargo v0.1.0 (<work>/hello_cargo)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.34s",
      "     Running `target/debug/hello_cargo`",
      "Hello, Rust!"
    ]
  ],
  "hello_cargo": [
    [
      "$ cargo new hello_cargo",
      "    Creating binary (application) `hello_cargo` package",
      "note: see more `Cargo.toml` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html"
    ],
    [
      "$ cd hello_cargo"
    ],
    [
      "$ ls -a",
      ".",
      "..",
      ".git",
      ".gitignore",
      "Cargo.toml",
      "src"
    ],
    [
      "$ cargo build",
      "   Compiling hello_cargo v0.1.0 (<work>/hello_cargo)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.08s"
    ],
    [
      "$ ./target/debug/hello_cargo",
      "Hello, world!"
    ],
    [
      "$ cargo run",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.00s",
      "     Running `target/debug/hello_cargo`",
      "Hello, world!"
    ],
    [
      "$ cargo check",
      "    Checking hello_cargo v0.1.0 (<work>/hello_cargo)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.02s"
    ],
    [
      "$ cargo build --release",
      "   Compiling hello_cargo v0.1.0 (<work>/hello_cargo)",
      "    Finished `release` profile [optimized] target(s) in 0.06s"
    ]
  ],
  "hello_world": [
    [
      "$ rustc --version",
      "rustc 1.95.0 (59807616e 2026-04-14)"
    ],
    [
      "$ cargo --version",
      "cargo 1.95.0 (f2d3ce0bd 2026-03-21)"
    ],
    [
      "$ rustc main.rs"
    ],
    [
      "$ ls",
      "main",
      "main.rs"
    ],
    [
      "$ ./main",
      "Hello, world!"
    ]
  ]
} as const;
