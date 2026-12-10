/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep76/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const L2037: Snippet = {
  label: 'src/main.rs（Listing 20-37）',
  file: 'listings/ch20-advanced-features/listing-20-37/src/main.rs',
  start: 1,
  code: `use hello_macro::HelloMacro;
use hello_macro_derive::HelloMacro;

#[derive(HelloMacro)]
struct Pancakes;

fn main() {
    Pancakes::hello_macro();
}`,
};

export const ORDER: Snippet = {
  label: '手元で試した  src/main.rs（定義より前で呼ぶ）',
  repo: 'recorded',
  file: 'ep76/ordermain.rs',
  start: 1,
  code: `fn main() {
    say_hello!();
}

macro_rules! say_hello {
    () => {
        println!("hello");
    };
}`,
};

export const VECUSE: Snippet = {
  label: '本文の例',
  file: 'src/ch20-05-macros.md',
  start: 73,
  code: `let v: Vec<u32> = vec![1, 2, 3];`,
};

export const L2035: Snippet = {
  label: 'src/lib.rs（Listing 20-35）',
  file: 'listings/ch20-advanced-features/listing-20-35/src/lib.rs',
  start: 1,
  code: `#[macro_export]
macro_rules! vec {
    ( $( $x:expr ),* ) => {
        {
            let mut temp_vec = Vec::new();
            $(
                temp_vec.push($x);
            )*
            temp_vec
        }
    };
}`,
};

export const PAT: Snippet = {
  label: 'Listing 20-35（一部）',
  file: 'listings/ch20-advanced-features/listing-20-35/src/lib.rs',
  start: 3,
  code: `    ( $( $x:expr ),* ) => {`,
};

export const EXPANDED: Snippet = {
  label: '本文の例（vec![1, 2, 3] を展開したコード）',
  file: 'src/ch20-05-macros.md',
  start: 140,
  code: `{
    let mut temp_vec = Vec::new();
    temp_vec.push(1);
    temp_vec.push(2);
    temp_vec.push(3);
    temp_vec
}`,
};

export const VECRUN: Snippet = {
  label: '手元で試した  src/main.rs',
  repo: 'recorded',
  file: 'ep76/vecrunmain.rs',
  start: 1,
  code: `fn main() {
    let v: Vec<u32> = macros_example::vec![1, 2, 3];
    let s = macros_example::vec!["a", "b", "c", "d", "e"];
    println!("{v:?}");
    println!("{s:?}");
}`,
};

export const SEMI: Snippet = {
  label: '手元で試した  src/main.rs',
  repo: 'recorded',
  file: 'ep76/semimain.rs',
  start: 1,
  code: `fn main() {
    let v: Vec<u32> = macros_example::vec![0; 3];
    println!("{v:?}");
}`,
};

export const L2036: Snippet = {
  label: 'src/lib.rs（Listing 20-36）',
  file: 'src/ch20-05-macros.md',
  start: 174,
  code: `use proc_macro::TokenStream;

#[some_attribute]
pub fn some_name(input: TokenStream) -> TokenStream {
}`,
};

export const L2038: Snippet = {
  label: 'src/lib.rs（Listing 20-38）',
  file: 'listings/ch20-advanced-features/listing-20-38/hello_macro/src/lib.rs',
  start: 1,
  code: `pub trait HelloMacro {
    fn hello_macro();
}`,
};

export const L2039: Snippet = {
  label: 'src/main.rs（Listing 20-39）',
  file: 'listings/ch20-advanced-features/listing-20-39/pancakes/src/main.rs',
  start: 1,
  code: `use hello_macro::HelloMacro;

struct Pancakes;

impl HelloMacro for Pancakes {
    fn hello_macro() {
        println!("Hello, Macro! My name is Pancakes!");
    }
}

fn main() {
    Pancakes::hello_macro();
}`,
};

export const TOML: Snippet = {
  label: 'hello_macro_derive/Cargo.toml',
  file: 'listings/ch20-advanced-features/listing-20-40/hello_macro/hello_macro_derive/Cargo.toml',
  start: 6,
  code: `[lib]
proc-macro = true

[dependencies]
syn = "2.0"
quote = "1.0"`,
};

export const L2040: Snippet = {
  label: 'hello_macro_derive/src/lib.rs（Listing 20-40）',
  file: 'listings/ch20-advanced-features/listing-20-40/hello_macro/hello_macro_derive/src/lib.rs',
  start: 1,
  code: `use proc_macro::TokenStream;
use quote::quote;

#[proc_macro_derive(HelloMacro)]
pub fn hello_macro_derive(input: TokenStream) -> TokenStream {
    // Construct a representation of Rust code as a syntax tree
    // that we can manipulate.
    let ast = syn::parse(input).unwrap();

    // Build the trait implementation.
    impl_hello_macro(&ast)
}`,
};

export const L2042: Snippet = {
  label: 'hello_macro_derive/src/lib.rs（Listing 20-42）',
  file: 'listings/ch20-advanced-features/listing-20-42/hello_macro/hello_macro_derive/src/lib.rs',
  start: 15,
  code: `fn impl_hello_macro(ast: &syn::DeriveInput) -> TokenStream {
    let name = &ast.ident;
    let generated = quote! {
        impl HelloMacro for #name {
            fn hello_macro() {
                println!("Hello, Macro! My name is {}!", stringify!(#name));
            }
        }
    };
    generated.into()
}`,
};

export const STRFY: Snippet = {
  label: '手元で試した  src/main.rs',
  repo: 'recorded',
  file: 'ep76/strfymain.rs',
  start: 1,
  code: `fn main() {
    println!("{}", stringify!(1 + 2));
    println!("{}", format!("{}", 1 + 2));
}`,
};

export const PANTOML: Snippet = {
  label: 'pancakes/Cargo.toml',
  file: 'listings/ch20-advanced-features/no-listing-21-pancakes/pancakes/Cargo.toml',
  start: 6,
  code: `[dependencies]
hello_macro = { path = "../hello_macro" }
hello_macro_derive = { path = "../hello_macro/hello_macro_derive" }`,
};

export const WAFFLES: Snippet = {
  label: '手元で試した  src/main.rs（Waffles を足した）',
  repo: 'recorded',
  file: 'ep76/wafflesmain.rs',
  start: 1,
  code: `use hello_macro::HelloMacro;
use hello_macro_derive::HelloMacro;

#[derive(HelloMacro)]
struct Pancakes;

#[derive(HelloMacro)]
struct Waffles;

fn main() {
    Pancakes::hello_macro();
    Waffles::hello_macro();
}`,
};

export const ROUTE: Snippet = {
  label: '本文の例（属性風マクロを使う）',
  file: 'src/ch20-05-macros.md',
  start: 462,
  code: `#[route(GET, "/")]
fn index() {`,
};

export const ROUTEDEF: Snippet = {
  label: '本文の例（定義）',
  file: 'src/ch20-05-macros.md',
  start: 470,
  code: `#[proc_macro_attribute]
pub fn route(attr: TokenStream, item: TokenStream) -> TokenStream {`,
};

export const SQL: Snippet = {
  label: '本文の例（関数風マクロを使う）',
  file: 'src/ch20-05-macros.md',
  start: 496,
  code: `let sql = sql!(SELECT * FROM posts WHERE id=1);`,
};

export const SQLDEF: Snippet = {
  label: '本文の例（定義）',
  file: 'src/ch20-05-macros.md',
  start: 504,
  code: `#[proc_macro]
pub fn sql(input: TokenStream) -> TokenStream {`,
};
