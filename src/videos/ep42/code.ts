/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep42/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const L1310: Snippet = {
  label: 'Listing 13-10  src/main.rs（一部）',
  file: 'listings/ch13-functional-features/listing-13-10/src/main.rs',
  start: 3,
  code: `    let v1 = vec![1, 2, 3];

    let v1_iter = v1.iter();`,
};

export const L1311: Snippet = {
  label: 'Listing 13-11  src/main.rs（一部）',
  file: 'listings/ch13-functional-features/listing-13-11/src/main.rs',
  start: 3,
  code: `    let v1 = vec![1, 2, 3];

    let v1_iter = v1.iter();

    for val in v1_iter {
        println!("Got: {val}");
    }`,
};

export const TRAIT: Snippet = {
  label: '標準ライブラリの Iterator トレイト',
  file: 'src/ch13-02-iterators.md',
  start: 58,
  code: `pub trait Iterator {
    type Item;

    fn next(&mut self) -> Option<Self::Item>;

    // methods with default implementations elided
}`,
};

export const L1312: Snippet = {
  label: 'Listing 13-12  src/lib.rs（一部）',
  file: 'listings/ch13-functional-features/listing-13-12/src/lib.rs',
  start: 4,
  code: `    #[test]
    fn iterator_demonstration() {
        let v1 = vec![1, 2, 3];

        let mut v1_iter = v1.iter();

        assert_eq!(v1_iter.next(), Some(&1));
        assert_eq!(v1_iter.next(), Some(&2));
        assert_eq!(v1_iter.next(), Some(&3));
        assert_eq!(v1_iter.next(), None);
    }`,
};

export const L1313: Snippet = {
  label: 'Listing 13-13  src/lib.rs（一部）',
  file: 'listings/ch13-functional-features/listing-13-13/src/lib.rs',
  start: 4,
  code: `    #[test]
    fn iterator_sum() {
        let v1 = vec![1, 2, 3];

        let v1_iter = v1.iter();

        let total: i32 = v1_iter.sum();

        assert_eq!(total, 6);
    }`,
};

export const L1314: Snippet = {
  label: 'Listing 13-14  src/main.rs（一部）',
  file: 'listings/ch13-functional-features/listing-13-14/src/main.rs',
  start: 3,
  code: `    let v1: Vec<i32> = vec![1, 2, 3];

    v1.iter().map(|x| x + 1);`,
};

export const L1315: Snippet = {
  label: 'Listing 13-15  src/main.rs（一部）',
  file: 'listings/ch13-functional-features/listing-13-15/src/main.rs',
  start: 3,
  code: `    let v1: Vec<i32> = vec![1, 2, 3];

    let v2: Vec<_> = v1.iter().map(|x| x + 1).collect();

    assert_eq!(v2, vec![2, 3, 4]);`,
};

export const L1316: Snippet = {
  label: 'Listing 13-16  src/lib.rs（前半）',
  file: 'listings/ch13-functional-features/listing-13-16/src/lib.rs',
  start: 1,
  code: `#[derive(PartialEq, Debug)]
struct Shoe {
    size: u32,
    style: String,
}

fn shoes_in_size(shoes: Vec<Shoe>, shoe_size: u32) -> Vec<Shoe> {
    shoes.into_iter().filter(|s| s.size == shoe_size).collect()
}`,
};

export const L1316T: Snippet = {
  label: 'Listing 13-16  src/lib.rs（テスト）',
  file: 'listings/ch13-functional-features/listing-13-16/src/lib.rs',
  start: 15,
  code: `    #[test]
    fn filters_by_size() {
        let shoes = vec![
            Shoe {
                size: 10,
                style: String::from("sneaker"),
            },
            Shoe {
                size: 13,
                style: String::from("sandal"),
            },
            Shoe {
                size: 10,
                style: String::from("boot"),
            },
        ];

        let in_my_size = shoes_in_size(shoes, 10);

        assert_eq!(
            in_my_size,
            vec![
                Shoe {
                    size: 10,
                    style: String::from("sneaker")
                },
                Shoe {
                    size: 10,
                    style: String::from("boot")
                },
            ]
        );
    }`,
};
