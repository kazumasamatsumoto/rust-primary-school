/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep60/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const L1701: Snippet = {
  label: 'Listing 17-1  src/main.rs',
  file: 'listings/ch17-async-await/listing-17-01/src/main.rs',
  start: 8,
  code: `use trpl::Html;

async fn page_title(url: &str) -> Option<String> {
    let response = trpl::get(url).await;
    let response_text = response.text().await;
    Html::parse(&response_text)
        .select_first("title")
        .map(|title| title.inner_html())
}`,
};

export const L1702: Snippet = {
  label: 'Listing 17-2  src/main.rs（一部）',
  file: 'listings/ch17-async-await/listing-17-02/src/main.rs',
  start: 11,
  code: `    let response_text = trpl::get(url).await.text().await;`,
};

export const DESUGAR: Snippet = {
  label: 'async fn page_title とほぼ同じ、async でない関数',
  file: 'src/ch17-01-futures-and-syntax.md',
  start: 162,
  code: `use std::future::Future;
use trpl::Html;

fn page_title(url: &str) -> impl Future<Output = Option<String>> {
    async move {
        let text = trpl::get(url).await.text().await;
        Html::parse(&text)
            .select_first("title")
            .map(|title| title.inner_html())
    }
}`,
};

export const L1703: Snippet = {
  label: 'Listing 17-3  src/main.rs（コンパイルできない）',
  file: 'listings/ch17-async-await/listing-17-03/src/main.rs',
  start: 6,
  code: `async fn main() {
    let args: Vec<String> = std::env::args().collect();
    let url = &args[1];
    match page_title(url).await {
        Some(title) => println!("The title for {url} was {title}"),
        None => println!("{url} had no title"),
    }
}`,
};

export const L1704: Snippet = {
  label: 'Listing 17-4  src/main.rs',
  file: 'listings/ch17-async-await/listing-17-04/src/main.rs',
  start: 6,
  code: `fn main() {
    let args: Vec<String> = std::env::args().collect();

    trpl::block_on(async {
        let url = &args[1];
        match page_title(url).await {
            Some(title) => println!("The title for {url} was {title}"),
            None => println!("{url} had no title"),
        }
    })
}`,
};

export const STATE: Snippet = {
  label: '見えない状態機械のイメージ（本文の例）',
  file: 'listings/ch17-async-await/no-listing-state-machine/src/lib.rs',
  start: 4,
  code: `enum PageTitleFuture<'a> {
    Initial { url: &'a str },
    GetAwaitPoint { url: &'a str },
    TextAwaitPoint { response: trpl::Response },
}`,
};

export const L1705: Snippet = {
  label: 'Listing 17-5  src/main.rs',
  file: 'listings/ch17-async-await/listing-17-05/src/main.rs',
  start: 4,
  code: `use trpl::{Either, Html};

fn main() {
    let args: Vec<String> = std::env::args().collect();

    trpl::block_on(async {
        let title_fut_1 = page_title(&args[1]);
        let title_fut_2 = page_title(&args[2]);

        let (url, maybe_title) =
            match trpl::select(title_fut_1, title_fut_2).await {
                Either::Left(left) => left,
                Either::Right(right) => right,
            };

        println!("{url} returned first");
        match maybe_title {
            Some(title) => println!("Its page title was: '{title}'"),
            None => println!("It had no title."),
        }
    })
}

async fn page_title(url: &str) -> (&str, Option<String>) {
    let response_text = trpl::get(url).await.text().await;
    let title = Html::parse(&response_text)
        .select_first("title")
        .map(|title| title.inner_html());
    (url, title)
}`,
};

export const EITHER: Snippet = {
  label: 'trpl::Either の形（本文の例）',
  file: 'src/ch17-01-futures-and-syntax.md',
  start: 373,
  code: `enum Either<A, B> {
    Left(A),
    Right(B),
}`,
};

export const LAZY: Snippet = {
  label: 'src/main.rs（Listing 17-4 から await を外した。本文にはない）',
  repo: 'recorded',
  file: 'ep60/lazy.rs',
  start: 5,
  code: `fn main() {
    let args: Vec<String> = std::env::args().collect();

    trpl::block_on(async {
        let url = &args[1];
        page_title(url); // await を付けない
        println!("page_title({url}) を呼んだ");
    })
}`,
};
