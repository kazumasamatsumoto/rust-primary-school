/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep04/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const IMM: Snippet = {
  label: 'src/main.rs',
  file: 'listings/ch03-common-programming-concepts/no-listing-01-variables-are-immutable/src/main.rs',
  start: 1,
  code: `fn main() {
    let x = 5;
    println!("The value of x is: {x}");
    x = 6;
    println!("The value of x is: {x}");
}`,
};

export const MUT: Snippet = {
  label: 'src/main.rs（mut を足す）',
  file: 'listings/ch03-common-programming-concepts/no-listing-02-adding-mut/src/main.rs',
  start: 1,
  code: `fn main() {
    let mut x = 5;
    println!("The value of x is: {x}");
    x = 6;
    println!("The value of x is: {x}");
}`,
};

export const CONST: Snippet = {
  label: '定数',
  file: 'src/ch03-01-variables-and-mutability.md',
  start: 99,
  code: `const THREE_HOURS_IN_SECONDS: u32 = 60 * 60 * 3;`,
};

export const CONST_RUN: Snippet = {
  label: 'src/main.rs（表示を足して動かす）',
  repo: 'recorded',
  file: 'ep04/constant.rs',
  start: 1,
  code: `const THREE_HOURS_IN_SECONDS: u32 = 60 * 60 * 3;

fn main() {
    println!("{THREE_HOURS_IN_SECONDS}");
}`,
};

export const SHADOW: Snippet = {
  label: 'src/main.rs',
  file: 'listings/ch03-common-programming-concepts/no-listing-03-shadowing/src/main.rs',
  start: 1,
  code: `fn main() {
    let x = 5;

    let x = x + 1;

    {
        let x = x * 2;
        println!("The value of x in the inner scope is: {x}");
    }

    println!("The value of x is: {x}");
}`,
};

export const SPACES: Snippet = {
  label: 'シャドーイングで型を変える',
  file: 'listings/ch03-common-programming-concepts/no-listing-04-shadowing-can-change-types/src/main.rs',
  start: 3,
  code: `    let spaces = "   ";
    let spaces = spaces.len();`,
};

export const SPACES_RUN: Snippet = {
  label: 'src/main.rs（表示を足して動かす）',
  repo: 'recorded',
  file: 'ep04/spaces.rs',
  start: 1,
  code: `fn main() {
    let spaces = "   ";
    let spaces = spaces.len();
    println!("spaces: {spaces}");
}`,
};
