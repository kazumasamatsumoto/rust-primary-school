/**
 * 第 47 回「Cargo のワークスペース・members・target の共有・path 依存・cargo run -p・Cargo.lock は 1 つ・cargo test -p」
 * （The Rust Programming Language 第 14 章 14.3）。
 * 根拠: book/src/ch14-03-cargo-workspaces.md と book/listings/ch14-more-about-cargo（code.ts）、
 * 手元の Mac（rustc 1.100.1・cargo 1.100.1）で本当に動かして録った出力 recorded/ep47（logs.ts）。
 *   ws   … mkdir add に本の Cargo.toml（[workspace]）を置き、cargo new adder・cargo new add_one --lib、
 *          Listing 14-7 を入れて cargo build・cargo run -p adder。cargo clean のあと adder の中で cargo build して、adder に target ができないことを確かめた
 *          （手元の cargo は members を名前順 ["add_one","adder"] に並べた。本では ["adder", "add_one"]）
 *   rand … add_one に rand = "0.10.1" と use rand; → cargo build（warning 1 つ）。Cargo.lock は一番上の 1 つだけ。
 *          adder に use rand; だけ足す → E0432。adder/Cargo.toml にも rand を足す → 通る。Cargo.lock の rand は 1 つのまま（手元では 0.10.4）
 *   test … add_one にテストを足して cargo test（全部のクレート）・cargo test -p add_one（add_one だけ）
 * 問い「関係するいくつものパッケージを、まとめて扱うには？」に、
 * ワークスペースにまとめれば、Cargo.lock と target を共有し、-p で 1 つを選べる、で答える。
 */
import type { Line } from '../../makeVideo';

