/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep74/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const MIXUP: Snippet = {
  label: '手元で試した  src/main.rs（Meters を渡す）',
  repo: 'recorded',
  file: 'ep74/mixupmain.rs',
  start: 1,
  code: `struct Millimeters(u32);
struct Meters(u32);

fn print_mm(mm: Millimeters) {
    println!("{} mm", mm.0);
}

fn main() {
    print_mm(Meters(2));
}`,
};

export const KM1: Snippet = {
  label: 'src/main.rs（本文の例）',
  file: 'listings/ch20-advanced-features/no-listing-04-kilometers-alias/src/main.rs',
  start: 4,
  code: `    type Kilometers = i32;`,
};

export const KM2: Snippet = {
  label: 'src/main.rs（本文の例）',
  file: 'listings/ch20-advanced-features/no-listing-04-kilometers-alias/src/main.rs',
  start: 7,
  code: `    let x: i32 = 5;
    let y: Kilometers = 5;

    println!("x + y = {}", x + y);`,
};

export const LONG: Snippet = {
  label: '本文の例（長い型）',
  file: 'src/ch20-03-advanced-types.md',
  start: 74,
  code: `Box<dyn Fn() + Send + 'static>`,
};

export const L2025: Snippet = {
  label: 'Listing 20-25（一部）',
  file: 'listings/ch20-advanced-features/listing-20-25/src/main.rs',
  start: 3,
  code: `    let f: Box<dyn Fn() + Send + 'static> = Box::new(|| println!("hi"));

    fn takes_long_type(f: Box<dyn Fn() + Send + 'static>) {
        // --snip--
    }`,
};

export const L2026: Snippet = {
  label: 'Listing 20-26（一部）',
  file: 'listings/ch20-advanced-features/listing-20-26/src/main.rs',
  start: 3,
  code: `    type Thunk = Box<dyn Fn() + Send + 'static>;

    let f: Thunk = Box::new(|| println!("hi"));

    fn takes_long_type(f: Thunk) {
        // --snip--
    }`,
};

export const WRITE: Snippet = {
  label: '本文の例（std::io の Write）',
  file: 'listings/ch20-advanced-features/no-listing-05-write-trait/src/lib.rs',
  start: 4,
  code: `pub trait Write {
    fn write(&mut self, buf: &[u8]) -> Result<usize, Error>;
    fn flush(&mut self) -> Result<(), Error>;

    fn write_all(&mut self, buf: &[u8]) -> Result<(), Error>;
    fn write_fmt(&mut self, fmt: fmt::Arguments) -> Result<(), Error>;
}`,
};

export const RALIAS: Snippet = {
  label: '本文の例（std::io の別名）',
  file: 'listings/ch20-advanced-features/no-listing-06-result-alias/src/lib.rs',
  start: 4,
  code: `type Result<T> = std::result::Result<T, std::io::Error>;`,
};

export const WRITE2: Snippet = {
  label: '本文の例（別名を使った Write）',
  file: 'listings/ch20-advanced-features/no-listing-06-result-alias/src/lib.rs',
  start: 8,
  code: `pub trait Write {
    fn write(&mut self, buf: &[u8]) -> Result<usize>;
    fn flush(&mut self) -> Result<()>;

    fn write_all(&mut self, buf: &[u8]) -> Result<()>;
    fn write_fmt(&mut self, fmt: fmt::Arguments) -> Result<()>;
}`,
};

export const BAR: Snippet = {
  label: '本文の例（一部）',
  file: 'listings/ch20-advanced-features/no-listing-07-never-type/src/lib.rs',
  start: 2,
  code: `fn bar() -> ! {
    // --snip--`,
};

export const ARMS: Snippet = {
  label: 'src/main.rs（本文の例）',
  file: 'listings/ch20-advanced-features/no-listing-08-match-arms-different-types/src/main.rs',
  start: 4,
  code: `    let guess = match guess.trim().parse() {
        Ok(_) => 5,
        Err(_) => "hello",
    };`,
};

