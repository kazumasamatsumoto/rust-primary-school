/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep50/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const L1501: Snippet = {
  label: 'Listing 15-1  src/main.rs',
  file: 'listings/ch15-smart-pointers/listing-15-01/src/main.rs',
  start: 1,
  code: `fn main() {
    let b = Box::new(5);
    println!("b = {b}");
}`,
};

export const CONS: Snippet = {
  label: '本文の例（cons リスト 1, 2, 3 の書き表し）',
  file: 'src/ch15-01-box.md',
  start: 95,
  code: `(1, (2, (3, Nil)))`,
};

export const L1502: Snippet = {
  label: 'Listing 15-2  src/main.rs（コンパイルできない）',
  file: 'listings/ch15-smart-pointers/listing-15-02/src/main.rs',
  start: 2,
  code: `enum List {
    Cons(i32, List),
    Nil,
}`,
};

export const L1503: Snippet = {
  label: 'Listing 15-3  src/main.rs（一部・コンパイルできない）',
  file: 'listings/ch15-smart-pointers/listing-15-03/src/main.rs',
  start: 9,
  code: `use crate::List::{Cons, Nil};

fn main() {
    let list = Cons(1, Cons(2, Cons(3, Nil)));
}`,
};

export const MESSAGE: Snippet = {
  label: 'Listing 6-2  src/main.rs',
  file: 'listings/ch06-enums-and-pattern-matching/listing-06-02/src/main.rs',
  start: 2,
  code: `enum Message {
    Quit,
    Move { x: i32, y: i32 },
    Write(String),
    ChangeColor(i32, i32, i32),
}`,
};

export const L1505: Snippet = {
  label: 'Listing 15-5  src/main.rs',
  file: 'listings/ch15-smart-pointers/listing-15-05/src/main.rs',
  start: 1,
  code: `enum List {
    Cons(i32, Box<List>),
    Nil,
}

use crate::List::{Cons, Nil};

fn main() {
    let list = Cons(1, Box::new(Cons(2, Box::new(Cons(3, Box::new(Nil))))));
}`,
};

export const SIZE: Snippet = {
  label: 'src/main.rs（大きさを調べる。本文にはない）',
  repo: 'recorded',
  file: 'ep50/size.rs',
  start: 1,
  code: `#[allow(dead_code)]
enum List {
    Cons(i32, Box<List>),
    Nil,
}

fn main() {
    println!("i32:       {} bytes", std::mem::size_of::<i32>());
    println!("Box<List>: {} bytes", std::mem::size_of::<Box<List>>());
    println!("List:      {} bytes", std::mem::size_of::<List>());
}`,
};
