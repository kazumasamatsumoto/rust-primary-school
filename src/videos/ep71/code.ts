/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep71/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const MULTI: Snippet = {
  label: 'src/main.rs（本文の例・| で並べる）',
  file: 'listings/ch19-patterns-and-matching/no-listing-02-multiple-patterns/src/main.rs',
  start: 3,
  code: `    let x = 1;

    match x {
        1 | 2 => println!("one or two"),
        3 => println!("three"),
        _ => println!("anything"),
    }`,
};

export const RANGES: Snippet = {
  label: 'src/main.rs（本文の例・数の範囲）',
  file: 'listings/ch19-patterns-and-matching/no-listing-03-ranges/src/main.rs',
  start: 3,
  code: `    let x = 5;

    match x {
        1..=5 => println!("one through five"),
        _ => println!("something else"),
    }`,
};

export const CHARS: Snippet = {
  label: 'src/main.rs（本文の例・char の範囲）',
  file: 'listings/ch19-patterns-and-matching/no-listing-04-ranges-of-char/src/main.rs',
  start: 3,
  code: `    let x = 'c';

    match x {
        'a'..='j' => println!("early ASCII letter"),
        'k'..='z' => println!("late ASCII letter"),
        _ => println!("something else"),
    }`,
};

export const L1911: Snippet = {
  label: 'Listing 19-11',
  file: 'listings/ch19-patterns-and-matching/listing-19-11/src/main.rs',
  start: 3,
  code: `    let x = Some(5);
    let y = 10;

    match x {
        Some(50) => println!("Got 50"),
        Some(y) => println!("Matched, y = {y}"),
        _ => println!("Default case, x = {x:?}"),
    }

    println!("at the end: x = {x:?}, y = {y}");`,
};

export const L1912: Snippet = {
  label: 'Listing 19-12',
  file: 'listings/ch19-patterns-and-matching/listing-19-12/src/main.rs',
  start: 7,
  code: `    let p = Point { x: 0, y: 7 };

    let Point { x: a, y: b } = p;
    assert_eq!(0, a);
    assert_eq!(7, b);`,
};

export const L1913: Snippet = {
  label: 'Listing 19-13',
  file: 'listings/ch19-patterns-and-matching/listing-19-13/src/main.rs',
  start: 9,
  code: `    let Point { x, y } = p;`,
};

export const L1914: Snippet = {
  label: 'Listing 19-14',
  file: 'listings/ch19-patterns-and-matching/listing-19-14/src/main.rs',
  start: 8,
  code: `    let p = Point { x: 0, y: 7 };

    match p {
        Point { x, y: 0 } => println!("On the x axis at {x}"),
        Point { x: 0, y } => println!("On the y axis at {y}"),
        Point { x, y } => {
            println!("On neither axis: ({x}, {y})");
        }
    }`,
};

export const L1915: Snippet = {
  label: 'Listing 19-15',
  file: 'listings/ch19-patterns-and-matching/listing-19-15/src/main.rs',
  start: 15,
  code: `        Message::Move { x, y } => {
            println!("Move in the x direction {x} and in the y direction {y}");
        }
        Message::Write(text) => {
            println!("Text message: {text}");
        }
        Message::ChangeColor(r, g, b) => {
            println!("Change color to red {r}, green {g}, and blue {b}");
        }`,
};

export const L1916: Snippet = {
  label: 'Listing 19-16',
  file: 'listings/ch19-patterns-and-matching/listing-19-16/src/main.rs',
  start: 16,
  code: `    match msg {
        Message::ChangeColor(Color::Rgb(r, g, b)) => {
            println!("Change color to red {r}, green {g}, and blue {b}");
        }
        Message::ChangeColor(Color::Hsv(h, s, v)) => {
            println!("Change color to hue {h}, saturation {s}, value {v}");
        }
        _ => (),
    }`,
};

export const L1917: Snippet = {
  label: 'Listing 19-17',
  file: 'listings/ch19-patterns-and-matching/listing-19-17/src/main.rs',
  start: 1,
  code: `fn foo(_: i32, y: i32) {
    println!("This code only uses the y parameter: {y}");
}

fn main() {
    foo(3, 4);
}`,
};

