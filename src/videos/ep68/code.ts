/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep68/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const L1811: Snippet = {
  label: 'Listing 18-11  src/main.rs',
  file: 'listings/ch18-oop/listing-18-12/src/main.rs',
  start: 1,
  code: `use blog::Post;

fn main() {
    let mut post = Post::new();

    post.add_text("I ate a salad for lunch today");
    assert_eq!("", post.content());

    post.request_review();
    assert_eq!("", post.content());

    post.approve();
    assert_eq!("I ate a salad for lunch today", post.content());
}`,
};

export const L1812: Snippet = {
  label: 'Listing 18-12  src/lib.rs',
  file: 'listings/ch18-oop/listing-18-12/src/lib.rs',
  start: 1,
  code: `pub struct Post {
    state: Option<Box<dyn State>>,
    content: String,
}

impl Post {
    pub fn new() -> Post {
        Post {
            state: Some(Box::new(Draft {})),
            content: String::new(),
        }
    }
}

trait State {}

struct Draft {}

impl State for Draft {}`,
};

export const L1815A: Snippet = {
  label: 'Listing 18-15  src/lib.rs（impl Post の中）',
  file: 'listings/ch18-oop/listing-18-15/src/lib.rs',
  start: 26,
  code: `    pub fn request_review(&mut self) {
        if let Some(s) = self.state.take() {
            self.state = Some(s.request_review())
        }
    }`,
};

export const L1815B: Snippet = {
  label: 'Listing 18-15  src/lib.rs',
  file: 'listings/ch18-oop/listing-18-15/src/lib.rs',
  start: 33,
  code: `trait State {
    fn request_review(self: Box<Self>) -> Box<dyn State>;
}

struct Draft {}

impl State for Draft {
    fn request_review(self: Box<Self>) -> Box<dyn State> {
        Box::new(PendingReview {})
    }
}

struct PendingReview {}

impl State for PendingReview {
    fn request_review(self: Box<Self>) -> Box<dyn State> {
        self
    }
}`,
};

export const L1816: Snippet = {
  label: 'src/lib.rs（Listing 18-16 までの Draft と PendingReview）',
  file: 'listings/ch18-oop/listing-18-18/src/lib.rs',
  start: 53,
  code: `impl State for Draft {
    fn request_review(self: Box<Self>) -> Box<dyn State> {
        Box::new(PendingReview {})
    }

    fn approve(self: Box<Self>) -> Box<dyn State> {
        self
    }
}

struct PendingReview {}

impl State for PendingReview {
    fn request_review(self: Box<Self>) -> Box<dyn State> {
        self
    }

    fn approve(self: Box<Self>) -> Box<dyn State> {
        Box::new(Published {})
    }
}`,
};

export const L1817: Snippet = {
  label: 'Listing 18-17  src/lib.rs',
  file: 'listings/ch18-oop/listing-18-17/src/lib.rs',
  start: 22,
  code: `    pub fn content(&self) -> &str {
        self.state.as_ref().unwrap().content(self)
    }`,
};

export const NOASREF: Snippet = {
  label: '手元で試した  src/lib.rs（as_ref を外す）',
  repo: 'recorded',
  file: 'ep68/noasreflib.rs',
  start: 18,
  code: `    pub fn content(&self) -> &str {
        self.state.unwrap().content(self)
    }`,
};

export const L1818A: Snippet = {
  label: 'Listing 18-18  src/lib.rs（trait State の中）',
  file: 'listings/ch18-oop/listing-18-18/src/lib.rs',
  start: 43,
  code: `    fn content<'a>(&self, post: &'a Post) -> &'a str {
        ""
    }`,
};

export const L1818B: Snippet = {
  label: 'Listing 18-18  src/lib.rs（impl State for Published の中）',
  file: 'listings/ch18-oop/listing-18-18/src/lib.rs',
  start: 90,
  code: `    fn content<'a>(&self, post: &'a Post) -> &'a str {
        &post.content
    }`,
};

export const PRINT: Snippet = {
  label: '手元で試した  src/main.rs（println! で中身を見る）',
  repo: 'recorded',
  file: 'ep68/printmain.rs',
  start: 1,
  code: `use blog::Post;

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
}`,
};

export const POSTDUP: Snippet = {
  label: 'Listing 18-18  src/lib.rs（impl Post の中）',
  file: 'listings/ch18-oop/listing-18-18/src/lib.rs',
  start: 22,
  code: `    pub fn request_review(&mut self) {
        if let Some(s) = self.state.take() {
            self.state = Some(s.request_review())
        }
    }

    pub fn approve(&mut self) {
        if let Some(s) = self.state.take() {
            self.state = Some(s.approve())
        }
    }`,
};

export const L1819: Snippet = {
  label: 'Listing 18-19  src/lib.rs',
  file: 'listings/ch18-oop/listing-18-19/src/lib.rs',
  start: 1,
  code: `pub struct Post {
    content: String,
}

pub struct DraftPost {
    content: String,
}

impl Post {
    pub fn new() -> DraftPost {
        DraftPost {
            content: String::new(),
        }
    }

    pub fn content(&self) -> &str {
        &self.content
    }
}

impl DraftPost {
    pub fn add_text(&mut self, text: &str) {
        self.content.push_str(text);
    }
}`,
};

export const L1820: Snippet = {
  label: 'Listing 18-20  src/lib.rs',
  file: 'listings/ch18-oop/listing-18-20/src/lib.rs',
  start: 30,
  code: `    pub fn request_review(self) -> PendingReviewPost {
        PendingReviewPost {
            content: self.content,
        }
    }
}

pub struct PendingReviewPost {
    content: String,
}

impl PendingReviewPost {
    pub fn approve(self) -> Post {
        Post {
            content: self.content,
        }
    }
}`,
};

export const L1821: Snippet = {
  label: 'Listing 18-21  src/main.rs',
  file: 'listings/ch18-oop/listing-18-21/src/main.rs',
  start: 1,
  code: `use blog::Post;

fn main() {
    let mut post = Post::new();

    post.add_text("I ate a salad for lunch today");

    let post = post.request_review();

    let post = post.approve();

    assert_eq!("I ate a salad for lunch today", post.content());
}`,
};

export const TYERR: Snippet = {
  label: '手元で試した  src/main.rs（下書きの content を呼ぶ）',
  repo: 'recorded',
  file: 'ep68/typeerrmain.rs',
  start: 1,
  code: `use blog::Post;

fn main() {
    let mut post = Post::new();

    post.add_text("I ate a salad for lunch today");
    println!("{}", post.content());

    let post = post.request_review();

    let post = post.approve();

    assert_eq!("I ate a salad for lunch today", post.content());
}`,
};
