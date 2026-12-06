use avg::AveragedCollection;

fn main() {
    let mut c = AveragedCollection::new();
    c.add(1);
    c.list.push(100);
    println!("average: {}", c.average());
}
