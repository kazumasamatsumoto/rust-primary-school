/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep39/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const L1220A: Snippet = {
  label: 'Listing 12-20  src/lib.rs',
  file: 'listings/ch12-an-io-project/listing-12-20/src/lib.rs',
  start: 18,
  code: `    #[test]
    fn case_sensitive() {
        let query = "duct";
        let contents = "\\
Rust:
safe, fast, productive.
Pick three.
Duct tape.";

        assert_eq!(vec!["safe, fast, productive."], search(query, contents));
    }`,
};

export const L1220B: Snippet = {
  label: 'Listing 12-20  src/lib.rs',
  file: 'listings/ch12-an-io-project/listing-12-20/src/lib.rs',
  start: 30,
  code: `    #[test]
    fn case_insensitive() {
        let query = "rUsT";
        let contents = "\\
Rust:
safe, fast, productive.
Pick three.
Trust me.";

        assert_eq!(
            vec!["Rust:", "Trust me."],
            search_case_insensitive(query, contents)
        );
    }`,
};

export const L1221: Snippet = {
  label: 'Listing 12-21  src/lib.rs',
  file: 'listings/ch12-an-io-project/listing-12-21/src/lib.rs',
  start: 14,
  code: `pub fn search_case_insensitive<'a>(
    query: &str,
    contents: &'a str,
) -> Vec<&'a str> {
    let query = query.to_lowercase();
    let mut results = Vec::new();

    for line in contents.lines() {
        if line.to_lowercase().contains(&query) {
            results.push(line);
        }
    }

    results
}`,
};

export const CFG: Snippet = {
  label: 'src/main.rs',
  file: 'listings/ch12-an-io-project/listing-12-22/src/main.rs',
  start: 28,
  code: `pub struct Config {
    pub query: String,
    pub file_path: String,
    pub ignore_case: bool,
}`,
};

export const L1222: Snippet = {
  label: 'Listing 12-22  src/main.rs',
  file: 'listings/ch12-an-io-project/listing-12-22/src/main.rs',
  start: 49,
  code: `fn run(config: Config) -> Result<(), Box<dyn Error>> {
    let contents = fs::read_to_string(config.file_path)?;

    let results = if config.ignore_case {
        search_case_insensitive(&config.query, &contents)
    } else {
        search(&config.query, &contents)
    };

    for line in results {
        println!("{line}");
    }

    Ok(())
}`,
};

export const L1223: Snippet = {
  label: 'Listing 12-23  src/main.rs',
  file: 'listings/ch12-an-io-project/listing-12-23/src/main.rs',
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
