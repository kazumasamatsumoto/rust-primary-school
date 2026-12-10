// scripts/logs.mjs が recorded/ep77 から作る。手で直さない。
export const LOGS = {
  "crlf": [
    [
      "$ printf 'GET / HTTP/1.1\\r\\n\\r\\n' | nc 127.0.0.1 7878 | od -c",
      "0000000    H   T   T   P   /   1   .   1       2   0   0       O   K  \\r",
      "0000020   \\n  \\r  \\n",
      "0000023"
    ]
  ],
  "l2101": [
    [
      "$ cargo run",
      "   Compiling hello v0.1.0 (<work>/hello)",
      "warning: unused variable: `stream`",
      " --> src/main.rs:7:13",
      "  |",
      "7 |         let stream = stream.unwrap();",
      "  |             ^^^^^^ help: if this is intentional, prefix it with an underscore: `_stream`",
      "  |",
      "  = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default",
      "warning: `hello` (bin \"hello\") generated 1 warning (run `cargo fix --bin \"hello\" -p hello` to apply 1 suggestion)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.08s",
      "     Running `target/debug/hello`",
      "Connection established!"
    ]
  ],
  "l2101c": [
    [
      "$ curl -sS http://127.0.0.1:7878/",
      "curl: (56) Recv failure: Connection reset by peer"
    ]
  ],
  "l2102": [
    [
      "$ cargo run",
      "   Compiling hello v0.1.0 (<work>/hello)",
      "warning: variable does not need to be mutable",
      "  --> src/main.rs:16:22",
      "   |",
      "16 | fn handle_connection(mut stream: TcpStream) {",
      "   |                      ----^^^^^^",
      "   |                      |",
      "   |                      help: remove this `mut`",
      "   |",
      "   = note: `#[warn(unused_mut)]` (part of `#[warn(unused)]`) on by default",
      "warning: `hello` (bin \"hello\") generated 1 warning (run `cargo fix --bin \"hello\" -p hello` to apply 1 suggestion)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.09s",
      "     Running `target/debug/hello`",
      "Request: [",
      "    \"GET / HTTP/1.1\",",
      "    \"Host: 127.0.0.1:7878\",",
      "    \"User-Agent: curl/8.7.1\",",
      "    \"Accept: */*\",",
      "]",
      "Request: [",
      "    \"GET /test HTTP/1.1\",",
      "    \"Host: 127.0.0.1:7878\",",
      "    \"User-Agent: curl/8.7.1\",",
      "    \"Accept: */*\",",
      "]"
    ]
  ],
  "l2102c": [
    [
      "$ curl -sS http://127.0.0.1:7878/",
      "curl: (52) Empty reply from server"
    ],
    [
      "$ curl -sS http://127.0.0.1:7878/test",
      "curl: (52) Empty reply from server"
    ]
  ],
  "l2103c": [
    [
      "$ curl -sSi http://127.0.0.1:7878/",
      "HTTP/1.1 200 OK"
    ]
  ],
  "l2105c": [
    [
      "$ curl -sSi http://127.0.0.1:7878/",
      "HTTP/1.1 200 OK",
      "Content-Length: 176",
      "<!DOCTYPE html>",
      "<html lang=\"en\">",
      "  <head>",
      "    <meta charset=\"utf-8\">",
      "    <title>Hello!</title>",
      "  </head>",
      "  <body>",
      "    <h1>Hello!</h1>",
      "    <p>Hi from Rust</p>",
      "  </body>",
      "</html>"
    ],
    [
      "$ curl -sSi http://127.0.0.1:7878/something-else",
      "HTTP/1.1 200 OK",
      "Content-Length: 176",
      "<!DOCTYPE html>",
      "<html lang=\"en\">",
      "  <head>",
      "    <meta charset=\"utf-8\">",
      "    <title>Hello!</title>",
      "  </head>",
      "  <body>",
      "    <h1>Hello!</h1>",
      "    <p>Hi from Rust</p>",
      "  </body>",
      "</html>"
    ]
  ],
  "l2106c": [
    [
      "$ curl -sSi http://127.0.0.1:7878/",
      "HTTP/1.1 200 OK",
      "Content-Length: 176",
      "<!DOCTYPE html>",
      "<html lang=\"en\">",
      "  <head>",
      "    <meta charset=\"utf-8\">",
      "    <title>Hello!</title>",
      "  </head>",
      "  <body>",
      "    <h1>Hello!</h1>",
      "    <p>Hi from Rust</p>",
      "  </body>",
      "</html>"
    ],
    [
      "$ curl -sSi http://127.0.0.1:7878/something-else",
      "curl: (52) Empty reply from server"
    ]
  ],
  "l2109": [
    [
      "$ cargo run",
      "   Compiling hello v0.1.0 (<work>/hello)",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.09s",
      "     Running `target/debug/hello`"
    ]
  ],
  "l2109c": [
    [
      "$ curl -sSi http://127.0.0.1:7878/",
      "HTTP/1.1 200 OK",
      "Content-Length: 176",
      "<!DOCTYPE html>",
      "<html lang=\"en\">",
      "  <head>",
      "    <meta charset=\"utf-8\">",
      "    <title>Hello!</title>",
      "  </head>",
      "  <body>",
      "    <h1>Hello!</h1>",
      "    <p>Hi from Rust</p>",
      "  </body>",
      "</html>"
    ],
    [
      "$ curl -sSi http://127.0.0.1:7878/foo",
      "HTTP/1.1 404 NOT FOUND",
      "Content-Length: 206",
      "<!DOCTYPE html>",
      "<html lang=\"en\">",
      "  <head>",
      "    <meta charset=\"utf-8\">",
      "    <title>Hello!</title>",
      "  </head>",
      "  <body>",
      "    <h1>Oops!</h1>",
      "    <p>Sorry, I don't know what you're asking for.</p>",
      "  </body>",
      "</html>"
    ]
  ],
  "twice": [
    [
      "$ cargo run",
      "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.00s",
      "     Running `target/debug/hello`",
      "thread 'main' (560372516) panicked at src/main.rs:8:56:",
      "called `Result::unwrap()` on an `Err` value: Os { code: 48, kind: AddrInUse, message: \"Address already in use\" }",
      "note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace"
    ]
  ],
  "wc": [
    [
      "$ wc -c hello.html 404.html",
      "     176 hello.html",
      "     206 404.html",
      "     382 total"
    ]
  ]
} as const;
