/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep31/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const L1016: Snippet = {
  label: 'Listing 10-16  src/main.rs（コンパイルできない）',
  file: 'listings/ch10-generic-types-traits-and-lifetimes/listing-10-16/src/main.rs',
  start: 1,
  code: `fn main() {
    let r;

    {
        let x = 5;
        r = &x;
    }

    println!("r: {r}");
}`,
};

export const L1017: Snippet = {
  label: 'Listing 10-17  src/main.rs（コンパイルできない）',
  file: 'listings/ch10-generic-types-traits-and-lifetimes/listing-10-17/src/main.rs',
  start: 1,
  code: `fn main() {
    let r;                // ---------+-- 'a
                          //          |
    {                     //          |
        let x = 5;        // -+-- 'b  |
        r = &x;           //  |       |
    }                     // -+       |
                          //          |
    println!("r: {r}");   //          |
}                         // ---------+`,
};

export const L1018: Snippet = {
  label: 'Listing 10-18  src/main.rs',
  file: 'listings/ch10-generic-types-traits-and-lifetimes/listing-10-18/src/main.rs',
  start: 1,
  code: `fn main() {
    let x = 5;            // ----------+-- 'b
                          //           |
    let r = &x;           // --+-- 'a  |
                          //   |       |
    println!("r: {r}");   //   |       |
                          // --+       |
}                         // ----------+`,
};

export const MAIN19: Snippet = {
  label: 'Listing 10-19  src/main.rs',
  file: 'listings/ch10-generic-types-traits-and-lifetimes/listing-10-19/src/main.rs',
  start: 1,
  code: `fn main() {
    let string1 = String::from("abcd");
    let string2 = "xyz";

    let result = longest(string1.as_str(), string2);
    println!("The longest string is {result}");
}`,
};

export const L1020: Snippet = {
  label: 'Listing 10-20  src/main.rs（コンパイルできない）',
  file: 'listings/ch10-generic-types-traits-and-lifetimes/listing-10-20/src/main.rs',
  start: 10,
  code: `fn longest(x: &str, y: &str) -> &str {
    if x.len() > y.len() { x } else { y }
}`,
};

export const REFS: Snippet = {
  label: '本文の例',
  file: 'src/ch10-03-lifetime-syntax.md',
  start: 183,
  code: `&i32        // a reference
&'a i32     // a reference with an explicit lifetime
&'a mut i32 // a mutable reference with an explicit lifetime`,
};

export const L1021: Snippet = {
  label: 'Listing 10-21  src/main.rs（一部）',
  file: 'listings/ch10-generic-types-traits-and-lifetimes/listing-10-21/src/main.rs',
  start: 10,
  code: `fn longest<'a>(x: &'a str, y: &'a str) -> &'a str {
    if x.len() > y.len() { x } else { y }
}`,
};

export const L1022: Snippet = {
  label: 'Listing 10-22  src/main.rs（一部）',
  file: 'listings/ch10-generic-types-traits-and-lifetimes/listing-10-22/src/main.rs',
  start: 2,
  code: `fn main() {
    let string1 = String::from("long string is long");

    {
        let string2 = String::from("xyz");
        let result = longest(string1.as_str(), string2.as_str());
        println!("The longest string is {result}");
    }
}`,
};

export const L1023: Snippet = {
  label: 'Listing 10-23  src/main.rs（一部）',
  file: 'listings/ch10-generic-types-traits-and-lifetimes/listing-10-23/src/main.rs',
  start: 2,
  code: `fn main() {
    let string1 = String::from("long string is long");
    let result;
    {
        let string2 = String::from("xyz");
        result = longest(string1.as_str(), string2.as_str());
    }
    println!("The longest string is {result}");
}`,
};

export const N08: Snippet = {
  label: '本文の例  src/main.rs（一部）',
  file: 'listings/ch10-generic-types-traits-and-lifetimes/no-listing-08-only-one-reference-with-lifetime/src/main.rs',
  start: 10,
  code: `fn longest<'a>(x: &'a str, y: &str) -> &'a str {
    x
}`,
};

