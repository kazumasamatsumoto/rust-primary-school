/**
 * 第 38 回「TDD の 4 つの手順・失敗するテスト・unimplemented! と vec![]・ライフタイム ’a・lines・contains・push・cargo test・frog / body」
 * （The Rust Programming Language 第 12 章 12.4）。
 * 根拠: book/src/ch12-04-testing-the-librarys-functionality.md と、その listings（code.ts）、
 * 手元の Mac（rustc 1.100.1・cargo 1.100.1）で本当に動かして録った出力 recorded/ep38（logs.ts）。
 * 各 Listing のフォルダ（Cargo.toml・poem.txt・src）を一時フォルダの minigrep に写して、そのまま動かした。
 *   l1215 … Listing 12-15 で cargo test（not implemented でパニック。未使用の引数の警告も出る）
 *   l1216 … Listing 12-16 で cargo test（assertion `left == right` failed、right: []）
 *   ol02  … output-only-02（ライフタイムなし）で cargo build（E0106 missing lifetime specifier）
 *   l1217 … Listing 12-17 で cargo build（E0308 mismatched types。本文は「まだコンパイルできない」とだけ書く）
 *   l1219 … Listing 12-19 で cargo test（1 passed）と、cargo run -- frog / body / monomorphization poem.txt
 *           （本文の出力は no-listing-02 のフォルダのもの。Listing 12-19 の main.rs で動かしても同じ行が出た）
 * 問い「テストを先に書くと、search はどう作れる？」に、
 * 失敗するテストを書き、通るだけのコードを足し、lines・contains・push で仕上げてテストを通す、で答える。
 */
import type { Line } from '../../makeVideo';

