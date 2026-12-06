use blog::Post;

fn main() {
    let mut post = Post::new();

    post.add_text("I ate a salad for lunch today");
    println!("draft:     [{}]", post.content());

    post.approve();
    println!("approve:   [{}]", post.content());

    post.request_review();
    println!("review:    [{}]", post.content());

    post.approve();
    println!("published: [{}]", post.content());
}
