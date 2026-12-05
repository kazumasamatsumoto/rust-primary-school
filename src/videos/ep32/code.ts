/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep32/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const L1101: Snippet = {
  label: 'Listing 11-1  src/lib.rs（cargo new が作る）',
  file: 'listings/ch11-writing-automated-tests/listing-11-01/src/lib.rs',
  start: 1,
  code: `pub fn add(left: u64, right: u64) -> u64 {
    left + right
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn it_works() {
        let result = add(2, 2);
        assert_eq!(result, 4);
    }
}`,
};

export const L1103: Snippet = {
  label: 'Listing 11-3  src/lib.rs（一部）',
  file: 'listings/ch11-writing-automated-tests/listing-11-03/src/lib.rs',
  start: 9,
  code: `    #[test]
    fn exploration() {
        let result = add(2, 2);
        assert_eq!(result, 4);
    }

    #[test]
    fn another() {
        panic!("Make this test fail");
    }`,
};

export const L1105: Snippet = {
  label: 'Listing 11-6  src/lib.rs（can_hold）',
  file: 'listings/ch11-writing-automated-tests/listing-11-06/src/lib.rs',
  start: 7,
  code: `impl Rectangle {
    fn can_hold(&self, other: &Rectangle) -> bool {
        self.width > other.width && self.height > other.height
    }
}`,
};

export const L1106: Snippet = {
  label: 'Listing 11-6  src/lib.rs（テスト）',
  file: 'listings/ch11-writing-automated-tests/listing-11-06/src/lib.rs',
  start: 14,
  code: `#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn larger_can_hold_smaller() {
        let larger = Rectangle {
            width: 8,
            height: 7,
        };
        let smaller = Rectangle {
            width: 5,
            height: 1,
        };

        assert!(larger.can_hold(&smaller));
    }`,
};

export const N02: Snippet = {
  label: '本文の例  src/lib.rs（足したテスト）',
  file: 'listings/ch11-writing-automated-tests/no-listing-02-adding-another-rectangle-test/src/lib.rs',
  start: 35,
  code: `    #[test]
    fn smaller_cannot_hold_larger() {
        let larger = Rectangle {
            width: 8,
            height: 7,
        };
        let smaller = Rectangle {
            width: 5,
            height: 1,
        };

        assert!(!smaller.can_hold(&larger));
    }`,
};

export const N03: Snippet = {
  label: '本文の例  src/lib.rs（バグ入り）',
  file: 'listings/ch11-writing-automated-tests/no-listing-03-introducing-a-bug/src/lib.rs',
  start: 9,
  code: `impl Rectangle {
    fn can_hold(&self, other: &Rectangle) -> bool {
        self.width < other.width && self.height > other.height
    }
}`,
};

export const L1107: Snippet = {
  label: 'Listing 11-7  src/lib.rs',
  file: 'listings/ch11-writing-automated-tests/listing-11-07/src/lib.rs',
  start: 1,
  code: `pub fn add_two(a: u64) -> u64 {
    a + 2
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn it_adds_two() {
        let result = add_two(2);
        assert_eq!(result, 4);
    }
}`,
};

export const N04: Snippet = {
  label: '本文の例  src/lib.rs（バグ入り）',
  file: 'listings/ch11-writing-automated-tests/no-listing-04-bug-in-add-two/src/lib.rs',
  start: 2,
  code: `pub fn add_two(a: u64) -> u64 {
    a + 3
}`,
};

export const N05: Snippet = {
  label: '本文の例  src/lib.rs',
  file: 'listings/ch11-writing-automated-tests/no-listing-05-greeter/src/lib.rs',
  start: 1,
  code: `pub fn greeting(name: &str) -> String {
    format!("Hello {name}!")
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn greeting_contains_name() {
        let result = greeting("Carol");
        assert!(result.contains("Carol"));
    }
}`,
};

export const N06: Snippet = {
  label: '本文の例  src/lib.rs（バグ入り）',
  file: 'listings/ch11-writing-automated-tests/no-listing-06-greeter-with-bug/src/lib.rs',
  start: 2,
  code: `pub fn greeting(name: &str) -> String {
    String::from("Hello!")
}`,
};

export const N07: Snippet = {
  label: '本文の例  src/lib.rs（一部）',
  file: 'listings/ch11-writing-automated-tests/no-listing-07-custom-failure-message/src/lib.rs',
  start: 10,
  code: `    #[test]
    fn greeting_contains_name() {
        let result = greeting("Carol");
        assert!(
            result.contains("Carol"),
            "Greeting did not contain name, value was \`{result}\`"
        );
    }`,
};

export const L1108A: Snippet = {
  label: 'Listing 11-8  src/lib.rs（一部）',
  file: 'listings/ch11-writing-automated-tests/listing-11-08/src/lib.rs',
  start: 5,
  code: `impl Guess {
    pub fn new(value: i32) -> Guess {
        if value < 1 || value > 100 {
            panic!("Guess value must be between 1 and 100, got {value}.");
        }

        Guess { value }
    }
}`,
};

export const L1108B: Snippet = {
  label: 'Listing 11-8  src/lib.rs（テスト）',
  file: 'listings/ch11-writing-automated-tests/listing-11-08/src/lib.rs',
  start: 19,
  code: `    #[test]
    #[should_panic]
    fn greater_than_100() {
        Guess::new(200);
    }`,
};

export const N08: Snippet = {
  label: '本文の例  src/lib.rs（バグ入り）',
  file: 'listings/ch11-writing-automated-tests/no-listing-08-guess-with-bug/src/lib.rs',
  start: 7,
  code: `impl Guess {
    pub fn new(value: i32) -> Guess {
        if value < 1 {
            panic!("Guess value must be between 1 and 100, got {value}.");
        }

        Guess { value }
    }
}`,
};

export const L1109A: Snippet = {
  label: 'Listing 11-9  src/lib.rs（一部）',
  file: 'listings/ch11-writing-automated-tests/listing-11-09/src/lib.rs',
  start: 10,
  code: `        if value < 1 {
            panic!(
                "Guess value must be greater than or equal to 1, got {value}."
            );
        } else if value > 100 {
            panic!(
                "Guess value must be less than or equal to 100, got {value}."
            );
        }`,
};

export const L1109B: Snippet = {
  label: 'Listing 11-9  src/lib.rs（テスト）',
  file: 'listings/ch11-writing-automated-tests/listing-11-09/src/lib.rs',
  start: 28,
  code: `    #[test]
    #[should_panic(expected = "less than or equal to 100")]
    fn greater_than_100() {
        Guess::new(200);
    }`,
};

export const N09: Snippet = {
  label: '本文の例  src/lib.rs（中身を入れ替えた）',
  file: 'listings/ch11-writing-automated-tests/no-listing-09-guess-with-panic-msg-bug/src/lib.rs',
  start: 8,
  code: `        if value < 1 {
            panic!(
                "Guess value must be less than or equal to 100, got {value}."
            );
        } else if value > 100 {
            panic!(
                "Guess value must be greater than or equal to 1, got {value}."
            );
        }`,
};

export const N10: Snippet = {
  label: '本文の例  src/lib.rs（一部）',
  file: 'listings/ch11-writing-automated-tests/no-listing-10-result-in-tests/src/lib.rs',
  start: 10,
  code: `    #[test]
    fn it_works() -> Result<(), String> {
        let result = add(2, 2);

        if result == 4 {
            Ok(())
        } else {
            Err(String::from("two plus two does not equal four"))
        }
    }`,
};