export const SCRIPT: Line[] = [
  // --- 導入
  { id: 'hook', hold: 0.4, text: 'minigrep の search 関数は、\nまだ中身が unimplemented!。\n探す処理を書く前に、やることがある。', yomi: 'ミニグレップの、サーチ関数は、まだ中身が、アンインプリメンテッド。探す処理を書く前に、やることがある。' },
  { id: 'question', hold: 0.4, text: 'テストを先に書くと、\nsearch はどう作れる？', yomi: 'テストを先に書くと、サーチは、どう作れる。' },
  { id: 'setup', hold: 0.4, text: '教材は The Rust Programming Language の第 12 章。\n画面の出力は、手元の Mac で動かして録った。', yomi: '教材は、ザ ラスト プログラミング ランゲージの、第12章。画面の出力は、手元のマックで、動かして録った。' },
  // --- 1 TDD
  { id: 'ch1', text: '1. テスト駆動開発', yomi: 'まずは、テスト駆動開発。' },
  { id: 'tdd', hold: 0.5, text: 'テスト駆動開発、TDD は 4 つの手順。\n失敗するテストを書く。通るだけのコードを書く。\n整える。そして、また最初から。', yomi: 'テスト駆動開発、ティー ディー ディーは、4つの手順。失敗するテストを書く。通るだけのコードを書く。整える。そして、また最初から。' },
  { id: 'why', hold: 0.5, text: 'テストを先に書くと、\nコードの形が決まりやすく、\nテストで確かめる範囲も広いまま保てる。', yomi: 'テストを先に書くと、コードの形が、決まりやすく、テストで確かめる範囲も、広いまま保てる。' },
  // --- 2 失敗するテスト
  { id: 'ch2', text: '2. 失敗するテスト', yomi: '次は、失敗するテストを書く。' },
  { id: 'l1215', hold: 0.5, text: 'Listing 12-15。探す言葉は duct。\n3 行の文から、duct を含む 1 行だけが\n返ってくるはず、と assert_eq! で書く。', yomi: 'リスティング、12の15。探す言葉は、ダクト。3行の文から、ダクトを含む1行だけが、返ってくるはず、と、アサート イコールで書く。' },
  { id: 'backslash', hold: 0.5, text: '引用符のすぐ後ろのバックスラッシュは、\n文字列の先頭に、\n改行を入れない、という印。', yomi: '引用符の、すぐ後ろの、バックスラッシュは、文字列の先頭に、改行を入れない、という印。' },
  { id: 'fail1', hold: 0.5, text: 'cargo test。いまは unimplemented! が\nパニックして、not implemented で失敗する。\n思ったとおりの理由だ。', yomi: 'カーゴ テスト。いまは、アンインプリメンテッドが、パニックして、ノット インプリメンテッドで、失敗する。思ったとおりの理由だ。' },
  { id: 'l1216', hold: 0.5, text: 'Listing 12-16。小さく一歩。\nいつも空のベクタを返すだけにする。\nパニックはしなくなる。', yomi: 'リスティング、12の16。小さく一歩。いつも、空のベクタを返すだけにする。パニックは、しなくなる。' },
  { id: 'fail2', hold: 0.5, text: 'それでもテストは失敗する。\nleft は期待した 1 行、right は空。\n今度は、中身が違うという失敗だ。', yomi: 'それでも、テストは失敗する。レフトは、期待した1行、ライトは、空。今度は、中身が違う、という失敗だ。' },
  // --- 3 ライフタイム
  { id: 'ch3', text: '3. ライフタイム ’a', yomi: '次は、ライフタイム。' },
  { id: 'lifetime', hold: 0.5, text: 'シグネチャの ’a は、返すベクタの中身が、\ncontents の一部だという印。\nquery とはつながっていない。', yomi: 'シグネチャの、エーは、返すベクタの中身が、コンテンツの一部だ、という印。クエリとは、つながっていない。' },
  { id: 'live', hold: 0.5, text: '返した文字列スライスは、\ncontents が生きている間だけ使える。\nこれで、コンパイラが正しく確かめられる。', yomi: '返した文字列スライスは、コンテンツが生きている間だけ、使える。これで、コンパイラが、正しく確かめられる。' },
  { id: 'ol02', hold: 0.5, text: 'missing lifetime specifier。どちらから\n借りたか分からない、と言う。ヘルプの\n「全部に ’a」は違う。つなぐのは contents だけ。', yomi: 'ミッシング ライフタイム スペシファイア。どちらから、借りたか、分からない、と言う。ヘルプの、全部に、エー、は違う。つなぐのは、コンテンツだけ。' },
  // --- 4 テストを通す
  { id: 'ch4', text: '4. テストを通す', yomi: '次は、テストを通す。' },
  { id: 'steps', hold: 0.5, text: 'やることは 5 つ。1 行ずつ回す。\n探す言葉を含むか見る。含めば足す。\n含まなければ何もしない。最後に返す。', yomi: 'やることは、5つ。1行ずつ回す。探す言葉を、含むか見る。含めば、足す。含まなければ、何もしない。最後に、返す。' },
  { id: 'l1217', hold: 0.5, text: 'Listing 12-17。lines メソッドは、\n1 行ずつ取り出すイテレータを返す。\nfor で回す。', yomi: 'リスティング、12の17。ラインズ メソッドは、1行ずつ取り出す、イテレータを返す。フォーで回す。' },
  { id: 'notyet', hold: 0.5, text: 'まだコンパイルできない。\nベクタを返すと言ったのに、\nfor の値は空のタプルだからだ。', yomi: 'まだ、コンパイルできない。ベクタを返すと言ったのに、フォーの値は、空のタプルだからだ。' },
  { id: 'l1218', hold: 0.5, text: 'Listing 12-18。文字列の contains メソッドで、\nその行が query を含むかを確かめる。', yomi: 'リスティング、12の18。文字列の、コンテインズ メソッドで、その行が、クエリを含むかを、確かめる。' },
  { id: 'l1219', hold: 0.5, text: 'Listing 12-19。for の前に、\n変更できるベクタ results を作り、\n合った行を push。最後に results を返す。', yomi: 'リスティング、12の19。フォーの前に、変更できるベクタ、リザルツを作り、合った行を、プッシュ。最後に、リザルツを返す。' },
  { id: 'pass', hold: 0.5, text: 'cargo test。one_result は ok。\n1 passed。テストが通った。', yomi: 'カーゴ テスト。ワン リザルトは、オーケー。1パスト。テストが通った。' },
  { id: 'refactor', hold: 0.5, text: 'テストを通したまま、整えることもできる。\nイテレータを生かした書き方は、\n第 13 章で見る。', yomi: 'テストを通したまま、整えることもできる。イテレータを生かした書き方は、第13章で見る。' },
  // --- 5 動かす
  { id: 'ch5', text: '5. 動かしてみる', yomi: '最後は、動かしてみる。' },
  { id: 'run', hold: 0.5, text: 'main.rs の run は、search が返した行を、\nfor で 1 行ずつ出す。\nこれで、プログラム全体が動くはずだ。', yomi: 'メインの、ランは、サーチが返した行を、フォーで、1行ずつ出す。これで、プログラム全体が、動くはずだ。' },
  { id: 'frog', hold: 0.5, text: 'frog で探すと、\nエミリー・ディキンソンの詩から、\nちょうど 1 行。', yomi: 'フロッグで探すと、エミリー ディキンソンの詩から、ちょうど1行。' },
  { id: 'body', hold: 0.5, text: 'body なら 3 行。\nnobody や somebody の中の\nbody にも合う。', yomi: 'ボディなら、3行。ノーボディや、サムボディの中の、ボディにも合う。' },
  { id: 'none', hold: 0.5, text: 'どこにも無い言葉、\nmonomorphization では、\n1 行も出ない。', yomi: 'どこにも無い言葉、モノモーフィゼーションでは、1行も出ない。' },
  // --- まとめ
  { id: 'recap', hold: 0.5, text: '失敗するテストを書く。空のベクタで一歩。\nlines・contains・push で仕上げる。\n返す値は contents とつなぐ。', yomi: '失敗するテストを書く。空のベクタで一歩。ラインズ、コンテインズ、プッシュで仕上げる。返す値は、コンテンツとつなぐ。' },
  { id: 'answer', hold: 0.5, text: '答え。先に、期待する結果をテストに書き、\n失敗を確かめてから、\n通るまで少しずつ足していく。', yomi: '答え。先に、期待する結果を、テストに書き、失敗を確かめてから、通るまで、少しずつ足していく。' },
  { id: 'outro', text: '教材は The Rust Programming Language 第 12 章。次は、環境変数で、大文字と小文字を区別しない検索。', yomi: '教材は、ザ ラスト プログラミング ランゲージ、第12章。次は、環境変数で、大文字と小文字を、区別しない検索。じゃあ、また。' },
];
