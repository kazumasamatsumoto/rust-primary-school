/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep66/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const L1801: Snippet = {
  label: 'Listing 18-1  src/lib.rs',
  file: 'listings/ch18-oop/listing-18-01/src/lib.rs',
  start: 1,
  code: `pub struct AveragedCollection {
    list: Vec<i32>,
    average: f64,
}`,
};

export const L1802A: Snippet = {
  label: 'Listing 18-2  src/lib.rs（前半）',
  file: 'listings/ch18-oop/listing-18-02/src/lib.rs',
  start: 7,
  code: `impl AveragedCollection {
    pub fn add(&mut self, value: i32) {
        self.list.push(value);
        self.update_average();
    }

    pub fn remove(&mut self) -> Option<i32> {
        let result = self.list.pop();
        match result {
            Some(value) => {
                self.update_average();
                Some(value)
            }
            None => None,
        }
    }`,
};

export const L1802B: Snippet = {
  label: 'Listing 18-2  src/lib.rs（後半）',
  file: 'listings/ch18-oop/listing-18-02/src/lib.rs',
  start: 24,
  code: `    pub fn average(&self) -> f64 {
        self.average
    }

    fn update_average(&mut self) {
        let total: i32 = self.list.iter().sum();
        self.average = total as f64 / self.list.len() as f64;
    }
}`,
};

export const OUTSIDE: Snippet = {
  label: '手元で試した  src/main.rs（外から作る）',
  repo: 'recorded',
  file: 'ep66/outside.rs',
  start: 1,
  code: `use avg::AveragedCollection;

fn main() {
    let _c = AveragedCollection {
        list: vec![1, 2, 3],
        average: 2.0,
    };
}`,
};

export const NEWFN: Snippet = {
  label: '手元で試した  src/lib.rs（一部・new を足した）',
  repo: 'recorded',
  file: 'ep66/newlib.rs',
  start: 6,
  code: `impl AveragedCollection {
    pub fn new() -> AveragedCollection {
        AveragedCollection {
            list: vec![],
            average: 0.0,
        }
    }`,
};

export const USE: Snippet = {
  label: '手元で試した  src/main.rs（メソッドで使う）',
  repo: 'recorded',
  file: 'ep66/use.rs',
  start: 3,
  code: `fn main() {
    let mut c = AveragedCollection::new();
    c.add(1);
    c.add(2);
    c.add(6);
    println!("average: {}", c.average());

    let removed = c.remove();
    println!("removed: {removed:?}");
    println!("average: {}", c.average());
}`,
};

export const REACH: Snippet = {
  label: '手元で試した  src/main.rs（list に直接 push）',
  repo: 'recorded',
  file: 'ep66/reach.rs',
  start: 1,
  code: `use avg::AveragedCollection;

fn main() {
    let mut c = AveragedCollection::new();
    c.add(1);
    c.list.push(100);
    println!("average: {}", c.average());
}`,
};

export const L1014TRAIT: Snippet = {
  label: 'Listing 10-14  src/lib.rs（デフォルト実装）',
  file: 'listings/ch10-generic-types-traits-and-lifetimes/listing-10-14/src/lib.rs',
  start: 2,
  code: `pub trait Summary {
    fn summarize(&self) -> String {
        String::from("(Read more...)")
    }
}`,
};

export const L1014NEWS: Snippet = {
  label: 'Listing 10-14  src/lib.rs（そのまま使う）',
  file: 'listings/ch10-generic-types-traits-and-lifetimes/listing-10-14/src/lib.rs',
  start: 16,
  code: `impl Summary for NewsArticle {}`,
};

export const L1014SOCIAL: Snippet = {
  label: 'Listing 10-14  src/lib.rs（上書きする）',
  file: 'listings/ch10-generic-types-traits-and-lifetimes/listing-10-14/src/lib.rs',
  start: 25,
  code: `impl Summary for SocialPost {
    fn summarize(&self) -> String {
        format!("{}: {}", self.username, self.content)
    }
}`,
};
