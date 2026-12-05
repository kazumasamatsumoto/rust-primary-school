/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep38/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const L1215: Snippet = {
  label: 'Listing 12-15  src/lib.rs',
  file: 'listings/ch12-an-io-project/listing-12-15/src/lib.rs',
  start: 8,
  code: `#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn one_result() {
        let query = "duct";
        let contents = "\\
Rust:
safe, fast, productive.
Pick three.";

        assert_eq!(vec!["safe, fast, productive."], search(query, contents));
    }
}`,
};

export const L1216: Snippet = {
  label: 'Listing 12-16  src/lib.rs',
  file: 'listings/ch12-an-io-project/listing-12-16/src/lib.rs',
  start: 2,
  code: `pub fn search<'a>(query: &str, contents: &'a str) -> Vec<&'a str> {
    vec![]
}`,
};

export const L1217: Snippet = {
  label: 'Listing 12-17  src/lib.rs',
  file: 'listings/ch12-an-io-project/listing-12-17/src/lib.rs',
  start: 2,
  code: `pub fn search<'a>(query: &str, contents: &'a str) -> Vec<&'a str> {
    for line in contents.lines() {
        // do something with line
    }
}`,
};

export const L1218: Snippet = {
  label: 'Listing 12-18  src/lib.rs',
  file: 'listings/ch12-an-io-project/listing-12-18/src/lib.rs',
  start: 2,
  code: `pub fn search<'a>(query: &str, contents: &'a str) -> Vec<&'a str> {
    for line in contents.lines() {
        if line.contains(query) {
            // do something with line
        }
    }
}`,
};

export const L1219: Snippet = {
  label: 'Listing 12-19  src/lib.rs',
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

export const RUN: Snippet = {
  label: 'Listing 12-19 のフォルダの src/main.rs',
  file: 'listings/ch12-an-io-project/listing-12-19/src/main.rs',
  start: 40,
  code: `fn run(config: Config) -> Result<(), Box<dyn Error>> {
    let contents = fs::read_to_string(config.file_path)?;

    for line in search(&config.query, &contents) {
        println!("{line}");
    }

    Ok(())
}`,
};

export const OL02: Snippet = {
  label: 'src/lib.rs（ライフタイムを書き忘れた）',
  file: 'listings/ch12-an-io-project/output-only-02-missing-lifetimes/src/lib.rs',
  start: 1,
  code: `pub fn search(query: &str, contents: &str) -> Vec<&str> {
    vec![]
}`,
};
