// scripts/logs.mjs が recorded/ep45 から作る。手で直さない。
export const LOGS = {
  "build": [
    [
      "$ cargo new hello_cargo",
      "    Creating binary (application) `hello_cargo` package",
      "note: see more `Cargo.toml` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html"
    ],
    [
      "$ cargo build",
      "   Compiling hello_cargo v0.1.0 (<work>/hello_cargo)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.10s"
    ],
    [
      "$ cargo build --release",
      "   Compiling hello_cargo v0.1.0 (<work>/hello_cargo)",
      "    Finished `release` profile [optimized] target(s) in 0.06s"
    ],
    [
      "$ ls target",
      "CACHEDIR.TAG",
      "debug",
      "release"
    ]
  ],
  "override": [
    [
      "$ cat Cargo.toml",
      "[package]",
      "name = \"hello_cargo\"",
      "version = \"0.1.0\"",
      "edition = \"2024\"",
      "[dependencies]",
      "[profile.dev]",
      "opt-level = 1"
    ],
    [
      "$ cargo build",
      "   Compiling hello_cargo v0.1.0 (<work>/hello_cargo)",
      "    Finished `dev` profile [optimized + debuginfo] target(s) in 0.05s"
    ],
    [
      "$ cargo build --release",
      "    Finished `release` profile [optimized] target(s) in 0.00s"
    ],
    [
      "$ cargo run",
      "    Finished `dev` profile [optimized + debuginfo] target(s) in 0.00s",
      "     Running `target/debug/hello_cargo`",
      "Hello, world!"
    ]
  ]
} as const;
