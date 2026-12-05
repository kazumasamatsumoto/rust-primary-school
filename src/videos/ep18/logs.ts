// scripts/logs.mjs が recorded/ep18 から作る。手で直さない。
export const LOGS = {
  "multi": [
    [
      "$ ls src src/bin",
      "src:",
      "bin",
      "lib.rs",
      "main.rs",
      "src/bin:",
      "second.rs"
    ],
    [
      "$ cargo build",
      "   Compiling my-project v0.1.0 (<work>/my-project)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.46s"
    ],
    [
      "$ cargo run",
      "error: `cargo run` could not determine which binary to run. Use the `--bin` option to specify a binary, or the `default-run` manifest key.",
      "available binaries: my-project, second"
    ],
    [
      "$ cargo run --bin second",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.00s",
      "     Running `target/debug/second`",
      "Hello from the library crate!"
    ]
  ],
  "new": [
    [
      "$ cargo new my-project",
      "    Creating binary (application) `my-project` package",
      "note: see more `Cargo.toml` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html"
    ],
    [
      "$ ls my-project",
      "Cargo.toml",
      "src"
    ],
    [
      "$ ls my-project/src",
      "main.rs"
    ],
    [
      "$ cat my-project/Cargo.toml",
      "[package]",
      "name = \"my-project\"",
      "version = \"0.1.0\"",
      "edition = \"2024\"",
      "[dependencies]"
    ]
  ],
  "run": [
    [
      "$ cargo run",
      "   Compiling my-project v0.1.0 (<work>/my-project)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.89s",
      "     Running `target/debug/my-project`",
      "Hello, world!"
    ]
  ]
} as const;
