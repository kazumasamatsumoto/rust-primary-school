/**
 * 第 46 回「crates.io に公開する・ドキュメントコメント・pub use・メタデータ・cargo publish と yank」
 * （The Rust Programming Language 第 14 章 14.2）。
 * 根拠: book/src/ch14-02-publishing-to-crates-io.md と book/listings/ch14-more-about-cargo（code.ts）、
 * 手元の Mac（rustc 1.100.1・cargo 1.100.1）で本当に動かして録った出力 recorded/ep46（logs.ts）。
 *   doc      … cargo new my_crate --lib に Listing 14-1 を入れて cargo test（Doc-tests が 1 つ通る）・cargo doc
 *   docfail  … add_one の中身を x + 2 に変えて cargo test（ドキュメントの例が FAILED）
 *   art      … pub use を足した Listing 14-5 の lib.rs に、Listing 14-4 の main.rs（長い use）と Listing 14-6 の main.rs（短い use）を
 *              それぞれ置いて cargo build（どちらも通る。mix の引数が未使用という warning は画面で省略）
 *   publish  … cargo new guessing_game を cargo publish --dry-run（本当には上げない。本文にないオプションなので、手元で確かめたことだけ言う）
 *              メタデータなし → warning に description・license。本の Cargo.toml にした後 → その 2 つが warning から消える
 * 本当の cargo publish・cargo login・cargo yank は動かしていない（公開は取り消せない・トークンが要る）。その部分は本文の説明と本の例だけ。
 * 問い「自分のクレートを、ほかの人に使ってもらうには？」に、
 * /// で説明と例を書き、pub use で使いやすい入口を作り、Cargo.toml に説明とライセンスを書いて cargo publish、で答える。
 */
import type { Line } from '../../makeVideo';

