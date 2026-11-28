/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep05/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const PARSE: Snippet = {
  label: '型を書く（型注釈）',
  file: 'src/ch03-02-data-types.md',
  start: 16,
  code: `let guess: u32 = "42".parse().expect("Not a number!");`,
};

export const FLOAT: Snippet = {
  label: 'src/main.rs',
  file: 'listings/ch03-common-programming-concepts/no-listing-06-floating-point/src/main.rs',
  start: 1,
  code: `fn main() {
    let x = 2.0; // f64

    let y: f32 = 3.0; // f32
}`,
};

export const NUM_RUN: Snippet = {
  label: 'src/main.rs（本文の計算に表示を足す）',
  repo: 'recorded',
  file: 'ep05/numeric.rs',
  start: 1,
  code: `fn main() {
    let sum = 5 + 10;
    let difference = 95.5 - 4.3;
    let product = 4 * 30;
    let quotient = 56.7 / 32.2;
    let truncated = -5 / 3;
    let remainder = 43 % 5;
    println!("{sum} {difference} {product} {quotient} {truncated} {remainder}");
}`,
};

export const BOOL: Snippet = {
  label: 'src/main.rs',
  file: 'listings/ch03-common-programming-concepts/no-listing-08-boolean/src/main.rs',
  start: 1,
  code: `fn main() {
    let t = true;

    let f: bool = false; // with explicit type annotation
}`,
};

export const CHAR: Snippet = {
  label: 'src/main.rs',
  file: 'listings/ch03-common-programming-concepts/no-listing-09-char/src/main.rs',
  start: 1,
  code: `fn main() {
    let c = 'z';
    let z: char = 'ℤ'; // with explicit type annotation
    let heart_eyed_cat = '😻';
}`,
};

export const TUPLE: Snippet = {
  label: 'src/main.rs',
  file: 'listings/ch03-common-programming-concepts/no-listing-10-tuples/src/main.rs',
  start: 1,
  code: `fn main() {
    let tup: (i32, f64, u8) = (500, 6.4, 1);
}`,
};

export const DESTR: Snippet = {
  label: 'src/main.rs',
  file: 'listings/ch03-common-programming-concepts/no-listing-11-destructuring-tuples/src/main.rs',
  start: 1,
  code: `fn main() {
    let tup = (500, 6.4, 1);

    let (x, y, z) = tup;

    println!("The value of y is: {y}");
}`,
};

export const TINDEX: Snippet = {
  label: 'src/main.rs',
  file: 'listings/ch03-common-programming-concepts/no-listing-12-tuple-indexing/src/main.rs',
  start: 1,
  code: `fn main() {
    let x: (i32, f64, u8) = (500, 6.4, 1);

    let five_hundred = x.0;

    let six_point_four = x.1;

    let one = x.2;
}`,
};

export const ARRAY: Snippet = {
  label: 'src/main.rs',
  file: 'listings/ch03-common-programming-concepts/no-listing-13-arrays/src/main.rs',
  start: 1,
  code: `fn main() {
    let a = [1, 2, 3, 4, 5];
}`,
};

export const MONTHS: Snippet = {
  label: '月の名前は 12 個',
  file: 'src/ch03-02-data-types.md',
  start: 289,
  code: `let months = ["January", "February", "March", "April", "May", "June", "July",
              "August", "September", "October", "November", "December"];`,
};

export const ATYPE: Snippet = {
  label: '配列の型',
  file: 'src/ch03-02-data-types.md',
  start: 297,
  code: `let a: [i32; 5] = [1, 2, 3, 4, 5];`,
};

export const AREPEAT: Snippet = {
  label: '同じ値で埋める',
  file: 'src/ch03-02-data-types.md',
  start: 308,
  code: `let a = [3; 5];`,
};

export const AINDEX: Snippet = {
  label: 'src/main.rs',
  file: 'listings/ch03-common-programming-concepts/no-listing-14-array-indexing/src/main.rs',
  start: 1,
  code: `fn main() {
    let a = [1, 2, 3, 4, 5];

    let first = a[0];
    let second = a[1];
}`,
};

export const INVALID: Snippet = {
  label: 'src/main.rs',
  file: 'listings/ch03-common-programming-concepts/no-listing-15-invalid-array-access/src/main.rs',
  start: 1,
  code: `use std::io;

fn main() {
    let a = [1, 2, 3, 4, 5];

    println!("Please enter an array index.");

    let mut index = String::new();

    io::stdin()
        .read_line(&mut index)
        .expect("Failed to read line");

    let index: usize = index
        .trim()
        .parse()
        .expect("Index entered was not a number");

    let element = a[index];

    println!("The value of the element at index {index} is: {element}");
}`,
};
