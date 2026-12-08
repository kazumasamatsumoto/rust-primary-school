/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep73/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const L2013: Snippet = {
  label: 'Listing 20-13',
  file: 'listings/ch20-advanced-features/listing-20-13/src/lib.rs',
  start: 1,
  code: `pub trait Iterator {
    type Item;

    fn next(&mut self) -> Option<Self::Item>;
}`,
};

export const COUNTER: Snippet = {
  label: 'src/lib.rs（本文の例）',
  file: 'listings/ch20-advanced-features/no-listing-22-iterator-on-counter/src/lib.rs',
  start: 12,
  code: `impl Iterator for Counter {
    type Item = u32;

    fn next(&mut self) -> Option<Self::Item> {
        // --snip--`,
};

export const L2014: Snippet = {
  label: 'Listing 20-14',
  file: 'listings/ch20-advanced-features/listing-20-14/src/lib.rs',
  start: 1,
  code: `pub trait Iterator<T> {
    fn next(&mut self) -> Option<T>;
}`,
};

export const AMBIG: Snippet = {
  label: '手元で試した  src/main.rs（Iterator<T> を 2 回実装）',
  repo: 'recorded',
  file: 'ep73/ambigmain.rs',
  start: 9,
  code: `impl Iterator<u32> for Counter {
    fn next(&mut self) -> Option<u32> {
        self.count += 1;
        Some(self.count)
    }
}

impl Iterator<String> for Counter {
    fn next(&mut self) -> Option<String> {
        self.count += 1;
        Some(self.count.to_string())
    }
}

fn main() {
    let mut counter = Counter { count: 0 };
    let n = counter.next();
}`,
};

export const L2015: Snippet = {
  label: 'Listing 20-15',
  file: 'listings/ch20-advanced-features/listing-20-15/src/main.rs',
  start: 9,
  code: `impl Add for Point {
    type Output = Point;

    fn add(self, other: Point) -> Point {
        Point {
            x: self.x + other.x,
            y: self.y + other.y,
        }
    }
}

fn main() {
    assert_eq!(
        Point { x: 1, y: 0 } + Point { x: 2, y: 3 },
        Point { x: 3, y: 3 }
    );`,
};

export const ADDOUT: Snippet = {
  label: '手元で試した  src/main.rs（main を println! に）',
  repo: 'recorded',
  file: 'ep73/addoutmain.rs',
  start: 20,
  code: `fn main() {
    let p = Point { x: 1, y: 0 } + Point { x: 2, y: 3 };
    println!("{p:?}");
}`,
};

export const ADDDEF: Snippet = {
  label: '本文の例（Add トレイトの定義）',
  file: 'src/ch20-02-advanced-traits.md',
  start: 131,
  code: `trait Add<Rhs=Self> {
    type Output;

    fn add(self, rhs: Rhs) -> Self::Output;
}`,
};

export const L2016: Snippet = {
  label: 'Listing 20-16',
  file: 'listings/ch20-advanced-features/listing-20-16/src/lib.rs',
  start: 1,
  code: `use std::ops::Add;

struct Millimeters(u32);
struct Meters(u32);

impl Add<Meters> for Millimeters {
    type Output = Millimeters;

    fn add(self, other: Meters) -> Millimeters {
        Millimeters(self.0 + (other.0 * 1000))
    }
}`,
};

export const MMOUT: Snippet = {
  label: '手元で試した  src/main.rs',
  repo: 'recorded',
  file: 'ep73/mmoutmain.rs',
  start: 14,
  code: `fn main() {
    let total = Millimeters(500) + Meters(2);
    println!("{} mm", total.0);
}`,
};

export const REVERSE: Snippet = {
  label: '手元で試した  src/main.rs（左右を入れ替える）',
  repo: 'recorded',
  file: 'ep73/reversemain.rs',
  start: 14,
  code: `fn main() {
    let total = Meters(2) + Millimeters(500);
    println!("{} mm", total.0);
}`,
};

