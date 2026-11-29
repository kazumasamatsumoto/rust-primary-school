/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep07/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const SIMPLE: Snippet = {
  label: 'コメント',
  file: 'src/ch03-04-comments.md',
  start: 11,
  code: `// hello, world`,
};

export const MULTI: Snippet = {
  label: '何行にもわたるコメント',
  file: 'src/ch03-04-comments.md',
  start: 19,
  code: `// So we're doing something complicated here, long enough that we need
// multiple lines of comments to do it! Whew! Hopefully, this comment will
// explain what's going on.`,
};

export const FORGET: Snippet = {
  label: 'src/main.rs（2 行目の // を消した・コンパイルできない）',
  repo: 'recorded',
  file: 'ep07/forget.rs',
  start: 1,
  code: `fn main() {
    // So we're doing something complicated here, long enough that we need
    multiple lines of comments to do it! Whew! Hopefully, this comment will
    // explain what's going on.
}`,
};

export const EOL: Snippet = {
  label: 'src/main.rs',
  file: 'listings/ch03-common-programming-concepts/no-listing-24-comments-end-of-line/src/main.rs',
  start: 1,
  code: `fn main() {
    let lucky_number = 7; // I'm feeling lucky today
}`,
};

export const ABOVE: Snippet = {
  label: 'src/main.rs',
  file: 'listings/ch03-common-programming-concepts/no-listing-25-comments-above-line/src/main.rs',
  start: 1,
  code: `fn main() {
    // I'm feeling lucky today
    let lucky_number = 7;
}`,
};

export const IGNORED: Snippet = {
  label: 'src/main.rs（試しに書いた）',
  repo: 'recorded',
  file: 'ep07/ignored.rs',
  start: 1,
  code: `fn main() {
    println!("one"); // println!("two");
    // println!("three");
    println!("// four");
}`,
};

export const BLOCK: Snippet = {
  label: 'src/main.rs（試しに書いた）',
  repo: 'recorded',
  file: 'ep07/block.rs',
  start: 1,
  code: `fn main() {
    /* ここは
       コメント */
    println!("block");
}`,
};
