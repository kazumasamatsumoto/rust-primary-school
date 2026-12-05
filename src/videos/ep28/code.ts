/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep28/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const IP: Snippet = {
  label: '本文の例  src/main.rs（一部）',
  file: 'listings/ch09-error-handling/no-listing-08-unwrap-that-cant-fail/src/main.rs',
  start: 3,
  code: `    use std::net::IpAddr;

    let home: IpAddr = "127.0.0.1"
        .parse()
        .expect("Hardcoded IP address should be valid");`,
};

export const RANGE: Snippet = {
  label: '本文の例  src/main.rs（一部）',
  file: 'listings/ch09-error-handling/no-listing-09-guess-out-of-range/src/main.rs',
  start: 25,
  code: `        let guess: i32 = match guess.trim().parse() {
            Ok(num) => num,
            Err(_) => continue,
        };

        if guess < 1 || guess > 100 {
            println!("The secret number will be between 1 and 100.");
            continue;
        }`,
};

export const L913: Snippet = {
  label: 'Listing 9-13  src/guessing_game.rs',
  file: 'listings/ch09-error-handling/listing-09-13/src/guessing_game.rs',
  start: 1,
  code: `pub struct Guess {
    value: i32,
}

impl Guess {
    pub fn new(value: i32) -> Guess {
        if value < 1 || value > 100 {
            panic!("Guess value must be between 1 and 100, got {value}.");
        }

        Guess { value }
    }

    pub fn value(&self) -> i32 {
        self.value
    }
}`,
};
