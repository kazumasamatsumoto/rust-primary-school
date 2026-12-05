/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep27/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const RESULT: Snippet = {
  label: 'Result の定義（本文）',
  file: 'src/ch09-02-recoverable-errors-with-result.md',
  start: 14,
  code: `enum Result<T, E> {
    Ok(T),
    Err(E),
}`,
};

export const L903: Snippet = {
  label: 'Listing 9-3  src/main.rs',
  file: 'listings/ch09-error-handling/listing-09-03/src/main.rs',
  start: 1,
  code: `use std::fs::File;

fn main() {
    let greeting_file_result = File::open("hello.txt");
}`,
};

export const L904: Snippet = {
  label: 'Listing 9-4  src/main.rs',
  file: 'listings/ch09-error-handling/listing-09-04/src/main.rs',
  start: 1,
  code: `use std::fs::File;

fn main() {
    let greeting_file_result = File::open("hello.txt");

    let greeting_file = match greeting_file_result {
        Ok(file) => file,
        Err(error) => panic!("Problem opening the file: {error:?}"),
    };
}`,
};

export const L905: Snippet = {
  label: 'Listing 9-5  src/main.rs（一部）',
  file: 'listings/ch09-error-handling/listing-09-05/src/main.rs',
  start: 7,
  code: `    let greeting_file = match greeting_file_result {
        Ok(file) => file,
        Err(error) => match error.kind() {
            ErrorKind::NotFound => match File::create("hello.txt") {
                Ok(fc) => fc,
                Err(e) => panic!("Problem creating the file: {e:?}"),
            },
            _ => {
                panic!("Problem opening the file: {error:?}");
            }
        },
    };`,
};

export const UNWRAP: Snippet = {
  label: 'src/main.rs（unwrap）',
  file: 'listings/ch09-error-handling/no-listing-04-unwrap/src/main.rs',
  start: 1,
  code: `use std::fs::File;

fn main() {
    let greeting_file = File::open("hello.txt").unwrap();
}`,
};

export const EXPECT: Snippet = {
  label: 'src/main.rs（expect）',
  file: 'listings/ch09-error-handling/no-listing-05-expect/src/main.rs',
  start: 1,
  code: `use std::fs::File;

fn main() {
    let greeting_file = File::open("hello.txt")
        .expect("hello.txt should be included in this project");
}`,
};

export const L906: Snippet = {
  label: 'Listing 9-6  src/main.rs（一部）',
  file: 'listings/ch09-error-handling/listing-09-06/src/main.rs',
  start: 5,
  code: `fn read_username_from_file() -> Result<String, io::Error> {
    let username_file_result = File::open("hello.txt");

    let mut username_file = match username_file_result {
        Ok(file) => file,
        Err(e) => return Err(e),
    };

    let mut username = String::new();

    match username_file.read_to_string(&mut username) {
        Ok(_) => Ok(username),
        Err(e) => Err(e),
    }`,
};

export const L907: Snippet = {
  label: 'Listing 9-7  src/main.rs（一部）',
  file: 'listings/ch09-error-handling/listing-09-07/src/main.rs',
  start: 5,
  code: `fn read_username_from_file() -> Result<String, io::Error> {
    let mut username_file = File::open("hello.txt")?;
    let mut username = String::new();
    username_file.read_to_string(&mut username)?;
    Ok(username)
}`,
};

export const L907MAIN: Snippet = {
  label: 'Listing 9-7  src/main.rs の main',
  file: 'listings/ch09-error-handling/listing-09-07/src/main.rs',
  start: 13,
  code: `fn main() {
    let username = read_username_from_file().expect("Unable to get username");
}`,
};

export const L908: Snippet = {
  label: 'Listing 9-8（一部）',
  file: 'listings/ch09-error-handling/listing-09-08/src/main.rs',
  start: 5,
  code: `fn read_username_from_file() -> Result<String, io::Error> {
    let mut username = String::new();

    File::open("hello.txt")?.read_to_string(&mut username)?;

    Ok(username)
}`,
};

export const L909: Snippet = {
  label: 'Listing 9-9（一部）',
  file: 'listings/ch09-error-handling/listing-09-09/src/main.rs',
  start: 5,
  code: `fn read_username_from_file() -> Result<String, io::Error> {
    fs::read_to_string("hello.txt")
}`,
};

export const L910: Snippet = {
  label: 'Listing 9-10  src/main.rs',
  file: 'listings/ch09-error-handling/listing-09-10/src/main.rs',
  start: 1,
  code: `use std::fs::File;

fn main() {
    let greeting_file = File::open("hello.txt")?;
}`,
};

export const L911: Snippet = {
  label: 'Listing 9-11（一部）',
  file: 'listings/ch09-error-handling/listing-09-11/src/main.rs',
  start: 2,
  code: `fn last_char_of_first_line(text: &str) -> Option<char> {
    text.lines().next()?.chars().last()
}`,
};

export const L912: Snippet = {
  label: 'Listing 9-12  src/main.rs',
  file: 'listings/ch09-error-handling/listing-09-12/src/main.rs',
  start: 1,
  code: `use std::error::Error;
use std::fs::File;

fn main() -> Result<(), Box<dyn Error>> {
    let greeting_file = File::open("hello.txt")?;

    Ok(())
}`,
};
