/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep40/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const BEFORE: Snippet = {
  label: 'src/main.rs（変える前）',
  file: 'listings/ch12-an-io-project/listing-12-23/src/main.rs',
  start: 8,
  code: `fn main() {
    let args: Vec<String> = env::args().collect();

    let config = Config::build(&args).unwrap_or_else(|err| {
        println!("Problem parsing arguments: {err}");
        process::exit(1);
    });

    if let Err(e) = run(config) {
        println!("Application error: {e}");
        process::exit(1);
    }
}`,
};

export const L1224: Snippet = {
  label: 'Listing 12-24  src/main.rs',
  file: 'listings/ch12-an-io-project/listing-12-24/src/main.rs',
  start: 9,
  code: `fn main() {
    let args: Vec<String> = env::args().collect();

    let config = Config::build(&args).unwrap_or_else(|err| {
        eprintln!("Problem parsing arguments: {err}");
        process::exit(1);
    });

    if let Err(e) = run(config) {
        eprintln!("Application error: {e}");
        process::exit(1);
    }
}`,
};
