/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep64/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const FUTURE: Snippet = {
  label: 'Future トレイトの定義（本文 17.5）',
  file: 'src/ch17-05-traits-for-async.md',
  start: 29,
  code: `pub trait Future {
    type Output;

    fn poll(self: Pin<&mut Self>, cx: &mut Context<'_>) -> Poll<Self::Output>;
}`,
};

export const POLL: Snippet = {
  label: 'Poll の定義（本文 17.5）',
  file: 'src/ch17-05-traits-for-async.md',
  start: 47,
  code: `pub enum Poll<T> {
    Ready(T),
    Pending,
}`,
};

export const L1723: Snippet = {
  label: 'Listing 17-23  src/main.rs（一部・まだコンパイルできない）',
  file: 'listings/ch17-async-await/listing-17-23/src/main.rs',
  start: 48,
  code: `        let futures: Vec<Box<dyn Future<Output = ()>>> =
            vec![Box::new(tx1_fut), Box::new(rx_fut), Box::new(tx_fut)];

        trpl::join_all(futures).await;`,
};

export const L1724PIN: Snippet = {
  label: 'Listing 17-24  src/main.rs（一部）',
  file: 'listings/ch17-async-await/listing-17-24/src/main.rs',
  start: 17,
  code: `        let tx1_fut = pin!(async move {`,
};

export const L1724VEC: Snippet = {
  label: 'Listing 17-24  src/main.rs（一部）',
  file: 'listings/ch17-async-await/listing-17-24/src/main.rs',
  start: 62,
  code: `        let futures: Vec<Pin<&mut dyn Future<Output = ()>>> =
            vec![tx1_fut, rx_fut, tx_fut];`,
};

export const STREAM: Snippet = {
  label: 'Stream トレイトの形（本文 17.5）',
  file: 'src/ch17-05-traits-for-async.md',
  start: 462,
  code: `trait Stream {
    type Item;

    fn poll_next(
        self: Pin<&mut Self>,
        cx: &mut Context<'_>
    ) -> Poll<Option<Self::Item>>;
}`,
};

export const STREAMEXT: Snippet = {
  label: 'StreamExt の next（本文 17.5）',
  file: 'listings/ch17-async-await/no-listing-stream-ext/src/lib.rs',
  start: 13,
  code: `trait StreamExt: Stream {
    async fn next(&mut self) -> Option<Self::Item>
    where
        Self: Unpin;

    // other methods...
}`,
};

export const UNPIN: Snippet = {
  label: '手元で試した  src/main.rs（Unpin かどうかを確かめる）',
  repo: 'recorded',
  file: 'ep64/unpin.rs',
  start: 1,
  code: `fn needs_unpin<T: Unpin>(_value: &T) {}

fn main() {
    let s = String::from("hello");
    needs_unpin(&s);

    let fut = async {
        println!("hi");
    };
    needs_unpin(&fut);
}`,
};

export const BOXPIN: Snippet = {
  label: '手元で試した  src/main.rs（一部・pin! の代わりに Box::pin）',
  repo: 'recorded',
  file: 'ep64/boxpin.rs',
  start: 43,
  code: `        let futures: Vec<Pin<Box<dyn Future<Output = ()>>>> =
            vec![Box::pin(tx1_fut), Box::pin(rx_fut), Box::pin(tx_fut)];`,
};
