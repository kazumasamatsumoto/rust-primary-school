/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep65/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const L1725THREAD: Snippet = {
  label: 'Listing 17-25  src/main.rs（前半）',
  file: 'listings/ch17-async-await/listing-17-25/src/main.rs',
  start: 4,
  code: `use std::{thread, time::Duration};

fn main() {
    let (tx, mut rx) = trpl::channel();

    thread::spawn(move || {
        for i in 1..11 {
            tx.send(i).unwrap();
            thread::sleep(Duration::from_secs(1));
        }
    });`,
};

export const L1725ASYNC: Snippet = {
  label: 'Listing 17-25  src/main.rs（後半）',
  file: 'listings/ch17-async-await/listing-17-25/src/main.rs',
  start: 16,
  code: `    trpl::block_on(async {
        while let Some(message) = rx.recv().await {
            println!("{message}");
        }
    });`,
};

export const NOMOVE: Snippet = {
  label: '手元で試した  src/main.rs（一部・move を外した）',
  repo: 'recorded',
  file: 'ep65/nomove.rs',
  start: 6,
  code: `    thread::spawn(|| {
        for i in 1..11 {
            tx.send(i).unwrap();
            thread::sleep(Duration::from_secs(1));
        }
    });`,
};

export const WHERE: Snippet = {
  label: '手元で試した  src/main.rs（タスクがどのスレッドで動くか）',
  repo: 'recorded',
  file: 'ep65/where.rs',
  start: 4,
  code: `    trpl::block_on(async {
        let t = thread::current();
        println!("block_on: {:?} {:?}", t.name(), t.id());

        let mut handles = Vec::new();
        for i in 1..5 {
            handles.push(trpl::spawn_task(async move {
                let t = thread::current();
                println!("task {i}: {:?} {:?}", t.name(), t.id());
            }));
        }
        for handle in handles {
            handle.await.unwrap();
        }
    });`,
};
