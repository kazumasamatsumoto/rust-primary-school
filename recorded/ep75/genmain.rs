fn add_one(x: i32) -> i32 {
    x + 1
}

fn do_twice<F: Fn(i32) -> i32>(f: F, arg: i32) -> i32 {
    f(arg) + f(arg)
}

fn main() {
    println!("{}", do_twice(add_one, 5));
    let n = 10;
    println!("{}", do_twice(|x| x + n, 5));
}
