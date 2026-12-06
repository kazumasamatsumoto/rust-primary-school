/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep57/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const L1606: Snippet = {
  label: 'Listing 16-6  src/main.rs',
  file: 'listings/ch16-fearless-concurrency/listing-16-06/src/main.rs',
  start: 1,
  code: `use std::sync::mpsc;

fn main() {
    let (tx, rx) = mpsc::channel();
}`,
};

export const L1607: Snippet = {
  label: 'Listing 16-7  src/main.rs',
  file: 'listings/ch16-fearless-concurrency/listing-16-07/src/main.rs',
  start: 1,
  code: `use std::sync::mpsc;
use std::thread;

fn main() {
    let (tx, rx) = mpsc::channel();

    thread::spawn(move || {
        let val = String::from("hi");
        tx.send(val).unwrap();
    });
}`,
};

export const L1608: Snippet = {
  label: 'Listing 16-8  src/main.rs',
  file: 'listings/ch16-fearless-concurrency/listing-16-08/src/main.rs',
  start: 1,
  code: `use std::sync::mpsc;
use std::thread;

fn main() {
    let (tx, rx) = mpsc::channel();

    thread::spawn(move || {
        let val = String::from("hi");
        tx.send(val).unwrap();
    });

    let received = rx.recv().unwrap();
    println!("Got: {received}");
}`,
};

export const L1609: Snippet = {
  label: 'Listing 16-9  src/main.rs',
  file: 'listings/ch16-fearless-concurrency/listing-16-09/src/main.rs',
  start: 1,
  code: `use std::sync::mpsc;
use std::thread;

fn main() {
    let (tx, rx) = mpsc::channel();

    thread::spawn(move || {
        let val = String::from("hi");
        tx.send(val).unwrap();
        println!("val is {val}");
    });

    let received = rx.recv().unwrap();
    println!("Got: {received}");
}`,
};

export const L1610: Snippet = {
  label: 'Listing 16-10  src/main.rs',
  file: 'listings/ch16-fearless-concurrency/listing-16-10/src/main.rs',
  start: 1,
  code: `use std::sync::mpsc;
use std::thread;
use std::time::Duration;

fn main() {
    let (tx, rx) = mpsc::channel();

    thread::spawn(move || {
        let vals = vec![
            String::from("hi"),
            String::from("from"),
            String::from("the"),
            String::from("thread"),
        ];

        for val in vals {
            tx.send(val).unwrap();
            thread::sleep(Duration::from_secs(1));
        }
    });

    for received in rx {
        println!("Got: {received}");
    }
}`,
};

export const L1611: Snippet = {
  label: 'Listing 16-11  src/main.rs（一部）',
  file: 'listings/ch16-fearless-concurrency/listing-16-11/src/main.rs',
  start: 9,
  code: `    let (tx, rx) = mpsc::channel();

    let tx1 = tx.clone();
    thread::spawn(move || {
        let vals = vec![
            String::from("hi"),
            String::from("from"),
            String::from("the"),
            String::from("thread"),
        ];

        for val in vals {
            tx1.send(val).unwrap();
            thread::sleep(Duration::from_secs(1));
        }
    });

    thread::spawn(move || {
        let vals = vec![
            String::from("more"),
            String::from("messages"),
            String::from("for"),
            String::from("you"),
        ];

        for val in vals {
            tx.send(val).unwrap();
            thread::sleep(Duration::from_secs(1));
        }
    });

    for received in rx {
        println!("Got: {received}");
    }`,
};
