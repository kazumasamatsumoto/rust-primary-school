/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep79/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const L2122: Snippet = {
  label: 'src/lib.rs（Listing 21-22・一部）',
  file: 'listings/ch21-web-server/listing-21-22/src/lib.rs',
  start: 48,
  code: `impl Drop for ThreadPool {
    fn drop(&mut self) {
        for worker in &mut self.workers {
            println!("Shutting down worker {}", worker.id);

            worker.thread.join().unwrap();
        }
    }
}`,
};

export const NL04: Snippet = {
  label: 'src/lib.rs（本文の例・一部）',
  file: 'listings/ch21-web-server/no-listing-04-update-drop-definition/src/lib.rs',
  start: 48,
  code: `impl Drop for ThreadPool {
    fn drop(&mut self) {
        for worker in self.workers.drain(..) {
            println!("Shutting down worker {}", worker.id);

            worker.thread.join().unwrap();
        }
    }
}`,
};

export const NL04W: Snippet = {
  label: 'src/lib.rs（本文の例・一部）',
  file: 'listings/ch21-web-server/no-listing-04-update-drop-definition/src/lib.rs',
  start: 64,
  code: `impl Worker {
    fn new(id: usize, receiver: Arc<Mutex<mpsc::Receiver<Job>>>) -> Worker {
        let thread = thread::spawn(move || {
            loop {
                let job = receiver.lock().unwrap().recv().unwrap();

                println!("Worker {id} got a job; executing.");

                job();
            }
        });

        Worker { id, thread }
    }
}`,
};

export const L2125: Snippet = {
  label: 'src/main.rs（Listing 21-25・一部）',
  file: 'listings/ch21-web-server/listing-21-25/src/main.rs',
  start: 11,
  code: `fn main() {
    let listener = TcpListener::bind("127.0.0.1:7878").unwrap();
    let pool = ThreadPool::new(4);

    for stream in listener.incoming().take(2) {
        let stream = stream.unwrap();

        pool.execute(|| {
            handle_connection(stream);
        });
    }

    println!("Shutting down.");
}`,
};

export const L2123S: Snippet = {
  label: 'src/lib.rs（Listing 21-23・一部）',
  file: 'listings/ch21-web-server/listing-21-23/src/lib.rs',
  start: 7,
  code: `pub struct ThreadPool {
    workers: Vec<Worker>,
    sender: Option<mpsc::Sender<Job>>,
}`,
};

export const L2123D: Snippet = {
  label: 'src/lib.rs（Listing 21-23・一部）',
  file: 'listings/ch21-web-server/listing-21-23/src/lib.rs',
  start: 60,
  code: `impl Drop for ThreadPool {
    fn drop(&mut self) {
        drop(self.sender.take());

        for worker in self.workers.drain(..) {
            println!("Shutting down worker {}", worker.id);

            worker.thread.join().unwrap();
        }
    }
}`,
};

export const L2123W: Snippet = {
  label: 'src/lib.rs（Listing 21-23・一部）',
  file: 'listings/ch21-web-server/listing-21-23/src/lib.rs',
  start: 82,
  code: `                let job = receiver.lock().unwrap().recv().unwrap();`,
};

export const L2124: Snippet = {
  label: 'src/lib.rs（Listing 21-24・一部）',
  file: 'listings/ch21-web-server/listing-21-24/src/lib.rs',
  start: 70,
  code: `        let thread = thread::spawn(move || {
            loop {
                let message = receiver.lock().unwrap().recv();

                match message {
                    Ok(job) => {
                        println!("Worker {id} got a job; executing.");

                        job();
                    }
                    Err(_) => {
                        println!("Worker {id} disconnected; shutting down.");
                        break;
                    }
                }
            }
        });`,
};
