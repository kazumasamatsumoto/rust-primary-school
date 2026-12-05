/**
 * 第 37 回「4 つの問題・main.rs と lib.rs・Config 構造体・clone・Config::build・Result・unwrap_or_else・process::exit・run・Box<dyn Error>・?・if let Err」
 * （The Rust Programming Language 第 12 章 12.3）。
 * 根拠: book/src/ch12-03-improving-error-handling-and-modularity.md と、その listings（code.ts）、
 * 手元の Mac（rustc 1.100.1・cargo 1.100.1）で本当に動かして録った出力 recorded/ep37（logs.ts）。
 * 各 Listing のフォルダ（Cargo.toml・poem.txt・src）を一時フォルダの minigrep に写して、そのまま動かした。
 *   l1207 … Listing 12-7 を引数なしで cargo run（index out of bounds でパニック）
 *   l1208 … Listing 12-8 を引数なしで cargo run（not enough arguments でパニック。echo $? は 101。終了コードは本文には無い）
 *   l1210 … Listing 12-10 を引数なしで cargo run（Problem parsing arguments: not enough arguments。echo $? は 1）
 *   l1212 … Listing 12-12 で cargo run -- the poem.txt（unused `Result` の警告。詩は出る）
 *   nl01  … 本文の Listing 番号なしの main（if let Err）。引数なしと、無いファイル nofile.txt
 *           （Application error: No such file or directory (os error 2)。本文には無い。手元で確かめた）
 * 問い「main に詰め込んだ仕事とエラー処理を、どう整理する？」に、
 * 設定は Config::build が Result で返し、仕事は run が Result で返し、main はエラーを受けて process::exit(1)。
 * 探す処理は src/lib.rs へ、で答える。
 */
import type { Line } from '../../makeVideo';

