/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep17/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const CONFIG_MATCH: Snippet = {
  label: 'Listing 6-6  src/main.rs',
  file: 'listings/ch06-enums-and-pattern-matching/listing-06-06/src/main.rs',
  start: 3,
  code: `    let config_max = Some(3u8);
    match config_max {
        Some(max) => println!("The maximum is configured to be {max}"),
        _ => (),
    }`,
};

export const CONFIG_IFLET: Snippet = {
  label: 'src/main.rs（if let で書く）',
  file: 'listings/ch06-enums-and-pattern-matching/no-listing-12-if-let/src/main.rs',
  start: 3,
  code: `    let config_max = Some(3u8);
    if let Some(max) = config_max {
        println!("The maximum is configured to be {max}");
    }`,
};

export const COUNT_MATCH: Snippet = {
  label: 'src/main.rs（match で数える）',
  file: 'listings/ch06-enums-and-pattern-matching/no-listing-13-count-and-announce-match/src/main.rs',
  start: 18,
  code: `    let mut count = 0;
    match coin {
        Coin::Quarter(state) => println!("State quarter from {state:?}!"),
        _ => count += 1,
    }`,
};

export const COUNT_IFLET: Snippet = {
  label: 'src/main.rs（if let と else で数える）',
  file: 'listings/ch06-enums-and-pattern-matching/no-listing-14-count-and-announce-if-let-else/src/main.rs',
  start: 18,
  code: `    let mut count = 0;
    if let Coin::Quarter(state) = coin {
        println!("State quarter from {state:?}!");
    } else {
        count += 1;
    }`,
};

export const EXISTED: Snippet = {
  label: 'src/main.rs（existed_in）',
  file: 'listings/ch06-enums-and-pattern-matching/listing-06-07/src/main.rs',
  start: 9,
  code: `impl UsState {
    fn existed_in(&self, year: u16) -> bool {
        match self {
            UsState::Alabama => year >= 1819,
            UsState::Alaska => year >= 1959,
            // -- snip --
        }
    }
}`,
};

export const NESTED: Snippet = {
  label: 'Listing 6-7  src/main.rs',
  file: 'listings/ch06-enums-and-pattern-matching/listing-06-07/src/main.rs',
  start: 28,
  code: `fn describe_state_quarter(coin: Coin) -> Option<String> {
    if let Coin::Quarter(state) = coin {
        if state.existed_in(1900) {
            Some(format!("{state:?} is pretty old, for America!"))
        } else {
            Some(format!("{state:?} is relatively new."))
        }
    } else {
        None
    }
}`,
};

export const EARLY: Snippet = {
  label: 'Listing 6-8  src/main.rs',
  file: 'listings/ch06-enums-and-pattern-matching/listing-06-08/src/main.rs',
  start: 26,
  code: `fn describe_state_quarter(coin: Coin) -> Option<String> {
    let state = if let Coin::Quarter(state) = coin {
        state
    } else {
        return None;
    };

    if state.existed_in(1900) {
        Some(format!("{state:?} is pretty old, for America!"))
    } else {
        Some(format!("{state:?} is relatively new."))
    }
}`,
};

export const LETELSE: Snippet = {
  label: 'Listing 6-9  src/main.rs',
  file: 'listings/ch06-enums-and-pattern-matching/listing-06-09/src/main.rs',
  start: 26,
  code: `fn describe_state_quarter(coin: Coin) -> Option<String> {
    let Coin::Quarter(state) = coin else {
        return None;
    };

    if state.existed_in(1900) {
        Some(format!("{state:?} is pretty old, for America!"))
    } else {
        Some(format!("{state:?} is relatively new."))
    }
}`,
};

export const CALL: Snippet = {
  label: 'Listing 6-9  src/main.rs（main の中）',
  file: 'listings/ch06-enums-and-pattern-matching/listing-06-09/src/main.rs',
  start: 40,
  code: `    if let Some(desc) = describe_state_quarter(Coin::Quarter(UsState::Alaska)) {
        println!("{desc}");
    }`,
};
