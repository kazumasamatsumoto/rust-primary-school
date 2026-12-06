/**
 * 第 60 回「Future と async 構文・Future は、いつか用意される値・async と await・trpl クレート・
 * page_title（Listing 17-1）・Future は怠け者（await を外すと警告・手元で試した）・await は後ろに付く・
 * async fn は impl Future を返す関数・main は async にできない（E0752）・ランタイムと block_on・
 * 見えない状態機械・trpl::select と Either で 2 つの URL を競わせる」（The Rust Programming Language 第 17 章 17.1）。
 * 根拠: book/src/ch17-01-futures-and-syntax.md（code.ts は本文の Listing そのもの）、
 * 手元の Mac（rustc 1.100.1・cargo 1.100.1・trpl 0.3.0）で本当に動かして録った出力 recorded/ep60（logs.ts）。
 *   no-runtime … Listing 17-3 の cargo build（E0752 `main` function is not allowed to be `async`）
 *   one-page   … Listing 17-4 の cargo run -- "https://www.rust-lang.org"（Rust Programming Language）
 *   race       … Listing 17-5 に rust-lang.org と doc.rust-lang.org を渡した（手元では 2 回とも doc.rust-lang.org が先）
 *   lazy       … recorded/ep60/lazy.rs（Listing 17-4 の page_title(url).await を page_title(url); にした。本文にはない。
 *                手元で動かして確かめた: warning: unused implementer of `Future` that must be used・
 *                note: futures do nothing unless you `.await` or poll them）
 * 問い「Rust の async 関数は、呼んだだけで、何をしている？」に、
 * Future という値を作るだけ。await され、ランタイムに進められて、はじめて動く、で答える。
 */
import type { Line } from '../../makeVideo';

