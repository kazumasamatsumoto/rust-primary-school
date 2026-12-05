/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep41/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const SHIRT: Snippet = {
  label: 'Listing 13-1  src/main.rs',
  file: 'listings/ch13-functional-features/listing-13-01/src/main.rs',
  start: 1,
  code: `#[derive(Debug, PartialEq, Copy, Clone)]
enum ShirtColor {
    Red,
    Blue,
}

struct Inventory {
    shirts: Vec<ShirtColor>,
}

impl Inventory {
    fn giveaway(&self, user_preference: Option<ShirtColor>) -> ShirtColor {
        user_preference.unwrap_or_else(|| self.most_stocked())
    }

    fn most_stocked(&self) -> ShirtColor {
        let mut num_red = 0;
        let mut num_blue = 0;

        for color in &self.shirts {
            match color {
                ShirtColor::Red => num_red += 1,
                ShirtColor::Blue => num_blue += 1,
            }
        }
        if num_red > num_blue {
            ShirtColor::Red
        } else {
            ShirtColor::Blue
        }
    }
}`,
};

export const L1302: Snippet = {
  label: 'Listing 13-2  src/main.rs（一部）',
  file: 'listings/ch13-functional-features/listing-13-02/src/main.rs',
  start: 6,
  code: `    let expensive_closure = |num: u32| -> u32 {
        println!("calculating slowly...");
        thread::sleep(Duration::from_secs(2));
        num
    };`,
};

export const V1V4: Snippet = {
  label: '関数と、クロージャの書き方 3 通り',
  file: 'src/ch13-01-closures.md',
  start: 132,
  code: `fn  add_one_v1   (x: u32) -> u32 { x + 1 }
let add_one_v2 = |x: u32| -> u32 { x + 1 };
let add_one_v3 = |x|             { x + 1 };
let add_one_v4 = |x|               x + 1  ;`,
};

export const L1303: Snippet = {
  label: 'Listing 13-3  src/main.rs',
  file: 'listings/ch13-functional-features/listing-13-03/src/main.rs',
  start: 1,
  code: `fn main() {
    // ANCHOR: here
    let example_closure = |x| x;

    let s = example_closure(String::from("hello"));
    let n = example_closure(5);
    // ANCHOR_END: here
}`,
};

export const L1304: Snippet = {
  label: 'Listing 13-4  src/main.rs',
  file: 'listings/ch13-functional-features/listing-13-04/src/main.rs',
  start: 1,
  code: `fn main() {
    let list = vec![1, 2, 3];
    println!("Before defining closure: {list:?}");

    let only_borrows = || println!("From closure: {list:?}");

    println!("Before calling closure: {list:?}");
    only_borrows();
    println!("After calling closure: {list:?}");
}`,
};

export const L1305: Snippet = {
  label: 'Listing 13-5  src/main.rs',
  file: 'listings/ch13-functional-features/listing-13-05/src/main.rs',
  start: 1,
  code: `fn main() {
    let mut list = vec![1, 2, 3];
    println!("Before defining closure: {list:?}");

    let mut borrows_mutably = || list.push(7);

    borrows_mutably();
    println!("After calling closure: {list:?}");
}`,
};

export const L1306: Snippet = {
  label: 'Listing 13-6  src/main.rs',
  file: 'listings/ch13-functional-features/listing-13-06/src/main.rs',
  start: 1,
  code: `use std::thread;

fn main() {
    let list = vec![1, 2, 3];
    println!("Before defining closure: {list:?}");

    thread::spawn(move || println!("From thread: {list:?}"))
        .join()
        .unwrap();
}`,
};

export const UNWRAP: Snippet = {
  label: '標準ライブラリの unwrap_or_else',
  file: 'src/ch13-01-closures.md',
  start: 310,
  code: `impl<T> Option<T> {
    pub fn unwrap_or_else<F>(self, f: F) -> T
    where
        F: FnOnce() -> T
    {
        match self {
            Some(x) => x,
            None => f(),
        }
    }
}`,
};

export const L1307: Snippet = {
  label: 'Listing 13-7  src/main.rs',
  file: 'listings/ch13-functional-features/listing-13-07/src/main.rs',
  start: 1,
  code: `#[derive(Debug)]
struct Rectangle {
    width: u32,
    height: u32,
}

fn main() {
    let mut list = [
        Rectangle { width: 10, height: 1 },
        Rectangle { width: 3, height: 5 },
        Rectangle { width: 7, height: 12 },
    ];

    list.sort_by_key(|r| r.width);
    println!("{list:#?}");
}`,
};

export const L1308: Snippet = {
  label: 'Listing 13-8  src/main.rs',
  file: 'listings/ch13-functional-features/listing-13-08/src/main.rs',
  start: 1,
  code: `#[derive(Debug)]
struct Rectangle {
    width: u32,
    height: u32,
}

fn main() {
    let mut list = [
        Rectangle { width: 10, height: 1 },
        Rectangle { width: 3, height: 5 },
        Rectangle { width: 7, height: 12 },
    ];

    let mut sort_operations = vec![];
    let value = String::from("closure called");

    list.sort_by_key(|r| {
        sort_operations.push(value);
        r.width
    });
    println!("{list:#?}");
}`,
};

export const L1309: Snippet = {
  label: 'Listing 13-9  src/main.rs',
  file: 'listings/ch13-functional-features/listing-13-09/src/main.rs',
  start: 1,
  code: `#[derive(Debug)]
struct Rectangle {
    width: u32,
    height: u32,
}

fn main() {
    let mut list = [
        Rectangle { width: 10, height: 1 },
        Rectangle { width: 3, height: 5 },
        Rectangle { width: 7, height: 12 },
    ];

    let mut num_sort_operations = 0;
    list.sort_by_key(|r| {
        num_sort_operations += 1;
        r.width
    });
    println!("{list:#?}, sorted in {num_sort_operations} operations");
}`,
};
