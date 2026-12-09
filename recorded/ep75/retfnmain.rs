fn returns_initialized_closure(init: i32) -> fn(i32) -> i32 {
    move |x| x + init
}

fn main() {
    let f = returns_initialized_closure(123);
    println!("{}", f(5));
}
