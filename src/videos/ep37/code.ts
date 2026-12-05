/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep37/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const L1205A: Snippet = {
  label: 'Listing 12-5  src/main.rs',
  file: 'listings/ch12-an-io-project/listing-12-05/src/main.rs',
  start: 5,
  code: `fn main() {
    let args: Vec<String> = env::args().collect();

    let (query, file_path) = parse_config(&args);

    // --snip--`,
};

export const L1205B: Snippet = {
  label: 'Listing 12-5  src/main.rs（つづき）',
  file: 'listings/ch12-an-io-project/listing-12-05/src/main.rs',
  start: 23,
  code: `fn parse_config(args: &[String]) -> (&str, &str) {
    let query = &args[1];
    let file_path = &args[2];

    (query, file_path)
}`,
};

export const L1206: Snippet = {
  label: 'Listing 12-6  src/main.rs',
  file: 'listings/ch12-an-io-project/listing-12-06/src/main.rs',
  start: 23,
  code: `struct Config {
    query: String,
    file_path: String,
}

fn parse_config(args: &[String]) -> Config {
    let query = args[1].clone();
    let file_path = args[2].clone();

    Config { query, file_path }
}`,
};

export const L1207: Snippet = {
  label: 'Listing 12-7  src/main.rs',
  file: 'listings/ch12-an-io-project/listing-12-07/src/main.rs',
  start: 32,
  code: `impl Config {
    fn new(args: &[String]) -> Config {
        let query = args[1].clone();
        let file_path = args[2].clone();

        Config { query, file_path }
    }
}`,
};

export const L1208: Snippet = {
  label: 'Listing 12-8  src/main.rs',
  file: 'listings/ch12-an-io-project/listing-12-08/src/main.rs',
  start: 25,
  code: `    // --snip--
    fn new(args: &[String]) -> Config {
        if args.len() < 3 {
            panic!("not enough arguments");
        }
        // --snip--`,
};

export const L1209: Snippet = {
  label: 'Listing 12-9  src/main.rs',
  file: 'listings/ch12-an-io-project/listing-12-09/src/main.rs',
  start: 24,
  code: `impl Config {
    fn build(args: &[String]) -> Result<Config, &'static str> {
        if args.len() < 3 {
            return Err("not enough arguments");
        }

        let query = args[1].clone();
        let file_path = args[2].clone();

        Ok(Config { query, file_path })
    }
}`,
};

export const L1210: Snippet = {
  label: 'Listing 12-10  src/main.rs',
  file: 'listings/ch12-an-io-project/listing-12-10/src/main.rs',
  start: 4,
  code: `use std::process;

fn main() {
    let args: Vec<String> = env::args().collect();

    let config = Config::build(&args).unwrap_or_else(|err| {
        println!("Problem parsing arguments: {err}");
        process::exit(1);
    });`,
};

export const L1211: Snippet = {
  label: 'Listing 12-11  src/main.rs',
  file: 'listings/ch12-an-io-project/listing-12-11/src/main.rs',
  start: 21,
  code: `    run(config);
}

fn run(config: Config) {
    let contents = fs::read_to_string(config.file_path)
        .expect("Should have been able to read the file");

    println!("With text:\\n{contents}");
}`,
};

export const L1212: Snippet = {
  label: 'Listing 12-12  src/main.rs',
  file: 'listings/ch12-an-io-project/listing-12-12/src/main.rs',
  start: 26,
  code: `fn run(config: Config) -> Result<(), Box<dyn Error>> {
    let contents = fs::read_to_string(config.file_path)?;

    println!("With text:\\n{contents}");

    Ok(())
}`,
};

export const NL01: Snippet = {
  label: 'src/main.rs',
  file: 'listings/ch12-an-io-project/no-listing-01-handling-errors-in-main/src/main.rs',
  start: 22,
  code: `    if let Err(e) = run(config) {
        println!("Application error: {e}");
        process::exit(1);
    }`,
};

export const L1213: Snippet = {
  label: 'Listing 12-13  src/lib.rs',
  file: 'listings/ch12-an-io-project/listing-12-13/src/lib.rs',
  start: 1,
  code: `pub fn search<'a>(query: &str, contents: &'a str) -> Vec<&'a str> {
    unimplemented!();
}`,
};

export const L1214A: Snippet = {
  label: 'Listing 12-14  src/main.rs',
  file: 'listings/ch12-an-io-project/listing-12-14/src/main.rs',
  start: 8,
  code: `use minigrep::search;`,
};

export const L1214B: Snippet = {
  label: 'Listing 12-14  src/main.rs（つづき）',
  file: 'listings/ch12-an-io-project/listing-12-14/src/main.rs',
  start: 50,
  code: `fn run(config: Config) -> Result<(), Box<dyn Error>> {
    let contents = fs::read_to_string(config.file_path)?;

    for line in search(&config.query, &contents) {
        println!("{line}");
    }

    Ok(())
}`,
};
