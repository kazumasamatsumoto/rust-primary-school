fn main() {
    let list_of_numbers = vec![1, 2, 3];
    let a: Vec<String> = list_of_numbers.iter().map(|i| i.to_string()).collect();
    let b: Vec<String> = list_of_numbers.iter().map(ToString::to_string).collect();
    println!("{a:?}");
    println!("{b:?}");
}
