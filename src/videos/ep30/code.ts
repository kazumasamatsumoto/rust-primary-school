/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep30/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const L1012: Snippet = {
  label: 'Listing 10-12  src/lib.rs',
  file: 'listings/ch10-generic-types-traits-and-lifetimes/listing-10-12/src/lib.rs',
  start: 1,
  code: `pub trait Summary {
    fn summarize(&self) -> String;
}`,
};

export const NEWS: Snippet = {
  label: 'Listing 10-13  src/lib.rs（一部）',
  file: 'listings/ch10-generic-types-traits-and-lifetimes/listing-10-13/src/lib.rs',
  start: 13,
  code: `impl Summary for NewsArticle {
    fn summarize(&self) -> String {
        format!("{}, by {} ({})", self.headline, self.author, self.location)
    }
}`,
};

export const SOCIAL: Snippet = {
  label: 'Listing 10-13  src/lib.rs（一部）',
  file: 'listings/ch10-generic-types-traits-and-lifetimes/listing-10-13/src/lib.rs',
  start: 26,
  code: `impl Summary for SocialPost {
    fn summarize(&self) -> String {
        format!("{}: {}", self.username, self.content)
    }
}`,
};

export const N01: Snippet = {
  label: '本文の例  src/main.rs',
  file: 'listings/ch10-generic-types-traits-and-lifetimes/no-listing-01-calling-trait-method/src/main.rs',
  start: 1,
  code: `use aggregator::{SocialPost, Summary};

fn main() {
    let post = SocialPost {
        username: String::from("horse_ebooks"),
        content: String::from(
            "of course, as you probably already know, people",
        ),
        reply: false,
        repost: false,
    };

    println!("1 new post: {}", post.summarize());
}`,
};

export const L1014: Snippet = {
  label: 'Listing 10-14  src/lib.rs（一部）',
  file: 'listings/ch10-generic-types-traits-and-lifetimes/listing-10-14/src/lib.rs',
  start: 2,
  code: `pub trait Summary {
    fn summarize(&self) -> String {
        String::from("(Read more...)")
    }
}`,
};

export const EMPTY: Snippet = {
  label: 'Listing 10-14 と同じ lib.rs（一部）',
  file: 'listings/ch10-generic-types-traits-and-lifetimes/listing-10-14/src/lib.rs',
  start: 16,
  code: `impl Summary for NewsArticle {}`,
};

export const N02: Snippet = {
  label: '本文の例  src/main.rs（一部）',
  file: 'listings/ch10-generic-types-traits-and-lifetimes/no-listing-02-calling-default-impl/src/main.rs',
  start: 5,
  code: `    let article = NewsArticle {
        headline: String::from("Penguins win the Stanley Cup Championship!"),
        location: String::from("Pittsburgh, PA, USA"),
        author: String::from("Iceburgh"),
        content: String::from(
            "The Pittsburgh Penguins once again are the best \\
             hockey team in the NHL.",
        ),
    };

    println!("New article available! {}", article.summarize());`,
};

export const N03LIB: Snippet = {
  label: '本文の例  src/lib.rs（一部）',
  file: 'listings/ch10-generic-types-traits-and-lifetimes/no-listing-03-default-impl-calls-other-methods/src/lib.rs',
  start: 2,
  code: `pub trait Summary {
    fn summarize_author(&self) -> String;

    fn summarize(&self) -> String {
        format!("(Read more from {}...)", self.summarize_author())
    }`,
};

export const N03IMPL: Snippet = {
  label: '本文の例  src/lib.rs（一部）',
  file: 'listings/ch10-generic-types-traits-and-lifetimes/no-listing-03-default-impl-calls-other-methods/src/lib.rs',
  start: 19,
  code: `impl Summary for SocialPost {
    fn summarize_author(&self) -> String {
        format!("@{}", self.username)
    }
}`,
};

export const NOTIFY: Snippet = {
  label: '本文の例  src/lib.rs（一部）',
  file: 'listings/ch10-generic-types-traits-and-lifetimes/no-listing-04-traits-as-parameters/src/lib.rs',
  start: 32,
  code: `pub fn notify(item: &impl Summary) {
    println!("Breaking news! {}", item.summarize());
}`,
};

