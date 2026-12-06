fn main() {
    let x: Option<i32> = Some(5);

    match x {
        Some(i) => println!("{i}"),
    }
}
