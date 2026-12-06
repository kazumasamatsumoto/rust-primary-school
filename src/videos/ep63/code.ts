/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep63/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const L1721: Snippet = {
  label: 'Listing 17-21  src/main.rs（一部・まだコンパイルできない）',
  file: 'listings/ch17-async-await/listing-17-21/src/main.rs',
  start: 6,
  code: `        let values = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
        let iter = values.iter().map(|n| n * 2);
        let mut stream = trpl::stream_from_iter(iter);

        while let Some(value) = stream.next().await {
            println!("The value was: {value}");
        }`,
};

export const L1722: Snippet = {
  label: 'Listing 17-22  src/main.rs（一部）',
  file: 'listings/ch17-async-await/listing-17-22/src/main.rs',
  start: 4,
  code: `use trpl::StreamExt;

fn main() {
    trpl::block_on(async {
        let values = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
        // --snip--`,
};

export const FORLOOP: Snippet = {
  label: '手元で試した  src/main.rs（一部・for で回す）',
  repo: 'recorded',
  file: 'ep63/forloop.rs',
  start: 3,
  code: `        let values = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
        let stream = trpl::stream_from_iter(values);

        for value in stream {
            println!("The value was: {value}");
        }`,
};

export const FILTER: Snippet = {
  label: '手元で試した  src/main.rs（一部・filter を足す）',
  repo: 'recorded',
  file: 'ep63/filter.rs',
  start: 6,
  code: `        let iter = values.iter().map(|n| n * 2);
        let mut stream = trpl::stream_from_iter(iter).filter(|value| value % 3 == 0);

        while let Some(value) = stream.next().await {
            println!("The value was: {value}");
        }`,
};
