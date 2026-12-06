/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep67/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const L1803: Snippet = {
  label: 'Listing 18-3  src/lib.rs',
  file: 'listings/ch18-oop/listing-18-03/src/lib.rs',
  start: 1,
  code: `pub trait Draw {
    fn draw(&self);
}`,
};

export const L1804: Snippet = {
  label: 'Listing 18-4  src/lib.rs',
  file: 'listings/ch18-oop/listing-18-04/src/lib.rs',
  start: 6,
  code: `pub struct Screen {
    pub components: Vec<Box<dyn Draw>>,
}`,
};

export const L1805: Snippet = {
  label: 'Listing 18-5  src/lib.rs',
  file: 'listings/ch18-oop/listing-18-05/src/lib.rs',
  start: 10,
  code: `impl Screen {
    pub fn run(&self) {
        for component in self.components.iter() {
            component.draw();
        }
    }
}`,
};

export const L1806: Snippet = {
  label: 'Listing 18-6  src/lib.rs（ジェネリクス版）',
  file: 'listings/ch18-oop/listing-18-06/src/lib.rs',
  start: 6,
  code: `pub struct Screen<T: Draw> {
    pub components: Vec<T>,
}

impl<T> Screen<T>
where
    T: Draw,
{
    pub fn run(&self) {
        for component in self.components.iter() {
            component.draw();
        }
    }
}`,
};

export const GENMIX: Snippet = {
  label: '手元で試した  src/main.rs（ジェネリクス版に 2 つの型を混ぜる）',
  repo: 'recorded',
  file: 'ep67/genmain.rs',
  start: 17,
  code: `fn main() {
    let screen = Screen {
        components: vec![
            SelectBox {
                width: 75,
                height: 10,
                options: vec![String::from("Yes")],
            },
            Button {
                width: 50,
                height: 10,
                label: String::from("OK"),
            },
        ],
    };

    screen.run();
}`,
};

export const L1807: Snippet = {
  label: 'Listing 18-7  src/lib.rs',
  file: 'listings/ch18-oop/listing-18-07/src/lib.rs',
  start: 18,
  code: `pub struct Button {
    pub width: u32,
    pub height: u32,
    pub label: String,
}

impl Draw for Button {
    fn draw(&self) {
        // code to actually draw a button
    }
}`,
};

export const L1808: Snippet = {
  label: 'Listing 18-8  src/main.rs（使う側のクレート）',
  file: 'listings/ch18-oop/listing-18-08/src/main.rs',
  start: 2,
  code: `use gui::Draw;

struct SelectBox {
    width: u32,
    height: u32,
    options: Vec<String>,
}

impl Draw for SelectBox {
    fn draw(&self) {
        // code to actually draw a select box
    }
}`,
};

export const L1809: Snippet = {
  label: 'Listing 18-9  src/main.rs',
  file: 'listings/ch18-oop/listing-18-09/src/main.rs',
  start: 16,
  code: `use gui::{Button, Screen};

fn main() {
    let screen = Screen {
        components: vec![
            Box::new(SelectBox {
                width: 75,
                height: 10,
                options: vec![
                    String::from("Yes"),
                    String::from("Maybe"),
                    String::from("No"),
                ],
            }),
            Box::new(Button {
                width: 50,
                height: 10,
                label: String::from("OK"),
            }),
        ],
    };

    screen.run();
}`,
};

export const DRAWSB: Snippet = {
  label: '手元で試した  src/main.rs（println! を足した）',
  repo: 'recorded',
  file: 'ep67/drawmain.rs',
  start: 9,
  code: `impl Draw for SelectBox {
    fn draw(&self) {
        println!("SelectBox {}x{} {:?}", self.width, self.height, self.options);
    }
}`,
};

export const DRAWBTN: Snippet = {
  label: '手元で試した  src/lib.rs（println! を足した）',
  repo: 'recorded',
  file: 'ep67/drawlib.rs',
  start: 23,
  code: `impl Draw for Button {
    fn draw(&self) {
        println!("Button {}x{} [{}]", self.width, self.height, self.label);
    }
}`,
};

export const L1810: Snippet = {
  label: 'Listing 18-10  src/main.rs',
  file: 'listings/ch18-oop/listing-18-10/src/main.rs',
  start: 1,
  code: `use gui::Screen;

fn main() {
    let screen = Screen {
        components: vec![Box::new(String::from("Hi"))],
    };

    screen.run();
}`,
};
