// 手元の確かめ（本文にはない）: 1 ナノ秒の sleep と yield_now を、それぞれ 1000 回 await して時間を測る
use std::time::{Duration, Instant};

fn main() {
    trpl::block_on(async {
        let start = Instant::now();
        for _ in 0..1000 {
            trpl::sleep(Duration::from_nanos(1)).await;
        }
        println!("sleep(1ns) x 1000: {:.1} ms", start.elapsed().as_secs_f64() * 1000.0);

        let start = Instant::now();
        for _ in 0..1000 {
            trpl::yield_now().await;
        }
        println!("yield_now() x 1000: {:.3} ms", start.elapsed().as_secs_f64() * 1000.0);
    });
}
