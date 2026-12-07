fn main() {
    let v = vec![Some(1), None, Some(3)];

    for Some(x) in v {
        println!("{x}");
    }
}
