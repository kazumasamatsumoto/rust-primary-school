/**
 * 第 49 回「Cargo を自分のコマンドで広げる・cargo-something と cargo something・cargo --list・clippy と fmt・第 14 章のまとめ」
 * （The Rust Programming Language 第 14 章 14.5）。
 * 根拠: book/src/ch14-05-extending-cargo.md（code.ts は本文の段落そのもの）、
 * 手元の Mac（rustc 1.100.1・cargo 1.100.1）で本当に動かして録った出力 recorded/ep49（logs.ts）。
 *   builtin … $HOME/.cargo/bin に cargo-clippy・cargo-fmt・cargo-miri がある。cargo --list の clippy と fmt。
 *             cargo fmt --version・cargo clippy --version
 *   make    … 手元の ~/.cargo/bin を変えないよう、CARGO_INSTALL_ROOT を一時フォルダにして録った。
 *             cargo hello → no such command。cargo new cargo-hello（中身はいつもの Hello, world!）を cargo install --path で入れる
 *   run     … PATH に足して which cargo-hello・cargo-hello・cargo hello（どちらも Hello, world!）・cargo --list | grep hello・
 *             cargo uninstall cargo-hello のあと、cargo hello はまた no such command
 *             （clippy・fmt の例、--path・uninstall・CARGO_INSTALL_ROOT は本文にない。手元で動かして確かめた）
 * 問い「Cargo に、自分のコマンドを足すには？」に、
 * cargo-名前 というバイナリを PATH に置けば、cargo 名前 で動く、で答える。
 */
import type { Line } from '../../makeVideo';

