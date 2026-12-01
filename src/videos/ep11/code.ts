/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep11/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const SIGNATURE: Snippet = {
  label: 'first_word の形（戻り値は？）',
  file: 'src/ch04-03-slices.md',
  start: 21,
  code: `fn first_word(s: &String) -> ?`,
};

export const INDEX_FN: Snippet = {
  label: 'Listing 4-7  first_word（位置を返す）',
  file: 'listings/ch04-understanding-ownership/listing-04-08/src/main.rs',
  start: 1,
  code: `fn first_word(s: &String) -> usize {
    let bytes = s.as_bytes();

    for (i, &item) in bytes.iter().enumerate() {
        if item == b' ' {
            return i;
        }
    }

    s.len()
}`,
};

export const CLEAR_MAIN: Snippet = {
  label: 'Listing 4-8  src/main.rs（main）',
  file: 'listings/ch04-understanding-ownership/listing-04-08/src/main.rs',
  start: 14,
  code: `fn main() {
    let mut s = String::from("hello world");

    let word = first_word(&s); // word will get the value 5

    s.clear(); // this empties the String, making it equal to ""

    // word still has the value 5 here, but s no longer has any content that we
    // could meaningfully use with the value 5, so word is now totally invalid!
}`,
};

export const SECOND_WORD: Snippet = {
  label: 'second_word の形',
  file: 'src/ch04-03-slices.md',
  start: 101,
  code: `fn second_word(s: &String) -> (usize, usize) {`,
};

export const SLICE: Snippet = {
  label: 'main の中',
  file: 'listings/ch04-understanding-ownership/no-listing-17-slice/src/main.rs',
  start: 3,
  code: `    let s = String::from("hello world");

    let hello = &s[0..5];
    let world = &s[6..11];`,
};

export const SHORT_START: Snippet = {
  label: '0 からなら',
  file: 'src/ch04-03-slices.md',
  start: 148,
  code: `let slice = &s[0..2];
let slice = &s[..2];`,
};

export const SHORT_END: Snippet = {
  label: '最後までなら',
  file: 'src/ch04-03-slices.md',
  start: 160,
  code: `let slice = &s[3..len];
let slice = &s[3..];`,
};

export const SHORT_ALL: Snippet = {
  label: '全体なら',
  file: 'src/ch04-03-slices.md',
  start: 172,
  code: `let slice = &s[0..len];
let slice = &s[..];`,
};

export const SLICE_FN: Snippet = {
  label: 'first_word（スライスを返す）',
  file: 'listings/ch04-understanding-ownership/no-listing-18-first-word-slice/src/main.rs',
  start: 2,
  code: `fn first_word(s: &String) -> &str {
    let bytes = s.as_bytes();

    for (i, &item) in bytes.iter().enumerate() {
        if item == b' ' {
            return &s[0..i];
        }
    }

    &s[..]
}`,
};

export const SLICE_ERROR: Snippet = {
  label: 'src/main.rs（main・コンパイルできない）',
  file: 'listings/ch04-understanding-ownership/no-listing-19-slice-error/src/main.rs',
  start: 14,
  code: `fn main() {
    let mut s = String::from("hello world");

    let word = first_word(&s);

    s.clear(); // error!

    println!("the first word is: {word}");
}`,
};

export const LITERAL: Snippet = {
  label: '文字列リテラル',
  file: 'src/ch04-03-slices.md',
  start: 249,
  code: `let s = "Hello, world!";`,
};

export const STR_SIG: Snippet = {
  label: 'Listing 4-9  引数を &str に',
  file: 'listings/ch04-understanding-ownership/listing-04-09/src/main.rs',
  start: 2,
  code: `fn first_word(s: &str) -> &str {`,
};

export const USAGE: Snippet = {
  label: 'Listing 4-9  src/main.rs（main）',
  file: 'listings/ch04-understanding-ownership/listing-04-09/src/main.rs',
  start: 16,
  code: `fn main() {
    let my_string = String::from("hello world");

    // \`first_word\` works on slices of \`String\`s, whether partial or whole.
    let word = first_word(&my_string[0..6]);
    let word = first_word(&my_string[..]);
    // \`first_word\` also works on references to \`String\`s, which are equivalent
    // to whole slices of \`String\`s.
    let word = first_word(&my_string);

    let my_string_literal = "hello world";

    // \`first_word\` works on slices of string literals, whether partial or
    // whole.
    let word = first_word(&my_string_literal[0..6]);
    let word = first_word(&my_string_literal[..]);

    // Because string literals *are* string slices already,
    // this works too, without the slice syntax!
    let word = first_word(my_string_literal);
}`,
};

export const ARRAY: Snippet = {
  label: '配列のスライス',
  file: 'src/ch04-03-slices.md',
  start: 307,
  code: `let a = [1, 2, 3, 4, 5];

let slice = &a[1..3];

assert_eq!(slice, &[2, 3]);`,
};
