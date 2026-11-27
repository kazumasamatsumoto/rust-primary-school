// scripts/logs.mjs が recorded/ep02 から作る。手で直さない。
export const LOGS = {
  "first_part": [
    [
      "$ cargo run",
      "   Compiling guessing_game v0.1.0 (<work>/guessing_game)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.10s",
      "     Running `target/debug/guessing_game`",
      "Guess the number!",
      "Please input your guess.",
      "6",
      "You guessed: 6"
    ]
  ],
  "new_project": [
    [
      "$ cargo new guessing_game",
      "    Creating binary (application) `guessing_game` package",
      "note: see more `Cargo.toml` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html"
    ],
    [
      "$ cd guessing_game"
    ],
    [
      "$ cargo run",
      "   Compiling guessing_game v0.1.0 (<work>/guessing_game)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.09s",
      "     Running `target/debug/guessing_game`",
      "Hello, world!"
    ]
  ],
  "placeholder": [
    [
      "$ cargo run",
      "   Compiling placeholder v0.1.0 (<work>/ph)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.10s",
      "     Running `target/debug/placeholder`",
      "x = 5 and y + 2 = 12"
    ]
  ],
  "rand_build": [
    [
      "$ cargo build",
      "    Updating crates.io index",
      "     Locking 8 packages to latest Rust 1.95.0 compatible versions",
      "      Adding cfg-if v1.0.5",
      "      Adding chacha20 v0.10.2",
      "      Adding cpufeatures v0.3.1",
      "      Adding getrandom v0.4.3",
      "      Adding libc v0.2.191",
      "      Adding r-efi v6.0.0",
      "      Adding rand v0.10.4",
      "      Adding rand_core v0.10.1",
      " Downloading crates ...",
      "  Downloaded chacha20 v0.10.2",
      "  Downloaded rand_core v0.10.1",
      "  Downloaded rand v0.10.4",
      "   Compiling libc v0.2.191",
      "   Compiling getrandom v0.4.3",
      "   Compiling cfg-if v1.0.5",
      "   Compiling rand_core v0.10.1",
      "   Compiling chacha20 v0.10.2",
      "   Compiling rand v0.10.4",
      "   Compiling guessing_game v0.1.0 (<work>/guessing_game)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 1.56s"
    ],
    [
      "$ touch src/main.rs"
    ],
    [
      "$ cargo build",
      "   Compiling guessing_game v0.1.0 (<work>/guessing_game)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.06s"
    ],
    [
      "$ cargo update",
      "    Updating crates.io index",
      "     Locking 0 packages to latest Rust 1.95.0 compatible versions"
    ]
  ],
  "rand_run": [
    [
      "$ cargo run",
      "   Compiling guessing_game v0.1.0 (<work>/guessing_game)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.08s",
      "     Running `target/debug/guessing_game`",
      "Guess the number!",
      "The secret number is: 92",
      "Please input your guess.",
      "4",
      "You guessed: 4"
    ],
    [
      "$ cargo run",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.00s",
      "     Running `target/debug/guessing_game`",
      "Guess the number!",
      "The secret number is: 65",
      "Please input your guess.",
      "5",
      "You guessed: 5"
    ]
  ],
  "without_expect": [
    [
      "$ cargo build",
      "   Compiling guessing_game v0.1.0 (<work>/guessing_game)",
      "warning: unused `Result` that must be used",
      "  --> src/main.rs:10:5",
      "   |",
      "10 |     io::stdin().read_line(&mut guess);",
      "   |     ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^",
      "   |",
      "   = note: this `Result` may be an `Err` variant, which should be handled",
      "   = note: `#[warn(unused_must_use)]` (part of `#[warn(unused)]`) on by default",
      "help: use `let _ = ...` to ignore the resulting value",
      "   |",
      "10 |     let _ = io::stdin().read_line(&mut guess);",
      "   |     +++++++",
      "warning: `guessing_game` (bin \"guessing_game\") generated 1 warning",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.10s"
    ]
  ]
} as const;
