fn main() {
    for guess in ["3", "abc", "7"] {
        let guess: u32 = match guess.trim().parse() {
            Ok(num) => num,
            Err(_) => continue,
        };

        println!("You guessed: {guess}");
    }
}
