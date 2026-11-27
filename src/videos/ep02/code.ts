/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep02/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const CARGO_TOML: Snippet = {
  label: 'Cargo.toml',
  file: 'listings/ch02-guessing-game-tutorial/no-listing-01-cargo-new/Cargo.toml',
  start: 1,
  code: `[package]
name = "guessing_game"
version = "0.1.0"
edition = "2024"

[dependencies]`,
};

export const L1: Snippet = {
  label: 'src/main.rs（Listing 2-1）',
  repo: 'recorded',
  file: 'ep02/listing-02-01.rs',
  start: 1,
  code: `use std::io;

fn main() {
    println!("Guess the number!");

    println!("Please input your guess.");

    let mut guess = String::new();

    io::stdin()
        .read_line(&mut guess)
        .expect("Failed to read line");

    println!("You guessed: {guess}");
}`,
};

export const USE_IO: Snippet = {
  label: 'src/main.rs',
  file: 'listings/ch02-guessing-game-tutorial/listing-02-01/src/main.rs',
  start: 3,
  code: `use std::io;`,
};

export const STRING: Snippet = {
  label: 'src/main.rs',
  file: 'listings/ch02-guessing-game-tutorial/listing-02-01/src/main.rs',
  start: 16,
  code: `    let mut guess = String::new();`,
};

export const APPLES: Snippet = {
  label: '例',
  file: 'src/ch02-00-guessing-game-tutorial.md',
  start: 145,
  code: `let apples = 5; // immutable
let mut bananas = 5; // mutable`,
};

export const READ: Snippet = {
  label: 'src/main.rs',
  repo: 'recorded',
  file: 'ep02/listing-02-01.rs',
  start: 10,
  code: `    io::stdin()
        .read_line(&mut guess)
        .expect("Failed to read line");`,
};

export const PRINT_GUESS: Snippet = {
  label: 'src/main.rs',
  file: 'listings/ch02-guessing-game-tutorial/listing-02-01/src/main.rs',
  start: 28,
  code: `    println!("You guessed: {guess}");`,
};

export const PH: Snippet = {
  label: '例',
  file: 'src/ch02-00-guessing-game-tutorial.md',
  start: 288,
  code: `let x = 5;
let y = 10;

println!("x = {x} and y + 2 = {}", y + 2);`,
};

export const DEPS: Snippet = {
  label: 'Cargo.toml（1 行足す）',
  file: 'listings/ch02-guessing-game-tutorial/listing-02-02/Cargo.toml',
  start: 8,
  code: `[dependencies]
rand = "0.10.1"`,
};

export const L3: Snippet = {
  label: 'src/main.rs（Listing 2-3）',
  repo: 'recorded',
  file: 'ep02/listing-02-03.rs',
  start: 1,
  code: `use std::io;

use rand::prelude::*;

fn main() {
    println!("Guess the number!");

    let secret_number = rand::rng().random_range(1..=100);

    println!("The secret number is: {secret_number}");

    println!("Please input your guess.");

    let mut guess = String::new();

    io::stdin()
        .read_line(&mut guess)
        .expect("Failed to read line");

    println!("You guessed: {guess}");
}`,
};
