/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep34/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const L1101: Snippet = {
  label: 'Listing 11-1  src/lib.rs（Cargo が作ったコード）',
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

export const L1112: Snippet = {
  label: 'Listing 11-12  src/lib.rs',
  file: 'listings/ch11-writing-automated-tests/listing-11-12/src/lib.rs',
  start: 1,
  code: `pub fn add_two(a: u64) -> u64 {
    internal_adder(a, 2)
}

fn internal_adder(left: u64, right: u64) -> u64 {
    left + right
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn internal() {
        let result = internal_adder(2, 2);
        assert_eq!(result, 4);
    }
}`,
};

export const L1113: Snippet = {
  label: 'Listing 11-13  tests/integration_test.rs',
  file: 'listings/ch11-writing-automated-tests/listing-11-13/tests/integration_test.rs',
  start: 1,
  code: `use adder::add_two;

#[test]
fn it_adds_two() {
    let result = add_two(2);
    assert_eq!(result, 4);
}`,
};

export const COMMON: Snippet = {
  label: '本文の例  tests/common.rs',
  file: 'listings/ch11-writing-automated-tests/no-listing-12-shared-test-code-problem/tests/common.rs',
  start: 1,
  code: `pub fn setup() {
    // setup code specific to your library's tests would go here
}`,
};

export const MODRS: Snippet = {
  label: '本文の例  tests/common/mod.rs',
  file: 'listings/ch11-writing-automated-tests/no-listing-13-fix-shared-test-code-problem/tests/common/mod.rs',
  start: 1,
  code: `pub fn setup() {
    // setup code specific to your library's tests would go here
}`,
};

export const FIX: Snippet = {
  label: '本文の例  tests/integration_test.rs',
  file: 'listings/ch11-writing-automated-tests/no-listing-13-fix-shared-test-code-problem/tests/integration_test.rs',
  start: 1,
  code: `use adder::add_two;

mod common;

#[test]
fn it_adds_two() {
    common::setup();

    let result = add_two(2);
    assert_eq!(result, 4);
}`,
};
