pub trait Iterator<T> {
    fn next(&mut self) -> Option<T>;
}

struct Counter {
    count: u32,
}

impl Iterator<u32> for Counter {
    fn next(&mut self) -> Option<u32> {
        self.count += 1;
        Some(self.count)
    }
}

impl Iterator<String> for Counter {
    fn next(&mut self) -> Option<String> {
        self.count += 1;
        Some(self.count.to_string())
    }
}

fn main() {
    let mut counter = Counter { count: 0 };
    let n = counter.next();
}
