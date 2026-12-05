/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep23/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const L801: Snippet = {
  label: 'Listing 8-1  main の中',
  file: 'listings/ch08-common-collections/listing-08-01/src/main.rs',
  start: 3,
  code: `    let v: Vec<i32> = Vec::new();`,
};

export const L802: Snippet = {
  label: 'Listing 8-2  main の中',
  file: 'listings/ch08-common-collections/listing-08-02/src/main.rs',
  start: 3,
  code: `    let v = vec![1, 2, 3];`,
};

export const L803: Snippet = {
  label: 'Listing 8-3  main の中',
  file: 'listings/ch08-common-collections/listing-08-03/src/main.rs',
  start: 3,
  code: `    let mut v = Vec::new();

    v.push(5);
    v.push(6);
    v.push(7);
    v.push(8);`,
};

export const L804: Snippet = {
  label: 'Listing 8-4  main の中',
  file: 'listings/ch08-common-collections/listing-08-04/src/main.rs',
  start: 3,
  code: `    let v = vec![1, 2, 3, 4, 5];

    let third: &i32 = &v[2];
    println!("The third element is {third}");

    let third: Option<&i32> = v.get(2);
    match third {
        Some(third) => println!("The third element is {third}"),
        None => println!("There is no third element."),
    }`,
};

export const L805: Snippet = {
  label: 'Listing 8-5  main の中（パニックする）',
  file: 'listings/ch08-common-collections/listing-08-05/src/main.rs',
  start: 3,
  code: `    let v = vec![1, 2, 3, 4, 5];

    let does_not_exist = &v[100];
    let does_not_exist = v.get(100);`,
};

export const L806: Snippet = {
  label: 'Listing 8-6  main の中（コンパイルできない）',
  file: 'listings/ch08-common-collections/listing-08-06/src/main.rs',
  start: 3,
  code: `    let mut v = vec![1, 2, 3, 4, 5];

    let first = &v[0];

    v.push(6);

    println!("The first element is: {first}");`,
};

export const L807: Snippet = {
  label: 'Listing 8-7  main の中',
  file: 'listings/ch08-common-collections/listing-08-07/src/main.rs',
  start: 3,
  code: `    let v = vec![100, 32, 57];
    for i in &v {
        println!("{i}");
    }`,
};

export const L808: Snippet = {
  label: 'Listing 8-8  main の中',
  file: 'listings/ch08-common-collections/listing-08-08/src/main.rs',
  start: 3,
  code: `    let mut v = vec![100, 32, 57];
    for i in &mut v {
        *i += 50;
    }`,
};

export const L809: Snippet = {
  label: 'Listing 8-9  main の中',
  file: 'listings/ch08-common-collections/listing-08-09/src/main.rs',
  start: 3,
  code: `    enum SpreadsheetCell {
        Int(i32),
        Float(f64),
        Text(String),
    }

    let row = vec![
        SpreadsheetCell::Int(3),
        SpreadsheetCell::Text(String::from("blue")),
        SpreadsheetCell::Float(10.12),
    ];`,
};

export const L810: Snippet = {
  label: 'Listing 8-10  main の中',
  file: 'listings/ch08-common-collections/listing-08-10/src/main.rs',
  start: 3,
  code: `    {
        let v = vec![1, 2, 3, 4];

        // do stuff with v
    } // <- v goes out of scope and is freed here`,
};

export const NOANNO: Snippet = {
  label: '手元で試した src/main.rs（型注釈なし）',
  repo: 'recorded',
  file: 'ep23/noanno.rs',
  start: 1,
  code: `fn main() {
    let v = Vec::new();
}`,
};

export const L808P: Snippet = {
  label: '手元で println! を足した main の中',
  repo: 'recorded',
  file: 'ep23/l808print.rs',
  start: 2,
  code: `    let mut v = vec![100, 32, 57];
    for i in &mut v {
        *i += 50;
    }
    println!("{v:?}");`,
};
