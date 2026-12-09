fn do_twice(f: fn(i32) -> i32, arg: i32) -> i32 {
    f(arg) + f(arg)
}

fn main() {
    println!("{}", do_twice(|x| x * 2, 5));
    let n = 10;
    println!("{}", do_twice(|x| x + n, 5));
}