export const SCRIPT: Line[] = [
  // --- 導入
  { id: 'hook', hold: 0.4, text: 'rand のようなクレートは、\ncrates.io から借りてきて使える。\nその逆に、自分のクレートを配ることもできる。', yomi: 'ランドのような、クレートは、クレーツ アイオーから、借りてきて使える。その逆に、自分のクレートを、配ることもできる。' },
  { id: 'question', hold: 0.4, text: '自分のクレートを、\nほかの人に使ってもらうには？', yomi: '自分のクレートを、ほかの人に、使ってもらうには。' },
  { id: 'setup', hold: 0.4, text: '教材は The Rust Programming Language の第 14 章。\n出力は、手元の Mac で動かして録った。', yomi: '教材は、ザ ラスト プログラミング ランゲージの、第14章。出力は、手元のマックで、動かして録った。' },
  // --- 1 ドキュメントコメント
  { id: 'ch1', text: '1. ドキュメントコメント', yomi: 'まずは、ドキュメント コメント。' },
  { id: 'triple', hold: 0.5, text: 'ふつうのコメントは、スラッシュ 2 本。\n説明書用のコメントは、3 本。\nMarkdown で書け、HTML の説明書になる。', yomi: 'ふつうのコメントは、スラッシュ2本。説明書用の、コメントは、3本。マークダウンで書け、エイチティーエムエルの、説明書になる。' },
  { id: 'listing', hold: 0.5, text: '関数のすぐ上に書く。\n何をするか、\nそして Examples の見出しの下に、使い方の例。', yomi: '関数の、すぐ上に書く。何をするか。そして、イグザンプルズの見出しの下に、使い方の例。' },
  { id: 'cargodoc', hold: 0.5, text: 'cargo doc で、HTML の説明書ができる。\n置き場所は target/doc。\n--open を付けると、ブラウザで開く。', yomi: 'カーゴ ドックで、エイチティーエムエルの、説明書ができる。置き場所は、ターゲットの、ドック。オープンを付けると、ブラウザで開く。' },
  { id: 'sections', hold: 0.5, text: 'よく使う見出しは、ほかにも。\nPanics はパニックする場合、Errors は返すエラー、\nSafety は安全でない理由。', yomi: 'よく使う見出しは、ほかにも。パニックスは、パニックする場合。エラーズは、返すエラー。セーフティは、安全でない理由。' },
  { id: 'doctest', hold: 0.5, text: 'しかも cargo test は、\n説明書の中の例も、テストとして動かす。\n手元でも、Doc-tests が 1 つ通った。', yomi: 'しかも、カーゴ テストは、説明書の中の例も、テストとして動かす。手元でも、ドック テストが、1つ通った。' },
  { id: 'change', hold: 0.4, text: '試しに、関数の中身を\nx + 2 に変えてみた。\n例のほうは、6 になるはずのまま。', yomi: '試しに、関数の中身を、エックス たす 2に、変えてみた。例のほうは、6になるはずの、まま。' },
  { id: 'failed', hold: 0.5, text: 'cargo test で、例が FAILED。\n6 のはずが 7。\n説明書と中身のずれを、テストが見つける。', yomi: 'カーゴ テストで、例が、フェイルド。6のはずが、7。説明書と、中身のずれを、テストが見つける。' },
  { id: 'inner', hold: 0.5, text: 'スラッシュ 2 本とびっくりマークは、\nそれを含むものの説明。\nlib.rs の頭に書けば、クレート全体の説明になる。', yomi: 'スラッシュ2本と、びっくりマークは、それを含むものの、説明。リブ ドット アール エスの頭に書けば、クレート全体の、説明になる。' },
  // --- 2 pub use
  { id: 'ch2', text: '2. pub use で入口を作る', yomi: '次は、パブ ユースで、入口を作る。' },
  { id: 'art', hold: 0.5, text: '例は、art というライブラリ。\nkinds モジュールに色の enum、\nutils モジュールに mix 関数。', yomi: '例は、アートという、ライブラリ。カインズ モジュールに、色のイーナム。ユーティルズ モジュールに、ミックス関数。' },
  { id: 'olduse', hold: 0.5, text: '使う側は、どのモジュールに\n何があるかを知って、\n長い道のりの use を書くことになる。', yomi: '使う側は、どのモジュールに、何があるかを知って、長い道のりの、ユースを、書くことになる。' },
  { id: 'pubuse', hold: 0.5, text: 'そこで、lib.rs に pub use を足す。\n再エクスポート、つまり、\n奥にあるものを、一番上でも公開する。', yomi: 'そこで、リブ ドット アール エスに、パブ ユースを足す。再エクスポート、つまり、奥にあるものを、一番上でも、公開する。' },
  { id: 'newuse', hold: 0.5, text: 'すると使う側は、\nモジュールの名前を書かずに\nart のすぐ下から使える。', yomi: 'すると、使う側は、モジュールの名前を、書かずに、アートの、すぐ下から使える。' },
  { id: 'built', hold: 0.5, text: '手元で、両方の書き方をビルドした。\nどちらも通る。\n古い長い道のりも、使えるまま。', yomi: '手元で、両方の書き方を、ビルドした。どちらも通る。古い、長い道のりも、使えるまま。' },
  { id: 'decouple', hold: 0.5, text: '中の作りは、変えなくていい。\n使う人への見せ方だけを、\n別に整えられる。', yomi: '中の作りは、変えなくていい。使う人への、見せ方だけを、別に、整えられる。' },
  // --- 3 公開する
  { id: 'ch3', text: '3. crates.io に公開する', yomi: '次は、クレーツ アイオーに、公開する。' },
  { id: 'account', hold: 0.5, text: 'まず crates.io に GitHub でログインし、\nAPI トークンをもらって cargo login。\nトークンは秘密。人に見せない。', yomi: 'まず、クレーツ アイオーに、ギットハブでログインし、エーピーアイ トークンをもらって、カーゴ ログイン。トークンは、秘密。人に見せない。' },
  { id: 'dryrun', hold: 0.5, text: 'ここからは cargo publish に\n--dry-run を付けて試した。\n本当には上げず、確かめるだけ。', yomi: 'ここからは、カーゴ パブリッシュに、ドライ ランを付けて、試した。本当には、上げず、確かめるだけ。' },
  { id: 'name', hold: 0.5, text: '名前は、早い者勝ち。\nguessing_game は、もう crates.io にある、と\n警告が出た。', yomi: '名前は、早い者勝ち。ゲッシング ゲームは、もう、クレーツ アイオーにある、と、警告が出た。' },
  { id: 'nometa', hold: 0.5, text: 'もう 1 つの警告は、説明やライセンスがないこと。\n本によると、このまま公開すると\nエラーになる。', yomi: 'もう1つの警告は、説明や、ライセンスが、ないこと。本によると、このまま公開すると、エラーになる。' },
  { id: 'meta', hold: 0.5, text: 'Cargo.toml に、1、2 文の説明と、\nライセンスの識別子を足す。\nMIT OR Apache-2.0 は、Rust 自身と同じ。', yomi: 'カーゴ トムルに、1、2文の説明と、ライセンスの、識別子を足す。エムアイティー オア アパッチ 2は、ラスト自身と、同じ。' },
  { id: 'metaout', hold: 0.5, text: 'もう一度 --dry-run。\n警告から description と license が消えた。\n最後に、試しなので上げない、と出る。', yomi: 'もう一度、ドライ ラン。警告から、ディスクリプションと、ライセンスが、消えた。最後に、試しなので、上げない、と出る。' },
  { id: 'permanent', hold: 0.5, text: '本番の cargo publish は、取り消せない。\n同じ版は上書きできない。\n直したら、version を上げて、もう一度 publish。', yomi: '本番の、カーゴ パブリッシュは、取り消せない。同じ版は、上書きできない。直したら、バージョンを上げて、もう一度、パブリッシュ。' },
  { id: 'yank', hold: 0.5, text: '壊れた版は、cargo yank。\n新しいプロジェクトは、その版を選ばなくなる。\nCargo.lock がある今のプロジェクトは、壊れない。', yomi: '壊れた版は、カーゴ ヤンク。新しいプロジェクトは、その版を、選ばなくなる。カーゴ ロックがある、今のプロジェクトは、壊れない。' },
  { id: 'secret', hold: 0.5, text: '--undo で取り消せる。\nただし yank は、コードを消さない。\nうっかり上げた秘密は、すぐ取り替える。', yomi: 'アンドゥで、取り消せる。ただし、ヤンクは、コードを消さない。うっかり上げた秘密は、すぐ、取り替える。' },
  // --- まとめ
  { id: 'recap', hold: 0.5, text: 'スラッシュ 3 本で説明書、例はテストにもなる。\npub use で使いやすい入口。\ndescription と license を書いて、cargo publish。', yomi: 'スラッシュ3本で、説明書。例は、テストにもなる。パブ ユースで、使いやすい入口。ディスクリプションと、ライセンスを書いて、カーゴ パブリッシュ。' },
  { id: 'answer', hold: 0.5, text: '答え。説明書と、使いやすい入口と、\n説明とライセンスを用意して、\ncargo publish で crates.io に上げる。', yomi: '答え。説明書と、使いやすい入口と、説明と、ライセンスを、用意して、カーゴ パブリッシュで、クレーツ アイオーに上げる。' },
  { id: 'outro', text: '教材は The Rust Programming Language 第 14 章。次は、Cargo のワークスペース。', yomi: '教材は、ザ ラスト プログラミング ランゲージ、第14章。次は、カーゴの、ワークスペース。じゃあ、また。' },
];