export const SCRIPT: Line[] = [
  // --- 導入
  { id: 'hook', hold: 0.4, text: 'minigrep の main は、引数を読み、\nファイルを読み、中身を出す。\n動くが、このまま育てると困る。', yomi: 'ミニグレップのメインは、引数を読み、ファイルを読み、中身を出す。動くが、このまま育てると、困る。' },
  { id: 'question', hold: 0.4, text: 'main に詰め込んだ仕事とエラー処理は、\nどう整理する？', yomi: 'メインに詰め込んだ仕事と、エラー処理は、どう整理する。' },
  { id: 'setup', hold: 0.4, text: '教材は The Rust Programming Language の第 12 章。\n画面の出力は、手元の Mac で動かして録った。', yomi: '教材は、ザ ラスト プログラミング ランゲージの、第12章。画面の出力は、手元のマックで、動かして録った。' },
  // --- 1 4 つの問題
  { id: 'ch1', text: '1. 4 つの問題', yomi: 'まずは、4つの問題。' },
  { id: 'prob12', hold: 0.5, text: '1 つ目、main が 2 つの仕事を抱えている。\n2 つ目、設定の変数と、\n処理の変数が混ざっている。', yomi: '1つ目、メインが、2つの仕事を抱えている。2つ目、設定の変数と、処理の変数が、混ざっている。' },
  { id: 'prob34', hold: 0.5, text: '3 つ目、読めない理由が何でも、\nexpect は同じメッセージしか出さない。\n4 つ目、引数が足りないと、分かりにくいエラー。', yomi: '3つ目、読めない理由が何でも、エクスペクトは、同じメッセージしか出さない。4つ目、引数が足りないと、分かりにくいエラー。' },
  { id: 'split', hold: 0.5, text: '方針は、main.rs と lib.rs に分けること。\nmain は、設定を作り、run を呼び、エラーを扱うだけ。\n処理は外に出して、テストできるようにする。', yomi: '方針は、メインと、リブ ドット アール エスに分けること。メインは、設定を作り、ランを呼び、エラーを扱うだけ。処理は外に出して、テストできるようにする。' },
  // --- 2 設定をまとめる
  { id: 'ch2', text: '2. 設定をまとめる', yomi: '次は、設定をまとめる。' },
  { id: 'l1205', hold: 0.5, text: 'Listing 12-5。args をまるごと\nparse_config に渡す。どの引数が\nどの変数になるかは、この関数が決める。', yomi: 'リスティング、12の5。アーグスを、まるごと、パース コンフィグに渡す。どの引数が、どの変数になるかは、この関数が決める。' },
  { id: 'l1206', hold: 0.5, text: 'タプルで返して、すぐばらすのは、\nまとめ方が合っていない印。Listing 12-6 で、\nConfig 構造体にして、名前を付ける。', yomi: 'タプルで返して、すぐ、ばらすのは、まとめ方が、合っていない印。リスティング、12の6で、コンフィグ構造体にして、名前を付ける。' },
  { id: 'clone', hold: 0.5, text: 'args の持ち主は main。Config が持つために、\nclone でコピーする。少し遅いが、\nライフタイムを考えずに済む。', yomi: 'アーグスの持ち主は、メイン。コンフィグが持つために、クローンで、コピーする。少し遅いが、ライフタイムを、考えずに済む。' },
  { id: 'l1207', hold: 0.5, text: 'Config を作る関数なので、Listing 12-7 で、\nimpl の中の Config::new にする。\nString::new と同じ形だ。', yomi: 'コンフィグを作る関数なので、リスティング、12の7で、インプルの中の、コンフィグ、ニューにする。ストリング、ニューと、同じ形だ。' },
  // --- 3 エラーを分かりやすく
  { id: 'ch3', text: '3. エラーを分かりやすく', yomi: '次は、エラーを、分かりやすくする。' },
  { id: 'oob', hold: 0.5, text: '引数なしで動かすと、index out of bounds。\nプログラマ向けで、\n使う人には分からない。', yomi: '引数なしで動かすと、インデックス アウト オブ バウンズ。プログラマ向けで、使う人には、分からない。' },
  { id: 'l1208', hold: 0.5, text: 'Listing 12-8。args が 3 つより少なければ、\npanic! で、not enough arguments。\nメッセージは、ましになった。', yomi: 'リスティング、12の8。アーグスが、3つより少なければ、パニックで、ノット イナフ アーギュメンツ。メッセージは、ましになった。' },
  { id: 'notpanic', hold: 0.5, text: 'でも、余計な情報も出る。\npanic! は、プログラムの問題向き。\nこれは、使い方の問題だ。', yomi: 'でも、余計な情報も出る。パニックは、プログラムの問題向き。これは、使い方の問題だ。' },
  { id: 'l1209', hold: 0.5, text: 'Listing 12-9。Result を返す Config::build にする。\nnew は、失敗しないと思われがちだからだ。\n足りなければ Err、あれば Ok。', yomi: 'リスティング、12の9。リザルトを返す、コンフィグ、ビルドにする。ニューは、失敗しないと思われがちだからだ。足りなければ、エラー、あれば、オーケー。' },
  { id: 'l1210', hold: 0.5, text: 'Listing 12-10。unwrap_or_else で受ける。\nOk なら中身。Err なら、\n名前の無い関数、クロージャを呼ぶ。', yomi: 'リスティング、12の10。アンラップ オア エルスで受ける。オーケーなら、中身。エラーなら、名前の無い関数、クロージャを呼ぶ。' },
  { id: 'exit', hold: 0.5, text: 'クロージャは err を出して、process::exit(1)。\n0 以外の終了コードは、エラーで終わった印。\n出力は 1 行だけになった。', yomi: 'クロージャは、エラーを出して、プロセス、イグジット、1。ゼロ以外の、終了コードは、エラーで終わった印。出力は、1行だけになった。' },
  // --- 4 run を取り出す
  { id: 'ch4', text: '4. run を取り出す', yomi: '次は、ランを取り出す。' },
  { id: 'l1211', hold: 0.5, text: 'Listing 12-11。設定とエラー処理のほかは、\nrun という関数に移す。\nファイルを読むところから先だ。', yomi: 'リスティング、12の11。設定と、エラー処理のほかは、ランという関数に移す。ファイルを読むところから、先だ。' },
  { id: 'l1212', hold: 0.5, text: 'Listing 12-12。エラーの型は Box<dyn Error>。\nError トレイトを持つ型なら、何でも返せる。\ndyn は dynamic の略。', yomi: 'リスティング、12の12。エラーの型は、ボックス ダイン エラー。エラー トレイトを持つ型なら、何でも返せる。ダインは、ダイナミックの略。' },
  { id: 'qmark', hold: 0.5, text: 'expect の代わりに ?。\nエラーなら、呼び出し元に返す。\n成功したら Ok(())。返す値は無い、という印。', yomi: 'エクスペクトの代わりに、はてな。エラーなら、呼び出し元に返す。成功したら、オーケー、空のタプル。返す値は無い、という印。' },
  { id: 'warn', hold: 0.5, text: '動かすと、警告が出る。\nエラーかもしれない Result を、\n見ていない、と。', yomi: '動かすと、警告が出る。エラーかもしれないリザルトを、見ていない、と。' },
  { id: 'iflet', hold: 0.5, text: 'そこで if let Err(e) = run(config)。\n成功しても、取り出す値は無いので、\nunwrap_or_else ではなく if let で受ける。', yomi: 'そこで、イフ レット エラー。成功しても、取り出す値は無いので、アンラップ オア エルスではなく、イフ レットで受ける。' },
  { id: 'nofile', hold: 0.5, text: '手元で、無いファイルを渡してみた。\nApplication error に続いて理由が出て、\n終了コードは 1 だった。', yomi: '手元で、無いファイルを、渡してみた。アプリケーション エラーに続いて、理由が出て、終了コードは、1だった。' },
  // --- 5 lib.rs に分ける
  { id: 'ch5', text: '5. lib.rs に分ける', yomi: '最後は、ライブラリに分ける。' },
  { id: 'l1213', hold: 0.5, text: 'Listing 12-13。src/lib.rs に search 関数を置く。\n中身はまだ unimplemented!。\npub を付けて、外から呼べるようにする。', yomi: 'リスティング、12の13。リブ ドット アール エスに、サーチ関数を置く。中身は、まだ、アンインプリメンテッド。パブを付けて、外から呼べるようにする。' },
  { id: 'l1214', hold: 0.5, text: 'Listing 12-14。use minigrep::search で持ち込み、\nrun では、search が返した行を\nfor で 1 行ずつ出す。', yomi: 'リスティング、12の14。ユース、ミニグレップ、サーチで持ち込み、ランでは、サーチが返した行を、フォーで、1行ずつ出す。' },
  // --- まとめ
  { id: 'recap', hold: 0.5, text: '設定は Config::build、処理は run。\nどちらも Result で返す。\n探す処理は lib.rs。', yomi: '設定は、コンフィグ ビルド、処理は、ラン。どちらも、リザルトで返す。探す処理は、リブ ドット アール エス。' },
  { id: 'answer', hold: 0.5, text: '答え。仕事は Result を返す関数に分け、\nmain は Err を受けて、\nメッセージを出し、process::exit(1) する。', yomi: '答え。仕事は、リザルトを返す関数に分け、メインは、エラーを受けて、メッセージを出し、プロセス、イグジット、1する。' },
  { id: 'outro', text: '教材は The Rust Programming Language 第 12 章。次は、テスト駆動開発で search を作る。', yomi: '教材は、ザ ラスト プログラミング ランゲージ、第12章。次は、テスト駆動開発で、サーチを作る。じゃあ、また。' },
];
