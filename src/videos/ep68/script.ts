/**
 * 第 68 回「ステートパターン ― ブログ記事の流れ（下書き・レビュー待ち・公開）・状態オブジェクト・
 * 使い方（Listing 18-11）・Post と Draft（Listing 18-12）・request_review と self: Box<Self>・take（Listing 18-15）・
 * approve と Published（Listing 18-16）・content を状態に任せる（Listing 18-17）・as_ref を外すと E0507（手元で試した）・
 * デフォルト実装と Published の content（Listing 18-18）・
 * println! で中身を見る（手元で試した）・良いところ・enum との違い・弱いところ（つながり・重なり）・
 * 状態を型にする（Listing 18-19・18-20・18-21）・下書きの content は E0599（手元で試した）・トレードオフ」
 * （The Rust Programming Language 第 18 章 18.3）。
 * 根拠: book/src/ch18-03-oo-design-patterns.md（code.ts の L18xx・POSTDUP は本文の Listing のファイル）、
 * 手元の Mac（rustc 1.100.1・cargo 1.100.1）で本当に動かして録った出力 recorded/ep68（logs.ts）。
 *   L1811 は listing-18-12/src/main.rs から切り出した（Listing 18-11 の main.rs から ANCHOR の行を除いたものと同じ中身）。
 *   L1816 は listing-18-18/src/lib.rs の Draft と PendingReview（Listing 18-16 の該当部分から「--snip--」と ANCHOR の行を除いたものと同じ中身）。
 *   typed … Listing 18-21 をそのまま cargo run。何も出ない。
 *   手元で確かめた（本文にはない）:
 *     print … recorded/ep68/printmain.rs（Listing 18-18 に、各段階で content を println! する main。レビュー前に approve も呼ぶ）。
 *             draft・approve・review は空、published で本文が出た。
 *     noasref … recorded/ep68/noasreflib.rs（Listing 18-18 の content から as_ref() を外した）。E0507。
 *               記録の中の rustup の場所は、ホームを ~ に置き換えた。
 *     typeerr … recorded/ep68/typeerrmain.rs（Listing 18-21 の main で、下書きの post.content() を呼ぶ）。E0599。
 * 問い「公開前の記事の中身を、うっかり表示しない仕組みは作れる？」に、
 * 作れる。状態オブジェクトなら空の文字列を返す。状態を型にすれば、コンパイルで止まる、で答える。
 */
import type { Line } from '../../makeVideo';

