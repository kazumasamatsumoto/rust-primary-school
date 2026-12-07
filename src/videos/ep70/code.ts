/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep70/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const L1908: Snippet = {
  label: 'Listing 19-8',
  file: 'listings/ch19-patterns-and-matching/listing-19-08/src/main.rs',
  start: 4,
  code: `    let Some(x) = some_option_value;`,
};

export const L1909: Snippet = {
  label: 'Listing 19-9',
  file: 'listings/ch19-patterns-and-matching/listing-19-09/src/main.rs',
  start: 4,
  code: `    let Some(x) = some_option_value else {
        return;
    };`,
};

export const LETELSE: Snippet = {
  label: '手元で試した  src/main.rs（Some(3) と None を渡す）',
  repo: 'recorded',
  file: 'ep70/letelsemain.rs',
  start: 1,
  code: `fn show(value: Option<i32>) {
    let Some(x) = value else {
        println!("no value");
        return;
    };
    println!("x = {x}");
}

fn main() {
    show(Some(3));
    show(None);
}`,
};

export const FORSOME: Snippet = {
  label: '手元で試した  src/main.rs（for に Some(x)）',
  repo: 'recorded',
  file: 'ep70/forsomemain.rs',
  start: 1,
  code: `fn main() {
    let v = vec![Some(1), None, Some(3)];

    for Some(x) in v {
        println!("{x}");
    }
}`,
};

export const PARAM: Snippet = {
  label: '手元で試した  src/main.rs（引数に Some(x)）',
  repo: 'recorded',
  file: 'ep70/parammain.rs',
  start: 1,
  code: `fn print_value(Some(x): Option<i32>) {
    println!("{x}");
}`,
};

export const L1910: Snippet = {
  label: 'Listing 19-10',
  file: 'listings/ch19-patterns-and-matching/listing-19-10/src/main.rs',
  start: 3,
  code: `    let x = 5 else {
        return;
    };`,
};

export const IFLET: Snippet = {
  label: '手元で試した  src/main.rs（if let x = 5）',
  repo: 'recorded',
  file: 'ep70/ifletmain.rs',
  start: 1,
  code: `fn main() {
    if let x = 5 {
        println!("{x}");
    }
}`,
};

export const LASTARM: Snippet = {
  label: '手元で試した  src/main.rs（必ず合う腕を先に置く）',
  repo: 'recorded',
  file: 'ep70/lastarmmain.rs',
  start: 1,
  code: `fn main() {
    let value: Option<i32> = Some(5);

    match value {
        x => println!("{x:?}"),
        None => println!("none"),
    }
}`,
};

export const ONEARM: Snippet = {
  label: '手元で試した  src/main.rs（腕が 1 つの match）',
  repo: 'recorded',
  file: 'ep70/onearmmain.rs',
  start: 1,
  code: `fn main() {
    let value = 5;

    match value {
        x => println!("{x}"),
    }
}`,
};
