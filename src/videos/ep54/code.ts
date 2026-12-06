/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep54/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const IMMUT: Snippet = {
  label: 'src/main.rs（コンパイルできない）',
  file: 'listings/ch15-smart-pointers/no-listing-01-cant-borrow-immutable-as-mutable/src/main.rs',
  start: 1,
  code: `fn main() {
    let x = 5;
    let y = &mut x;
}`,
};

export const L1520A: Snippet = {
  label: 'Listing 15-20  src/lib.rs（一部）',
  file: 'listings/ch15-smart-pointers/listing-15-20/src/lib.rs',
  start: 1,
  code: `pub trait Messenger {
    fn send(&self, msg: &str);
}

pub struct LimitTracker<'a, T: Messenger> {
    messenger: &'a T,
    value: usize,
    max: usize,
}`,
};

export const L1520B: Snippet = {
  label: 'Listing 15-20  src/lib.rs（一部）',
  file: 'listings/ch15-smart-pointers/listing-15-20/src/lib.rs',
  start: 23,
  code: `    pub fn set_value(&mut self, value: usize) {
        self.value = value;

        let percentage_of_max = self.value as f64 / self.max as f64;

        if percentage_of_max >= 1.0 {
            self.messenger.send("Error: You are over your quota!");
        } else if percentage_of_max >= 0.9 {
            self.messenger
                .send("Urgent warning: You've used up over 90% of your quota!");
        } else if percentage_of_max >= 0.75 {
            self.messenger
                .send("Warning: You've used up over 75% of your quota!");
        }
    }`,
};

export const L1521: Snippet = {
  label: 'Listing 15-21  src/lib.rs（一部・コンパイルできない）',
  file: 'listings/ch15-smart-pointers/listing-15-21/src/lib.rs',
  start: 45,
  code: `    struct MockMessenger {
        sent_messages: Vec<String>,
    }

    impl MockMessenger {
        fn new() -> MockMessenger {
            MockMessenger {
                sent_messages: vec![],
            }
        }
    }

    impl Messenger for MockMessenger {
        fn send(&self, message: &str) {
            self.sent_messages.push(String::from(message));
        }
    }

    #[test]
    fn it_sends_an_over_75_percent_warning_message() {
        let mock_messenger = MockMessenger::new();
        let mut limit_tracker = LimitTracker::new(&mock_messenger, 100);

        limit_tracker.set_value(80);

        assert_eq!(mock_messenger.sent_messages.len(), 1);
    }`,
};

export const L1522: Snippet = {
  label: 'Listing 15-22  src/lib.rs（一部）',
  file: 'listings/ch15-smart-pointers/listing-15-22/src/lib.rs',
  start: 44,
  code: `    use std::cell::RefCell;

    struct MockMessenger {
        sent_messages: RefCell<Vec<String>>,
    }

    impl MockMessenger {
        fn new() -> MockMessenger {
            MockMessenger {
                sent_messages: RefCell::new(vec![]),
            }
        }
    }

    impl Messenger for MockMessenger {
        fn send(&self, message: &str) {
            self.sent_messages.borrow_mut().push(String::from(message));
        }
    }`,
};

export const L1522T: Snippet = {
  label: 'Listing 15-22  src/lib.rs（テストの assert）',
  file: 'listings/ch15-smart-pointers/listing-15-22/src/lib.rs',
  start: 75,
  code: `        assert_eq!(mock_messenger.sent_messages.borrow().len(), 1);`,
};

export const L1523: Snippet = {
  label: 'Listing 15-23  src/lib.rs（一部）',
  file: 'listings/ch15-smart-pointers/listing-15-23/src/lib.rs',
  start: 58,
  code: `    impl Messenger for MockMessenger {
        fn send(&self, message: &str) {
            let mut one_borrow = self.sent_messages.borrow_mut();
            let mut two_borrow = self.sent_messages.borrow_mut();

            one_borrow.push(String::from(message));
            two_borrow.push(String::from(message));
        }`,
};

export const L1524: Snippet = {
  label: 'Listing 15-24  src/main.rs',
  file: 'listings/ch15-smart-pointers/listing-15-24/src/main.rs',
  start: 1,
  code: `#[derive(Debug)]
enum List {
    Cons(Rc<RefCell<i32>>, Rc<List>),
    Nil,
}

use crate::List::{Cons, Nil};
use std::cell::RefCell;
use std::rc::Rc;

fn main() {
    let value = Rc::new(RefCell::new(5));

    let a = Rc::new(Cons(Rc::clone(&value), Rc::new(Nil)));

    let b = Cons(Rc::new(RefCell::new(3)), Rc::clone(&a));
    let c = Cons(Rc::new(RefCell::new(4)), Rc::clone(&a));

    *value.borrow_mut() += 10;

    println!("a after = {a:?}");
    println!("b after = {b:?}");
    println!("c after = {c:?}");
}`,
};
