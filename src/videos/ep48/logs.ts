// scripts/logs.mjs が recorded/ep48 から作る。手で直さない。
export const LOGS = {
  "install": [
    [
      "$ export CARGO_INSTALL_ROOT=$WORK/root"
    ],
    [
      "$ cargo install ripgrep",
      "    Updating crates.io index",
      " Downloading crates ...",
      "  Downloaded ripgrep v16.0.0",
      "  Installing ripgrep v16.0.0",
      "    Updating crates.io index",
      "    Updating crates.io index",
      " Downloading crates ...",
      "  Downloaded anyhow v1.0.104",
      "  Downloaded encoding_rs_io v0.1.8",
      "  Downloaded grep-matcher v0.1.10",
      "  Downloaded grep v0.4.2",
      "  Downloaded multiversion_no_op v1.0.0",
      "  Downloaded scopeguard v1.2.0",
      "  Downloaded termcolor v1.4.1",
      "  Downloaded grep-regex v0.1.15",
      "  Downloaded grep-cli v0.1.13",
      "  Downloaded rustversion v1.0.23",
      "  Downloaded simdutf8 v0.1.5",
      "  Downloaded lexopt v0.3.2",
      "  Downloaded grep-searcher v0.1.18",
      "  Downloaded memmap2 v0.9.12",
      "  Downloaded textwrap v0.16.4",
      "  Downloaded grep-printer v0.3.2",
      "  Downloaded encoding_rs v0.8.44",
      "   Compiling memchr v2.8.3",
      "   Compiling regex-syntax v0.8.12",
      "   Compiling rustversion v1.0.23",
      "   Compiling libc v0.2.191",
      "   Compiling log v0.4.35",
      "   Compiling serde_core v1.0.229",
      "   Compiling simdutf8 v0.1.5",
      "   Compiling scopeguard v1.2.0",
      "   Compiling multiversion_no_op v1.0.0",
      "   Compiling cfg-if v1.0.5",
      "   Compiling zmij v1.0.23",
      "   Compiling crossbeam-utils v0.8.23",
      "   Compiling serde_json v1.0.154",
      "   Compiling crossbeam-epoch v0.9.21",
      "   Compiling serde v1.0.229",
      "   Compiling aho-corasick v1.1.5",
      "   Compiling grep-matcher v0.1.10",
      "   Compiling regex-automata v0.4.19",
      "   Compiling encoding_rs v0.8.44",
      "   Compiling itoa v1.0.19",
      "   Compiling crossbeam-deque v0.8.8",
      "   Compiling termcolor v1.4.1",
      "   Compiling anyhow v1.0.104",
      "   Compiling same-file v1.0.6",
      "   Compiling memmap2 v0.9.12",
      "   Compiling walkdir v2.5.1",
      "   Compiling bstr v1.14.0",
      "   Compiling ripgrep v16.0.0",
      "   Compiling textwrap v0.16.4",
      "   Compiling lexopt v0.3.2",
      "   Compiling globset v0.4.22",
      "   Compiling grep-regex v0.1.15",
      "   Compiling grep-cli v0.1.13",
      "   Compiling ignore v0.4.35",
      "   Compiling encoding_rs_io v0.1.8",
      "   Compiling grep-searcher v0.1.18",
      "   Compiling grep-printer v0.3.2",
      "   Compiling grep v0.4.2",
      "    Finished `release` profile [optimized + debuginfo] target(s) in 11.22s",
      "  Installing <work>/root/bin/rg",
      "   Installed package `ripgrep v16.0.0` (executable `rg`)",
      "warning: be sure to add `<work>/root/bin` to your PATH to be able to run the installed binaries"
    ],
    [
      "$ ls $CARGO_INSTALL_ROOT/bin",
      "rg"
    ],
    [
      "$ cargo install ripgrep",
      "    Updating crates.io index",
      "     Ignored package `ripgrep v16.0.0` is already installed, use --force to override",
      "warning: be sure to add `<work>/root/bin` to your PATH to be able to run the installed binaries"
    ],
    [
      "$ cargo install --list",
      "ripgrep v16.0.0:",
      "    rg"
    ]
  ],
  "run": [
    [
      "$ rg --version",
      "zsh: command not found: rg"
    ],
    [
      "$ export PATH=$CARGO_INSTALL_ROOT/bin:$PATH"
    ],
    [
      "$ which rg",
      "<work>/root/bin/rg"
    ],
    [
      "$ rg --version",
      "ripgrep 16.0.0",
      "features:-pcre2",
      "simd(compile):+NEON",
      "simd(runtime):+NEON",
      "PCRE2 is not available in this build of ripgrep."
    ],
    [
      "$ cat poem.txt",
      "I'm nobody! Who are you?",
      "Are you nobody, too?",
      "Then there's a pair of us - don't tell!",
      "They'd banish us, you know.",
      "How dreary to be somebody!",
      "How public, like a frog",
      "To tell your name the livelong day",
      "To an admiring bog!"
    ],
    [
      "$ rg body poem.txt",
      "I'm nobody! Who are you?",
      "Are you nobody, too?",
      "How dreary to be somebody!"
    ],
    [
      "$ rg -i -n \"how\" poem.txt",
      "6:How dreary to be somebody!",
      "7:How public, like a frog"
    ],
    [
      "$ rg --help | grep -A 4 USAGE",
      "USAGE:",
      "    rg [OPTIONS] PATTERN [PATH ...]",
      "    rg [OPTIONS] -e PATTERN ... [PATH ...]",
      "    rg [OPTIONS] -f PATTERNFILE ... [PATH ...]",
      "    rg [OPTIONS] --files [PATH ...]"
    ]
  ],
  "target": [
    [
      "$ cargo install rand",
      "    Updating crates.io index",
      "error: there is nothing to install in `rand v0.10.4`, because it has no binaries",
      "`cargo install` is only for installing programs, and can't be used with libraries.",
      "To use a library crate, add it as a dependency to a Cargo project with `cargo add`."
    ],
    [
      "$ cargo new hello",
      "    Creating binary (application) `hello` package",
      "note: see more `Cargo.toml` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html"
    ],
    [
      "$ cargo new greet --lib",
      "    Creating library `greet` package",
      "note: see more `Cargo.toml` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html"
    ],
    [
      "$ cargo install --path greet",
      "error: no packages found with binaries or examples"
    ],
    [
      "$ cargo install --path hello",
      "  Installing hello v0.1.0 (<work>/hello)",
      "   Compiling hello v0.1.0 (<work>/hello)",
      "    Finished `release` profile [optimized] target(s) in 0.12s",
      "  Installing <work>/root/bin/hello",
      "   Installed package `hello v0.1.0 (<work>/hello)` (executable `hello`)",
      "warning: be sure to add `<work>/root/bin` to your PATH to be able to run the installed binaries"
    ],
    [
      "$ export PATH=$CARGO_INSTALL_ROOT/bin:$PATH"
    ],
    [
      "$ hello",
      "Hello, world!"
    ],
    [
      "$ cargo install --list",
      "hello v0.1.0 (<work>/hello):",
      "    hello",
      "ripgrep v16.0.0:",
      "    rg"
    ],
    [
      "$ cargo uninstall ripgrep",
      "    Removing <work>/root/bin/rg"
    ],
    [
      "$ cargo install --list",
      "hello v0.1.0 (<work>/hello):",
      "    hello"
    ]
  ]
} as const;
