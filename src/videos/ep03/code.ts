/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep03/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const USES: Snippet = {
  label: 'src/main.rs（Listing 2-4）',
  file: 'listings/ch02-guessing-game-tutorial/listing-02-04/src/main.rs',
  start: 2,
  code: `use std::cmp::Ordering;
use std::io;`,
};

export const MATCH: Snippet = {
  label: 'src/main.rs（Listing 2-4）',
  file: 'listings/ch02-guessing-game-tutorial/listing-02-04/src/main.rs',
  start: 27,
  code: `    match guess.cmp(&secret_number) {
        Ordering::Less => println!("Too small!"),
        Ordering::Greater => println!("Too big!"),
        Ordering::Equal => println!("You win!"),
    }`,
};

export const CONVERT: Snippet = {
  label: 'src/main.rs（1 行足す）',
  file: 'listings/ch02-guessing-game-tutorial/no-listing-03-convert-string-to-number/src/main.rs',
  start: 24,
  code: `    let guess: u32 = guess.trim().parse().expect("Please type a number!");`,
};

export const BEFORE: Snippet = {
  label: 'src/main.rs（前）',
  file: 'listings/ch02-guessing-game-tutorial/no-listing-03-convert-string-to-number/src/main.rs',
  start: 24,
  code: `    let guess: u32 = guess.trim().parse().expect("Please type a number!");`,
};

export const LOOP: Snippet = {
  label: 'src/main.rs',
  repo: 'recorded',
  file: 'ep03/looping.rs',
  start: 15,
  code: `    loop {
        println!("Please input your guess.");

        // --snip--


        let mut guess = String::new();

        io::stdin()
            .read_line(&mut guess)
            .expect("Failed to read line");

        let guess: u32 = guess.trim().parse().expect("Please type a number!");

        println!("You guessed: {guess}");

        match guess.cmp(&secret_number) {
            Ordering::Less => println!("Too small!"),
            Ordering::Greater => println!("Too big!"),
            Ordering::Equal => println!("You win!"),
        }
    }`,
};

export const BREAK: Snippet = {
  label: 'src/main.rs',
  file: 'listings/ch02-guessing-game-tutorial/no-listing-05-quitting/src/main.rs',
  start: 29,
  code: `        match guess.cmp(&secret_number) {
            Ordering::Less => println!("Too small!"),
            Ordering::Greater => println!("Too big!"),
            Ordering::Equal => {
                println!("You win!");
                break;
            }
        }`,
};

export const INVALID: Snippet = {
  label: 'src/main.rs（Listing 2-5）',
  file: 'listings/ch02-guessing-game-tutorial/listing-02-05/src/main.rs',
  start: 26,
  code: `        let guess: u32 = match guess.trim().parse() {
            Ok(num) => num,
            Err(_) => continue,
        };`,
};

export const FINAL: Snippet = {
  label: 'src/main.rs（Listing 2-6 完成）',
  file: 'listings/ch02-guessing-game-tutorial/listing-02-06/src/main.rs',
  start: 1,
  code: `use std::cmp::Ordering;
use std::io;

use rand::prelude::*;

fn main() {
    println!("Guess the number!");

    let secret_number = rand::rng().random_range(1..=100);

    loop {
        println!("Please input your guess.");

        let mut guess = String::new();

        io::stdin()
            .read_line(&mut guess)
            .expect("Failed to read line");

        let guess: u32 = match guess.trim().parse() {
            Ok(num) => num,
            Err(_) => continue,
        };

        println!("You guessed: {guess}");

        match guess.cmp(&secret_number) {
            Ordering::Less => println!("Too small!"),
            Ordering::Greater => println!("Too big!"),
            Ordering::Equal => {
                println!("You win!");
                break;
            }
        }
    }
}`,
};
