use std::thread;

fn main() {
    trpl::block_on(async {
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
    });
}
