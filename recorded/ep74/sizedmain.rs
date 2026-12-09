fn generic<T>(t: &T) {
    println!("{}", size_of_val(t));
}

fn main() {
    generic("Hello there!");
}
