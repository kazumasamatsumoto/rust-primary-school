/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep12/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const DEF: Snippet = {
  label: 'Listing 5-1  src/main.rs',
  file: 'listings/ch05-using-structs-to-structure-related-data/listing-05-01/src/main.rs',
  start: 2,
  code: `struct User {
    active: bool,
    username: String,
    email: String,
    sign_in_count: u64,
}`,
};

export const INSTANCE: Snippet = {
  label: 'Listing 5-2  src/main.rs',
  file: 'listings/ch05-using-structs-to-structure-related-data/listing-05-02/src/main.rs',
  start: 9,
  code: `fn main() {
    let user1 = User {
        active: true,
        username: String::from("someusername123"),
        email: String::from("someone@example.com"),
        sign_in_count: 1,
    };
}`,
};

export const MUT: Snippet = {
  label: 'Listing 5-3  src/main.rs',
  file: 'listings/ch05-using-structs-to-structure-related-data/listing-05-03/src/main.rs',
  start: 9,
  code: `fn main() {
    let mut user1 = User {
        active: true,
        username: String::from("someusername123"),
        email: String::from("someone@example.com"),
        sign_in_count: 1,
    };

    user1.email = String::from("anotheremail@example.com");
}`,
};

export const BUILD: Snippet = {
  label: 'Listing 5-4  build_user',
  file: 'listings/ch05-using-structs-to-structure-related-data/listing-05-04/src/main.rs',
  start: 9,
  code: `fn build_user(email: String, username: String) -> User {
    User {
        active: true,
        username: username,
        email: email,
        sign_in_count: 1,
    }
}`,
};

export const SHORT: Snippet = {
  label: 'Listing 5-5  省略記法',
  file: 'listings/ch05-using-structs-to-structure-related-data/listing-05-05/src/main.rs',
  start: 9,
  code: `fn build_user(email: String, username: String) -> User {
    User {
        active: true,
        username,
        email,
        sign_in_count: 1,
    }
}`,
};

export const REGULAR: Snippet = {
  label: 'Listing 5-6  普通に書く',
  file: 'listings/ch05-using-structs-to-structure-related-data/listing-05-06/src/main.rs',
  start: 21,
  code: `    let user2 = User {
        active: user1.active,
        username: user1.username,
        email: String::from("another@example.com"),
        sign_in_count: user1.sign_in_count,
    };`,
};

export const UPDATE: Snippet = {
  label: 'Listing 5-7  更新記法',
  file: 'listings/ch05-using-structs-to-structure-related-data/listing-05-07/src/main.rs',
  start: 21,
  code: `    let user2 = User {
        email: String::from("another@example.com"),
        ..user1
    };`,
};

export const TUPLE: Snippet = {
  label: 'src/main.rs（タプル構造体）',
  file: 'listings/ch05-using-structs-to-structure-related-data/no-listing-01-tuple-structs/src/main.rs',
  start: 1,
  code: `struct Color(i32, i32, i32);
struct Point(i32, i32, i32);

fn main() {
    let black = Color(0, 0, 0);
    let origin = Point(0, 0, 0);
}`,
};

export const UNIT: Snippet = {
  label: 'src/main.rs（ユニット様構造体）',
  file: 'listings/ch05-using-structs-to-structure-related-data/no-listing-04-unit-like-structs/src/main.rs',
  start: 1,
  code: `struct AlwaysEqual;

fn main() {
    let subject = AlwaysEqual;
}`,
};

export const REF: Snippet = {
  label: 'src/main.rs（コンパイルできない）',
  file: 'listings/ch05-using-structs-to-structure-related-data/no-listing-02-reference-in-struct/src/main.rs',
  start: 1,
  code: `struct User {
    active: bool,
    username: &str,
    email: &str,
    sign_in_count: u64,
}`,
};
