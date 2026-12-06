/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep61/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const L1706: Snippet = {
  label: 'Listing 17-6  src/main.rs',
  file: 'listings/ch17-async-await/listing-17-06/src/main.rs',
  start: 4,
  code: `use std::time::Duration;

fn main() {
    trpl::block_on(async {
        trpl::spawn_task(async {
            for i in 1..10 {
                println!("hi number {i} from the first task!");
                trpl::sleep(Duration::from_millis(500)).await;
            }
        });

        for i in 1..5 {
            println!("hi number {i} from the second task!");
            trpl::sleep(Duration::from_millis(500)).await;
        }
    });
}`,
};

export const L1707: Snippet = {
  label: 'Listing 17-7  src/main.rs（一部）',
  file: 'listings/ch17-async-await/listing-17-07/src/main.rs',
  start: 8,
  code: `        let handle = trpl::spawn_task(async {
            for i in 1..10 {
                println!("hi number {i} from the first task!");
                trpl::sleep(Duration::from_millis(500)).await;
            }
        });

        for i in 1..5 {
            println!("hi number {i} from the second task!");
            trpl::sleep(Duration::from_millis(500)).await;
        }

        handle.await.unwrap();`,
};

export const L1708: Snippet = {
  label: 'Listing 17-8  src/main.rs（一部）',
  file: 'listings/ch17-async-await/listing-17-08/src/main.rs',
  start: 8,
  code: `        let fut1 = async {
            for i in 1..10 {
                println!("hi number {i} from the first task!");
                trpl::sleep(Duration::from_millis(500)).await;
            }
        };

        let fut2 = async {
            for i in 1..5 {
                println!("hi number {i} from the second task!");
                trpl::sleep(Duration::from_millis(500)).await;
            }
        };

        trpl::join(fut1, fut2).await;`,
};

export const L1709: Snippet = {
  label: 'Listing 17-9  src/main.rs（一部）',
  file: 'listings/ch17-async-await/listing-17-09/src/main.rs',
  start: 6,
  code: `        let (tx, mut rx) = trpl::channel();

        let val = String::from("hi");
        tx.send(val).unwrap();

        let received = rx.recv().await.unwrap();
        println!("received '{received}'");`,
};

export const L1710: Snippet = {
  label: 'Listing 17-10  src/main.rs（一部）',
  file: 'listings/ch17-async-await/listing-17-10/src/main.rs',
  start: 8,
  code: `        let (tx, mut rx) = trpl::channel();

        let vals = vec![
            String::from("hi"),
            String::from("from"),
            String::from("the"),
            String::from("future"),
        ];

        for val in vals {
            tx.send(val).unwrap();
            trpl::sleep(Duration::from_millis(500)).await;
        }

        while let Some(value) = rx.recv().await {
            println!("received '{value}'");
        }`,
};

export const L1711: Snippet = {
  label: 'Listing 17-11  src/main.rs（一部）',
  file: 'listings/ch17-async-await/listing-17-11/src/main.rs',
  start: 10,
  code: `        let tx_fut = async {
            let vals = vec![
                String::from("hi"),
                String::from("from"),
                String::from("the"),
                String::from("future"),
            ];

            for val in vals {
                tx.send(val).unwrap();
                trpl::sleep(Duration::from_millis(500)).await;
            }
        };

        let rx_fut = async {
            while let Some(value) = rx.recv().await {
                println!("received '{value}'");
            }
        };

        trpl::join(tx_fut, rx_fut).await;`,
};

export const L1712: Snippet = {
  label: 'Listing 17-12  src/main.rs（一部）',
  file: 'listings/ch17-async-await/listing-17-12/src/main.rs',
  start: 8,
  code: `        let (tx, mut rx) = trpl::channel();

        let tx_fut = async move {
            // --snip--`,
};

export const L1713: Snippet = {
  label: 'Listing 17-13  src/main.rs（一部）',
  file: 'listings/ch17-async-await/listing-17-13/src/main.rs',
  start: 8,
  code: `        let (tx, mut rx) = trpl::channel();

        let tx1 = tx.clone();
        let tx1_fut = async move {
            let vals = vec![
                String::from("hi"),
                String::from("from"),
                String::from("the"),
                String::from("future"),
            ];

            for val in vals {
                tx1.send(val).unwrap();
                trpl::sleep(Duration::from_millis(500)).await;
            }
        };

        let rx_fut = async {
            while let Some(value) = rx.recv().await {
                println!("received '{value}'");
            }
        };

        let tx_fut = async move {
            let vals = vec![
                String::from("more"),
                String::from("messages"),
                String::from("for"),
                String::from("you"),
            ];

            for val in vals {
                tx.send(val).unwrap();
                trpl::sleep(Duration::from_millis(1500)).await;
            }
        };

        trpl::join!(tx1_fut, tx_fut, rx_fut);`,
};