export const N09: Snippet = {
  label: '本文の例  src/main.rs（一部・コンパイルできない）',
  file: 'listings/ch10-generic-types-traits-and-lifetimes/no-listing-09-unrelated-lifetime/src/main.rs',
  start: 10,
  code: `fn longest<'a>(x: &str, y: &str) -> &'a str {
    let result = String::from("really long string");
    result.as_str()
}`,
};

export const L1024: Snippet = {
  label: 'Listing 10-24  src/main.rs',
  file: 'listings/ch10-generic-types-traits-and-lifetimes/listing-10-24/src/main.rs',
  start: 1,
  code: `struct ImportantExcerpt<'a> {
    part: &'a str,
}

fn main() {
    let novel = String::from("Call me Ishmael. Some years ago...");
    let first_sentence = novel.split('.').next().unwrap();
    let i = ImportantExcerpt {
        part: first_sentence,
    };
}`,
};

export const N10B: Snippet = {
  label: '本文の例  src/main.rs（一部）',
  file: 'listings/ch10-generic-types-traits-and-lifetimes/no-listing-10-lifetimes-on-methods/src/main.rs',
  start: 14,
  code: `impl<'a> ImportantExcerpt<'a> {
    fn announce_and_return_part(&self, announcement: &str) -> &str {
        println!("Attention please: {announcement}");
        self.part
    }
}`,
};

export const N10MAIN: Snippet = {
  label: 'src/main.rs（main に手で 3 行足した）',
  repo: 'recorded',
  file: 'ep31/n10-main.rs',
  start: 28,
  code: `    println!("level: {}", i.level());
    let part = i.announce_and_return_part("Here is a quote");
    println!("part: {part}");`,
};

export const L1025: Snippet = {
  label: 'Listing 10-25  src/main.rs（一部）',
  file: 'listings/ch10-generic-types-traits-and-lifetimes/listing-10-25/src/main.rs',
  start: 2,
  code: `fn first_word(s: &str) -> &str {
    let bytes = s.as_bytes();

    for (i, &item) in bytes.iter().enumerate() {
        if item == b' ' {
            return &s[0..i];
        }
    }

    &s[..]
}`,
};

export const OLD: Snippet = {
  label: '本文の例（1.0 より前は、こう書いた）',
  file: 'src/ch10-03-lifetime-syntax.md',
  start: 430,
  code: `fn first_word<'a>(s: &'a str) -> &'a str {`,
};

export const FW0: Snippet = {
  label: '注釈なし',
  file: 'src/ch10-03-lifetime-syntax.md',
  start: 486,
  code: `fn first_word(s: &str) -> &str {`,
};

export const FW1: Snippet = {
  label: '規則 1 のあと',
  file: 'src/ch10-03-lifetime-syntax.md',
  start: 494,
  code: `fn first_word<'a>(s: &'a str) -> &str {`,
};

export const FW2: Snippet = {
  label: '規則 2 のあと',
  file: 'src/ch10-03-lifetime-syntax.md',
  start: 502,
  code: `fn first_word<'a>(s: &'a str) -> &'a str {`,
};

export const LG0: Snippet = {
  label: '注釈なし',
  file: 'src/ch10-03-lifetime-syntax.md',
  start: 513,
  code: `fn longest(x: &str, y: &str) -> &str {`,
};

export const LG1: Snippet = {
  label: '規則 1 のあと（2・3 は当てはまらない）',
  file: 'src/ch10-03-lifetime-syntax.md',
  start: 520,
  code: `fn longest<'a, 'b>(x: &'a str, y: &'b str) -> &str {`,
};

export const STATIC: Snippet = {
  label: '本文の例',
  file: 'src/ch10-03-lifetime-syntax.md',
  start: 585,
  code: `let s: &'static str = "I have a static lifetime.";`,
};

export const N11: Snippet = {
  label: '本文の例  src/main.rs（一部）',
  file: 'listings/ch10-generic-types-traits-and-lifetimes/no-listing-11-generics-traits-and-lifetimes/src/main.rs',
  start: 14,
  code: `use std::fmt::Display;

fn longest_with_an_announcement<'a, T>(
    x: &'a str,
    y: &'a str,
    ann: T,
) -> &'a str
where
    T: Display,
{
    println!("Announcement! {ann}");
    if x.len() > y.len() { x } else { y }
}`,
};
