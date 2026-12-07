fn show(value: Option<i32>) {
    let Some(x) = value else {
        println!("no value");
        return;
    };
    println!("x = {x}");
}

fn main() {
    show(Some(3));
    show(None);
}
