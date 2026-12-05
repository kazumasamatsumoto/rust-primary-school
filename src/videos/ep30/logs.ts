// scripts/logs.mjs が recorded/ep30 から作る。手で直さない。
export const LOGS = {
  "l1015": [
    [
      "$ cargo run",
      "   Compiling pair v0.1.0 (<work>/pair)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.06s",
      "     Running `target/debug/pair`",
      "The largest member is y = 7"
    ],
    [
      "$ cargo run",
      "   Compiling pair v0.1.0 (<work>/pair)",
      "error[E0599]: the method `cmp_display` exists for struct `Pair<Dot>`, but its trait bounds were not satisfied",
      "    --> src/main.rs:28:10",
      "     |",
      "   3 | struct Pair<T> {",
      "     | -------------- method `cmp_display` not found for this struct",
      "...",
      "  24 | struct Dot;",
      "     | ---------- doesn't satisfy `Dot: PartialOrd` or `Dot: std::fmt::Display`",
      "...",
      "  28 |     pair.cmp_display();",
      "     |          ^^^^^^^^^^^ method cannot be called on `Pair<Dot>` due to unsatisfied trait bounds",
      "     |",
      "note: the following trait bounds were not satisfied:",
      "      `Dot: PartialOrd`",
      "      `Dot: std::fmt::Display`",
      "    --> src/main.rs:14:9",
      "     |",
      "  14 | impl<T: Display + PartialOrd> Pair<T> {",
      "     |         ^^^^^^^   ^^^^^^^^^^  -------",
      "     |         |         |",
      "     |         |         unsatisfied trait bound introduced here",
      "     |         unsatisfied trait bound introduced here",
      "note: the trait `std::fmt::Display` must be implemented",
      "    --> ~/.rustup/toolchains/stable-aarch64-apple-darwin/lib/rustlib/src/rust/library/core/src/fmt/mod.rs:1187:1",
      "     |",
      "1187 | pub trait Display: PointeeSized {",
      "     | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^",
      "help: consider annotating `Dot` with `#[derive(PartialEq, PartialOrd)]`",
      "     |",
      "  24 + #[derive(PartialEq, PartialOrd)]",
      "  25 | struct Dot;",
      "     |",
      "For more information about this error, try `rustc --explain E0599`.",
      "error: could not compile `pair` (bin \"pair\") due to 1 previous error"
    ]
  ],
  "n01": [
    [
      "$ cargo run",
      "   Compiling aggregator v0.1.0 (<work>/aggregator)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.09s",
      "     Running `target/debug/aggregator`",
      "1 new post: horse_ebooks: of course, as you probably already know, people"
    ]
  ],
  "n02": [
    [
      "$ cargo run",
      "   Compiling aggregator v0.1.0 (<work>/aggregator)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.10s",
      "     Running `target/debug/aggregator`",
      "New article available! (Read more...)"
    ]
  ],
  "n03": [
    [
      "$ cargo run",
      "   Compiling aggregator v0.1.0 (<work>/aggregator)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.10s",
      "     Running `target/debug/aggregator`",
      "1 new post: (Read more from @horse_ebooks...)"
    ]
  ],
  "n06": [
    [
      "$ cargo build",
      "   Compiling aggregator v0.1.0 (<work>/aggregator)",
      "error[E0308]: `if` and `else` have incompatible types",
      "  --> src/lib.rs:46:9",
      "   |",
      "33 | /       if switch {",
      "34 | | /         NewsArticle {",
      "35 | | |             headline: String::from(",
      "36 | | |                 \"Penguins win the Stanley Cup Championship!\",",
      "37 | | |             ),",
      "...  | |",
      "43 | | |             ),",
      "44 | | |         }",
      "   | | |_________- expected because of this",
      "45 | |       } else {",
      "46 | | /         SocialPost {",
      "47 | | |             username: String::from(\"horse_ebooks\"),",
      "48 | | |             content: String::from(",
      "49 | | |                 \"of course, as you probably already know, people\",",
      "...  | |",
      "52 | | |             repost: false,",
      "53 | | |         }",
      "   | | |_________^ expected `NewsArticle`, found `SocialPost`",
      "54 | |       }",
      "   | |_______- `if` and `else` have incompatible types",
      "   |",
      "help: you could change the return type to be a boxed trait object",
      "   |",
      "32 - fn returns_summarizable(switch: bool) -> impl Summary {",
      "32 + fn returns_summarizable(switch: bool) -> Box<dyn Summary> {",
      "   |",
      "help: if you change the return type to expect trait objects, box the returned expressions",
      "   |",
      "34 ~         Box::new(NewsArticle {",
      "35 |             headline: String::from(",
      "...",
      "43 |             ),",
      "44 ~         })",
      "45 |     } else {",
      "46 ~         Box::new(SocialPost {",
      "47 |             username: String::from(\"horse_ebooks\"),",
      "...",
      "52 |             repost: false,",
      "53 ~         })",
      "   |",
      "For more information about this error, try `rustc --explain E0308`.",
      "error: could not compile `aggregator` (lib) due to 1 previous error"
    ]
  ],
  "notify": [
    [
      "$ cargo run",
      "   Compiling aggregator v0.1.0 (<work>/aggregator)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.09s",
      "     Running `target/debug/aggregator`",
      "Breaking news! horse_ebooks: of course, as you probably already know, people"
    ],
    [
      "$ cargo run",
      "   Compiling aggregator v0.1.0 (<work>/aggregator)",
      "error[E0277]: the trait bound `String: Summary` is not satisfied",
      "  --> src/main.rs:13:12",
      "   |",
      "13 |     notify(&String::from(\"hello\"));",
      "   |     ------ ^^^^^^^^^^^^^^^^^^^^^^ the trait `Summary` is not implemented for `String`",
      "   |     |",
      "   |     required by a bound introduced by this call",
      "   |",
      "help: the following other types implement trait `Summary`",
      "  --> src/lib.rs:12:1",
      "   |",
      "12 | impl Summary for NewsArticle {",
      "   | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^ `NewsArticle`",
      "...",
      "25 | impl Summary for SocialPost {",
      "   | ^^^^^^^^^^^^^^^^^^^^^^^^^^^ `SocialPost`",
      "note: required by a bound in `notify`",
      "  --> src/lib.rs:32:27",
      "   |",
      "32 | pub fn notify(item: &impl Summary) {",
      "   |                           ^^^^^^^ required by this bound in `notify`",
      "For more information about this error, try `rustc --explain E0277`.",
      "error: could not compile `aggregator` (bin \"aggregator\") due to 1 previous error"
    ]
  ],
  "orphan": [
    [
      "$ cargo build",
      "   Compiling aggregator v0.1.0 (<work>/aggregator)",
      "error[E0117]: only traits defined in the current crate can be implemented for types defined outside of the crate",
      "  --> src/lib.rs:31:1",
      "   |",
      "31 | impl<T> std::fmt::Display for Vec<T> {",
      "   | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^------",
      "   |                               |",
      "   |                               `Vec` is not defined in the current crate",
      "   |",
      "   = note: impl doesn't have any local type before any uncovered type parameters",
      "   = note: for more information see https://doc.rust-lang.org/reference/items/implementations.html#orphan-rules",
      "   = note: define and implement a trait or new type instead",
      "For more information about this error, try `rustc --explain E0117`.",
      "error: could not compile `aggregator` (lib) due to 1 previous error"
    ]
  ],
  "tostring": [
    [
      "$ cargo run",
      "   Compiling pair v0.1.0 (<work>/pair)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.07s",
      "     Running `target/debug/pair`",
      "3"
    ]
  ]
} as const;
