/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep78/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const L2110: Snippet = {
  label: 'src/main.rs（Listing 21-10・一部）',
  file: 'listings/ch21-web-server/listing-21-10/src/main.rs',
  start: 31,
  code: `    let (status_line, filename) = match &request_line[..] {
        "GET / HTTP/1.1" => ("HTTP/1.1 200 OK", "hello.html"),
        "GET /sleep HTTP/1.1" => {
            thread::sleep(Duration::from_secs(5));
            ("HTTP/1.1 200 OK", "hello.html")
        }
        _ => ("HTTP/1.1 404 NOT FOUND", "404.html"),
    };`,
};

export const L2111: Snippet = {
  label: 'src/main.rs（Listing 21-11・一部）',
  file: 'listings/ch21-web-server/listing-21-11/src/main.rs',
  start: 10,
  code: `fn main() {
    let listener = TcpListener::bind("127.0.0.1:7878").unwrap();

    for stream in listener.incoming() {
        let stream = stream.unwrap();

        thread::spawn(|| {
            handle_connection(stream);
        });
    }
}`,
};

export const L2112: Snippet = {
  label: 'src/main.rs（Listing 21-12・一部）',
  file: 'listings/ch21-web-server/listing-21-12/src/main.rs',
  start: 10,
  code: `fn main() {
    let listener = TcpListener::bind("127.0.0.1:7878").unwrap();
    let pool = ThreadPool::new(4);

    for stream in listener.incoming() {
        let stream = stream.unwrap();

        pool.execute(|| {
            handle_connection(stream);
        });
    }
}`,
};

export const SPAWN: Snippet = {
  label: '本文（thread::spawn のシグネチャ）',
  file: 'src/ch21-02-multithreaded.md',
  start: 260,
  code: `pub fn spawn<F, T>(f: F) -> JoinHandle<T>
    where
        F: FnOnce() -> T,
        F: Send + 'static,
        T: Send + 'static,`,
};

export const NL03: Snippet = {
  label: 'src/lib.rs（本文の例・一部）',
  file: 'listings/ch21-web-server/no-listing-03-define-execute/src/lib.rs',
  start: 12,
  code: `    pub fn execute<F>(&self, f: F)
    where
        F: FnOnce() + Send + 'static,
    {
    }`,
};

export const L2113: Snippet = {
  label: 'src/lib.rs（Listing 21-13・一部）',
  file: 'listings/ch21-web-server/listing-21-13/src/lib.rs',
  start: 12,
  code: `    pub fn new(size: usize) -> ThreadPool {
        assert!(size > 0);

        ThreadPool
    }`,
};

export const L2115: Snippet = {
  label: 'src/lib.rs（Listing 21-15・一部）',
  file: 'listings/ch21-web-server/listing-21-15/src/lib.rs',
  start: 19,
  code: `    pub fn new(size: usize) -> ThreadPool {
        assert!(size > 0);

        let mut workers = Vec::with_capacity(size);

        for id in 0..size {
            workers.push(Worker::new(id));
        }

        ThreadPool { workers }
    }
    // --snip--
    // ANCHOR_END: here

    pub fn execute<F>(&self, f: F)
    where
        F: FnOnce() + Send + 'static,
    {
    }
    // ANCHOR: here
}

struct Worker {
    id: usize,
    thread: thread::JoinHandle<()>,
}

impl Worker {
    fn new(id: usize) -> Worker {
        let thread = thread::spawn(|| {});

        Worker { id, thread }
    }`,
};

export const L2117: Snippet = {
  label: 'src/lib.rs（Listing 21-17・一部）',
  file: 'listings/ch21-web-server/listing-21-17/src/lib.rs',
  start: 25,
  code: `        let (sender, receiver) = mpsc::channel();

        let mut workers = Vec::with_capacity(size);

        for id in 0..size {
            workers.push(Worker::new(id, receiver));
        }`,
};

export const L2118: Snippet = {
  label: 'src/lib.rs（Listing 21-18・一部）',
  file: 'listings/ch21-web-server/listing-21-18/src/lib.rs',
  start: 31,
  code: `        let (sender, receiver) = mpsc::channel();

        let receiver = Arc::new(Mutex::new(receiver));

        let mut workers = Vec::with_capacity(size);

        for id in 0..size {
            workers.push(Worker::new(id, Arc::clone(&receiver)));
        }`,
};

export const JOB: Snippet = {
  label: 'src/lib.rs（Listing 21-19・一部）',
  file: 'listings/ch21-web-server/listing-21-19/src/lib.rs',
  start: 14,
  code: `type Job = Box<dyn FnOnce() + Send + 'static>;`,
};

export const L2119: Snippet = {
  label: 'src/lib.rs（Listing 21-19・一部）',
  file: 'listings/ch21-web-server/listing-21-19/src/lib.rs',
  start: 43,
  code: `    pub fn execute<F>(&self, f: F)
    where
        F: FnOnce() + Send + 'static,
    {
        let job = Box::new(f);

        self.sender.send(job).unwrap();
    }`,
};

export const L2120: Snippet = {
  label: 'src/lib.rs（Listing 21-20・一部）',
  file: 'listings/ch21-web-server/listing-21-20/src/lib.rs',
  start: 55,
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
    }`,
};

export const L2121: Snippet = {
  label: 'src/lib.rs（Listing 21-21・一部）',
  file: 'listings/ch21-web-server/listing-21-21/src/lib.rs',
  start: 54,
  code: `impl Worker {
    fn new(id: usize, receiver: Arc<Mutex<mpsc::Receiver<Job>>>) -> Worker {
        let thread = thread::spawn(move || {
            while let Ok(job) = receiver.lock().unwrap().recv() {
                println!("Worker {id} got a job; executing.");

                job();
            }
        });

        Worker { id, thread }
    }`,
};
