/**
 * 第 32 回「テスト関数・cargo test・assert!・assert_eq! と assert_ne!・独自のメッセージ・should_panic・Result」（The Rust Programming Language 第 11 章 11.1）。
 * 根拠: book/src/ch11-01-writing-tests.md と、その listings（code.ts）、
 * 手元の Mac（rustc 1.100.1・cargo 1.100.1）で本当に動かして録った出力 recorded/ep32（logs.ts）。
 * new 以外は、listings のフォルダ（Cargo.toml と src）を一時フォルダの adder に写して、そのまま cargo test した。
 *   new   … cargo new adder --lib（できた src/lib.rs は Listing 11-1 と同じだった）
 *   l1101 … Listing 11-1（tests::it_works ... ok）
 *   n01   … no-listing-01（名前を exploration に。台本では使わず、記録だけ）
 *   l1103 … Listing 11-3（another が FAILED）
 *   l1106 … Listing 11-6（larger_can_hold_smaller ... ok。dead_code の警告あり）
 *   n02   … no-listing-02（2 つとも ok）
 *   n03   … no-listing-03（> を < に。larger_can_hold_smaller が FAILED）
 *   l1107 … Listing 11-7（it_adds_two ... ok）
 *   n04   … no-listing-04（a + 3。left: 5 / right: 4）
 *   n05   … no-listing-05（greeting_contains_name ... ok）
 *   n06   … no-listing-06（name を使わない。assertion failed: result.contains("Carol")）
 *   n07   … no-listing-07（独自のメッセージ。value was `Hello!`）
 *   l1108 … Listing 11-8（greater_than_100 - should panic ... ok）
 *   n08   … no-listing-08（> 100 の条件を消す。did not panic as expected）
 *   l1109 … Listing 11-9（expected 付き。ok）
 *   n09   … no-listing-09（本体を入れ替え。panic did not contain expected string）
 *   n10   … no-listing-10（Result を返すテスト。ok）
 * 問い「書いたコードが正しく動くか、Rust ではどうやって確かめる？」に、
 * #[test] を付けた関数を書き、assert! などで結果を確かめ、cargo test でまとめて動かす、で答える。
 */
import type { Line } from '../../makeVideo';

