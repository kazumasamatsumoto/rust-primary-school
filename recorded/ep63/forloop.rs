fn main() {
    trpl::block_on(async {
        let values = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
        let stream = trpl::stream_from_iter(values);

        for value in stream {
            println!("The value was: {value}");
        }
    });
}
