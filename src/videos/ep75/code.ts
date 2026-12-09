/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep75/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const L2028: Snippet = {
  label: 'src/main.rs（Listing 20-28）',
  file: 'listings/ch20-advanced-features/listing-20-28/src/main.rs',
  start: 1,
  code: `fn add_one(x: i32) -> i32 {
    x + 1
}

fn do_twice(f: fn(i32) -> i32, arg: i32) -> i32 {
    f(arg) + f(arg)
}

fn main() {
    let answer = do_twice(add_one, 5);

    println!("The answer is: {answer}");
}`,
};

export const DOTWICE: Snippet = {
  label: 'Listing 20-28（一部）',
  file: 'listings/ch20-advanced-features/listing-20-28/src/main.rs',
  start: 5,
  code: `fn do_twice(f: fn(i32) -> i32, arg: i32) -> i32 {`,
};

export const GEN: Snippet = {
  label: '手元で試した  src/main.rs（ジェネリクスにした）',
  repo: 'recorded',
  file: 'ep75/genmain.rs',
  start: 1,
  code: `fn add_one(x: i32) -> i32 {
    x + 1
}

fn do_twice<F: Fn(i32) -> i32>(f: F, arg: i32) -> i32 {
    f(arg) + f(arg)
}

fn main() {
    println!("{}", do_twice(add_one, 5));
    let n = 10;
    println!("{}", do_twice(|x| x + n, 5));
}`,
};

export const CAP: Snippet = {
  label: '手元で試した  src/main.rs（n を取り込む）',
  repo: 'recorded',
  file: 'ep75/capmain.rs',
  start: 1,
  code: `fn do_twice(f: fn(i32) -> i32, arg: i32) -> i32 {
    f(arg) + f(arg)
}

fn main() {
    println!("{}", do_twice(|x| x * 2, 5));
    let n = 10;
    println!("{}", do_twice(|x| x + n, 5));
}`,
};

export const L2029: Snippet = {
  label: 'Listing 20-29',
  file: 'listings/ch20-advanced-features/listing-20-29/src/main.rs',
  start: 3,
  code: `    let list_of_numbers = vec![1, 2, 3];
    let list_of_strings: Vec<String> =
        list_of_numbers.iter().map(|i| i.to_string()).collect();`,
};

export const L2030: Snippet = {
  label: 'Listing 20-30',
  file: 'listings/ch20-advanced-features/listing-20-30/src/main.rs',
  start: 3,
  code: `    let list_of_numbers = vec![1, 2, 3];
    let list_of_strings: Vec<String> =
        list_of_numbers.iter().map(ToString::to_string).collect();`,
};

export const MAP: Snippet = {
  label: '手元で試した  src/main.rs（2 つを並べた）',
  repo: 'recorded',
  file: 'ep75/mapmain.rs',
  start: 1,
  code: `fn main() {
    let list_of_numbers = vec![1, 2, 3];
    let a: Vec<String> = list_of_numbers.iter().map(|i| i.to_string()).collect();
    let b: Vec<String> = list_of_numbers.iter().map(ToString::to_string).collect();
    println!("{a:?}");
    println!("{b:?}");
}`,
};

export const L2031: Snippet = {
  label: 'Listing 20-31',
  file: 'listings/ch20-advanced-features/listing-20-31/src/main.rs',
  start: 3,
  code: `    enum Status {
        Value(u32),
        Stop,
    }

    let list_of_statuses: Vec<Status> = (0u32..20).map(Status::Value).collect();`,
};

export const STATUS: Snippet = {
  label: '手元で試した  src/main.rs（最後に 1 行足した）',
  repo: 'recorded',
  file: 'ep75/statusmain.rs',
  start: 7,
  code: `    let list_of_statuses: Vec<Status> = (0u32..20).map(Status::Value).collect();
    println!("{}", list_of_statuses.len());`,
};

export const RETFN: Snippet = {
  label: '手元で試した  src/main.rs（fn で返す）',
  repo: 'recorded',
  file: 'ep75/retfnmain.rs',
  start: 1,
  code: `fn returns_initialized_closure(init: i32) -> fn(i32) -> i32 {
    move |x| x + init
}

fn main() {
    let f = returns_initialized_closure(123);
    println!("{}", f(5));
}`,
};

export const L2032: Snippet = {
  label: 'src/lib.rs（Listing 20-32）',
  file: 'listings/ch20-advanced-features/listing-20-32/src/lib.rs',
  start: 1,
  code: `fn returns_closure() -> impl Fn(i32) -> i32 {
    |x| x + 1
}`,
};

export const RET: Snippet = {
  label: '手元で足した main',
  repo: 'recorded',
  file: 'ep75/retmain.rs',
  start: 5,
  code: `fn main() {
    let f = returns_closure();
    println!("{}", f(5));
}`,
};

export const L2033V: Snippet = {
  label: 'src/main.rs（Listing 20-33・一部）',
  file: 'listings/ch20-advanced-features/listing-20-33/src/main.rs',
  start: 2,
  code: `    let handlers = vec![returns_closure(), returns_initialized_closure(123)];`,
};

export const L2033F: Snippet = {
  label: 'src/main.rs（Listing 20-33・一部）',
  file: 'listings/ch20-advanced-features/listing-20-33/src/main.rs',
  start: 9,
  code: `fn returns_closure() -> impl Fn(i32) -> i32 {
    |x| x + 1
}

fn returns_initialized_closure(init: i32) -> impl Fn(i32) -> i32 {
    move |x| x + init
}`,
};

export const L2034: Snippet = {
  label: 'Listing 20-34（一部）',
  file: 'listings/ch20-advanced-features/listing-20-34/src/main.rs',
  start: 10,
  code: `fn returns_closure() -> Box<dyn Fn(i32) -> i32> {
    Box::new(|x| x + 1)
}

fn returns_initialized_closure(init: i32) -> Box<dyn Fn(i32) -> i32> {
    Box::new(move |x| x + init)
}`,
};
