/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep08/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const IF_TRUE: Snippet = {
  label: 'src/main.rs',
  file: 'listings/ch03-common-programming-concepts/no-listing-26-if-true/src/main.rs',
  start: 1,
  code: `fn main() {
    let number = 3;

    if number < 5 {
        println!("condition was true");
    } else {
        println!("condition was false");
    }
}`,
};

export const IF_3: Snippet = {
  label: 'number は 3',
  file: 'listings/ch03-common-programming-concepts/no-listing-26-if-true/src/main.rs',
  start: 2,
  code: `    let number = 3;`,
};

export const IF_FALSE: Snippet = {
  label: 'number を 7 に変える',
  file: 'listings/ch03-common-programming-concepts/no-listing-27-if-false/src/main.rs',
  start: 3,
  code: `    let number = 7;`,
};

export const BOOL: Snippet = {
  label: 'src/main.rs（コンパイルできない）',
  file: 'listings/ch03-common-programming-concepts/no-listing-28-if-condition-must-be-bool/src/main.rs',
  start: 1,
  code: `fn main() {
    let number = 3;

    if number {
        println!("number was three");
    }
}`,
};

export const NOT_ZERO: Snippet = {
  label: 'src/main.rs',
  file: 'listings/ch03-common-programming-concepts/no-listing-29-if-not-equal-0/src/main.rs',
  start: 1,
  code: `fn main() {
    let number = 3;

    if number != 0 {
        println!("number was something other than zero");
    }
}`,
};

export const ELSE_IF: Snippet = {
  label: 'src/main.rs',
  file: 'listings/ch03-common-programming-concepts/no-listing-30-else-if/src/main.rs',
  start: 1,
  code: `fn main() {
    let number = 6;

    if number % 4 == 0 {
        println!("number is divisible by 4");
    } else if number % 3 == 0 {
        println!("number is divisible by 3");
    } else if number % 2 == 0 {
        println!("number is divisible by 2");
    } else {
        println!("number is not divisible by 4, 3, or 2");
    }
}`,
};

export const LET_IF: Snippet = {
  label: 'Listing 3-2  src/main.rs',
  file: 'listings/ch03-common-programming-concepts/listing-03-02/src/main.rs',
  start: 1,
  code: `fn main() {
    let condition = true;
    let number = if condition { 5 } else { 6 };

    println!("The value of number is: {number}");
}`,
};

export const ARMS: Snippet = {
  label: 'src/main.rs（コンパイルできない）',
  file: 'listings/ch03-common-programming-concepts/no-listing-31-arms-must-return-same-type/src/main.rs',
  start: 1,
  code: `fn main() {
    let condition = true;

    let number = if condition { 5 } else { "six" };

    println!("The value of number is: {number}");
}`,
};

export const LOOP: Snippet = {
  label: 'src/main.rs',
  file: 'listings/ch03-common-programming-concepts/no-listing-32-loop/src/main.rs',
  start: 1,
  code: `fn main() {
    loop {
        println!("again!");
    }
}`,
};

export const BREAK: Snippet = {
  label: 'src/main.rs',
  file: 'listings/ch03-common-programming-concepts/no-listing-33-return-value-from-loop/src/main.rs',
  start: 1,
  code: `fn main() {
    let mut counter = 0;

    let result = loop {
        counter += 1;

        if counter == 10 {
            break counter * 2;
        }
    };

    println!("The result is {result}");
}`,
};

export const LABELS: Snippet = {
  label: 'src/main.rs',
  file: 'listings/ch03-common-programming-concepts/no-listing-32-5-loop-labels/src/main.rs',
  start: 1,
  code: `fn main() {
    let mut count = 0;
    'counting_up: loop {
        println!("count = {count}");
        let mut remaining = 10;

        loop {
            println!("remaining = {remaining}");
            if remaining == 9 {
                break;
            }
            if count == 2 {
                break 'counting_up;
            }
            remaining -= 1;
        }

        count += 1;
    }
    println!("End count = {count}");
}`,
};

export const WHILE: Snippet = {
  label: 'Listing 3-3  src/main.rs',
  file: 'listings/ch03-common-programming-concepts/listing-03-03/src/main.rs',
  start: 1,
  code: `fn main() {
    let mut number = 3;

    while number != 0 {
        println!("{number}!");

        number -= 1;
    }

    println!("LIFTOFF!!!");
}`,
};

export const WHILE_ARRAY: Snippet = {
  label: 'Listing 3-4  src/main.rs',
  file: 'listings/ch03-common-programming-concepts/listing-03-04/src/main.rs',
  start: 1,
  code: `fn main() {
    let a = [10, 20, 30, 40, 50];
    let mut index = 0;

    while index < 5 {
        println!("the value is: {}", a[index]);

        index += 1;
    }
}`,
};

export const FOR: Snippet = {
  label: 'Listing 3-5  src/main.rs',
  file: 'listings/ch03-common-programming-concepts/listing-03-05/src/main.rs',
  start: 1,
  code: `fn main() {
    let a = [10, 20, 30, 40, 50];

    for element in a {
        println!("the value is: {element}");
    }
}`,
};

export const FOR_RANGE: Snippet = {
  label: 'src/main.rs',
  file: 'listings/ch03-common-programming-concepts/no-listing-34-for-range/src/main.rs',
  start: 1,
  code: `fn main() {
    for number in (1..4).rev() {
        println!("{number}!");
    }
    println!("LIFTOFF!!!");
}`,
};
