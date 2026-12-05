/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep44/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const LOOP: Snippet = {
  label: 'for ループ版（Listing 13-21）  src/lib.rs（一部）',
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

export const ITER: Snippet = {
  label: 'イテレータ版（Listing 13-22）  src/lib.rs（一部）',
  file: 'listings/ch13-functional-features/listing-13-22/src/lib.rs',
  start: 2,
  code: `pub fn search<'a>(query: &str, contents: &'a str) -> Vec<&'a str> {
    contents
        .lines()
        .filter(|line| line.contains(query))
        .collect()
}`,
};

export const BENCH: Snippet = {
  label: '本の著者が測ったベンチマークの結果',
  file: 'src/ch13-04-performance.md',
  start: 17,
  code: `test bench_search_for  ... bench:  19,620,300 ns/iter (+/- 915,700)
test bench_search_iter ... bench:  19,234,900 ns/iter (+/- 657,200)`,
};
