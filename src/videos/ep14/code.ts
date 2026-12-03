/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep14/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const IMPL: Snippet = {
  label: 'Listing 5-13  src/main.rs',
  file: 'listings/ch05-using-structs-to-structure-related-data/listing-05-13/src/main.rs',
  start: 1,
  code: `#[derive(Debug)]
struct Rectangle {
    width: u32,
    height: u32,
}

impl Rectangle {
    fn area(&self) -> u32 {
        self.width * self.height
    }
}`,
};

export const CALL: Snippet = {
  label: 'Listing 5-13  src/main.rs（続き）',
  file: 'listings/ch05-using-structs-to-structure-related-data/listing-05-13/src/main.rs',
  start: 13,
  code: `fn main() {
    let rect1 = Rectangle {
        width: 30,
        height: 50,
    };

    println!(
        "The area of the rectangle is {} square pixels.",
        rect1.area()
    );
}`,
};

export const SIG: Snippet = {
  label: 'Listing 5-13  area のシグネチャ',
  file: 'listings/ch05-using-structs-to-structure-related-data/listing-05-13/src/main.rs',
  start: 8,
  code: `    fn area(&self) -> u32 {`,
};

export const FIELD: Snippet = {
  label: 'src/main.rs（フィールドと同じ名前）',
  file: 'listings/ch05-using-structs-to-structure-related-data/no-listing-06-method-field-interaction/src/main.rs',
  start: 8,
  code: `impl Rectangle {
    fn width(&self) -> bool {
        self.width > 0
    }
}

fn main() {
    let rect1 = Rectangle {
        width: 30,
        height: 50,
    };

    if rect1.width() {
        println!("The rectangle has a nonzero width; it is {}", rect1.width);
    }
}`,
};

export const HOLD_CALL: Snippet = {
  label: 'Listing 5-14  src/main.rs',
  file: 'listings/ch05-using-structs-to-structure-related-data/listing-05-14/src/main.rs',
  start: 15,
  code: `    println!("Can rect1 hold rect2? {}", rect1.can_hold(&rect2));
    println!("Can rect1 hold rect3? {}", rect1.can_hold(&rect3));`,
};

export const CAN_HOLD: Snippet = {
  label: 'Listing 5-15  src/main.rs',
  file: 'listings/ch05-using-structs-to-structure-related-data/listing-05-15/src/main.rs',
  start: 8,
  code: `impl Rectangle {
    fn area(&self) -> u32 {
        self.width * self.height
    }

    fn can_hold(&self, other: &Rectangle) -> bool {
        self.width > other.width && self.height > other.height
    }
}`,
};

export const SQUARE: Snippet = {
  label: 'src/main.rs（関連関数 square）',
  file: 'listings/ch05-using-structs-to-structure-related-data/no-listing-03-associated-functions/src/main.rs',
  start: 8,
  code: `impl Rectangle {
    fn square(size: u32) -> Self {
        Self {
            width: size,
            height: size,
        }
    }
}`,
};

export const SQ_CALL: Snippet = {
  label: 'src/main.rs（呼び出し）',
  file: 'listings/ch05-using-structs-to-structure-related-data/no-listing-03-associated-functions/src/main.rs',
  start: 19,
  code: `    let sq = Rectangle::square(3);`,
};

export const MULTI: Snippet = {
  label: 'Listing 5-16',
  file: 'listings/ch05-using-structs-to-structure-related-data/listing-05-16/src/main.rs',
  start: 8,
  code: `impl Rectangle {
    fn area(&self) -> u32 {
        self.width * self.height
    }
}

impl Rectangle {
    fn can_hold(&self, other: &Rectangle) -> bool {
        self.width > other.width && self.height > other.height
    }
}`,
};
