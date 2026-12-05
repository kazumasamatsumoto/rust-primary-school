/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep33/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const L1110: Snippet = {
  label: 'Listing 11-10  src/lib.rs',
  file: 'listings/ch11-writing-automated-tests/listing-11-10/src/lib.rs',
  start: 1,
  code: `fn prints_and_returns_10(a: i32) -> i32 {
    println!("I got the value {a}");
    10
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn this_test_will_pass() {
        let value = prints_and_returns_10(4);
        assert_eq!(value, 10);
    }

    #[test]
    fn this_test_will_fail() {
        let value = prints_and_returns_10(8);
        assert_eq!(value, 5);
    }
}`,
};

export const L1111A: Snippet = {
  label: 'Listing 11-11  src/lib.rs（add_two）',
  file: 'listings/ch11-writing-automated-tests/listing-11-11/src/lib.rs',
  start: 1,
  code: `pub fn add_two(a: u64) -> u64 {
    a + 2
}`,
};

export const L1111B: Snippet = {
  label: 'Listing 11-11  src/lib.rs（テスト）',
  file: 'listings/ch11-writing-automated-tests/listing-11-11/src/lib.rs',
  start: 9,
  code: `    #[test]
    fn add_two_and_two() {
        let result = add_two(2);
        assert_eq!(result, 4);
    }

    #[test]
    fn add_three_and_two() {
        let result = add_two(3);
        assert_eq!(result, 5);
    }

    #[test]
    fn one_hundred() {
        let result = add_two(100);
        assert_eq!(result, 102);
    }`,
};

export const IGN: Snippet = {
  label: '本文の例  src/lib.rs（一部）',
  file: 'listings/ch11-writing-automated-tests/no-listing-11-ignore-a-test/src/lib.rs',
  start: 6,
  code: `#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn it_works() {
        let result = add(2, 2);
        assert_eq!(result, 4);
    }

    #[test]
    #[ignore]
    fn expensive_test() {
        // code that takes an hour to run
    }
}`,
};