export const L2027: Snippet = {
  label: 'Listing 20-27',
  file: 'listings/ch02-guessing-game-tutorial/listing-02-05/src/main.rs',
  start: 26,
  code: `        let guess: u32 = match guess.trim().parse() {
            Ok(num) => num,
            Err(_) => continue,
        };`,
};

export const SKIP: Snippet = {
  label: '手元で試した  src/main.rs（3 つの文字列で）',
  repo: 'recorded',
  file: 'ep74/skipmain.rs',
  start: 1,
  code: `fn main() {
    for guess in ["3", "abc", "7"] {
        let guess: u32 = match guess.trim().parse() {
            Ok(num) => num,
            Err(_) => continue,
        };

        println!("You guessed: {guess}");
    }
}`,
};

export const UNWRAP: Snippet = {
  label: '本文の例（unwrap の定義）',
  file: 'listings/ch20-advanced-features/no-listing-09-unwrap-definition/src/lib.rs',
  start: 9,
  code: `impl<T> Option<T> {
    pub fn unwrap(self) -> T {
        match self {
            Some(val) => val,
            None => panic!("called \`Option::unwrap()\` on a \`None\` value"),
        }
    }
}`,
};

export const LOOP: Snippet = {
  label: '本文の例',
  file: 'listings/ch20-advanced-features/no-listing-10-loop-returns-never/src/main.rs',
  start: 3,
  code: `    print!("forever ");

    loop {
        print!("and ever ");
    }`,
};

export const NOSTR: Snippet = {
  label: 'src/main.rs（本文の例）',
  file: 'listings/ch20-advanced-features/no-listing-11-cant-create-str/src/main.rs',
  start: 3,
  code: `    let s1: str = "Hello there!";
    let s2: str = "How's it going?";`,
};

export const SIZE: Snippet = {
  label: '手元で試した  src/main.rs（大きさを測る）',
  repo: 'recorded',
  file: 'ep74/sizemain.rs',
  start: 1,
  code: `fn main() {
    println!("usize: {}", size_of::<usize>());
    println!("&u8:   {}", size_of::<&u8>());
    println!("&str:  {}", size_of::<&str>());
}`,
};

export const GEN12: Snippet = {
  label: '本文の例（書いたもの）',
  file: 'listings/ch20-advanced-features/no-listing-12-generic-fn-definition/src/lib.rs',
  start: 1,
  code: `fn generic<T>(t: T) {
    // --snip--
}`,
};

export const GEN13: Snippet = {
  label: '本文の例（扱われ方）',
  file: 'listings/ch20-advanced-features/no-listing-13-generic-implicit-sized-bound/src/lib.rs',
  start: 1,
  code: `fn generic<T: Sized>(t: T) {
    // --snip--
}`,
};

export const GEN14: Snippet = {
  label: '本文の例（?Sized）',
  file: 'listings/ch20-advanced-features/no-listing-14-generic-maybe-sized/src/lib.rs',
  start: 1,
  code: `fn generic<T: ?Sized>(t: &T) {
    // --snip--
}`,
};

export const SIZED: Snippet = {
  label: '手元で試した  src/main.rs（str を渡す）',
  repo: 'recorded',
  file: 'ep74/sizedmain.rs',
  start: 1,
  code: `fn generic<T>(t: &T) {
    println!("{}", size_of_val(t));
}

fn main() {
    generic("Hello there!");
}`,
};

export const MAYBE: Snippet = {
  label: '手元で試した  src/main.rs（?Sized にした）',
  repo: 'recorded',
  file: 'ep74/maybemain.rs',
  start: 1,
  code: `fn generic<T: ?Sized>(t: &T) {
    println!("{}", size_of_val(t));
}

fn main() {
    generic("Hello there!");
}`,
};