export const SCRIPT: Line[] = [
  // --- 導入
  { id: 'hook', hold: 0.5, text: 'ブログの記事は、下書き、レビュー待ち、公開と進む。\n公開前の中身は、出したくない。', yomi: 'ブログの、記事は、下書き、レビュー待ち、公開と、進む。公開前の、中身は、出したくない。' },
  { id: 'question', hold: 0.4, text: '公開前の記事の中身を、\nうっかり表示しない仕組みは作れる？', yomi: '公開前の、記事の、中身を、うっかり、表示しない、仕組みは、作れる。' },
  { id: 'setup', hold: 0.4, text: '教材は The Rust Programming Language の第 18 章。\n出力は、手元の Mac で動かして録った。', yomi: '教材は、ザ ラスト プログラミング ランゲージの、第18章。出力は、手元のマックで、動かして録った。' },
  { id: 'flow', hold: 0.5, text: '空の下書きで始まり、レビューを経て、\n承認されたら公開。\n中身を返すのは、公開した記事だけ。', yomi: '空の、下書きで、始まり、レビューを、経て、承認されたら、公開。中身を、返すのは、公開した、記事だけ。' },
  { id: 'pattern', hold: 0.5, text: 'ステートパターンでは、状態を\n状態オブジェクトで表す。\nふるまいと移り方は、状態自身が決める。', yomi: 'ステート パターンでは、状態を、状態オブジェクトで、表す。ふるまいと、移り方は、状態自身が、決める。' },
  // --- 1 状態オブジェクトで作る
  { id: 'ch1', text: '1. 状態オブジェクトで作る', yomi: 'まずは、状態オブジェクトで、作る。' },
  { id: 'l1811', hold: 0.5, text: '使う側は、こう書きたい。\n下書きとレビュー待ちでは、content は空。\n承認したら、本文が返る。', yomi: '使う側は、こう、書きたい。下書きと、レビュー待ちでは、コンテントは、空。承認したら、本文が、返る。' },
  { id: 'l1812', hold: 0.5, text: 'Post は、state に Box<dyn State> を\nOption で包んで持つ。\nnew で作ると、必ず Draft から始まる。', yomi: 'ポストは、ステートに、ボックス ダイン ステートを、オプションで、包んで持つ。ニューで、作ると、必ず、ドラフトから、始まる。' },
  { id: 'l1815', hold: 0.5, text: 'request_review は、self: Box<Self> で\n古い状態を受け取り、新しい状態を返す。\nDraft なら PendingReview。', yomi: 'リクエスト レビューは、セルフ ボックス セルフで、古い、状態を、受け取り、新しい、状態を、返す。ドラフトなら、ペンディング レビュー。' },
  { id: 'take', hold: 0.5, text: '古い状態の所有権が要る。\ntake で Some を取り出し、None を残す。', yomi: '古い、状態の、所有権が、要る。テイクで、サムを、取り出し、ナンを、残す。' },
  { id: 'l1816', hold: 0.5, text: 'approve も同じ形。\nDraft で呼んでも、自分を返すだけ。\nPendingReview で呼ぶと、Published になる。', yomi: 'アプルーブも、同じ形。ドラフトで、呼んでも、自分を、返すだけ。ペンディング レビューで、呼ぶと、パブリッシュトに、なる。' },
  { id: 'l1817', hold: 0.5, text: 'content は、状態に任せる。\nas_ref で中を借りて、unwrap する。\nstate は、いつも Some だと分かっている。', yomi: 'コンテントは、状態に、任せる。アズ レフで、中を、借りて、アンラップする。ステートは、いつも、サムだと、分かっている。' },
  { id: 'noasref', hold: 0.5, text: '手元で as_ref を外すと、E0507。\n借りた self から、state を持ち出せない。', yomi: '手元で、アズ レフを、外すと、イー ゼロ ゴ ゼロ ナナ。借りた、セルフから、ステートを、持ち出せない。' },
  { id: 'l1818', hold: 0.5, text: 'State の content は、空の文字列を返す\nデフォルト実装。\nPublished だけが、本文を返す。', yomi: 'ステートの、コンテントは、空の、文字列を、返す、デフォルト実装。パブリッシュトだけが、本文を、返す。' },
  { id: 'printcode', hold: 0.5, text: '手元で、段階ごとに中身を println! した。\nレビューの前に、approve も呼ぶ。', yomi: '手元で、段階ごとに、中身を、プリント ライン マクロした。レビューの、前に、アプルーブも、呼ぶ。' },
  { id: 'printrun', hold: 0.5, text: 'レビュー前の approve は、効かない。\n中身が出たのは、公開した後だけ。', yomi: 'レビュー前の、アプルーブは、効かない。中身が、出たのは、公開した、後だけ。' },
  // --- 2 良いところと弱いところ
  { id: 'ch2', text: '2. 良いところと弱いところ', yomi: '次は、良いところと、弱いところ。' },
  { id: 'merits', hold: 0.5, text: 'Post のメソッドに match は要らない。\n公開後のふるまいは、Published を見れば分かる。', yomi: 'ポストの、メソッドに、マッチは、要らない。公開後の、ふるまいは、パブリッシュトを、見れば、分かる。' },
  { id: 'enum', hold: 0.5, text: 'enum でも書ける。\nただ、値を調べる所すべてに match がいる。\n繰り返しが増えやすい。', yomi: 'イーナムでも、書ける。ただ、値を、調べる所、すべてに、マッチが、いる。繰り返しが、増えやすい。' },
  { id: 'coupled', hold: 0.5, text: '弱いところ 1 つめ。状態どうしがつながる。\n間に Scheduled を足すと、\nPendingReview も直す。', yomi: '弱いところ、1つめ。状態どうしが、つながる。間に、スケジュールドを、足すと、ペンディング レビューも、直す。' },
  { id: 'dup', hold: 0.5, text: '2 つめ。似た処理が重なる。\nPost の request_review と approve は、\nほぼ同じ形。', yomi: '2つめ。似た、処理が、重なる。ポストの、リクエスト レビューと、アプルーブは、ほぼ、同じ形。' },
  // --- 3 状態を型にする
  { id: 'ch3', text: '3. 状態を型にする', yomi: '最後は、状態を、型にする。' },
  { id: 'l1819', hold: 0.5, text: '別のやり方。状態ごとに型を分ける。\nPost::new は DraftPost を返す。\nこれには、content メソッドが無い。', yomi: '別の、やり方。状態ごとに、型を、分ける。ポスト ニューは、ドラフト ポストを、返す。これには、コンテント メソッドが、無い。' },
  { id: 'l1820', hold: 0.5, text: 'request_review で PendingReviewPost に。\napprove で、やっと Post になる。', yomi: 'リクエスト レビューで、ペンディング レビュー ポストに。アプルーブで、やっと、ポストに、なる。' },
  { id: 'l1821', hold: 0.5, text: 'main は、let post = で受け直す。\n動かすと、何も出ずに通った。', yomi: 'メインは、レット ポスト イコールで、受け直す。動かすと、何も、出ずに、通った。' },
  { id: 'tyerr', hold: 0.5, text: '手元で、下書きの content を\n呼んでみた。', yomi: '手元で、下書きの、コンテントを、呼んでみた。' },
  { id: 'e0599', hold: 0.5, text: 'E0599。DraftPost に content メソッドは無い。\nコンパイルが通らない。', yomi: 'イー ゼロ ゴ キュウ キュウ。ドラフト ポストに、コンテント メソッドは、無い。コンパイルが、通らない。' },
  { id: 'tradeoff', hold: 0.5, text: '移り方は、もう Post の中に隠れていない。\n代わりに、ありえない状態を、型で防げる。', yomi: '移り方は、もう、ポストの、中に、隠れていない。代わりに、ありえない、状態を、型で、防げる。' },
  // --- まとめ
  { id: 'recap', hold: 0.5, text: '状態オブジェクトは、ルールを状態の中にまとめる。\n状態を型にすると、間違いはコンパイルで止まる。\nオブジェクト指向の形が、いつも一番とは限らない。', yomi: '状態オブジェクトは、ルールを、状態の、中に、まとめる。状態を、型にすると、間違いは、コンパイルで、止まる。オブジェクト指向の、形が、いつも、一番とは、限らない。' },
  { id: 'answer', hold: 0.5, text: '答え。作れる。\n状態オブジェクトなら、空の文字列を返す。\n状態を型にすれば、コンパイルで止まる。', yomi: '答え。作れる。状態オブジェクトなら、空の、文字列を、返す。状態を、型に、すれば、コンパイルで、止まる。' },
  { id: 'outro', text: '教材は The Rust Programming Language 第 18 章。\n次は第 19 章、パターンが使える場所。', yomi: '教材は、ザ ラスト プログラミング ランゲージ、第18章。次は、第19章、パターンが、使える場所。じゃあ、また。' },
];
