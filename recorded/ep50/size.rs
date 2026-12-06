#[allow(dead_code)]
enum List {
    Cons(i32, Box<List>),
    Nil,
}

fn main() {
    println!("i32:       {} bytes", std::mem::size_of::<i32>());
    println!("Box<List>: {} bytes", std::mem::size_of::<Box<List>>());
    println!("List:      {} bytes", std::mem::size_of::<List>());
}
