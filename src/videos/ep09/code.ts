/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep09/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const SCOPE: Snippet = {
  label: 'Listing 4-1',
  file: 'listings/ch04-understanding-ownership/listing-04-01/src/main.rs',
  start: 3,
  code: `    {                      // s is not valid here, since it's not yet declared
        let s = "hello";   // s is valid from this point forward

        // do stuff with s
    }                      // this scope is now over, and s is no longer valid`,
};

export const FROM: Snippet = {
  label: 'String::from',
  file: 'listings/ch04-understanding-ownership/no-listing-01-can-mutate-string/src/main.rs',
  start: 3,
  code: `    let mut s = String::from("hello");`,
};

export const MUTATE: Snippet = {
  label: 'main の中',
  file: 'listings/ch04-understanding-ownership/no-listing-01-can-mutate-string/src/main.rs',
  start: 3,
  code: `    let mut s = String::from("hello");

    s.push_str(", world!"); // push_str() appends a literal to a String

    println!("{s}"); // this will print \`hello, world!\``,
};

export const STRING_SCOPE: Snippet = {
  label: 'String のスコープ',
  file: 'listings/ch04-understanding-ownership/no-listing-02-string-scope/src/main.rs',
  start: 3,
  code: `    {
        let s = String::from("hello"); // s is valid from this point forward

        // do stuff with s
    }                                  // this scope is now over, and s is no
                                       // longer valid`,
};

export const INT_COPY: Snippet = {
  label: 'Listing 4-2',
  file: 'listings/ch04-understanding-ownership/listing-04-02/src/main.rs',
  start: 3,
  code: `    let x = 5;
    let y = x;`,
};

export const STRING_MOVE: Snippet = {
  label: 'String の場合',
  file: 'listings/ch04-understanding-ownership/no-listing-03-string-move/src/main.rs',
  start: 3,
  code: `    let s1 = String::from("hello");
    let s2 = s1;`,
};

export const AFTER_MOVE: Snippet = {
  label: 'main の中（コンパイルできない）',
  file: 'listings/ch04-understanding-ownership/no-listing-04-cant-use-after-move/src/main.rs',
  start: 3,
  code: `    let s1 = String::from("hello");
    let s2 = s1;

    println!("{s1}, world!");`,
};

export const REPLACE: Snippet = {
  label: 'main の中',
  file: 'listings/ch04-understanding-ownership/no-listing-04b-replacement-drop/src/main.rs',
  start: 3,
  code: `    let mut s = String::from("hello");
    s = String::from("ahoy");

    println!("{s}, world!");`,
};

export const CLONE: Snippet = {
  label: 'main の中',
  file: 'listings/ch04-understanding-ownership/no-listing-05-clone/src/main.rs',
  start: 3,
  code: `    let s1 = String::from("hello");
    let s2 = s1.clone();

    println!("s1 = {s1}, s2 = {s2}");`,
};

export const COPY: Snippet = {
  label: 'main の中',
  file: 'listings/ch04-understanding-ownership/no-listing-06-copy/src/main.rs',
  start: 3,
  code: `    let x = 5;
    let y = x;

    println!("x = {x}, y = {y}");`,
};

export const FUNCS_MAIN: Snippet = {
  label: 'Listing 4-3  src/main.rs（main）',
  file: 'listings/ch04-understanding-ownership/listing-04-03/src/main.rs',
  start: 1,
  code: `fn main() {
    let s = String::from("hello");  // s comes into scope

    takes_ownership(s);             // s's value moves into the function...
                                    // ... and so is no longer valid here

    let x = 5;                      // x comes into scope

    makes_copy(x);                  // Because i32 implements the Copy trait,
                                    // x does NOT move into the function,
                                    // so it's okay to use x afterward.

} // Here, x goes out of scope, then s. However, because s's value was moved,
  // nothing special happens.`,
};

export const FUNCS_FNS: Snippet = {
  label: 'Listing 4-3  src/main.rs（関数）',
  file: 'listings/ch04-understanding-ownership/listing-04-03/src/main.rs',
  start: 16,
  code: `fn takes_ownership(some_string: String) { // some_string comes into scope
    println!("{some_string}");
} // Here, some_string goes out of scope and \`drop\` is called. The backing
  // memory is freed.

fn makes_copy(some_integer: i32) { // some_integer comes into scope
    println!("{some_integer}");
} // Here, some_integer goes out of scope. Nothing special happens.`,
};

export const RETURNS: Snippet = {
  label: 'Listing 4-4  src/main.rs（main）',
  file: 'listings/ch04-understanding-ownership/listing-04-04/src/main.rs',
  start: 1,
  code: `fn main() {
    let s1 = gives_ownership();        // gives_ownership moves its return
                                       // value into s1

    let s2 = String::from("hello");    // s2 comes into scope

    let s3 = takes_and_gives_back(s2); // s2 is moved into
                                       // takes_and_gives_back, which also
                                       // moves its return value into s3
} // Here, s3 goes out of scope and is dropped. s2 was moved, so nothing
  // happens. s1 goes out of scope and is dropped.`,
};

export const TUPLE: Snippet = {
  label: 'Listing 4-5  src/main.rs',
  file: 'listings/ch04-understanding-ownership/listing-04-05/src/main.rs',
  start: 1,
  code: `fn main() {
    let s1 = String::from("hello");

    let (s2, len) = calculate_length(s1);

    println!("The length of '{s2}' is {len}.");
}

fn calculate_length(s: String) -> (String, usize) {
    let length = s.len(); // len() returns the length of a String

    (s, length)
}`,
};
