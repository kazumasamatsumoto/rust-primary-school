/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep51/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const L1506: Snippet = {
  label: 'Listing 15-6  src/main.rs',
  file: 'listings/ch15-smart-pointers/listing-15-06/src/main.rs',
  start: 1,
  code: `fn main() {
    let x = 5;
    let y = &x;

    assert_eq!(5, x);
    assert_eq!(5, *y);
}`,
};

export const CMP: Snippet = {
  label: '本文の例（*y の代わりに y と書く・コンパイルできない）',
  file: 'listings/ch15-smart-pointers/output-only-01-comparing-to-reference/src/main.rs',
  start: 6,
  code: `    assert_eq!(5, y);`,
};

export const L1507: Snippet = {
  label: 'Listing 15-7  src/main.rs',
  file: 'listings/ch15-smart-pointers/listing-15-07/src/main.rs',
  start: 1,
  code: `fn main() {
    let x = 5;
    let y = Box::new(x);

    assert_eq!(5, x);
    assert_eq!(5, *y);
}`,
};

export const L1508: Snippet = {
  label: 'Listing 15-8  src/main.rs',
  file: 'listings/ch15-smart-pointers/listing-15-08/src/main.rs',
  start: 2,
  code: `struct MyBox<T>(T);

impl<T> MyBox<T> {
    fn new(x: T) -> MyBox<T> {
        MyBox(x)
    }
}`,
};

export const L1509: Snippet = {
  label: 'Listing 15-9  src/main.rs（コンパイルできない）',
  file: 'listings/ch15-smart-pointers/listing-15-09/src/main.rs',
  start: 10,
  code: `fn main() {
    let x = 5;
    let y = MyBox::new(x);

    assert_eq!(5, x);
    assert_eq!(5, *y);
}`,
};

export const L1510: Snippet = {
  label: 'Listing 15-10  src/main.rs',
  file: 'listings/ch15-smart-pointers/listing-15-10/src/main.rs',
  start: 2,
  code: `use std::ops::Deref;

impl<T> Deref for MyBox<T> {
    type Target = T;

    fn deref(&self) -> &Self::Target {
        &self.0
    }
}`,
};

export const BEHIND: Snippet = {
  label: '本文の例（*y の裏で動くコード）',
  file: 'src/ch15-02-deref.md',
  start: 176,
  code: `*(y.deref())`,
};

export const L1511: Snippet = {
  label: 'Listing 15-11  src/main.rs',
  file: 'listings/ch15-smart-pointers/listing-15-11/src/main.rs',
  start: 2,
  code: `fn hello(name: &str) {
    println!("Hello, {name}!");
}`,
};

export const L1512: Snippet = {
  label: 'Listing 15-12  src/main.rs',
  file: 'listings/ch15-smart-pointers/listing-15-12/src/main.rs',
  start: 24,
  code: `fn main() {
    let m = MyBox::new(String::from("Rust"));
    hello(&m);
}`,
};

export const L1513: Snippet = {
  label: 'Listing 15-13  src/main.rs',
  file: 'listings/ch15-smart-pointers/listing-15-13/src/main.rs',
  start: 24,
  code: `fn main() {
    let m = MyBox::new(String::from("Rust"));
    hello(&(*m)[..]);
}`,
};
