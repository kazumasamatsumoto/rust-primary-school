/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep56/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const L1601: Snippet = {
  label: 'Listing 16-1  src/main.rs',
  file: 'listings/ch16-fearless-concurrency/listing-16-01/src/main.rs',
  start: 1,
  code: `use std::thread;
use std::time::Duration;

fn main() {
    thread::spawn(|| {
        for i in 1..10 {
            println!("hi number {i} from the spawned thread!");
            thread::sleep(Duration::from_millis(1));
        }
    });

    for i in 1..5 {
        println!("hi number {i} from the main thread!");
        thread::sleep(Duration::from_millis(1));
    }
}`,
};

export const L1602: Snippet = {
  label: 'Listing 16-2  src/main.rs',
  file: 'listings/ch16-fearless-concurrency/listing-16-02/src/main.rs',
  start: 1,
  code: `use std::thread;
use std::time::Duration;

fn main() {
    let handle = thread::spawn(|| {
        for i in 1..10 {
            println!("hi number {i} from the spawned thread!");
            thread::sleep(Duration::from_millis(1));
        }
    });

    for i in 1..5 {
        println!("hi number {i} from the main thread!");
        thread::sleep(Duration::from_millis(1));
    }

    handle.join().unwrap();
}`,
};

export const EARLY: Snippet = {
  label: 'src/main.rs（join を for の前に）',
  file: 'listings/ch16-fearless-concurrency/no-listing-01-join-too-early/src/main.rs',
  start: 1,
  code: `use std::thread;
use std::time::Duration;

fn main() {
    let handle = thread::spawn(|| {
        for i in 1..10 {
            println!("hi number {i} from the spawned thread!");
            thread::sleep(Duration::from_millis(1));
        }
    });

    handle.join().unwrap();

    for i in 1..5 {
        println!("hi number {i} from the main thread!");
        thread::sleep(Duration::from_millis(1));
    }
}`,
};

export const L1603: Snippet = {
  label: 'Listing 16-3  src/main.rs',
  file: 'listings/ch16-fearless-concurrency/listing-16-03/src/main.rs',
  start: 1,
  code: `use std::thread;

fn main() {
    let v = vec![1, 2, 3];

    let handle = thread::spawn(|| {
        println!("Here's a vector: {v:?}");
    });

    handle.join().unwrap();
}`,
};

export const L1604: Snippet = {
  label: 'Listing 16-4  src/main.rs',
  file: 'listings/ch16-fearless-concurrency/listing-16-04/src/main.rs',
  start: 1,
  code: `use std::thread;

fn main() {
    let v = vec![1, 2, 3];

    let handle = thread::spawn(|| {
        println!("Here's a vector: {v:?}");
    });

    drop(v); // oh no!

    handle.join().unwrap();
}`,
};

export const L1605: Snippet = {
  label: 'Listing 16-5  src/main.rs',
  file: 'listings/ch16-fearless-concurrency/listing-16-05/src/main.rs',
  start: 1,
  code: `use std::thread;

fn main() {
    let v = vec![1, 2, 3];

    let handle = thread::spawn(move || {
        println!("Here's a vector: {v:?}");
    });

    handle.join().unwrap();
}`,
};
