/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep69/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const NOMATCH: Snippet = {
  label: '手元で試した  src/main.rs（None の腕を書かない）',
  repo: 'recorded',
  file: 'ep69/nomatchmain.rs',
  start: 1,
  code: `fn main() {
    let x: Option<i32> = Some(5);

    match x {
        Some(i) => println!("{i}"),
    }
}`,
};

export const L1901: Snippet = {
  label: 'Listing 19-1',
  file: 'listings/ch19-patterns-and-matching/listing-19-01/src/main.rs',
  start: 3,
  code: `    let (x, y, z) = (1, 2, 3);`,
};

export const L1902: Snippet = {
  label: 'Listing 19-2',
  file: 'listings/ch19-patterns-and-matching/listing-19-02/src/main.rs',
  start: 3,
  code: `    let (x, y) = (1, 2, 3);`,
};

export const L1903: Snippet = {
  label: 'Listing 19-3  src/main.rs',
  file: 'listings/ch19-patterns-and-matching/listing-19-03/src/main.rs',
  start: 1,
  code: `fn main() {
    let favorite_color: Option<&str> = None;
    let is_tuesday = false;
    let age: Result<u8, _> = "34".parse();

    if let Some(color) = favorite_color {
        println!("Using your favorite color, {color}, as the background");
    } else if is_tuesday {
        println!("Tuesday is green day!");
    } else if let Ok(age) = age {
        if age > 30 {
            println!("Using purple as the background color");
        } else {
            println!("Using orange as the background color");
        }
    } else {
        println!("Using blue as the background color");
    }
}`,
};

export const L1904: Snippet = {
  label: 'Listing 19-4',
  file: 'listings/ch19-patterns-and-matching/listing-19-04/src/main.rs',
  start: 3,
  code: `    let (tx, rx) = std::sync::mpsc::channel();
    std::thread::spawn(move || {
        for val in [1, 2, 3] {
            tx.send(val).unwrap();
        }
    });

    while let Ok(value) = rx.recv() {
        println!("{value}");
    }`,
};

export const L1905: Snippet = {
  label: 'Listing 19-5',
  file: 'listings/ch19-patterns-and-matching/listing-19-05/src/main.rs',
  start: 3,
  code: `    let v = vec!['a', 'b', 'c'];

    for (index, value) in v.iter().enumerate() {
        println!("{value} is at index {index}");
    }`,
};

export const L1906: Snippet = {
  label: 'Listing 19-6',
  file: 'listings/ch19-patterns-and-matching/listing-19-06/src/main.rs',
  start: 2,
  code: `fn foo(x: i32) {
    // code goes here
}`,
};

export const L1907: Snippet = {
  label: 'Listing 19-7  src/main.rs',
  file: 'listings/ch19-patterns-and-matching/listing-19-07/src/main.rs',
  start: 1,
  code: `fn print_coordinates(&(x, y): &(i32, i32)) {
    println!("Current location: ({x}, {y})");
}

fn main() {
    let point = (3, 5);
    print_coordinates(&point);
}`,
};
