fn generic<T: ?Sized>(t: &T) {
    println!("{}", size_of_val(t));
}

fn main() {
    generic("Hello there!");
}
