fn main() {
    let value: Option<i32> = Some(5);

    match value {
        x => println!("{x:?}"),
        None => println!("none"),
    }
}
