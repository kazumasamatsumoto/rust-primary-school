/**
 * 第 76 回「マクロ ― 4 種類のマクロ・関数との違い（引数の数が自由・コンパイルの前に展開）・
 * 定義より前で呼ぶと cannot find macro（手元で試した）・macro_rules! で vec!（Listing 20-35）・
 * $x:expr と $( ),*・展開したコード（本文の例）・数 3 つも文字列 5 つも（手元で試した）・
 * vec![0; 3] は no rules expected（手元で試した）・手続き的マクロは TokenStream から TokenStream（Listing 20-36）・
 * 手で impl（Listing 20-38・20-39）・proc-macro = true と syn・quote（Listing 20-40）・
 * quote! と #name（Listing 20-42）・stringify!（手元で 1 + 2 と 3）・
 * #[derive(HelloMacro)] で Pancakes が名乗る（Listing 20-37・手元で cargo run）・Waffles も（手元で試した）・
 * 属性風マクロ #[route] と関数風マクロ sql!（本文の例）」
 * （The Rust Programming Language 第 20 章 20.5）。
 * 根拠: book/src/ch20-05-macros.md（code.ts は本文の例のファイル）、
 * 手元の Mac（rustc 1.100.1・cargo 1.100.1）で cargo run して録った出力 recorded/ep76（logs.ts）。
 *   本文の pancakes（no-listing-21-pancakes）と Listing 20-39 はそのまま動かした。
 *   手元で確かめた（本文にはない）:
 *     vecrun … recorded/ep76/vecrunmain.rs（Listing 20-35 の vec! を main から使う）。[1, 2, 3] と ["a", "b", "c", "d", "e"]。
 *     semi … recorded/ep76/semimain.rs（同じ vec! に 0; 3 を渡す）。no rules expected `;`。
 *     order … recorded/ep76/ordermain.rs（macro_rules! の定義より前で呼ぶ）。cannot find macro。
 *     strfy … recorded/ep76/strfymain.rs（stringify!(1 + 2) と format!）。1 + 2 と 3。
 *     waffles … recorded/ep76/wafflesmain.rs（pancakes の main に struct Waffles を足す）。両方名乗る。
 * 冒頭は第 76 回からの型（hook → question → answer1st → map）。
 * 問い「マクロは、関数と何が違う？」に、
 * コンパイルの前に展開される「コードを書くコード」なので、引数の数が自由で、トレイトの実装も作れる、で答える。
 */
import type { Line } from '../../makeVideo';

