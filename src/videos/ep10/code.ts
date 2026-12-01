/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep10/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const REF_MAIN: Snippet = {
  label: 'src/main.rs（main）',
  file: 'listings/ch04-understanding-ownership/no-listing-08-reference-with-annotations/src/main.rs',
  start: 1,
  code: `fn main() {
    let s1 = String::from("hello");

    let len = calculate_length(&s1);

    println!("The length of '{s1}' is {len}.");
}`,
};

export const REF_FN: Snippet = {
  label: 'src/main.rs（calculate_length）',
  file: 'listings/ch04-understanding-ownership/no-listing-07-reference/src/main.rs',
  start: 12,
  code: `fn calculate_length(s: &String) -> usize {
    s.len()
}`,
};

export const ANNOTATED: Snippet = {
  label: 'calculate_length（注釈つき）',
  file: 'listings/ch04-understanding-ownership/no-listing-08-reference-with-annotations/src/main.rs',
  start: 10,
  code: `fn calculate_length(s: &String) -> usize { // s is a reference to a String
    s.len()
} // Here, s goes out of scope. But because s does not have ownership of what
  // it refers to, the String is not dropped.`,
};

export const CHANGE: Snippet = {
  label: 'Listing 4-6  src/main.rs（コンパイルできない）',
  file: 'listings/ch04-understanding-ownership/listing-04-06/src/main.rs',
  start: 1,
  code: `fn main() {
    let s = String::from("hello");

    change(&s);
}

fn change(some_string: &String) {
    some_string.push_str(", world");
}`,
};

export const MUT_REF: Snippet = {
  label: 'src/main.rs',
  file: 'listings/ch04-understanding-ownership/no-listing-09-fixes-listing-04-06/src/main.rs',
  start: 1,
  code: `fn main() {
    let mut s = String::from("hello");

    change(&mut s);
}

fn change(some_string: &mut String) {
    some_string.push_str(", world");
}`,
};

export const TWO_MUT: Snippet = {
  label: 'main の中（コンパイルできない）',
  file: 'listings/ch04-understanding-ownership/no-listing-10-multiple-mut-not-allowed/src/main.rs',
  start: 3,
  code: `    let mut s = String::from("hello");

    let r1 = &mut s;
    let r2 = &mut s;

    println!("{r1}, {r2}");`,
};

export const SEPARATE: Snippet = {
  label: 'main の中',
  file: 'listings/ch04-understanding-ownership/no-listing-11-muts-in-separate-scopes/src/main.rs',
  start: 3,
  code: `    let mut s = String::from("hello");

    {
        let r1 = &mut s;
    } // r1 goes out of scope here, so we can make a new reference with no problems.

    let r2 = &mut s;`,
};

export const MIXED: Snippet = {
  label: 'main の中（コンパイルできない）',
  file: 'listings/ch04-understanding-ownership/no-listing-12-immutable-and-mutable-not-allowed/src/main.rs',
  start: 3,
  code: `    let mut s = String::from("hello");

    let r1 = &s; // no problem
    let r2 = &s; // no problem
    let r3 = &mut s; // BIG PROBLEM

    println!("{r1}, {r2}, and {r3}");`,
};

export const SCOPE_ENDS: Snippet = {
  label: 'main の中',
  file: 'listings/ch04-understanding-ownership/no-listing-13-reference-scope-ends/src/main.rs',
  start: 3,
  code: `    let mut s = String::from("hello");

    let r1 = &s; // no problem
    let r2 = &s; // no problem
    println!("{r1} and {r2}");
    // Variables r1 and r2 will not be used after this point.

    let r3 = &mut s; // no problem
    println!("{r3}");`,
};

export const DANGLE: Snippet = {
  label: 'src/main.rs（コンパイルできない）',
  file: 'listings/ch04-understanding-ownership/no-listing-14-dangling-reference/src/main.rs',
  start: 1,
  code: `fn main() {
    let reference_to_nothing = dangle();
}

fn dangle() -> &String {
    let s = String::from("hello");

    &s
}`,
};

export const DANGLE_NOTE: Snippet = {
  label: 'dangle（注釈つき）',
  file: 'listings/ch04-understanding-ownership/no-listing-15-dangling-reference-annotated/src/main.rs',
  start: 6,
  code: `fn dangle() -> &String { // dangle returns a reference to a String

    let s = String::from("hello"); // s is a new String

    &s // we return a reference to the String, s
} // Here, s goes out of scope and is dropped, so its memory goes away.
  // Danger!`,
};

export const NO_DANGLE: Snippet = {
  label: 'no_dangle',
  file: 'listings/ch04-understanding-ownership/no-listing-16-no-dangle/src/main.rs',
  start: 6,
  code: `fn no_dangle() -> String {
    let s = String::from("hello");

    s
}`,
};
