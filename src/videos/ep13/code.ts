/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep13/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const SEP: Snippet = {
  label: 'Listing 5-8  src/main.rs',
  file: 'listings/ch05-using-structs-to-structure-related-data/listing-05-08/src/main.rs',
  start: 2,
  code: `fn main() {
    let width1 = 30;
    let height1 = 50;

    println!(
        "The area of the rectangle is {} square pixels.",
        area(width1, height1)
    );
}`,
};

export const SIG: Snippet = {
  label: 'Listing 5-8  area のシグネチャ',
  file: 'listings/ch05-using-structs-to-structure-related-data/listing-05-08/src/main.rs',
  start: 13,
  code: `fn area(width: u32, height: u32) -> u32 {`,
};

export const TUPLE: Snippet = {
  label: 'Listing 5-9  src/main.rs',
  file: 'listings/ch05-using-structs-to-structure-related-data/listing-05-09/src/main.rs',
  start: 1,
  code: `fn main() {
    let rect1 = (30, 50);

    println!(
        "The area of the rectangle is {} square pixels.",
        area(rect1)
    );
}

fn area(dimensions: (u32, u32)) -> u32 {
    dimensions.0 * dimensions.1
}`,
};

export const STRUCT: Snippet = {
  label: 'Listing 5-10  src/main.rs',
  file: 'listings/ch05-using-structs-to-structure-related-data/listing-05-10/src/main.rs',
  start: 1,
  code: `struct Rectangle {
    width: u32,
    height: u32,
}

fn main() {
    let rect1 = Rectangle {
        width: 30,
        height: 50,
    };`,
};

export const AREA: Snippet = {
  label: 'Listing 5-10  src/main.rs（続き）',
  file: 'listings/ch05-using-structs-to-structure-related-data/listing-05-10/src/main.rs',
  start: 12,
  code: `    println!(
        "The area of the rectangle is {} square pixels.",
        area(&rect1)
    );
}

fn area(rectangle: &Rectangle) -> u32 {
    rectangle.width * rectangle.height
}`,
};

export const DISPLAY: Snippet = {
  label: 'Listing 5-11  src/main.rs',
  file: 'listings/ch05-using-structs-to-structure-related-data/listing-05-11/src/main.rs',
  start: 1,
  code: `struct Rectangle {
    width: u32,
    height: u32,
}

fn main() {
    let rect1 = Rectangle {
        width: 30,
        height: 50,
    };

    println!("rect1 is {rect1}");
}`,
};

export const DEBUG: Snippet = {
  label: 'src/main.rs（:? に変えた）',
  file: 'listings/ch05-using-structs-to-structure-related-data/output-only-01-debug/src/main.rs',
  start: 12,
  code: `    println!("rect1 is {:?}", rect1);`,
};

export const DERIVE: Snippet = {
  label: 'Listing 5-12  src/main.rs',
  file: 'listings/ch05-using-structs-to-structure-related-data/listing-05-12/src/main.rs',
  start: 1,
  code: `#[derive(Debug)]
struct Rectangle {
    width: u32,
    height: u32,
}

fn main() {
    let rect1 = Rectangle {
        width: 30,
        height: 50,
    };

    println!("rect1 is {rect1:?}");
}`,
};

export const PRETTY: Snippet = {
  label: 'src/main.rs（:#? に変えた）',
  file: 'listings/ch05-using-structs-to-structure-related-data/output-only-02-pretty-debug/src/main.rs',
  start: 13,
  code: `    println!("rect1 is {rect1:#?}");`,
};

export const DBG: Snippet = {
  label: 'src/main.rs（dbg! マクロ）',
  file: 'listings/ch05-using-structs-to-structure-related-data/no-listing-05-dbg-macro/src/main.rs',
  start: 1,
  code: `#[derive(Debug)]
struct Rectangle {
    width: u32,
    height: u32,
}

fn main() {
    let scale = 2;
    let rect1 = Rectangle {
        width: dbg!(30 * scale),
        height: 50,
    };

    dbg!(&rect1);
}`,
};
