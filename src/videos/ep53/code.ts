/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep53/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const L1517: Snippet = {
  label: 'Listing 15-17  src/main.rs（コンパイルできない）',
  file: 'listings/ch15-smart-pointers/listing-15-17/src/main.rs',
  start: 1,
  code: `enum List {
    Cons(i32, Box<List>),
    Nil,
}

use crate::List::{Cons, Nil};

fn main() {
    let a = Cons(5, Box::new(Cons(10, Box::new(Nil))));
    let b = Cons(3, Box::new(a));
    let c = Cons(4, Box::new(a));
}`,
};

export const L1518: Snippet = {
  label: 'Listing 15-18  src/main.rs',
  file: 'listings/ch15-smart-pointers/listing-15-18/src/main.rs',
  start: 1,
  code: `enum List {
    Cons(i32, Rc<List>),
    Nil,
}

use crate::List::{Cons, Nil};
use std::rc::Rc;

fn main() {
    let a = Rc::new(Cons(5, Rc::new(Cons(10, Rc::new(Nil)))));
    let b = Cons(3, Rc::clone(&a));
    let c = Cons(4, Rc::clone(&a));
}`,
};

export const L1519: Snippet = {
  label: 'Listing 15-19  src/main.rs',
  file: 'listings/ch15-smart-pointers/listing-15-19/src/main.rs',
  start: 10,
  code: `// --snip--

fn main() {
    let a = Rc::new(Cons(5, Rc::new(Cons(10, Rc::new(Nil)))));
    println!("count after creating a = {}", Rc::strong_count(&a));
    let b = Cons(3, Rc::clone(&a));
    println!("count after creating b = {}", Rc::strong_count(&a));
    {
        let c = Cons(4, Rc::clone(&a));
        println!("count after creating c = {}", Rc::strong_count(&a));
    }
    println!("count after c goes out of scope = {}", Rc::strong_count(&a));
}`,
};
