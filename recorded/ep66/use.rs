use avg::AveragedCollection;

fn main() {
    let mut c = AveragedCollection::new();
    c.add(1);
    c.add(2);
    c.add(6);
    println!("average: {}", c.average());

    let removed = c.remove();
    println!("removed: {removed:?}");
    println!("average: {}", c.average());
}
