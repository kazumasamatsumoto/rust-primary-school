/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep24/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const L811: Snippet = {
  label: 'Listing 8-11  main の中',
  file: 'listings/ch08-common-collections/listing-08-11/src/main.rs',
  start: 3,
  code: `    let mut s = String::new();`,
};

export const L812: Snippet = {
  label: 'Listing 8-12  main の中',
  file: 'listings/ch08-common-collections/listing-08-12/src/main.rs',
  start: 3,
  code: `    let data = "initial contents";

    let s = data.to_string();

    // The method also works on a literal directly:
    let s = "initial contents".to_string();`,
};

export const L813: Snippet = {
  label: 'Listing 8-13  main の中',
  file: 'listings/ch08-common-collections/listing-08-13/src/main.rs',
  start: 3,
  code: `    let s = String::from("initial contents");`,
};

export const L814: Snippet = {
  label: 'Listing 8-14  main の中（はじめの 9 行）',
  file: 'listings/ch08-common-collections/listing-08-14/src/main.rs',
  start: 3,
  code: `    let hello = String::from("السلام عليكم");
    let hello = String::from("Dobrý den");
    let hello = String::from("Hello");
    let hello = String::from("שלום");
    let hello = String::from("नमस्ते");
    let hello = String::from("こんにちは");
    let hello = String::from("안녕하세요");
    let hello = String::from("你好");
    let hello = String::from("Olá");`,
};

export const L815: Snippet = {
  label: 'Listing 8-15  main の中',
  file: 'listings/ch08-common-collections/listing-08-15/src/main.rs',
  start: 3,
  code: `    let mut s = String::from("foo");
    s.push_str("bar");`,
};

export const L816: Snippet = {
  label: 'Listing 8-16  main の中',
  file: 'listings/ch08-common-collections/listing-08-16/src/main.rs',
  start: 3,
  code: `    let mut s1 = String::from("foo");
    let s2 = "bar";
    s1.push_str(s2);
    println!("s2 is {s2}");`,
};

export const L817: Snippet = {
  label: 'Listing 8-17  main の中',
  file: 'listings/ch08-common-collections/listing-08-17/src/main.rs',
  start: 3,
  code: `    let mut s = String::from("lo");
    s.push('l');`,
};

export const L818: Snippet = {
  label: 'Listing 8-18  main の中',
  file: 'listings/ch08-common-collections/listing-08-18/src/main.rs',
  start: 3,
  code: `    let s1 = String::from("Hello, ");
    let s2 = String::from("world!");
    let s3 = s1 + &s2; // note s1 has been moved here and can no longer be used`,
};

export const ADD: Snippet = {
  label: '本文：add の形（具体的な型に置き換えたもの）',
  file: 'src/ch08-02-strings.md',
  start: 180,
  code: `fn add(self, s: &str) -> String {`,
};

export const S1MOVED: Snippet = {
  label: '手元で試した main の中（あとで s1 を使う）',
  repo: 'recorded',
  file: 'ep24/s1moved.rs',
  start: 2,
  code: `    let s1 = String::from("Hello, ");
    let s2 = String::from("world!");
    let s3 = s1 + &s2;
    println!("{s1}");`,
};

export const CONCAT: Snippet = {
  label: '本文：+ で 3 つつなぐ',
  file: 'listings/ch08-common-collections/no-listing-01-concat-multiple-strings/src/main.rs',
  start: 3,
  code: `    let s1 = String::from("tic");
    let s2 = String::from("tac");
    let s3 = String::from("toe");

    let s = s1 + "-" + &s2 + "-" + &s3;`,
};

export const FORMAT: Snippet = {
  label: '本文：format! でつなぐ',
  file: 'listings/ch08-common-collections/no-listing-02-format/src/main.rs',
  start: 3,
  code: `    let s1 = String::from("tic");
    let s2 = String::from("tac");
    let s3 = String::from("toe");

    let s = format!("{s1}-{s2}-{s3}");`,
};

export const L819: Snippet = {
  label: 'Listing 8-19  main の中（コンパイルできない）',
  file: 'listings/ch08-common-collections/listing-08-19/src/main.rs',
  start: 3,
  code: `    let s1 = String::from("hi");
    let h = s1[0];`,
};

export const LEN: Snippet = {
  label: '手元で試した main の中（len）',
  repo: 'recorded',
  file: 'ep24/len.rs',
  start: 2,
  code: `    println!("{}", String::from("Hola").len());
    println!("{}", String::from("Здравствуйте").len());
    println!("{}", String::from("こんにちは").len());`,
};

export const SLICE: Snippet = {
  label: '本文：範囲で切る',
  file: 'src/ch08-02-strings.md',
  start: 356,
  code: `let hello = "Здравствуйте";

let s = &hello[0..4];`,
};

export const NOTB: Snippet = {
  label: '本文：文字の途中で切る（パニックする）',
  file: 'listings/ch08-common-collections/output-only-01-not-char-boundary/src/main.rs',
  start: 2,
  code: `    let hello = "Здравствуйте";

    let s = &hello[0..1];`,
};

export const CHARS: Snippet = {
  label: '本文：chars',
  file: 'src/ch08-02-strings.md',
  start: 388,
  code: `for c in "Зд".chars() {
    println!("{c}");
}`,
};

export const BYTES: Snippet = {
  label: '本文：bytes',
  file: 'src/ch08-02-strings.md',
  start: 404,
  code: `for b in "Зд".bytes() {
    println!("{b}");
}`,
};
