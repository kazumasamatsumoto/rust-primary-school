/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep35/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const L1201: Snippet = {
  label: 'Listing 12-1  src/main.rs',
  file: 'listings/ch12-an-io-project/listing-12-01/src/main.rs',
  start: 1,
  code: `use std::env;

fn main() {
    let args: Vec<String> = env::args().collect();
    dbg!(args);
}`,
};

export const L1202: Snippet = {
  label: 'Listing 12-2  src/main.rs',
  file: 'listings/ch12-an-io-project/listing-12-02/src/main.rs',
  start: 1,
  code: `use std::env;

fn main() {
    let args: Vec<String> = env::args().collect();

    let query = &args[1];
    let file_path = &args[2];

    println!("Searching for {query}");
    println!("In file {file_path}");
}`,
};
