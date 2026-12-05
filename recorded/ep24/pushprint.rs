fn main() {
    let mut s = String::from("foo");
    s.push_str("bar");
    println!("{s}");

    let mut s = String::from("lo");
    s.push('l');
    println!("{s}");
}