export const L2017: Snippet = {
  label: 'Listing 20-17（一部）',
  file: 'listings/ch20-advanced-features/listing-20-17/src/main.rs',
  start: 12,
  code: `impl Pilot for Human {
    fn fly(&self) {
        println!("This is your captain speaking.");
    }
}

impl Wizard for Human {
    fn fly(&self) {
        println!("Up!");
    }
}

impl Human {
    fn fly(&self) {
        println!("*waving arms furiously*");
    }
}`,
};

export const L2018: Snippet = {
  label: 'Listing 20-18',
  file: 'listings/ch20-advanced-features/listing-20-18/src/main.rs',
  start: 30,
  code: `fn main() {
    let person = Human;
    person.fly();
}`,
};

export const L2019: Snippet = {
  label: 'Listing 20-19',
  file: 'listings/ch20-advanced-features/listing-20-19/src/main.rs',
  start: 30,
  code: `fn main() {
    let person = Human;
    Pilot::fly(&person);
    Wizard::fly(&person);
    person.fly();
}`,
};

export const L2020: Snippet = {
  label: 'Listing 20-20（一部）',
  file: 'listings/ch20-advanced-features/listing-20-20/src/main.rs',
  start: 7,
  code: `impl Dog {
    fn baby_name() -> String {
        String::from("Spot")
    }
}

impl Animal for Dog {
    fn baby_name() -> String {
        String::from("puppy")
    }
}

fn main() {
    println!("A baby dog is called a {}", Dog::baby_name());
}`,
};

export const L2021: Snippet = {
  label: 'Listing 20-21',
  file: 'listings/ch20-advanced-features/listing-20-21/src/main.rs',
  start: 20,
  code: `fn main() {
    println!("A baby dog is called a {}", Animal::baby_name());
}`,
};

export const L2022: Snippet = {
  label: 'Listing 20-22',
  file: 'listings/ch20-advanced-features/listing-20-22/src/main.rs',
  start: 20,
  code: `fn main() {
    println!("A baby dog is called a {}", <Dog as Animal>::baby_name());
}`,
};

export const FQS: Snippet = {
  label: '本文の例（完全修飾構文）',
  file: 'src/ch20-02-advanced-traits.md',
  start: 332,
  code: `<Type as Trait>::function(receiver_if_method, next_arg, ...);`,
};

export const L2023: Snippet = {
  label: 'Listing 20-23',
  file: 'listings/ch20-advanced-features/listing-20-23/src/main.rs',
  start: 2,
  code: `use std::fmt;

trait OutlinePrint: fmt::Display {
    fn outline_print(&self) {
        let output = self.to_string();
        let len = output.len();
        println!("{}", "*".repeat(len + 4));
        println!("*{}*", " ".repeat(len + 2));
        println!("* {output} *");
        println!("*{}*", " ".repeat(len + 2));
        println!("{}", "*".repeat(len + 4));
    }
}`,
};

export const NODISPLAY: Snippet = {
  label: 'src/main.rs（本文の例）',
  file: 'listings/ch20-advanced-features/no-listing-02-impl-outlineprint-for-point/src/main.rs',
  start: 16,
  code: `struct Point {
    x: i32,
    y: i32,
}

impl OutlinePrint for Point {}`,
};

export const DISPLAY: Snippet = {
  label: 'src/main.rs（本文の例）',
  file: 'listings/ch20-advanced-features/no-listing-03-impl-display-for-point/src/main.rs',
  start: 21,
  code: `use std::fmt;

impl fmt::Display for Point {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        write!(f, "({}, {})", self.x, self.y)
    }
}`,
};

export const ORPHAN: Snippet = {
  label: '手元で試した  src/main.rs（Vec に直接 Display）',
  repo: 'recorded',
  file: 'ep73/orphanmain.rs',
  start: 1,
  code: `use std::fmt;

impl fmt::Display for Vec<String> {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        write!(f, "[{}]", self.join(", "))
    }
}`,
};

export const L2024: Snippet = {
  label: 'Listing 20-24',
  file: 'listings/ch20-advanced-features/listing-20-24/src/main.rs',
  start: 1,
  code: `use std::fmt;

struct Wrapper(Vec<String>);

impl fmt::Display for Wrapper {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        write!(f, "[{}]", self.0.join(", "))
    }
}

fn main() {
    let w = Wrapper(vec![String::from("hello"), String::from("world")]);
    println!("w = {w}");
}`,
};