export const L1919: Snippet = {
  label: 'Listing 19-19',
  file: 'listings/ch19-patterns-and-matching/listing-19-19/src/main.rs',
  start: 3,
  code: `    let numbers = (2, 4, 8, 16, 32);

    match numbers {
        (first, _, third, _, fifth) => {
            println!("Some numbers: {first}, {third}, {fifth}");
        }
    }`,
};

export const L1920: Snippet = {
  label: 'Listing 19-20',
  file: 'listings/ch19-patterns-and-matching/listing-19-20/src/main.rs',
  start: 1,
  code: `fn main() {
    let _x = 5;
    let y = 10;
}`,
};

export const L1921: Snippet = {
  label: 'Listing 19-21',
  file: 'listings/ch19-patterns-and-matching/listing-19-21/src/main.rs',
  start: 3,
  code: `    let s = Some(String::from("Hello!"));

    if let Some(_s) = s {
        println!("found a string");
    }

    println!("{s:?}");`,
};

export const L1922: Snippet = {
  label: 'Listing 19-22',
  file: 'listings/ch19-patterns-and-matching/listing-19-22/src/main.rs',
  start: 3,
  code: `    let s = Some(String::from("Hello!"));

    if let Some(_) = s {
        println!("found a string");
    }

    println!("{s:?}");`,
};

export const L1923: Snippet = {
  label: 'Listing 19-23',
  file: 'listings/ch19-patterns-and-matching/listing-19-23/src/main.rs',
  start: 11,
  code: `    match origin {
        Point { x, .. } => println!("x is {x}"),
    }`,
};

export const L1924: Snippet = {
  label: 'Listing 19-24',
  file: 'listings/ch19-patterns-and-matching/listing-19-24/src/main.rs',
  start: 2,
  code: `    let numbers = (2, 4, 8, 16, 32);

    match numbers {
        (first, .., last) => {
            println!("Some numbers: {first}, {last}");
        }
    }`,
};

export const L1925: Snippet = {
  label: 'Listing 19-25',
  file: 'listings/ch19-patterns-and-matching/listing-19-25/src/main.rs',
  start: 4,
  code: `    match numbers {
        (.., second, ..) => {
            println!("Some numbers: {second}")
        },
    }`,
};

export const L1926: Snippet = {
  label: 'Listing 19-26',
  file: 'listings/ch19-patterns-and-matching/listing-19-26/src/main.rs',
  start: 3,
  code: `    let num = Some(4);

    match num {
        Some(x) if x % 2 == 0 => println!("The number {x} is even"),
        Some(x) => println!("The number {x} is odd"),
        None => (),
    }`,
};

export const L1927: Snippet = {
  label: 'Listing 19-27',
  file: 'listings/ch19-patterns-and-matching/listing-19-27/src/main.rs',
  start: 2,
  code: `    let x = Some(5);
    let y = 10;

    match x {
        Some(50) => println!("Got 50"),
        Some(n) if n == y => println!("Matched, n = {n}"),
        _ => println!("Default case, x = {x:?}"),
    }

    println!("at the end: x = {x:?}, y = {y}");`,
};

export const L1928: Snippet = {
  label: 'Listing 19-28',
  file: 'listings/ch19-patterns-and-matching/listing-19-28/src/main.rs',
  start: 3,
  code: `    let x = 4;
    let y = false;

    match x {
        4 | 5 | 6 if y => println!("yes"),
        _ => println!("no"),
    }`,
};

export const L1929: Snippet = {
  label: 'Listing 19-29',
  file: 'listings/ch19-patterns-and-matching/listing-19-29/src/main.rs',
  start: 9,
  code: `    match msg {
        Message::Hello { id: id @ 3..=7 } => {
            println!("Found an id in range: {id}")
        }
        Message::Hello { id: 10..=12 } => {
            println!("Found an id in another range")
        }
        Message::Hello { id } => println!("Found some other id: {id}"),
    }`,
};
