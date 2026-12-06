// scripts/logs.mjs が recorded/ep49 から作る。手で直さない。
export const LOGS = {
  "builtin": [
    [
      "$ ls $HOME/.cargo/bin | grep \"^cargo-\"",
      "cargo-clippy",
      "cargo-fmt",
      "cargo-miri"
    ],
    [
      "$ cargo --list | grep -E \"^ +(clippy|fmt) \"",
      "    clippy               Checks a package to catch common mistakes and improve your Rust code.",
      "    fmt                  Formats all bin and lib files of the current crate using rustfmt."
    ],
    [
      "$ cargo fmt --version",
      "rustfmt 1.11.0-stable (20ddd01716 2026-11-25)"
    ],
    [
      "$ cargo clippy --version",
      "clippy 0.1.100 (20ddd01716 2026-11-25)"
    ]
  ],
  "make": [
    [
      "$ cargo hello",
      "error: no such command: `hello`",
      "help: a command with a similar name exists: `help`",
      "help: view all installed commands with `cargo --list`",
      "help: find a package to install `hello` with `cargo search cargo-hello`"
    ],
    [
      "$ cargo new cargo-hello",
      "    Creating binary (application) `cargo-hello` package",
      "note: see more `Cargo.toml` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html"
    ],
    [
      "$ cat cargo-hello/src/main.rs",
      "fn main() {",
      "    println!(\"Hello, world!\");",
      "}"
    ],
    [
      "$ cargo install --path cargo-hello",
      "  Installing cargo-hello v0.1.0 (<work>/cargo-hello)",
      "   Compiling cargo-hello v0.1.0 (<work>/cargo-hello)",
      "    Finished `release` profile [optimized] target(s) in 0.12s",
      "  Installing <work>/root/bin/cargo-hello",
      "   Installed package `cargo-hello v0.1.0 (<work>/cargo-hello)` (executable `cargo-hello`)",
      "warning: be sure to add `<work>/root/bin` to your PATH to be able to run the installed binaries"
    ],
    [
      "$ export PATH=$CARGO_INSTALL_ROOT/bin:$PATH"
    ]
  ],
  "run": [
    [
      "$ which cargo-hello",
      "<work>/root/bin/cargo-hello"
    ],
    [
      "$ cargo-hello",
      "Hello, world!"
    ],
    [
      "$ cargo hello",
      "Hello, world!"
    ],
    [
      "$ cargo --list | grep hello",
      "    hello"
    ],
    [
      "$ cargo uninstall cargo-hello",
      "    Removing <work>/root/bin/cargo-hello"
    ],
    [
      "$ cargo hello",
      "error: no such command: `hello`",
      "help: a command with a similar name exists: `help`",
      "help: view all installed commands with `cargo --list`",
      "help: find a package to install `hello` with `cargo search cargo-hello`"
    ]
  ]
} as const;
