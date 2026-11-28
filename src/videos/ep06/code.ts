/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep06/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const HELLO: Snippet = {
  label: 'src/main.rs',
  file: 'listings/ch03-common-programming-concepts/no-listing-16-functions/src/main.rs',
  start: 1,
  code: `fn main() {
    println!("Hello, world!");

    another_function();
}

fn another_function() {
    println!("Another function.");
}`,
};

export const PARAM: Snippet = {
  label: 'src/main.rs',
  file: 'listings/ch03-common-programming-concepts/no-listing-17-functions-with-parameters/src/main.rs',
  start: 1,
  code: `fn main() {
    another_function(5);
}

fn another_function(x: i32) {
    println!("The value of x is: {x}");
}`,
};

export const MULTI: Snippet = {
  label: 'src/main.rs',
  file: 'listings/ch03-common-programming-concepts/no-listing-18-functions-with-multiple-parameters/src/main.rs',
  start: 1,
  code: `fn main() {
    print_labeled_measurement(5, 'h');
}

fn print_labeled_measurement(value: i32, unit_label: char) {
    println!("The measurement is: {value}{unit_label}");
}`,
};

export const LET_STMT: Snippet = {
  label: 'Listing 3-1  src/main.rs',
  file: 'listings/ch03-common-programming-concepts/listing-03-01/src/main.rs',
  start: 1,
  code: `fn main() {
    let y = 6;
}`,
};

export const LET_LET: Snippet = {
  label: 'src/main.rs（コンパイルできない）',
  file: 'listings/ch03-common-programming-concepts/no-listing-19-statements-vs-expressions/src/main.rs',
  start: 1,
  code: `fn main() {
    let x = (let y = 6);
}`,
};

export const BLOCK: Snippet = {
  label: 'src/main.rs',
  file: 'listings/ch03-common-programming-concepts/no-listing-20-blocks-are-expressions/src/main.rs',
  start: 1,
  code: `fn main() {
    let y = {
        let x = 3;
        x + 1
    };

    println!("The value of y is: {y}");
}`,
};

export const FIVE: Snippet = {
  label: 'src/main.rs',
  file: 'listings/ch03-common-programming-concepts/no-listing-21-function-return-values/src/main.rs',
  start: 1,
  code: `fn five() -> i32 {
    5
}

fn main() {
    let x = five();

    println!("The value of x is: {x}");
}`,
};

export const SAME: Snippet = {
  label: '同じ意味',
  file: 'src/ch03-03-how-functions-work.md',
  start: 216,
  code: `let x = 5;`,
};

export const PLUS_ONE: Snippet = {
  label: 'src/main.rs',
  file: 'listings/ch03-common-programming-concepts/no-listing-22-function-parameter-and-return/src/main.rs',
  start: 1,
  code: `fn main() {
    let x = plus_one(5);

    println!("The value of x is: {x}");
}

fn plus_one(x: i32) -> i32 {
    x + 1
}`,
};

export const SEMI: Snippet = {
  label: 'src/main.rs（コンパイルできない）',
  file: 'listings/ch03-common-programming-concepts/no-listing-23-statements-dont-return-values/src/main.rs',
  start: 1,
  code: `fn main() {
    let x = plus_one(5);

    println!("The value of x is: {x}");
}

fn plus_one(x: i32) -> i32 {
    x + 1;
}`,
};
