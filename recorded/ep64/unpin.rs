fn needs_unpin<T: Unpin>(_value: &T) {}

fn main() {
    let s = String::from("hello");
    needs_unpin(&s);

    let fut = async {
        println!("hi");
    };
    needs_unpin(&fut);
}
