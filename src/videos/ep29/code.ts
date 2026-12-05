/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep29/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const I32: Snippet = {
  label: 'Listing 10-4  src/main.rs（一部）',
  file: 'listings/ch10-generic-types-traits-and-lifetimes/listing-10-04/src/main.rs',
  start: 2,
  code: `fn largest_i32(list: &[i32]) -> &i32 {
    let mut largest = &list[0];

    for item in list {
        if item > largest {
            largest = item;
        }
    }

    largest
}`,
};

export const CHAR: Snippet = {
  label: 'Listing 10-4  src/main.rs（一部）',
  file: 'listings/ch10-generic-types-traits-and-lifetimes/listing-10-04/src/main.rs',
  start: 14,
  code: `fn largest_char(list: &[char]) -> &char {
    let mut largest = &list[0];

    for item in list {
        if item > largest {
            largest = item;
        }
    }

    largest
}`,
};

export const SIG: Snippet = {
  label: '本文の例',
  file: 'src/ch10-01-syntax.md',
  start: 47,
  code: `fn largest<T>(list: &[T]) -> &T {`,
};

export const L1005: Snippet = {
  label: 'Listing 10-5  src/main.rs',
  file: 'listings/ch10-generic-types-traits-and-lifetimes/listing-10-05/src/main.rs',
  start: 1,
  code: `fn largest<T>(list: &[T]) -> &T {
    let mut largest = &list[0];

    for item in list {
        if item > largest {
            largest = item;
        }
    }

    largest
}

fn main() {
    let number_list = vec![34, 50, 25, 100, 65];

    let result = largest(&number_list);
    println!("The largest number is {result}");

    let char_list = vec!['y', 'm', 'a', 'q'];

    let result = largest(&char_list);
    println!("The largest char is {result}");
}`,
};

export const L1006: Snippet = {
  label: 'Listing 10-6  src/main.rs',
  file: 'listings/ch10-generic-types-traits-and-lifetimes/listing-10-06/src/main.rs',
  start: 1,
  code: `struct Point<T> {
    x: T,
    y: T,
}

fn main() {
    let integer = Point { x: 5, y: 10 };
    let float = Point { x: 1.0, y: 4.0 };
}`,
};

export const L1007: Snippet = {
  label: 'Listing 10-7  src/main.rs',
  file: 'listings/ch10-generic-types-traits-and-lifetimes/listing-10-07/src/main.rs',
  start: 1,
  code: `struct Point<T> {
    x: T,
    y: T,
}

fn main() {
    let wont_work = Point { x: 5, y: 4.0 };
}`,
};

export const L1008: Snippet = {
  label: 'Listing 10-8  src/main.rs',
  file: 'listings/ch10-generic-types-traits-and-lifetimes/listing-10-08/src/main.rs',
  start: 1,
  code: `struct Point<T, U> {
    x: T,
    y: U,
}

fn main() {
    let both_integer = Point { x: 5, y: 10 };
    let both_float = Point { x: 1.0, y: 4.0 };
    let integer_and_float = Point { x: 5, y: 4.0 };
}`,
};

export const OPTION: Snippet = {
  label: '本文の例（標準ライブラリの Option）',
  file: 'src/ch10-01-syntax.md',
  start: 153,
  code: `enum Option<T> {
    Some(T),
    None,
}`,
};

export const RESULT: Snippet = {
  label: '本文の例（標準ライブラリの Result）',
  file: 'src/ch10-01-syntax.md',
  start: 170,
  code: `enum Result<T, E> {
    Ok(T),
    Err(E),
}`,
};

export const L1009: Snippet = {
  label: 'Listing 10-9  src/main.rs',
  file: 'listings/ch10-generic-types-traits-and-lifetimes/listing-10-09/src/main.rs',
  start: 1,
  code: `struct Point<T> {
    x: T,
    y: T,
}

impl<T> Point<T> {
    fn x(&self) -> &T {
        &self.x
    }
}

fn main() {
    let p = Point { x: 5, y: 10 };

    println!("p.x = {}", p.x());
}`,
};

export const L1010: Snippet = {
  label: 'Listing 10-10  src/main.rs（一部）',
  file: 'listings/ch10-generic-types-traits-and-lifetimes/listing-10-10/src/main.rs',
  start: 13,
  code: `impl Point<f32> {
    fn distance_from_origin(&self) -> f32 {
        (self.x.powi(2) + self.y.powi(2)).sqrt()
    }
}`,
};

export const L1011: Snippet = {
  label: 'Listing 10-11  src/main.rs',
  file: 'listings/ch10-generic-types-traits-and-lifetimes/listing-10-11/src/main.rs',
  start: 1,
  code: `struct Point<X1, Y1> {
    x: X1,
    y: Y1,
}

impl<X1, Y1> Point<X1, Y1> {
    fn mixup<X2, Y2>(self, other: Point<X2, Y2>) -> Point<X1, Y2> {
        Point {
            x: self.x,
            y: other.y,
        }
    }
}

fn main() {
    let p1 = Point { x: 5, y: 10.4 };
    let p2 = Point { x: "Hello", y: 'c' };

    let p3 = p1.mixup(p2);

    println!("p3.x = {}, p3.y = {}", p3.x, p3.y);
}`,
};

export const SOME: Snippet = {
  label: '本文の例',
  file: 'src/ch10-01-syntax.md',
  start: 283,
  code: `let integer = Some(5);
let float = Some(5.0);`,
};

export const MONO: Snippet = {
  label: '本文の例（単相化したあとのイメージ）',
  file: 'src/ch10-01-syntax.md',
  start: 300,
  code: `enum Option_i32 {
    Some(i32),
    None,
}

enum Option_f64 {
    Some(f64),
    None,
}

fn main() {
    let integer = Option_i32::Some(5);
    let float = Option_f64::Some(5.0);
}`,
};