export const SCRIPT: Line[] = [
  // --- 導入
  { id: 'hook', hold: 0.4, text: 'cargo build、cargo run、cargo test。\nCargo のコマンドは、最初から決まったものだけ？', yomi: 'カーゴ ビルド、カーゴ ラン、カーゴ テスト。カーゴのコマンドは、最初から、決まったものだけ。' },
  { id: 'question', hold: 0.4, text: 'Cargo に、\n自分のコマンドを足すには？', yomi: 'カーゴに、自分のコマンドを、足すには。' },
  { id: 'setup', hold: 0.4, text: '教材は The Rust Programming Language の第 14 章。\n出力は、手元の Mac で動かして録った。', yomi: '教材は、ザ ラスト プログラミング ランゲージの、第14章。出力は、手元のマックで、動かして録った。' },
  // --- 1 Cargo は広げられる
  { id: 'ch1', text: '1. Cargo は広げられる', yomi: 'まずは、カーゴは、広げられる。' },
  { id: 'subcmd', hold: 0.5, text: 'cargo のあとに書く build や run を、\nサブコマンドと呼ぶ。\nCargo の中の、小さなコマンド。', yomi: 'カーゴのあとに書く、ビルドや、ランを、サブコマンドと呼ぶ。カーゴの中の、小さなコマンド。' },
  { id: 'design', hold: 0.5, text: 'Cargo は、Cargo 自身に手を入れずに、\n新しいサブコマンドを足せるように作られている。', yomi: 'カーゴは、カーゴ自身に、手を入れずに、新しい、サブコマンドを、足せるように、作られている。' },
  { id: 'rule', hold: 0.5, text: '決まりは 1 つ。\nPATH の中に cargo-something という名前の\nバイナリがあれば、cargo something で動く。', yomi: '決まりは、1つ。パスの中に、カーゴ ハイフン サムシング、という名前の、バイナリがあれば、カーゴ サムシングで、動く。' },
  { id: 'booktext', hold: 0.5, text: '本文はこう。\nこうしたコマンドは、\ncargo --list の一覧にも出る。', yomi: '本文は、こう。こうしたコマンドは、カーゴ、リストの、一覧にも出る。' },
  // --- 2 身近な例
  { id: 'ch2', text: '2. 身近な例：clippy と fmt', yomi: '次は、身近な例。クリッピーと、フォーマット。' },
  { id: 'binls', hold: 0.5, text: 'rustup で入れた .cargo/bin をのぞくと、\ncargo- で始まるバイナリが 3 つ。\ncargo-clippy、cargo-fmt、cargo-miri。', yomi: 'ラスト アップで入れた、ドット カーゴの、ビンを、のぞくと、カーゴ ハイフンで始まる、バイナリが、3つ。カーゴ クリッピー、カーゴ フォーマット、カーゴ ミリ。' },
  { id: 'listed', hold: 0.5, text: 'cargo --list には、\nclippy と fmt が並んでいる。\nCargo の一部のように見える。', yomi: 'カーゴ、リストには、クリッピーと、フォーマットが、並んでいる。カーゴの、一部のように、見える。' },
  { id: 'versions', hold: 0.5, text: 'cargo fmt は rustfmt、\ncargo clippy は clippy の版を出した。\nどちらも、Cargo とは別のプログラム。', yomi: 'カーゴ フォーマットは、ラスト フォーマット、カーゴ クリッピーは、クリッピーの、版を出した。どちらも、カーゴとは、別のプログラム。' },
  // --- 3 自分で作ってみる
  { id: 'ch3', text: '3. 自分で作ってみる', yomi: '次は、自分で、作ってみる。' },
  { id: 'nosuch', hold: 0.5, text: 'まず cargo hello。\nそんなコマンドはない、とエラー。\nヒントは、cargo-hello を探せ。', yomi: 'まず、カーゴ ハロー。そんなコマンドは、ない、とエラー。ヒントは、カーゴ ハイフン ハローを、探せ。' },
  { id: 'new', hold: 0.5, text: 'cargo new cargo-hello で作る。\n名前を cargo- で始めるのがポイント。\n中身は、いつもの Hello, world!。', yomi: 'カーゴ ニュー、カーゴ ハイフン ハローで作る。名前を、カーゴ ハイフンで、始めるのが、ポイント。中身は、いつもの、ハロー ワールド。' },
  { id: 'install', hold: 0.5, text: 'cargo install --path で入れる。\nふだんの .cargo/bin を変えないよう、\n入れる先は一時フォルダにした。', yomi: 'カーゴ インストール、パスで入れる。ふだんの、ドット カーゴの、ビンを、変えないよう、入れる先は、一時フォルダにした。' },
  { id: 'path', hold: 0.5, text: 'そのフォルダを PATH に足すと、\nwhich cargo-hello で見つかる。', yomi: 'そのフォルダを、パスに足すと、ウィッチ、カーゴ ハイフン ハローで、見つかる。' },
  { id: 'direct', hold: 0.5, text: 'cargo-hello と打てば、\nふつうのコマンドとして動く。', yomi: 'カーゴ ハイフン ハローと打てば、ふつうのコマンドとして、動く。' },
  { id: 'cargohello', hold: 0.5, text: 'そして cargo hello。\nさっきはエラーだったのに、\n同じ Hello, world! が出た。', yomi: 'そして、カーゴ ハロー。さっきは、エラーだったのに、同じ、ハロー ワールドが出た。' },
  { id: 'inlist', hold: 0.5, text: 'cargo --list にも、\nhello が加わった。', yomi: 'カーゴ、リストにも、ハローが、加わった。' },
  { id: 'uninstall', hold: 0.5, text: 'cargo uninstall で外すと、\ncargo hello は、またエラーに戻る。\nCargo は、PATH から cargo-hello を探して動かしている。', yomi: 'カーゴ アンインストールで、外すと、カーゴ ハローは、また、エラーに戻る。カーゴは、パスから、カーゴ ハイフン ハローを、探して、動かしている。' },
  // --- 4 cargo install と組み合わせる
  { id: 'ch4', text: '4. cargo install と組み合わせる', yomi: '次は、カーゴ インストールと、組み合わせる。' },
  { id: 'combo', hold: 0.5, text: 'crates.io の cargo- で始まる道具を\ncargo install で入れれば、\nそのまま Cargo の新しいコマンドになる。', yomi: 'クレーツ アイオーの、カーゴ ハイフンで始まる、道具を、カーゴ インストールで入れれば、そのまま、カーゴの、新しいコマンドになる。' },
  { id: 'convenient', hold: 0.5, text: '組み込みのコマンドと同じように使える。\n本は、これを Cargo の設計の\nとても便利なところ、と言っている。', yomi: '組み込みの、コマンドと、同じように使える。本は、これを、カーゴの設計の、とても便利なところ、と言っている。' },
  // --- 5 第 14 章のまとめ
  { id: 'ch5', text: '5. 第 14 章のまとめ', yomi: '最後に、第14章の、まとめ。' },
  { id: 'chapter', hold: 0.5, text: '第 14 章で見たのは、\nリリースプロファイル、crates.io への公開、\nワークスペース、cargo install、そして今回。', yomi: '第14章で見たのは、リリース プロファイル、クレーツ アイオーへの、公開、ワークスペース、カーゴ インストール、そして、今回。' },
  { id: 'ecosystem', hold: 0.5, text: 'Cargo と crates.io で、コードを共有できる。\nそれが、Rust のエコシステム、つまり道具の集まりを、\nいろいろな仕事に役立つものにしている。', yomi: 'カーゴと、クレーツ アイオーで、コードを、共有できる。それが、ラストの、エコシステム、つまり、道具の集まりを、いろいろな仕事に、役立つものにしている。' },
  { id: 'stdlib', hold: 0.5, text: '標準ライブラリは、小さくて安定。\nクレートは、言語とは別の歩みで、\n共有し、使い、よくしていける。', yomi: '標準ライブラリは、小さくて、安定。クレートは、言語とは、別の歩みで、共有し、使い、よくしていける。' },
  { id: 'share', hold: 0.5, text: '自分に役立ったコードは、\n遠慮せず crates.io で共有しよう。\nきっと、だれかの役にも立つ。', yomi: '自分に、役立った、コードは、遠慮せず、クレーツ アイオーで、共有しよう。きっと、だれかの、役にも立つ。' },
  // --- まとめ
  { id: 'recap', hold: 0.5, text: 'cargo-名前 のバイナリは、cargo 名前 で動く。\ncargo --list にも出る。\ncargo install で入れれば、すぐ使える。', yomi: 'カーゴ ハイフン、名前の、バイナリは、カーゴ 名前で、動く。カーゴ、リストにも出る。カーゴ インストールで、入れれば、すぐ使える。' },
  { id: 'answer', hold: 0.5, text: '答え。cargo-名前 というバイナリを、\nPATH の通ったところに置く。\nそれだけで cargo 名前 が動く。', yomi: '答え。カーゴ ハイフン、名前という、バイナリを、パスの、通ったところに置く。それだけで、カーゴ 名前が、動く。' },
  { id: 'outro', text: '教材は The Rust Programming Language 第 14 章。次は、Box でヒープにデータを置く。', yomi: '教材は、ザ ラスト プログラミング ランゲージ、第14章。次は、ボックスで、ヒープに、データを置く。じゃあ、また。' },
];
