/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep16/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const COIN: Snippet = {
  label: 'Listing 6-3  src/main.rs',
  file: 'listings/ch06-enums-and-pattern-matching/listing-06-03/src/main.rs',
  start: 2,
  code: `enum Coin {
    Penny,
    Nickel,
    Dime,
    Quarter,
}

fn value_in_cents(coin: Coin) -> u8 {
    match coin {
        Coin::Penny => 1,
        Coin::Nickel => 5,
        Coin::Dime => 10,
        Coin::Quarter => 25,
    }
}`,
};

export const COIN_FN: Snippet = {
  label: 'Listing 6-3  src/main.rs（match の部分）',
  file: 'listings/ch06-enums-and-pattern-matching/listing-06-03/src/main.rs',
  start: 9,
  code: `fn value_in_cents(coin: Coin) -> u8 {
    match coin {
        Coin::Penny => 1,
        Coin::Nickel => 5,
        Coin::Dime => 10,
        Coin::Quarter => 25,
    }
}`,
};

export const MULTI: Snippet = {
  label: 'src/main.rs（アームを複数行に）',
  file: 'listings/ch06-enums-and-pattern-matching/no-listing-08-match-arm-multiple-lines/src/main.rs',
  start: 9,
  code: `fn value_in_cents(coin: Coin) -> u8 {
    match coin {
        Coin::Penny => {
            println!("Lucky penny!");
            1
        }
        Coin::Nickel => 5,
        Coin::Dime => 10,
        Coin::Quarter => 25,
    }
}`,
};

export const STATE: Snippet = {
  label: 'Listing 6-4  src/main.rs',
  file: 'listings/ch06-enums-and-pattern-matching/listing-06-04/src/main.rs',
  start: 2,
  code: `#[derive(Debug)] // so we can inspect the state in a minute
enum UsState {
    Alabama,
    Alaska,
    // --snip--
}

enum Coin {
    Penny,
    Nickel,
    Dime,
    Quarter(UsState),
}`,
};

export const QUARTER: Snippet = {
  label: 'src/main.rs（パターンに変数）',
  file: 'listings/ch06-enums-and-pattern-matching/no-listing-09-variable-in-pattern/src/main.rs',
  start: 16,
  code: `fn value_in_cents(coin: Coin) -> u8 {
    match coin {
        Coin::Penny => 1,
        Coin::Nickel => 5,
        Coin::Dime => 10,
        Coin::Quarter(state) => {
            println!("State quarter from {state:?}!");
            25
        }
    }
}`,
};

export const QUARTER_CALL: Snippet = {
  label: 'src/main.rs（呼び出し）',
  file: 'listings/ch06-enums-and-pattern-matching/no-listing-09-variable-in-pattern/src/main.rs',
  start: 30,
  code: `    value_in_cents(Coin::Quarter(UsState::Alaska));`,
};

export const PLUS_HEAD: Snippet = {
  label: 'Listing 6-5  src/main.rs（関数の頭）',
  file: 'listings/ch06-enums-and-pattern-matching/listing-06-05/src/main.rs',
  start: 3,
  code: `    fn plus_one(x: Option<i32>) -> Option<i32> {
        match x {`,
};

export const FIRST_ARM: Snippet = {
  label: '1 つ目のアーム',
  file: 'listings/ch06-enums-and-pattern-matching/listing-06-05/src/main.rs',
  start: 6,
  code: `            None => None,`,
};

export const SECOND_ARM: Snippet = {
  label: '2 つ目のアーム',
  file: 'listings/ch06-enums-and-pattern-matching/listing-06-05/src/main.rs',
  start: 9,
  code: `            Some(i) => Some(i + 1),`,
};

export const PLUS_CALLS: Snippet = {
  label: 'Listing 6-5  src/main.rs（呼び出し）',
  file: 'listings/ch06-enums-and-pattern-matching/listing-06-05/src/main.rs',
  start: 14,
  code: `    let five = Some(5);
    let six = plus_one(five);
    let none = plus_one(None);`,
};

export const NON_EXH: Snippet = {
  label: 'src/main.rs（コンパイルできない）',
  file: 'listings/ch06-enums-and-pattern-matching/no-listing-10-non-exhaustive-match/src/main.rs',
  start: 3,
  code: `    fn plus_one(x: Option<i32>) -> Option<i32> {
        match x {
            Some(i) => Some(i + 1),
        }
    }`,
};

export const DICE_OTHER: Snippet = {
  label: 'src/main.rs（other で受ける）',
  file: 'listings/ch06-enums-and-pattern-matching/no-listing-15-binding-catchall/src/main.rs',
  start: 3,
  code: `    let dice_roll = 9;
    match dice_roll {
        3 => add_fancy_hat(),
        7 => remove_fancy_hat(),
        other => move_player(other),
    }

    fn add_fancy_hat() {}
    fn remove_fancy_hat() {}
    fn move_player(num_spaces: u8) {}`,
};

export const DICE_UNDERSCORE: Snippet = {
  label: 'src/main.rs（_ で受ける）',
  file: 'listings/ch06-enums-and-pattern-matching/no-listing-16-underscore-catchall/src/main.rs',
  start: 3,
  code: `    let dice_roll = 9;
    match dice_roll {
        3 => add_fancy_hat(),
        7 => remove_fancy_hat(),
        _ => reroll(),
    }

    fn add_fancy_hat() {}
    fn remove_fancy_hat() {}
    fn reroll() {}`,
};

export const DICE_UNIT: Snippet = {
  label: 'src/main.rs（何もしない）',
  file: 'listings/ch06-enums-and-pattern-matching/no-listing-17-underscore-unit/src/main.rs',
  start: 3,
  code: `    let dice_roll = 9;
    match dice_roll {
        3 => add_fancy_hat(),
        7 => remove_fancy_hat(),
        _ => (),
    }

    fn add_fancy_hat() {}
    fn remove_fancy_hat() {}`,
};