export const BOUND: Snippet = {
  label: '本文の例（トレイト境界）',
  file: 'src/ch10-02-traits.md',
  start: 232,
  code: `pub fn notify<T: Summary>(item: &T) {
    println!("Breaking news! {}", item.summarize());
}`,
};

export const TWO1: Snippet = {
  label: '本文の例（impl Trait）',
  file: 'src/ch10-02-traits.md',
  start: 247,
  code: `pub fn notify(item1: &impl Summary, item2: &impl Summary) {`,
};

export const TWO2: Snippet = {
  label: '本文の例（トレイト境界）',
  file: 'src/ch10-02-traits.md',
  start: 256,
  code: `pub fn notify<T: Summary>(item1: &T, item2: &T) {`,
};

export const PLUS1: Snippet = {
  label: '本文の例',
  file: 'src/ch10-02-traits.md',
  start: 275,
  code: `pub fn notify(item: &(impl Summary + Display)) {`,
};

export const PLUS2: Snippet = {
  label: '本文の例',
  file: 'src/ch10-02-traits.md',
  start: 281,
  code: `pub fn notify<T: Summary + Display>(item: &T) {`,
};

export const WHERE0: Snippet = {
  label: '本文の例（where なし）',
  file: 'src/ch10-02-traits.md',
  start: 297,
  code: `fn some_function<T: Display + Clone, U: Clone + Debug>(t: &T, u: &U) -> i32 {`,
};

export const WHERE: Snippet = {
  label: '本文の例（where 句）',
  file: 'listings/ch10-generic-types-traits-and-lifetimes/no-listing-07-where-clause/src/lib.rs',
  start: 2,
  code: `fn some_function<T, U>(t: &T, u: &U) -> i32
where
    T: Display + Clone,
    U: Clone + Debug,
{`,
};

export const RET: Snippet = {
  label: '本文の例  src/lib.rs（一部）',
  file: 'listings/ch10-generic-types-traits-and-lifetimes/no-listing-05-returning-impl-trait/src/lib.rs',
  start: 32,
  code: `fn returns_summarizable() -> impl Summary {
    SocialPost {
        username: String::from("horse_ebooks"),
        content: String::from(
            "of course, as you probably already know, people",
        ),
        reply: false,
        repost: false,
    }
}`,
};

export const N06: Snippet = {
  label: '本文の例  src/lib.rs（一部・コンパイルできない）',
  file: 'listings/ch10-generic-types-traits-and-lifetimes/no-listing-06-impl-trait-returns-one-type/src/lib.rs',
  start: 32,
  code: `fn returns_summarizable(switch: bool) -> impl Summary {
    if switch {
        NewsArticle {
            headline: String::from(
                "Penguins win the Stanley Cup Championship!",
            ),
            location: String::from("Pittsburgh, PA, USA"),
            author: String::from("Iceburgh"),
            content: String::from(
                "The Pittsburgh Penguins once again are the best \\
                 hockey team in the NHL.",
            ),
        }
    } else {
        SocialPost {
            username: String::from("horse_ebooks"),
            content: String::from(
                "of course, as you probably already know, people",
            ),
            reply: false,
            repost: false,
        }
    }
}`,
};

export const L1015: Snippet = {
  label: 'Listing 10-15  src/lib.rs',
  file: 'listings/ch10-generic-types-traits-and-lifetimes/listing-10-15/src/lib.rs',
  start: 1,
  code: `use std::fmt::Display;

struct Pair<T> {
    x: T,
    y: T,
}

impl<T> Pair<T> {
    fn new(x: T, y: T) -> Self {
        Self { x, y }
    }
}

impl<T: Display + PartialOrd> Pair<T> {
    fn cmp_display(&self) {
        if self.x >= self.y {
            println!("The largest member is x = {}", self.x);
        } else {
            println!("The largest member is y = {}", self.y);
        }
    }
}`,
};

export const BLANKET: Snippet = {
  label: '本文の例（標準ライブラリの、それに似たコード）',
  file: 'src/ch10-02-traits.md',
  start: 374,
  code: `impl<T: Display> ToString for T {
    // --snip--
}`,
};

export const TOSTR: Snippet = {
  label: '本文の例',
  file: 'src/ch10-02-traits.md',
  start: 385,
  code: `let s = 3.to_string();`,
};
