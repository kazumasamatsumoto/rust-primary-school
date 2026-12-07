fn print_value(Some(x): Option<i32>) {
    println!("{x}");
}

fn main() {
    print_value(Some(5));
}
