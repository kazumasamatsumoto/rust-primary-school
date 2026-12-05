/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep25/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const L820: Snippet = {
  label: 'Listing 8-20  main の中',
  file: 'listings/ch08-common-collections/listing-08-20/src/main.rs',
  start: 3,
  code: `    use std::collections::HashMap;

    let mut scores = HashMap::new();

    scores.insert(String::from("Blue"), 10);
    scores.insert(String::from("Yellow"), 50);`,
};

export const L821: Snippet = {
  label: 'Listing 8-21  main の中',
  file: 'listings/ch08-common-collections/listing-08-21/src/main.rs',
  start: 3,
  code: `    use std::collections::HashMap;

    let mut scores = HashMap::new();

    scores.insert(String::from("Blue"), 10);
    scores.insert(String::from("Yellow"), 50);

    let team_name = String::from("Blue");
    let score = scores.get(&team_name).copied().unwrap_or(0);`,
};

export const L821P: Snippet = {
  label: '手元で試した main の中（表示と、ないキー Red）',
  repo: 'recorded',
  file: 'ep25/l821print.rs',
  start: 9,
  code: `    let team_name = String::from("Blue");
    println!("{:?}", scores.get(&team_name));
    let score = scores.get(&team_name).copied().unwrap_or(0);
    println!("{score}");

    let red = String::from("Red");
    println!("{:?}", scores.get(&red));
    let score = scores.get(&red).copied().unwrap_or(0);
    println!("{score}");`,
};

export const ITER: Snippet = {
  label: '本文：for で回す',
  file: 'listings/ch08-common-collections/no-listing-03-iterate-over-hashmap/src/main.rs',
  start: 3,
  code: `    use std::collections::HashMap;

    let mut scores = HashMap::new();

    scores.insert(String::from("Blue"), 10);
    scores.insert(String::from("Yellow"), 50);

    for (key, value) in &scores {
        println!("{key}: {value}");
    }`,
};

export const L822: Snippet = {
  label: 'Listing 8-22  main の中',
  file: 'listings/ch08-common-collections/listing-08-22/src/main.rs',
  start: 3,
  code: `    use std::collections::HashMap;

    let field_name = String::from("Favorite color");
    let field_value = String::from("Blue");

    let mut map = HashMap::new();
    map.insert(field_name, field_value);
    // field_name and field_value are invalid at this point, try using them and
    // see what compiler error you get!`,
};

export const L822M: Snippet = {
  label: '手元で試した main の中（あとで field_name を使う）',
  repo: 'recorded',
  file: 'ep25/l822moved.rs',
  start: 7,
  code: `    let mut map = HashMap::new();
    map.insert(field_name, field_value);
    println!("{field_name}");`,
};

export const L823: Snippet = {
  label: 'Listing 8-23  main の中',
  file: 'listings/ch08-common-collections/listing-08-23/src/main.rs',
  start: 3,
  code: `    use std::collections::HashMap;

    let mut scores = HashMap::new();

    scores.insert(String::from("Blue"), 10);
    scores.insert(String::from("Blue"), 25);

    println!("{scores:?}");`,
};

export const L824: Snippet = {
  label: 'Listing 8-24  main の中',
  file: 'listings/ch08-common-collections/listing-08-24/src/main.rs',
  start: 3,
  code: `    use std::collections::HashMap;

    let mut scores = HashMap::new();
    scores.insert(String::from("Blue"), 10);

    scores.entry(String::from("Yellow")).or_insert(50);
    scores.entry(String::from("Blue")).or_insert(50);

    println!("{scores:?}");`,
};

export const L825: Snippet = {
  label: 'Listing 8-25  main の中',
  file: 'listings/ch08-common-collections/listing-08-25/src/main.rs',
  start: 3,
  code: `    use std::collections::HashMap;

    let text = "hello world wonderful world";

    let mut map = HashMap::new();

    for word in text.split_whitespace() {
        let count = map.entry(word).or_insert(0);
        *count += 1;
    }

    println!("{map:?}");`,
};
