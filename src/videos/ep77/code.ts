/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep77/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const L2109: Snippet = {
  label: 'src/main.rs（Listing 21-9・一部）',
  file: 'listings/ch21-web-server/listing-21-09/src/main.rs',
  start: 26,
  code: `    let (status_line, filename) = if request_line == "GET / HTTP/1.1" {
        ("HTTP/1.1 200 OK", "hello.html")
    } else {
        ("HTTP/1.1 404 NOT FOUND", "404.html")
    };

    let contents = fs::read_to_string(filename).unwrap();
    let length = contents.len();

    let response =
        format!("{status_line}\\r\\nContent-Length: {length}\\r\\n\\r\\n{contents}");

    stream.write_all(response.as_bytes()).unwrap();`,
};

export const L2101: Snippet = {
  label: 'src/main.rs（Listing 21-1）',
  file: 'listings/ch21-web-server/listing-21-01/src/main.rs',
  start: 1,
  code: `use std::net::TcpListener;

fn main() {
    let listener = TcpListener::bind("127.0.0.1:7878").unwrap();

    for stream in listener.incoming() {
        let stream = stream.unwrap();

        println!("Connection established!");
    }
}`,
};

export const BIND: Snippet = {
  label: 'src/main.rs（Listing 21-9・一部）',
  file: 'listings/ch21-web-server/listing-21-09/src/main.rs',
  start: 1,
  code: `use std::{
    fs,
    io::{BufReader, prelude::*},
    net::{TcpListener, TcpStream},
};

fn main() {
    let listener = TcpListener::bind("127.0.0.1:7878").unwrap();

    for stream in listener.incoming() {
        let stream = stream.unwrap();`,
};

export const L2102: Snippet = {
  label: 'src/main.rs（Listing 21-2・一部）',
  file: 'listings/ch21-web-server/listing-21-02/src/main.rs',
  start: 16,
  code: `fn handle_connection(mut stream: TcpStream) {
    let buf_reader = BufReader::new(&stream);
    let http_request: Vec<_> = buf_reader
        .lines()
        .map(|result| result.unwrap())
        .take_while(|line| !line.is_empty())
        .collect();

    println!("Request: {http_request:#?}");
}`,
};

export const REQFMT: Snippet = {
  label: '本文（リクエストの形）',
  file: 'src/ch21-01-single-threaded.md',
  start: 226,
  code: `Method Request-URI HTTP-Version CRLF
headers CRLF
message-body`,
};

export const RESPFMT: Snippet = {
  label: '本文（レスポンスの形）',
  file: 'src/ch21-01-single-threaded.md',
  start: 268,
  code: `HTTP-Version Status-Code Reason-Phrase CRLF
headers CRLF
message-body`,
};

export const RESP200: Snippet = {
  label: '本文（いちばん小さいレスポンス）',
  file: 'src/ch21-01-single-threaded.md',
  start: 283,
  code: `HTTP/1.1 200 OK\\r\\n\\r\\n`,
};

export const L2103: Snippet = {
  label: 'src/main.rs（Listing 21-3・一部）',
  file: 'listings/ch21-web-server/listing-21-03/src/main.rs',
  start: 25,
  code: `    let response = "HTTP/1.1 200 OK\\r\\n\\r\\n";

    stream.write_all(response.as_bytes()).unwrap();`,
};

export const L2104: Snippet = {
  label: 'hello.html（Listing 21-4）',
  file: 'listings/ch21-web-server/listing-21-05/hello.html',
  start: 1,
  code: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Hello!</title>
  </head>
  <body>
    <h1>Hello!</h1>
    <p>Hi from Rust</p>
  </body>
</html>`,
};

export const L2105: Snippet = {
  label: 'src/main.rs（Listing 21-5・一部）',
  file: 'listings/ch21-web-server/listing-21-05/src/main.rs',
  start: 29,
  code: `    let status_line = "HTTP/1.1 200 OK";
    let contents = fs::read_to_string("hello.html").unwrap();
    let length = contents.len();

    let response =
        format!("{status_line}\\r\\nContent-Length: {length}\\r\\n\\r\\n{contents}");

    stream.write_all(response.as_bytes()).unwrap();`,
};

export const L2106: Snippet = {
  label: 'src/main.rs（Listing 21-6・一部）',
  file: 'listings/ch21-web-server/listing-21-06/src/main.rs',
  start: 19,
  code: `fn handle_connection(mut stream: TcpStream) {
    let buf_reader = BufReader::new(&stream);
    let request_line = buf_reader.lines().next().unwrap().unwrap();

    if request_line == "GET / HTTP/1.1" {
        let status_line = "HTTP/1.1 200 OK";
        let contents = fs::read_to_string("hello.html").unwrap();
        let length = contents.len();

        let response = format!(
            "{status_line}\\r\\nContent-Length: {length}\\r\\n\\r\\n{contents}"
        );

        stream.write_all(response.as_bytes()).unwrap();
    } else {
        // some other request
    }
}`,
};

export const L2107: Snippet = {
  label: 'src/main.rs（Listing 21-7・一部）',
  file: 'listings/ch21-web-server/listing-21-07/src/main.rs',
  start: 33,
  code: `    } else {
        let status_line = "HTTP/1.1 404 NOT FOUND";
        let contents = fs::read_to_string("404.html").unwrap();
        let length = contents.len();

        let response = format!(
            "{status_line}\\r\\nContent-Length: {length}\\r\\n\\r\\n{contents}"
        );

        stream.write_all(response.as_bytes()).unwrap();
    }`,
};

export const L2108: Snippet = {
  label: '404.html（Listing 21-8・一部）',
  file: 'listings/ch21-web-server/listing-21-07/404.html',
  start: 7,
  code: `  <body>
    <h1>Oops!</h1>
    <p>Sorry, I don't know what you're asking for.</p>
  </body>`,
};
