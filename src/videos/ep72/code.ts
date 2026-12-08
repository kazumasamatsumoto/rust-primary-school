/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep72/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const L2001: Snippet = {
  label: 'Listing 20-1',
  file: 'listings/ch20-advanced-features/listing-20-01/src/main.rs',
  start: 3,
  code: `    let mut num = 5;

    let r1 = &raw const num;
    let r2 = &raw mut num;`,
};

export const L2002: Snippet = {
  label: 'Listing 20-2',
  file: 'listings/ch20-advanced-features/listing-20-02/src/main.rs',
  start: 3,
  code: `    let address = 0x012345usize;
    let r = address as *const i32;`,
};

export const DEREFOUT: Snippet = {
  label: '手元で試した  src/main.rs（unsafe の外で *r1）',
  repo: 'recorded',
  file: 'ep72/derefoutmain.rs',
  start: 1,
  code: `fn main() {
    let num = 5;

    let r1 = &raw const num;

    println!("r1 is: {}", *r1);
}`,
};

export const L2003: Snippet = {
  label: 'Listing 20-3',
  file: 'listings/ch20-advanced-features/listing-20-03/src/main.rs',
  start: 3,
  code: `    let mut num = 5;

    let r1 = &raw const num;
    let r2 = &raw mut num;

    unsafe {
        println!("r1 is: {}", *r1);
        println!("r2 is: {}", *r2);
    }`,
};

export const MISSING: Snippet = {
  label: 'src/main.rs（本文の例・unsafe ブロックなし）',
  file: 'listings/ch20-advanced-features/output-only-01-missing-unsafe/src/main.rs',
  start: 3,
  code: `    unsafe fn dangerous() {}

    dangerous();`,
};

export const UNSAFEFN: Snippet = {
  label: 'src/main.rs（本文の例）',
  file: 'listings/ch20-advanced-features/no-listing-01-unsafe-fn/src/main.rs',
  start: 3,
  code: `    unsafe fn dangerous() {}

    unsafe {
        dangerous();
    }`,
};

export const L2004: Snippet = {
  label: 'Listing 20-4',
  file: 'listings/ch20-advanced-features/listing-20-04/src/main.rs',
  start: 3,
  code: `    let mut v = vec![1, 2, 3, 4, 5, 6];

    let r = &mut v[..];

    let (a, b) = r.split_at_mut(3);

    assert_eq!(a, &mut [1, 2, 3]);
    assert_eq!(b, &mut [4, 5, 6]);`,
};

export const L2005: Snippet = {
  label: 'Listing 20-5',
  file: 'listings/ch20-advanced-features/listing-20-05/src/main.rs',
  start: 2,
  code: `fn split_at_mut(values: &mut [i32], mid: usize) -> (&mut [i32], &mut [i32]) {
    let len = values.len();

    assert!(mid <= len);

    (&mut values[..mid], &mut values[mid..])
}`,
};

export const L2006: Snippet = {
  label: 'Listing 20-6',
  file: 'listings/ch20-advanced-features/listing-20-06/src/main.rs',
  start: 2,
  code: `use std::slice;

fn split_at_mut(values: &mut [i32], mid: usize) -> (&mut [i32], &mut [i32]) {
    let len = values.len();
    let ptr = values.as_mut_ptr();

    assert!(mid <= len);

    unsafe {
        (
            slice::from_raw_parts_mut(ptr, mid),
            slice::from_raw_parts_mut(ptr.add(mid), len - mid),
        )
    }
}`,
};

export const L2007: Snippet = {
  label: 'Listing 20-7',
  file: 'listings/ch20-advanced-features/listing-20-07/src/main.rs',
  start: 3,
  code: `    use std::slice;

    let address = 0x01234usize;
    let r = address as *mut i32;

    let values: &[i32] = unsafe { slice::from_raw_parts_mut(r, 10000) };`,
};

export const L2008: Snippet = {
  label: 'Listing 20-8',
  file: 'listings/ch20-advanced-features/listing-20-08/src/main.rs',
  start: 1,
  code: `unsafe extern "C" {
    fn abs(input: i32) -> i32;
}

fn main() {
    unsafe {
        println!("Absolute value of -3 according to C: {}", abs(-3));
    }
}`,
};

export const L2009: Snippet = {
  label: 'Listing 20-9',
  file: 'listings/ch20-advanced-features/listing-20-09/src/main.rs',
  start: 1,
  code: `unsafe extern "C" {
    safe fn abs(input: i32) -> i32;
}

fn main() {
    println!("Absolute value of -3 according to C: {}", abs(-3));
}`,
};

export const NOMANGLE: Snippet = {
  label: '本文の例（C から呼ぶ Rust の関数）',
  file: 'src/ch20-01-unsafe-rust.md',
  start: 379,
  code: `#[unsafe(no_mangle)]
pub extern "C" fn call_from_c() {
    println!("Just called a Rust function from C!");
}`,
};

export const L2010: Snippet = {
  label: 'Listing 20-10',
  file: 'listings/ch20-advanced-features/listing-20-10/src/main.rs',
  start: 1,
  code: `static HELLO_WORLD: &str = "Hello, world!";

fn main() {
    println!("value is: {HELLO_WORLD}");
}`,
};

export const L2011: Snippet = {
  label: 'Listing 20-11',
  file: 'listings/ch20-advanced-features/listing-20-11/src/main.rs',
  start: 1,
  code: `static mut COUNTER: u32 = 0;

/// SAFETY: Calling this from more than a single thread at a time is undefined
/// behavior, so you *must* guarantee you only call it from a single thread at
/// a time.
unsafe fn add_to_count(inc: u32) {
    unsafe {
        COUNTER += inc;
    }
}

fn main() {
    unsafe {
        // SAFETY: This is only called from a single thread in \`main\`.
        add_to_count(3);
        println!("COUNTER: {}", *(&raw const COUNTER));
    }
}`,
};

export const STATICREF: Snippet = {
  label: '手元で試した  src/main.rs（&raw const を外す）',
  repo: 'recorded',
  file: 'ep72/staticrefmain.rs',
  start: 12,
  code: `fn main() {
    unsafe {
        // SAFETY: This is only called from a single thread in \`main\`.
        add_to_count(3);
        println!("COUNTER: {}", COUNTER);
    }
}`,
};

export const L2012: Snippet = {
  label: 'Listing 20-12',
  file: 'listings/ch20-advanced-features/listing-20-12/src/main.rs',
  start: 2,
  code: `unsafe trait Foo {
    // methods go here
}

unsafe impl Foo for i32 {
    // method implementations go here
}`,
};
