fn main() {
    say_hello!();
}

macro_rules! say_hello {
    () => {
        println!("hello");
    };
}
