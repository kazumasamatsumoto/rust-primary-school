/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep15/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const DEF: Snippet = {
  label: 'src/main.rs（IpAddrKind）',
  file: 'listings/ch06-enums-and-pattern-matching/no-listing-01-defining-enums/src/main.rs',
  start: 2,
  code: `enum IpAddrKind {
    V4,
    V6,
}`,
};

export const INSTANCE: Snippet = {
  label: 'src/main.rs（値を作る）',
  file: 'listings/ch06-enums-and-pattern-matching/no-listing-01-defining-enums/src/main.rs',
  start: 10,
  code: `    let four = IpAddrKind::V4;
    let six = IpAddrKind::V6;`,
};

export const ROUTE_FN: Snippet = {
  label: 'src/main.rs（関数）',
  file: 'listings/ch06-enums-and-pattern-matching/no-listing-01-defining-enums/src/main.rs',
  start: 21,
  code: `fn route(ip_kind: IpAddrKind) {}`,
};

export const ROUTE_CALL: Snippet = {
  label: 'src/main.rs（呼び出し）',
  file: 'listings/ch06-enums-and-pattern-matching/no-listing-01-defining-enums/src/main.rs',
  start: 15,
  code: `    route(IpAddrKind::V4);
    route(IpAddrKind::V6);`,
};

export const STRUCT_WAY: Snippet = {
  label: 'Listing 6-1  src/main.rs',
  file: 'listings/ch06-enums-and-pattern-matching/listing-06-01/src/main.rs',
  start: 3,
  code: `    enum IpAddrKind {
        V4,
        V6,
    }

    struct IpAddr {
        kind: IpAddrKind,
        address: String,
    }

    let home = IpAddr {
        kind: IpAddrKind::V4,
        address: String::from("127.0.0.1"),
    };

    let loopback = IpAddr {
        kind: IpAddrKind::V6,
        address: String::from("::1"),
    };`,
};

export const ENUM_DATA: Snippet = {
  label: 'src/main.rs（データを持つ enum）',
  file: 'listings/ch06-enums-and-pattern-matching/no-listing-02-enum-with-data/src/main.rs',
  start: 3,
  code: `    enum IpAddr {
        V4(String),
        V6(String),
    }

    let home = IpAddr::V4(String::from("127.0.0.1"));

    let loopback = IpAddr::V6(String::from("::1"));`,
};

export const DIFF_DATA: Snippet = {
  label: 'src/main.rs（形の違うデータ）',
  file: 'listings/ch06-enums-and-pattern-matching/no-listing-03-variants-with-different-data/src/main.rs',
  start: 3,
  code: `    enum IpAddr {
        V4(u8, u8, u8, u8),
        V6(String),
    }

    let home = IpAddr::V4(127, 0, 0, 1);

    let loopback = IpAddr::V6(String::from("::1"));`,
};

export const STD_IPADDR: Snippet = {
  label: '標準ライブラリの IpAddr（本文より）',
  file: 'src/ch06-01-defining-an-enum.md',
  start: 117,
  code: `struct Ipv4Addr {
    // --snip--
}

struct Ipv6Addr {
    // --snip--
}

enum IpAddr {
    V4(Ipv4Addr),
    V6(Ipv6Addr),
}`,
};

export const MESSAGE: Snippet = {
  label: 'Listing 6-2  src/main.rs',
  file: 'listings/ch06-enums-and-pattern-matching/listing-06-02/src/main.rs',
  start: 2,
  code: `enum Message {
    Quit,
    Move { x: i32, y: i32 },
    Write(String),
    ChangeColor(i32, i32, i32),
}`,
};

export const STRUCTS: Snippet = {
  label: 'src/main.rs（構造体で書くと）',
  file: 'listings/ch06-enums-and-pattern-matching/no-listing-04-structs-similar-to-message-enum/src/main.rs',
  start: 2,
  code: `struct QuitMessage; // unit struct
struct MoveMessage {
    x: i32,
    y: i32,
}
struct WriteMessage(String); // tuple struct
struct ChangeColorMessage(i32, i32, i32); // tuple struct`,
};

export const CALL: Snippet = {
  label: 'src/main.rs（enum のメソッド）',
  file: 'listings/ch06-enums-and-pattern-matching/no-listing-05-methods-on-enums/src/main.rs',
  start: 10,
  code: `    impl Message {
        fn call(&self) {
            // method body would be defined here
        }
    }

    let m = Message::Write(String::from("hello"));
    m.call();`,
};

export const OPTION_DEF: Snippet = {
  label: '標準ライブラリの Option（本文より）',
  file: 'src/ch06-01-defining-an-enum.md',
  start: 238,
  code: `enum Option<T> {
    None,
    Some(T),
}`,
};

export const OPTION_EX: Snippet = {
  label: 'src/main.rs（Option の例）',
  file: 'listings/ch06-enums-and-pattern-matching/no-listing-06-option-examples/src/main.rs',
  start: 3,
  code: `    let some_number = Some(5);
    let some_char = Some('e');

    let absent_number: Option<i32> = None;`,
};

export const CANT_ADD: Snippet = {
  label: 'src/main.rs（コンパイルできない）',
  file: 'listings/ch06-enums-and-pattern-matching/no-listing-07-cant-use-option-directly/src/main.rs',
  start: 3,
  code: `    let x: i8 = 5;
    let y: Option<i8> = Some(5);

    let sum = x + y;`,
};
