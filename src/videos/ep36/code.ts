/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep36/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const L1203: Snippet = {
  label: 'Listing 12-3  poem.txt',
  file: 'listings/ch12-an-io-project/listing-12-03/poem.txt',
  start: 1,
  code: `I'm nobody! Who are you?
Are you nobody, too?
Then there's a pair of us - don't tell!
They'd banish us, you know.

How dreary to be somebody!
How public, like a frog
To tell your name the livelong day
To an admiring bog!`,
};

export const L1204A: Snippet = {
  label: 'Listing 12-4  src/main.rs',
  file: 'listings/ch12-an-io-project/listing-12-04/src/main.rs',
  start: 2,
  code: `use std::env;
use std::fs;

fn main() {
    // --snip--`,
};

export const L1204B: Snippet = {
  label: 'Listing 12-4  src/main.rs（つづき）',
  file: 'listings/ch12-an-io-project/listing-12-04/src/main.rs',
  start: 15,
  code: `    println!("In file {file_path}");

    let contents = fs::read_to_string(file_path)
        .expect("Should have been able to read the file");

    println!("With text:\\n{contents}");
}`,
};
