/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep52/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const L1514A: Snippet = {
  label: 'Listing 15-14  src/main.rs（前半）',
  file: 'listings/ch15-smart-pointers/listing-15-14/src/main.rs',
  start: 1,
  code: `struct CustomSmartPointer {
    data: String,
}

impl Drop for CustomSmartPointer {
    fn drop(&mut self) {
        println!("Dropping CustomSmartPointer with data \`{}\`!", self.data);
    }
}`,
};

export const L1514B: Snippet = {
  label: 'Listing 15-14  src/main.rs（後半）',
  file: 'listings/ch15-smart-pointers/listing-15-14/src/main.rs',
  start: 11,
  code: `fn main() {
    let c = CustomSmartPointer {
        data: String::from("my stuff"),
    };
    let d = CustomSmartPointer {
        data: String::from("other stuff"),
    };
    println!("CustomSmartPointers created");
}`,
};

export const L1515: Snippet = {
  label: 'Listing 15-15  src/main.rs（コンパイルできない）',
  file: 'listings/ch15-smart-pointers/listing-15-15/src/main.rs',
  start: 12,
  code: `fn main() {
    let c = CustomSmartPointer {
        data: String::from("some data"),
    };
    println!("CustomSmartPointer created");
    c.drop();
    println!("CustomSmartPointer dropped before the end of main");
}`,
};

export const L1516: Snippet = {
  label: 'Listing 15-16  src/main.rs',
  file: 'listings/ch15-smart-pointers/listing-15-16/src/main.rs',
  start: 12,
  code: `fn main() {
    let c = CustomSmartPointer {
        data: String::from("some data"),
    };
    println!("CustomSmartPointer created");
    drop(c);
    println!("CustomSmartPointer dropped before the end of main");
}`,
};
