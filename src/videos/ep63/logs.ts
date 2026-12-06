// scripts/logs.mjs が recorded/ep63 から作る。手で直さない。
export const LOGS = {
  "e0599": [
    [
      "$ cargo build",
      "   Compiling hello-async v0.1.0 (<work>/hello-async)",
      "error[E0599]: no method named `next` found for struct `tokio_stream::iter::Iter<I>` in the current scope",
      "  --> src/main.rs:10:40",
      "   |",
      "10 |         while let Some(value) = stream.next().await {",
      "   |                                        ^^^^",
      "   |",
      "   = help: items from traits can only be used if the trait is in scope",
      "   = note: the full name for the type has been written to '<work>/hello-async/target/debug/build/hello-async/9f0a3b388407116b/out/hello_async.long-type-5720198856504413609.txt'",
      "   = note: consider using `--verbose` to print the full type name to the console",
      "help: the following traits which provide `next` are implemented but not in scope; perhaps you want to import one of them",
      "   |",
      " 1 + use crate::trpl::StreamExt;",
      "   |",
      " 1 + use futures_util::stream::stream::StreamExt;",
      "   |",
      "help: there is a method `try_next` with a similar name",
      "   |",
      "10 |         while let Some(value) = stream.try_next().await {",
      "   |                                        ++++",
      "For more information about this error, try `rustc --explain E0599`.",
      "error: could not compile `hello-async` (bin \"hello-async\") due to 1 previous error"
    ]
  ],
  "filter": [
    [
      "$ cargo run",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.05s",
      "     Running `target/debug/hello-async`",
      "The value was: 6",
      "The value was: 12",
      "The value was: 18"
    ]
  ],
  "forloop": [
    [
      "$ cargo build",
      "   Compiling hello-async v0.1.0 (<work>/hello-async)",
      "error[E0277]: `tokio_stream::iter::Iter<std::array::IntoIter<{integer}, 10>>` is not an iterator",
      " --> src/main.rs:6:22",
      "  |",
      "6 |         for value in stream {",
      "  |                      ^^^^^^ `tokio_stream::iter::Iter<std::array::IntoIter<{integer}, 10>>` is not an iterator",
      "  |",
      "  = help: the trait `Iterator` is not implemented for `tokio_stream::iter::Iter<std::array::IntoIter<{integer}, 10>>`",
      "  = note: required for `tokio_stream::iter::Iter<std::array::IntoIter<{integer}, 10>>` to implement `IntoIterator`",
      "For more information about this error, try `rustc --explain E0277`.",
      "error: could not compile `hello-async` (bin \"hello-async\") due to 1 previous error"
    ]
  ],
  "stream": [
    [
      "$ cargo run",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.05s",
      "     Running `target/debug/hello-async`",
      "The value was: 2",
      "The value was: 4",
      "The value was: 6",
      "The value was: 8",
      "The value was: 10",
      "The value was: 12",
      "The value was: 14",
      "The value was: 16",
      "The value was: 18",
      "The value was: 20"
    ]
  ]
} as const;
