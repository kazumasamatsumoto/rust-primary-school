/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep59/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const L1614: Snippet = {
  label: 'Listing 16-14  src/main.rs（コンパイルできない）',
  file: 'listings/ch16-fearless-concurrency/listing-16-14/src/main.rs',
  start: 1,
  code: `use std::rc::Rc;
use std::sync::Mutex;
use std::thread;

fn main() {
    let counter = Rc::new(Mutex::new(0));
    let mut handles = vec![];

    for _ in 0..10 {
        let counter = Rc::clone(&counter);
        let handle = thread::spawn(move || {
            let mut num = counter.lock().unwrap();

            *num += 1;
        });
        handles.push(handle);
    }

    for handle in handles {
        handle.join().unwrap();
    }

    println!("Result: {}", *counter.lock().unwrap());
}`,
};

export const L1615: Snippet = {
  label: 'Listing 16-15  src/main.rs',
  file: 'listings/ch16-fearless-concurrency/listing-16-15/src/main.rs',
  start: 1,
  code: `use std::sync::{Arc, Mutex};
use std::thread;

fn main() {
    let counter = Arc::new(Mutex::new(0));
    let mut handles = vec![];

    for _ in 0..10 {
        let counter = Arc::clone(&counter);
        let handle = thread::spawn(move || {
            let mut num = counter.lock().unwrap();

            *num += 1;
        });
        handles.push(handle);
    }

    for handle in handles {
        handle.join().unwrap();
    }

    println!("Result: {}", *counter.lock().unwrap());
}`,
};

export const REFCELL: Snippet = {
  label: 'src/main.rs（Listing 16-15 の Mutex を RefCell に変えた。本文にはない）',
  repo: 'recorded',
  file: 'ep59/refcell.rs',
  start: 1,
  code: `use std::cell::RefCell;
use std::sync::Arc;
use std::thread;

fn main() {
    let counter = Arc::new(RefCell::new(0));
    let mut handles = vec![];

    for _ in 0..10 {
        let counter = Arc::clone(&counter);
        let handle = thread::spawn(move || {
            let mut num = counter.borrow_mut();

            *num += 1;
        });
        handles.push(handle);
    }

    for handle in handles {
        handle.join().unwrap();
    }

    println!("Result: {}", *counter.borrow());
}`,
};