export const SCRIPT: Line[] = [
  // --- 導入
  { id: 'hook', hold: 0.4, text: 'ライブラリが育ってくると、\nいくつかのクレートに\n分けたくなる。', yomi: 'ライブラリが、育ってくると、いくつかの、クレートに、分けたくなる。' },
  { id: 'question', hold: 0.4, text: '関係するいくつものパッケージを、\nまとめて扱うには？', yomi: '関係する、いくつものパッケージを、まとめて扱うには。' },
  { id: 'setup', hold: 0.4, text: '教材は The Rust Programming Language の第 14 章。\n出力は、手元の Mac で動かして録った。', yomi: '教材は、ザ ラスト プログラミング ランゲージの、第14章。出力は、手元のマックで、動かして録った。' },
  // --- 1 ワークスペースを作る
  { id: 'ch1', text: '1. ワークスペースを作る', yomi: 'まずは、ワークスペースを作る。' },
  { id: 'what', hold: 0.5, text: 'ワークスペースは、パッケージの集まり。\nCargo.lock と、出力の target フォルダを\nみんなで共有する。', yomi: 'ワークスペースは、パッケージの集まり。カーゴ ロックと、出力の、ターゲット フォルダを、みんなで共有する。' },
  { id: 'plan', hold: 0.5, text: '作るのは、add というワークスペース。\nバイナリの adder が、\nライブラリの add_one を使う。', yomi: '作るのは、アッドという、ワークスペース。バイナリの、アダーが、ライブラリの、アッド ワンを使う。' },
  { id: 'wstoml', hold: 0.5, text: 'add フォルダに Cargo.toml を置く。\npackage の節はなく、workspace の節だけ。\nresolver は、一番新しい 3。', yomi: 'アッド フォルダに、カーゴ トムルを置く。パッケージの節はなく、ワークスペースの節だけ。リゾルバーは、一番新しい、3。' },
  { id: 'cargonew', hold: 0.5, text: 'その中で cargo new adder。\nワークスペースの一員として加えた、と出て、\nmembers に adder が書き足された。', yomi: 'その中で、カーゴ ニュー アダー。ワークスペースの、一員として加えた、と出て、メンバーズに、アダーが、書き足された。' },
  { id: 'tree', hold: 0.5, text: 'cargo build のあとの中身。\ntarget フォルダは、一番上に 1 つだけ。\nadder の中にはない。', yomi: 'カーゴ ビルドの、あとの中身。ターゲット フォルダは、一番上に、1つだけ。アダーの中には、ない。' },
  { id: 'shared', hold: 0.5, text: 'クレートどうしは、互いに頼り合う。\ntarget が別々だと、相手を何度もコンパイルし直す。\n共有すれば、そのむだがない。', yomi: 'クレートどうしは、互いに、頼り合う。ターゲットが、別々だと、相手を、何度も、コンパイルし直す。共有すれば、そのむだがない。' },
  // --- 2 クレートどうしをつなぐ
  { id: 'ch2', text: '2. クレートどうしをつなぐ', yomi: '次は、クレートどうしを、つなぐ。' },
  { id: 'addone', hold: 0.5, text: '2 つ目は cargo new add_one --lib。\nmembers に add_one も加わった。\n手元では、名前の順に並んだ。', yomi: '2つ目は、カーゴ ニュー アッド ワン、リブ。メンバーズに、アッド ワンも、加わった。手元では、名前の順に、並んだ。' },
  { id: 'addonelib', hold: 0.4, text: 'add_one の lib.rs には、\n1 を足すだけの関数、add_one。', yomi: 'アッド ワンの、リブ ドット アール エスには、1を足すだけの関数、アッド ワン。' },
  { id: 'pathdep', hold: 0.5, text: '同じワークスペースでも、\n頼り合うとは決めつけない。\nadder の Cargo.toml に、path で書く。', yomi: '同じ、ワークスペースでも、頼り合うとは、決めつけない。アダーの、カーゴ トムルに、パスで書く。' },
  { id: 'mainrs', hold: 0.4, text: 'adder の main から、\nadd_one クレートの\nadd_one 関数を呼ぶ。', yomi: 'アダーの、メインから、アッド ワン クレートの、アッド ワン関数を呼ぶ。' },
  { id: 'build', hold: 0.5, text: '一番上の add で cargo build。\nadd_one が先、adder が後に\nコンパイルされた。', yomi: '一番上の、アッドで、カーゴ ビルド。アッド ワンが先、アダーが後に、コンパイルされた。' },
  { id: 'runp', hold: 0.5, text: '動かすときは、-p でパッケージを選ぶ。\ncargo run -p adder。\n10 に 1 を足して、11。', yomi: '動かすときは、ピーで、パッケージを選ぶ。カーゴ ラン ピー アダー。10に1を足して、11。' },
  { id: 'fromsub', hold: 0.5, text: '試しに、adder の中で cargo build した。\nそれでも、出来たものは一番上の target へ。\nadder に target はできない。', yomi: '試しに、アダーの中で、カーゴ ビルドした。それでも、出来たものは、一番上の、ターゲットへ。アダーに、ターゲットは、できない。' },
  // --- 3 外のクレートを使う
  { id: 'ch3', text: '3. 外のクレートを使う', yomi: '次は、外のクレートを使う。' },
  { id: 'randdep', hold: 0.5, text: 'add_one の Cargo.toml に rand を足し、\nuse rand; を書いて cargo build。\nrand が入り、使っていないという警告が 1 つ。', yomi: 'アッド ワンの、カーゴ トムルに、ランドを足し、ユース ランドを書いて、カーゴ ビルド。ランドが入り、使っていないという、警告が、1つ。' },
  { id: 'onelock', hold: 0.5, text: 'Cargo.lock は、一番上の 1 つだけ。\nだから、どのクレートも\n同じ版の依存を使う。', yomi: 'カーゴ ロックは、一番上の、1つだけ。だから、どのクレートも、同じ版の、依存を使う。' },
  { id: 'norand', hold: 0.5, text: 'では adder でも use rand; と書くと？\nエラー。rand という外のクレートはない。\n自分の Cargo.toml に書いていないから。', yomi: 'では、アダーでも、ユース ランドと書くと。エラー。ランドという、外のクレートはない。自分の、カーゴ トムルに、書いていないから。' },
  { id: 'fixrand', hold: 0.5, text: 'adder の Cargo.toml にも rand を足すと、通る。\nCargo.lock の rand は、1 つのまま。\n同じ版を、みんなで使う。', yomi: 'アダーの、カーゴ トムルにも、ランドを足すと、通る。カーゴ ロックの、ランドは、1つのまま。同じ版を、みんなで使う。' },
  // --- 4 テストと公開
  { id: 'ch4', text: '4. テストと公開', yomi: '次は、テストと公開。' },
  { id: 'testcode', hold: 0.4, text: 'add_one にテストを 1 つ足す。\n2 に 1 を足すと、3。', yomi: 'アッド ワンに、テストを1つ足す。2に1を足すと、3。' },
  { id: 'cargotest', hold: 0.5, text: '一番上で cargo test。\nワークスペースの全部のクレートを試す。\nadd_one は 1 つ通り、adder は 0 個。', yomi: '一番上で、カーゴ テスト。ワークスペースの、全部のクレートを試す。アッド ワンは、1つ通り、アダーは、0個。' },
  { id: 'testp', hold: 0.5, text: '1 つだけ試すなら、ここでも -p。\ncargo test -p add_one。\nadder のテストは動かない。', yomi: '1つだけ試すなら、ここでも、ピー。カーゴ テスト ピー アッド ワン。アダーのテストは、動かない。' },
  { id: 'publish', hold: 0.5, text: 'crates.io に公開するときは、\nクレートを 1 つずつ。\ncargo publish でも、-p で選ぶ。', yomi: 'クレーツ アイオーに、公開するときは、クレートを、1つずつ。カーゴ パブリッシュでも、ピーで選ぶ。' },
  // --- まとめ
  { id: 'recap', hold: 0.5, text: 'workspace の節と members。\nCargo.lock と target は 1 つを共有。\nつなぐのは path、選ぶのは -p。', yomi: 'ワークスペースの節と、メンバーズ。カーゴ ロックと、ターゲットは、1つを共有。つなぐのは、パス。選ぶのは、ピー。' },
  { id: 'answer', hold: 0.5, text: '答え。ワークスペースにまとめる。\n依存の版と出力を共有し、\n-p で 1 つを選んで動かす。', yomi: '答え。ワークスペースに、まとめる。依存の版と、出力を共有し、ピーで、1つを選んで、動かす。' },
  { id: 'outro', text: '教材は The Rust Programming Language 第 14 章。次は、cargo install。', yomi: '教材は、ザ ラスト プログラミング ランゲージ、第14章。次は、カーゴ インストール。じゃあ、また。' },
];