export const SCRIPT: Line[] = [
  // --- 導入
  { id: 'hook', hold: 0.5, text: '#[derive(HelloMacro)] を 1 行足しただけで、\n型が、自分の名前を名乗った。', yomi: 'デライブ ハローマクロを、1行、足しただけで、型が、自分の、名前を、名乗った。' },
  { id: 'question', hold: 0.3, text: 'マクロは、関数と何が違う？', yomi: 'マクロは、関数と、何が、違う。' },
  { id: 'answer1st', hold: 0.4, text: '先に答え。マクロは「コードを書くコード」。\n引数の数が自由で、トレイトの実装も作れる。', yomi: '先に、答え。マクロは、コードを書く、コード。引数の数が、自由で、トレイトの、実装も、作れる。' },
  { id: 'map', hold: 0.3, text: 'この動画で分かること。\n関数との違い、macro_rules!、derive マクロ。', yomi: 'この動画で、分かること。関数との、違い。マクロ ルールズ。デライブ マクロ。' },
  // --- 1
  { id: 'ch1', text: '1. マクロと関数の違い', yomi: 'まずは、マクロと、関数の、違い。' },
  { id: 'kinds', hold: 0.5, text: 'マクロは、コードを書くコード（メタプログラミング）。\n宣言的マクロ macro_rules! と、\n3 種類の手続き的マクロがある。', yomi: 'マクロは、コードを書く、コード。メタプログラミング。宣言的マクロ、マクロ ルールズと、3種類の、手続き的マクロが、ある。' },
  { id: 'args', hold: 0.5, text: '関数は、引数の数と型を決めておく。\nマクロは、引数 1 つの println!("hello") も、\n2 つの println!("hello {}", name) も呼べる。', yomi: '関数は、引数の、数と型を、決めておく。マクロは、引数1つの、プリントライン ハローも、2つの、プリントライン ハロー、ネームも、呼べる。' },
  { id: 'expand', hold: 0.5, text: 'マクロは、コンパイラが意味を調べる前に展開される。\nだから、トレイトの実装も作れる。\n実行中に呼ばれる関数には、できない。', yomi: 'マクロは、コンパイラが、意味を、調べる前に、展開される。だから、トレイトの、実装も、作れる。実行中に、呼ばれる、関数には、できない。' },
  { id: 'order', hold: 0.5, text: '手元で、定義より前で呼んだら、cannot find macro。\nマクロは、呼ぶ前に定義するか、スコープに入れる。', yomi: '手元で、定義より、前で、呼んだら、キャノット ファインド マクロ。マクロは、呼ぶ前に、定義するか、スコープに、入れる。' },
  // --- 2
  { id: 'ch2', text: '2. macro_rules! で vec! を作る', yomi: '次は、マクロ ルールズで、ベックを、作る。' },
  { id: 'l2035', hold: 0.5, text: 'vec! を少し簡単にした定義。\nmatch のように、パターンと、\n合ったときに出すコードを書く。', yomi: 'ベックを、少し、簡単にした、定義。マッチのように、パターンと、合ったときに、出す、コードを書く。' },
  { id: 'pattern', hold: 0.5, text: '$x:expr は、どんな式にも合う。\n$( ),* は、コンマ区切りのくり返し。', yomi: 'ドル エックス、コロン エクスプレッションは、どんな式にも、合う。ドル かっこ、コンマ、アスタリスクは、コンマ区切りの、くり返し。' },
  { id: 'expanded', hold: 0.5, text: 'vec![1, 2, 3] を展開すると、\npush が 3 行並んだブロックになる。', yomi: 'ベック、1、2、3を、展開すると、プッシュが、3行、並んだ、ブロックに、なる。' },
  { id: 'vecrun', hold: 0.5, text: '手元で、この vec! を使った。\n数 3 つでも、文字列 5 つでも作れた。\n数も型も、前もって決めなくていい。', yomi: '手元で、このベックを、使った。数、3つでも、文字列、5つでも、作れた。数も、型も、前もって、決めなくていい。' },
  { id: 'semi', hold: 0.5, text: '手元で、0; 3 を渡すと、no rules expected。\nパターンに合わない形は、エラー。', yomi: '手元で、ゼロ セミコロン サンを、渡すと、ノー ルールズ エクスペクテッド。パターンに、合わない形は、エラー。' },
  // --- 3
  { id: 'ch3', text: '3. derive マクロを作る', yomi: '最後は、デライブ マクロを、作る。' },
  { id: 'l2036', hold: 0.5, text: '手続き的マクロは、コードを受け取り、\nコードを返す関数。入りも出も TokenStream\n（トークンの並び）。', yomi: '手続き的マクロは、コードを、受け取り、コードを、返す、関数。入りも、出も、トークンストリーム。トークンの、並び。' },
  { id: 'l2039', hold: 0.5, text: '手で書くなら、型ごとに impl が要る。\nRust は、実行中に型の名前を調べられない。\nだから、コンパイルのときにマクロで作る。', yomi: '手で、書くなら、型ごとに、インプルが、要る。ラストは、実行中に、型の名前を、調べられない。だから、コンパイルの、ときに、マクロで、作る。' },
  { id: 'crates', hold: 0.5, text: 'マクロは、別のクレートに置き、\nproc-macro = true にする。\nsyn でコードを読み、quote で書き戻す。', yomi: 'マクロは、別の、クレートに置き、プロック マクロ、イコール、トゥルーに、する。シンで、コードを読み、クオートで、書き戻す。' },
  { id: 'l2040', hold: 0.5, text: '#[derive(HelloMacro)] で、この関数が呼ばれる。\nsyn::parse で、受け取ったコードを\nDeriveInput という構造体にする。', yomi: 'デライブ ハローマクロで、この関数が、呼ばれる。シン パースで、受け取った、コードを、デライブ インプットという、構造体に、する。' },
  { id: 'l2042', hold: 0.5, text: 'ast.ident は、型の名前 Pancakes。\nquote! の中の #name が、その名前に置き換わる。', yomi: 'エーエスティー ドット アイデントは、型の名前、パンケーキズ。クオートの、中の、ハッシュ ネームが、その名前に、置き換わる。' },
  { id: 'strfy', hold: 0.5, text: 'stringify! は、式を計算せずに文字列にする。\n手元で、stringify!(1 + 2) は「1 + 2」。\nformat! だと「3」。', yomi: 'ストリンギファイは、式を、計算せずに、文字列に、する。手元で、ストリンギファイ、1たす2は、1たす2。フォーマットだと、3。' },
  { id: 'pancakes', hold: 0.5, text: 'pancakes から、2 つのクレートを path で使う。\n手元で cargo run すると、syn や quote も\nコンパイルされて、Pancakes が名乗った。', yomi: 'パンケーキズから、2つの、クレートを、パスで、使う。手元で、カーゴ ランすると、シンや、クオートも、コンパイルされて、パンケーキズが、名乗った。' },
  { id: 'waffles', hold: 0.5, text: '手元で、struct Waffles にも derive を付けた。\nimpl を 1 つも書かずに、\nWaffles も名乗った。', yomi: '手元で、ストラクト ワッフルズにも、デライブを、付けた。インプルを、1つも、書かずに、ワッフルズも、名乗った。' },
  { id: 'others', hold: 0.5, text: '属性風マクロは、#[route(GET, "/")] のように関数にも付く。\n関数風マクロは、sql!(...) のように呼ぶ。', yomi: '属性風マクロは、ルート ゲット スラッシュのように、関数にも、付く。関数風マクロは、エスキューエルのように、呼ぶ。' },
  // --- まとめ
  { id: 'recap', hold: 0.5, text: 'macro_rules! は、パターンで置き換える。\n手続き的マクロは、TokenStream を受け取って返す。\nderive・属性風・関数風の 3 種類。', yomi: 'マクロ ルールズは、パターンで、置き換える。手続き的マクロは、トークンストリームを、受け取って、返す。デライブ、属性風、関数風の、3種類。' },
  { id: 'answer', hold: 0.5, text: '答え。マクロは「コードを書くコード」。\nコンパイルの前に展開されるので、\n引数の数が自由で、トレイトの実装も作れる。', yomi: '答え。マクロは、コードを書く、コード。コンパイルの、前に、展開されるので、引数の数が、自由で、トレイトの、実装も、作れる。' },
  { id: 'outro', text: '教材は The Rust Programming Language 第 20 章。\n次は、第 21 章。Web サーバーを作る。', yomi: '教材は、ザ ラスト プログラミング ランゲージ、第20章。次は、第21章。ウェブサーバーを、作る。じゃあ、また。' },
];
