/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep62/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const L1714: Snippet = {
  label: 'Listing 17-14  src/main.rs（一部）',
  file: 'listings/ch17-async-await/listing-17-14/src/main.rs',
  start: 12,
  code: `fn slow(name: &str, ms: u64) {
    thread::sleep(Duration::from_millis(ms));
    println!("'{name}' ran for {ms}ms");
}`,
};

export const L1715: Snippet = {
  label: 'Listing 17-15  src/main.rs（一部）',
  file: 'listings/ch17-async-await/listing-17-15/src/main.rs',
  start: 8,
  code: `        let a = async {
            println!("'a' started.");
            slow("a", 30);
            slow("a", 10);
            slow("a", 20);
            trpl::sleep(Duration::from_millis(50)).await;
            println!("'a' finished.");
        };

        let b = async {
            println!("'b' started.");
            slow("b", 75);
            slow("b", 10);
            slow("b", 15);
            slow("b", 350);
            trpl::sleep(Duration::from_millis(50)).await;
            println!("'b' finished.");
        };

        trpl::select(a, b).await;`,
};

export const L1716: Snippet = {
  label: 'Listing 17-16  src/main.rs（一部）',
  file: 'listings/ch17-async-await/listing-17-16/src/main.rs',
  start: 8,
  code: `        let one_ms = Duration::from_millis(1);

        let a = async {
            println!("'a' started.");
            slow("a", 30);
            trpl::sleep(one_ms).await;
            slow("a", 10);
            trpl::sleep(one_ms).await;
            slow("a", 20);
            trpl::sleep(one_ms).await;
            println!("'a' finished.");
        };

        let b = async {
            println!("'b' started.");
            slow("b", 75);
            trpl::sleep(one_ms).await;
            slow("b", 10);
            trpl::sleep(one_ms).await;
            slow("b", 15);
            trpl::sleep(one_ms).await;
            slow("b", 350);
            trpl::sleep(one_ms).await;
            println!("'b' finished.");
        };`,
};

export const L1717: Snippet = {
  label: 'Listing 17-17  src/main.rs（一部）',
  file: 'listings/ch17-async-await/listing-17-17/src/main.rs',
  start: 8,
  code: `        let a = async {
            println!("'a' started.");
            slow("a", 30);
            trpl::yield_now().await;
            slow("a", 10);
            trpl::yield_now().await;
            slow("a", 20);
            trpl::yield_now().await;
            println!("'a' finished.");
        };

        let b = async {
            println!("'b' started.");
            slow("b", 75);
            trpl::yield_now().await;
            slow("b", 10);
            trpl::yield_now().await;
            slow("b", 15);
            trpl::yield_now().await;
            slow("b", 350);
            trpl::yield_now().await;
            println!("'b' finished.");
        };`,
};

export const L1718: Snippet = {
  label: 'Listing 17-18  src/main.rs（一部）',
  file: 'listings/ch17-async-await/listing-17-18/src/main.rs',
  start: 8,
  code: `        let slow = async {
            trpl::sleep(Duration::from_secs(5)).await;
            "Finally finished"
        };

        match timeout(slow, Duration::from_secs(2)).await {
            Ok(message) => println!("Succeeded with '{message}'"),
            Err(duration) => {
                println!("Failed after {} seconds", duration.as_secs())
            }
        }`,
};

export const L1719: Snippet = {
  label: 'Listing 17-19  src/main.rs（一部）',
  file: 'listings/ch17-async-await/listing-17-19/src/main.rs',
  start: 22,
  code: `async fn timeout<F: Future>(
    future_to_try: F,
    max_time: Duration,
) -> Result<F::Output, Duration> {
    // Here is where our implementation will go!
}`,
};

export const L1720: Snippet = {
  label: 'Listing 17-20  src/main.rs（一部）',
  file: 'listings/ch17-async-await/listing-17-20/src/main.rs',
  start: 28,
  code: `async fn timeout<F: Future>(
    future_to_try: F,
    max_time: Duration,
) -> Result<F::Output, Duration> {
    match trpl::select(future_to_try, trpl::sleep(max_time)).await {
        Either::Left(output) => Ok(output),
        Either::Right(_) => Err(max_time),
    }
}`,
};