export const SCRIPT: Line[] = [
  // --- 導入
  { id: 'hook', hold: 0.5, text: 'async fn page_title を呼んだ。\nでも、await を付けないと、\n警告が出て、何も起きない。', yomi: 'アシンク関数の、ページ タイトルを、呼んだ。でも、アウェイトを、付けないと、警告が出て、何も、起きない。' },
  { id: 'question', hold: 0.4, text: 'Rust の async 関数は、\n呼んだだけで、何をしている？', yomi: 'ラストの、アシンク関数は、呼んだだけで、何を、している。' },
  { id: 'setup', hold: 0.4, text: '教材は The Rust Programming Language の第 17 章。\n出力は、手元の Mac で動かして録った。', yomi: '教材は、ザ ラスト プログラミング ランゲージの、第17章。出力は、手元のマックで、動かして録った。' },
  // --- 1 Future と async・await
  { id: 'ch1', text: '1. Future と async・await', yomi: 'まずは、フューチャーと、アシンク、アウェイト。' },
  { id: 'future', hold: 0.6, text: 'Future は、今はまだ無いが、\nいつか用意される値。\n他の言語では、task や promise とも呼ぶ。', yomi: 'フューチャーは、今は、まだ無いが、いつか、用意される値。他の言語では、タスクや、プロミスとも、呼ぶ。' },
  { id: 'trait', hold: 0.5, text: 'Rust では、Future トレイトを\n実装した型が Future。\nどこまで進んだかを、自分で持っている。', yomi: 'ラストでは、フューチャー トレイトを、実装した型が、フューチャー。どこまで、進んだかを、自分で、持っている。' },
  { id: 'asyncawait', hold: 0.6, text: 'async を付けた関数とブロックは、\n途中で止まり、また再開できる。\n中で await すると、用意できるまで待つ。', yomi: 'アシンクを付けた、関数と、ブロックは、途中で止まり、また、再開できる。中で、アウェイトすると、用意できるまで、待つ。' },
  { id: 'poll', hold: 0.5, text: 'Future に、値ができたかを\n確かめることを、ポーリングと呼ぶ。', yomi: 'フューチャーに、値が、できたかを、確かめることを、ポーリングと呼ぶ。' },
  { id: 'trpl', hold: 0.6, text: '本の例は、trpl クレートを使う。\nfutures と tokio から、\n要るものを集めたクレート。', yomi: '本の例は、ティー アール ピー エル クレートを使う。フューチャーズと、トキオから、要るものを、集めた、クレート。' },
  // --- 2 最初の async 関数
  { id: 'ch2', text: '2. 最初の async 関数', yomi: '次は、最初の、アシンク関数。' },
  { id: 'l1701', hold: 0.6, text: 'page_title に async を付け、\ntrpl::get の結果を await し、\ntext も await する。', yomi: 'ページ タイトルに、アシンクを付け、ティー アール ピー エルの、ゲットの結果を、アウェイトし、テキストも、アウェイトする。' },
  { id: 'title', hold: 0.6, text: '取った HTML から、\n最初の title 要素を探す。\n無いかもしれないので Option<String>。', yomi: '取った、エイチ ティー エム エルから、最初の、タイトル要素を、探す。無いかもしれないので、オプション ストリング。' },
  { id: 'lazy', hold: 0.6, text: 'Future は怠け者。\nawait しないと、何もしない。\nイテレータが、next までは動かないのと同じ。', yomi: 'フューチャーは、怠け者。アウェイトしないと、何もしない。イテレータが、ネクストまでは、動かないのと、同じ。' },
  { id: 'lazycode', hold: 0.5, text: '手元で試した。\nListing 17-4 から、\nawait を外してみる。', yomi: '手元で、試した。リスティング 17の4から、アウェイトを、外してみる。' },
  { id: 'lazyrun', hold: 0.7, text: '警告が出た。\nFuture は、await か poll をしないと\n何もしない、と書いてある。', yomi: '警告が出た。フューチャーは、アウェイトか、ポールを、しないと、何もしない、と、書いてある。' },
  { id: 'postfix', hold: 0.6, text: 'Rust の await は、式の後ろに付く。\nだから、get と text を\n1 行につなげて書ける。', yomi: 'ラストの、アウェイトは、式の、後ろに付く。だから、ゲットと、テキストを、1行に、つなげて書ける。' },
  { id: 'desugar', hold: 0.7, text: 'async fn は、async ブロックを返す\n普通の関数になる。戻り値は\nimpl Future<Output = Option<String>>。', yomi: 'アシンク関数は、アシンク ブロックを返す、普通の関数になる。戻り値は、インプル フューチャー。アウトプットは、オプション ストリング。' },
  // --- 3 ランタイムで動かす
  { id: 'ch3', text: '3. ランタイムで動かす', yomi: '次は、ランタイムで、動かす。' },
  { id: 'l1703', hold: 0.5, text: 'main に async を付けて、\npage_title を await してみる。', yomi: 'メインに、アシンクを付けて、ページ タイトルを、アウェイトしてみる。' },
  { id: 'e0752', hold: 0.6, text: 'コンパイルすると E0752。\nmain 関数は、\nasync にできない。', yomi: 'コンパイルすると、イー ゼロ ナナ ゴ ニ。メイン関数は、アシンクに、できない。' },
  { id: 'runtime', hold: 0.6, text: 'async のコードには、ランタイムが要る。\nRust は、ランタイムを同梱しない。\n用途に合うクレートを選ぶ。', yomi: 'アシンクの、コードには、ランタイムが要る。実行の、細かいところを、受け持つ、クレート。ラストは、ランタイムを、同梱しない。用途に合う、クレートを、選ぶ。' },
  { id: 'l1704', hold: 0.6, text: 'trpl::block_on に async ブロックを渡す。\nFuture が終わるまで、\n今のスレッドを止めて待つ。', yomi: 'ティー アール ピー エルの、ブロック オンに、アシンク ブロックを渡す。フューチャーが、終わるまで、今の、スレッドを、止めて待つ。' },
  { id: 'onepage', hold: 0.6, text: 'rust-lang.org を渡すと、\nページのタイトルが取れた。', yomi: 'ラスト ラング ドット オーグを渡すと、ページの、タイトルが、取れた。' },
  { id: 'state', hold: 0.7, text: 'await の所ごとに、ランタイムへ戻る。\nRust は、見えない状態機械を作り、\nどこまで進んだかを覚えておく。', yomi: 'アウェイトの所ごとに、ランタイムへ戻る。ラストは、見えない、状態機械を作り、どこまで、進んだかを、覚えておく。' },
  { id: 'executor', hold: 0.6, text: 'その状態機械を動かすのが、ランタイム。\nmain は、ランタイムを用意する側。\nだから async にできない。', yomi: 'その、状態機械を、動かすのが、ランタイム。メインは、ランタイムを、用意する側。だから、アシンクに、できない。' },
  // --- 4 2 つの URL を競わせる
  { id: 'ch4', text: '4. 2 つの URL を競わせる', yomi: '最後は、2つの、ユー アール エルを、競わせる。' },
  { id: 'l1705', hold: 0.6, text: '2 つの URL で page_title を呼び、\ntrpl::select に渡す。\n先に終わった方の結果が返る。', yomi: '2つの、ユー アール エルで、ページ タイトルを呼び、ティー アール ピー エルの、セレクトに渡す。先に、終わった方の、結果が返る。' },
  { id: 'either', hold: 0.6, text: '返るのは Either。\n1 つ目が勝てば Left、2 つ目なら Right。\n成功や失敗の意味は無い。', yomi: '返るのは、イーザー。1つ目が勝てば、レフト、2つ目なら、ライト。成功や、失敗の、意味は無い。' },
  { id: 'race', hold: 0.6, text: '手元では、doc.rust-lang.org が\n先に返った。どちらが速いかは、\n回によって変わることもある。', yomi: '手元では、ドック ドット ラスト ラング ドット オーグが、先に返った。どちらが、速いかは、回によって、変わることもある。' },
  // --- まとめ
  { id: 'recap', hold: 0.5, text: 'Future は、いつか用意される値。\nasync で作り、await で待つ。\n動かすのは、block_on などのランタイム。', yomi: 'フューチャーは、いつか、用意される値。アシンクで作り、アウェイトで待つ。動かすのは、ブロック オンなどの、ランタイム。' },
  { id: 'answer', hold: 0.5, text: '答え。Future という値を作るだけ。\nawait され、ランタイムに進められて、\nはじめて動く。', yomi: '答え。フューチャーという、値を、作るだけ。アウェイトされ、ランタイムに、進められて、はじめて、動く。' },
  { id: 'outro', text: '教材は The Rust Programming Language 第 17 章。次は、async で並行処理。', yomi: '教材は、ザ ラスト プログラミング ランゲージ、第17章。次は、アシンクで、並行処理。じゃあ、また。' },
];
