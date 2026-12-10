fn main() {
    let v: Vec<u32> = macros_example::vec![1, 2, 3];
    let s = macros_example::vec!["a", "b", "c", "d", "e"];
    println!("{v:?}");
    println!("{s:?}");
}
