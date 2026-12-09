struct Millimeters(u32);
struct Meters(u32);

fn print_mm(mm: Millimeters) {
    println!("{} mm", mm.0);
}

fn main() {
    print_mm(Meters(2));
}