export const SCRIPT: Line[] = [
  // --- 導入
  { id: 'hook', hold: 0.4, text: 'コードを直すたびに、\n全部を手で動かして確かめるのは大変。\n確かめる係も、コードで書ける。', yomi: 'コードを直すたびに、全部を手で動かして、確かめるのは大変。確かめる係も、コードで書ける。' },
  { id: 'question', hold: 0.4, text: '書いたコードが正しく動くか、\nRust ではどうやって確かめる？', yomi: '書いたコードが、正しく動くか、ラストでは、どうやって確かめる。' },
  { id: 'setup', hold: 0.4, text: '教材は The Rust Programming Language の第 11 章。\n画面の出力は、手元の Mac で動かして録った。', yomi: '教材は、ザ ラスト プログラミング ランゲージの、第11章。画面の出力は、手元のマックで、動かして録った。' },
  // --- 1 テスト関数の形
  { id: 'ch1', text: '1. テスト関数の形', yomi: 'まずは、テスト関数の形。' },
  { id: 'l1101', hold: 0.6, text: 'cargo new adder --lib で、ライブラリを作る。\nsrc/lib.rs に、テストのひな形が入っている。\n#[test] が付いた関数が、テスト。', yomi: 'カーゴ ニュー、アダー、ハイフン ハイフン リブで、ライブラリを作る。リブ ドット アール エスに、テストのひな形が、入っている。テスト属性が付いた関数が、テスト。' },
  { id: 'l1101run', hold: 0.6, text: 'cargo test で、テストを全部動かす。\ntests::it_works は ok。\n1 passed、0 failed。', yomi: 'カーゴ テストで、テストを全部動かす。テスツの、イット ワークスは、オーケー。1つ通って、失敗はゼロ。' },
  { id: 'l1103', hold: 0.6, text: 'Listing 11-3。テストを 1 つ足す。\n中で panic! すると、そのテストは失敗。\nテストは、それぞれ別のスレッドで動く。', yomi: 'リスティング、11の3。テストを、1つ足す。中でパニックすると、そのテストは、失敗。テストは、それぞれ、別のスレッドで動く。' },
  { id: 'l1103run', hold: 0.6, text: '手元で動かすと、another が FAILED。\n17 行目で、Make this test fail と\nパニックした、と出た。', yomi: '手元で動かすと、アナザーが、失敗。17行目で、メイク ディス テスト フェイルと、パニックした、と出た。' },
  // --- 2 assert!
  { id: 'ch2', text: '2. assert! で確かめる', yomi: '次は、アサートで確かめる。' },
  { id: 'l1106', hold: 0.6, text: 'assert! は、true なら何もしない。\nfalse なら panic! する。\nuse super::* で、外の Rectangle を使う。', yomi: 'アサートは、トゥルーなら、何もしない。フォールスなら、パニックする。ユース スーパーで、外のレクタングルを使う。' },
  { id: 'n02', hold: 0.6, text: '小さいほうは、大きいほうを入れられない。\n結果は false なので、! で反転させる。\n手元でも、2 つとも ok。', yomi: '小さいほうは、大きいほうを、入れられない。結果はフォールスなので、ビックリマークで、反転させる。手元でも、2つとも、オーケー。' },
  { id: 'n03', hold: 0.6, text: 'わざとバグを入れる。\n幅の比べ方を、> から < に。\nテストが、バグを見つけた。', yomi: 'わざと、バグを入れる。幅の比べ方を、大なりから、小なりに。テストが、バグを見つけた。' },
  // --- 3 assert_eq! と assert_ne!
  { id: 'ch3', text: '3. assert_eq! と assert_ne!', yomi: '次は、アサート イーキューと、アサート エヌイー。' },
  { id: 'l1107', hold: 0.6, text: 'Listing 11-7。add_two は、2 を足す。\nassert_eq! で、結果が 4 と等しいか確かめる。\n手元で動かすと、ok。', yomi: 'リスティング、11の7。アド ツーは、2を足す。アサート イーキューで、結果が、4と等しいか、確かめる。手元で動かすと、オーケー。' },
  { id: 'n04', hold: 0.6, text: '2 ではなく 3 を足すバグを入れる。\n失敗すると、2 つの値も出る。\nleft は 5、right は 4。', yomi: '2ではなく、3を足す、バグを入れる。失敗すると、2つの値も出る。レフトは5、ライトは4。' },
  { id: 'leftright', hold: 0.6, text: 'Rust では、left と right の順番は自由。\nassert_ne! は、等しくなければ通る。\nならない値が分かるときに使う。', yomi: 'ラストでは、レフトとライトの、順番は自由。アサート エヌイーは、等しくなければ通る。ならない値が、分かるときに使う。' },
  { id: 'traits', hold: 0.6, text: '比べるには PartialEq、\n値を出すには Debug が要る。\n自分の型には、derive で付ける。', yomi: '比べるには、パーシャル イーキュー、値を出すには、デバッグが要る。自分の型には、デライブで付ける。' },
  // --- 4 独自のメッセージ
  { id: 'ch4', text: '4. 失敗のメッセージ', yomi: '次は、失敗のメッセージ。' },
  { id: 'n05', hold: 0.6, text: '名前であいさつする greeting。\n前のあいさつは変わりそうなので、\n名前が入っているかだけ確かめる。', yomi: '名前で、あいさつする、グリーティング。前のあいさつは、変わりそうなので、名前が、入っているかだけ、確かめる。' },
  { id: 'n06', hold: 0.6, text: '名前を入れ忘れるバグ。\n手元の出力は、確かめた式だけ。\n実際の値が分からない。', yomi: '名前を、入れ忘れるバグ。手元の出力は、確かめた式だけ。実際の値が、分からない。' },
  { id: 'n07', hold: 0.6, text: 'assert! の後ろに、format! と同じ形で\nメッセージを足す。\n手元では、値が Hello! だったと出た。', yomi: 'アサートの後ろに、フォーマットと同じ形で、メッセージを足す。手元では、値が、ハローだったと出た。' },
  // --- 5 should_panic
  { id: 'ch5', text: '5. パニックを確かめる', yomi: '次は、パニックを確かめる。' },
  { id: 'l1108', hold: 0.6, text: 'Guess::new は、1 から 100 の外でパニック。\n#[should_panic] を付けると、\nパニックしたら通る。手元でも ok。', yomi: 'ゲスの、ニューは、1から100の外で、パニック。シュッド パニックを付けると、パニックしたら通る。手元でも、オーケー。' },
  { id: 'n08', hold: 0.6, text: '100 より大きい、の条件を消す。\n200 でもパニックしないので、失敗。\n「パニックしなかった」と出た。', yomi: '100より大きい、の条件を消す。200でも、パニックしないので、失敗。パニックしなかった、と出た。' },
  { id: 'l1109', hold: 0.6, text: 'should_panic だけだと、\n別の理由のパニックでも通ってしまう。\nexpected で、メッセージの一部を指定する。', yomi: 'シュッド パニックだけだと、別の理由の、パニックでも、通ってしまう。エクスペクテッドで、メッセージの一部を、指定する。' },
  { id: 'n09', hold: 0.6, text: '2 つの panic! の中身を入れ替える。\nパニックはしたが、言葉が違う。\n手元でも、期待した文字列がない、と失敗。', yomi: '2つの、パニックの中身を、入れ替える。パニックはしたが、言葉が違う。手元でも、期待した文字列がない、と失敗。' },
  // --- 6 Result
  { id: 'ch6', text: '6. Result を返すテスト', yomi: '最後は、リザルトを返すテスト。' },
  { id: 'n10', hold: 0.6, text: 'テストは、Result も返せる。\n通れば Ok、だめなら Err。\n? 演算子が使える。手元でも ok。', yomi: 'テストは、リザルトも返せる。通れば、オーケー、だめなら、エラー。はてな演算子が使える。手元でも、オーケー。' },
  { id: 'resultnote', hold: 0.6, text: 'Result を返すテストに、\nshould_panic は付けられない。\nErr になることは、is_err で確かめる。', yomi: 'リザルトを返すテストに、シュッド パニックは、付けられない。エラーになることは、イズ エラーで確かめる。' },
  // --- まとめ
  { id: 'recap', hold: 0.5, text: '#[test] でテストを書き、\nassert! たちで結果を確かめる。\nパニックは should_panic で確かめる。', yomi: 'テスト属性で、テストを書き、アサートたちで、結果を確かめる。パニックは、シュッド パニックで確かめる。' },
  { id: 'answer', hold: 0.5, text: '答え。確かめる関数をコードで書き、\ncargo test でまとめて動かす。\nバグを入れると、すぐ失敗が見える。', yomi: '答え。確かめる関数を、コードで書き、カーゴ テストで、まとめて動かす。バグを入れると、すぐ失敗が見える。' },
  { id: 'outro', text: '教材は The Rust Programming Language 第 11 章。次は、テストの動かし方。', yomi: '教材は、ザ ラスト プログラミング ランゲージ、第11章。次は、テストの動かし方。じゃあ、また。' },
];
