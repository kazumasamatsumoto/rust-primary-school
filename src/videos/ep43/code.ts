/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep43/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const L1317: Snippet = {
  label: 'Listing 13-17  src/main.rs（一部）',
  file: 'listings/ch13-functional-features/listing-12-23-reproduced/src/main.rs',
  start: 29,
  code: `impl Config {
    fn build(args: &[String]) -> Result<Config, &'static str> {
        if args.len() < 3 {
            return Err("not enough arguments");
        }

        let query = args[1].clone();
        let file_path = args[2].clone();

        let ignore_case = env::var("IGNORE_CASE").is_ok();

        Ok(Config {
            query,
            file_path,
            ignore_case,
        })
    }
}`,
};

export const OLDMAIN: Snippet = {
  label: 'Listing 12-24  src/main.rs（一部）',
  file: 'listings/ch13-functional-features/listing-12-24-reproduced/src/main.rs',
  start: 9,
  code: `fn main() {
    let args: Vec<String> = env::args().collect();

    let config = Config::build(&args).unwrap_or_else(|err| {
        eprintln!("Problem parsing arguments: {err}");
        process::exit(1);
    });`,
};

export const L1318: Snippet = {
  label: 'Listing 13-18  src/main.rs（一部）',
  file: 'listings/ch13-functional-features/listing-13-18/src/main.rs',
  start: 9,
  code: `fn main() {
    let config = Config::build(env::args()).unwrap_or_else(|err| {
        eprintln!("Problem parsing arguments: {err}");
        process::exit(1);
    });

    // --snip--`,
};

export const L1319: Snippet = {
  label: 'Listing 13-19  src/main.rs（一部）',
  file: 'listings/ch13-functional-features/listing-13-19/src/main.rs',
  start: 27,
  code: `impl Config {
    fn build(
        mut args: impl Iterator<Item = String>,
    ) -> Result<Config, &'static str> {
        // --snip--`,
};

export const L1320: Snippet = {
  label: 'Listing 13-20  src/main.rs（一部）',
  file: 'listings/ch13-functional-features/listing-13-20/src/main.rs',
  start: 27,
  code: `impl Config {
    fn build(
        mut args: impl Iterator<Item = String>,
    ) -> Result<Config, &'static str> {
        args.next();

        let query = match args.next() {
            Some(arg) => arg,
            None => return Err("Didn't get a query string"),
        };

        let file_path = match args.next() {
            Some(arg) => arg,
            None => return Err("Didn't get a file path"),
        };

        let ignore_case = env::var("IGNORE_CASE").is_ok();

        Ok(Config {
            query,
            file_path,
            ignore_case,
        })
    }
}`,
};

export const L1321: Snippet = {
  label: 'Listing 13-21  src/lib.rs（一部）',
  file: 'listings/ch12-an-io-project/listing-12-19/src/lib.rs',
  start: 3,
  code: `pub fn search<'a>(query: &str, contents: &'a str) -> Vec<&'a str> {
    let mut results = Vec::new();

    for line in contents.lines() {
        if line.contains(query) {
            results.push(line);
        }
    }

    results
}`,
};

export const L1322: Snippet = {
  label: 'Listing 13-22  src/lib.rs（一部）',
  file: 'listings/ch13-functional-features/listing-13-22/src/lib.rs',
  start: 2,
  code: `pub fn search<'a>(query: &str, contents: &'a str) -> Vec<&'a str> {
    contents
        .lines()
        .filter(|line| line.contains(query))
        .collect()
}`,
};
