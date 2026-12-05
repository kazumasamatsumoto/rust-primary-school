/**
 * 第 48 回「cargo install・バイナリターゲット・.cargo/bin と PATH・ripgrep と rg」
 * （The Rust Programming Language 第 14 章 14.4）。
 * 根拠: book/src/ch14-04-installing-binaries.md（code.ts は本文の cargo install ripgrep の出力の例）、
 * 手元の Mac（rustc 1.100.1・cargo 1.100.1）で本当に動かして録った出力 recorded/ep48（logs.ts）。
 *   install … 手元の ~/.cargo/bin を変えないよう、CARGO_INSTALL_ROOT を一時フォルダにして cargo install ripgrep
 *             （手元では ripgrep v16.0.0。本では v14.1.1）。2 回目は「already installed」で飛ばされる。cargo install --list
 *   run     … PATH に足す前は rg が見つからない。足すと which rg・rg --version（16.0.0）。
 *             第 12 章の poem.txt（book/listings/ch12-an-io-project/listing-12-03/poem.txt）を rg body・rg -i -n how で探す
 *   target  … cargo install rand → バイナリがないのでエラー。cargo new hello / cargo new greet --lib を
 *             cargo install --path で入れる（greet はエラー、hello は入って Hello, world!）。cargo uninstall ripgrep
 *             （--path・--list・uninstall・CARGO_INSTALL_ROOT は本文にない。手元で動かして確かめた）
 * 問い「crates.io で共有されている Rust 製の道具を、手元で使うには？」に、
 * cargo install で入れ、.cargo/bin を PATH に入れておけば、コマンドとして動く、で答える。
 */
import type { Line } from '../../makeVideo';

export const SCRIPT: Line[] = [
  // --- 導入
  { id: 'hook', hold: 0.4, text: 'だれかが Rust で作った便利な道具。\n自分のパソコンでも使いたい。', yomi: 'だれかが、ラストで作った、便利な道具。自分のパソコンでも、使いたい。' },
  { id: 'question', hold: 0.4, text: 'crates.io で共有されている道具を、\n手元で使うには？', yomi: 'クレーツ アイオーで、共有されている道具を、手元で使うには。' },
  { id: 'setup', hold: 0.4, text: '教材は The Rust Programming Language の第 14 章。\n出力は、手元の Mac で動かして録った。', yomi: '教材は、ザ ラスト プログラミング ランゲージの、第14章。出力は、手元のマックで、動かして録った。' },
  // --- 1 cargo install とは
  { id: 'ch1', text: '1. cargo install とは', yomi: 'まずは、カーゴ インストールとは。' },
  { id: 'what', hold: 0.5, text: 'cargo install は、\nバイナリのクレートを手元に入れて、\n使えるようにするコマンド。', yomi: 'カーゴ インストールは、バイナリの、クレートを、手元に入れて、使えるようにする、コマンド。' },
  { id: 'notsystem', hold: 0.5, text: 'OS のパッケージ管理の代わりではない。\nRust の開発者が、道具を手軽に入れるためのもの。', yomi: 'オーエスの、パッケージ管理の、代わりではない。ラストの開発者が、道具を、手軽に入れるための、もの。' },
  { id: 'bintarget', hold: 0.5, text: '入れられるのは、\nバイナリターゲットがあるパッケージだけ。\nsrc/main.rs があれば、動くプログラムができる。', yomi: '入れられるのは、バイナリ ターゲットがある、パッケージだけ。ソースの、メイン ドット アール エスがあれば、動くプログラムが、できる。' },
  { id: 'libtarget', hold: 0.5, text: 'ライブラリターゲットは、それだけでは動かない。\nほかのプログラムに組み込んで使う。\nどちらがあるかは、たいてい README に書いてある。', yomi: 'ライブラリ ターゲットは、それだけでは、動かない。ほかのプログラムに、組み込んで使う。どちらがあるかは、たいてい、リードミーに、書いてある。' },
  { id: 'binroot', hold: 0.5, text: '入れたものは、インストール先の bin フォルダへ。\nrustup で入れて設定を変えていなければ、\n$HOME/.cargo/bin。', yomi: '入れたものは、インストール先の、ビン フォルダへ。ラスト アップで入れて、設定を、変えていなければ、ホームの、ドット カーゴの、ビン。' },
  // --- 2 ripgrep を入れる
  { id: 'ch2', text: '2. ripgrep を入れる', yomi: '次は、リップグレップを入れる。' },
  { id: 'ripgrep', hold: 0.5, text: '例は ripgrep。\ngrep を Rust で作った、ファイルの中を探す道具。\n入れるのは cargo install ripgrep。', yomi: '例は、リップグレップ。グレップを、ラストで作った、ファイルの中を探す道具。入れるのは、カーゴ インストール リップグレップ。' },
  { id: 'bookout', hold: 0.5, text: '本に載っている出力。\n落としてきて、コンパイルして、\n~/.cargo/bin に rg を入れた。', yomi: '本に載っている出力。落としてきて、コンパイルして、ドット カーゴの、ビンに、アール ジーを入れた。' },
  { id: 'rootenv', hold: 0.5, text: '手元では、ふだんの .cargo/bin を変えないよう、\n入れる先を一時フォルダにして録った。\nCARGO_INSTALL_ROOT で変えられる。', yomi: '手元では、ふだんの、ドット カーゴの、ビンを、変えないよう、入れる先を、一時フォルダにして、録った。カーゴ インストール ルートで、変えられる。' },
  { id: 'download', hold: 0.5, text: '手元では ripgrep の 16.0.0 が入った。\n本の 14.1.1 より新しい。\n頼っているクレートも、一緒に落としてくる。', yomi: '手元では、リップグレップの、16.0.0が入った。本の、14.1.1より、新しい。頼っている、クレートも、一緒に、落としてくる。' },
  { id: 'compile', hold: 0.5, text: 'そして、全部を手元でコンパイル。\nプロファイルは release。\n最適化した速いプログラムになる。', yomi: 'そして、全部を、手元で、コンパイル。プロファイルは、リリース。最適化した、速いプログラムになる。' },
  { id: 'installed', hold: 0.5, text: '最後から 2 行目に、入った場所と名前。\nripgrep のコマンドの名前は、rg。', yomi: '最後から、2行目に、入った場所と、名前。リップグレップの、コマンドの名前は、アール ジー。' },
  { id: 'again', hold: 0.5, text: 'もう一度 cargo install ripgrep すると、\nもう入っている、と飛ばされた。\n入れ直すなら --force。', yomi: 'もう一度、カーゴ インストール リップグレップすると、もう入っている、と飛ばされた。入れ直すなら、フォース。' },
  // --- 3 PATH を通して使う
  { id: 'ch3', text: '3. PATH を通して使う', yomi: '次は、パスを通して使う。' },
  { id: 'pathwarn', hold: 0.5, text: '入れたとき、警告が 1 つ出ていた。\nこの bin フォルダを、PATH に足してね。', yomi: '入れたとき、警告が、1つ出ていた。この、ビン フォルダを、パスに足してね。' },
  { id: 'notfound', hold: 0.5, text: 'PATH は、コマンドを探しに行くフォルダの一覧。\n入っていないと、rg は見つからない。', yomi: 'パスは、コマンドを、探しに行く、フォルダの一覧。入っていないと、アール ジーは、見つからない。' },
  { id: 'addpath', hold: 0.5, text: 'PATH に足すと、which rg で見つかる。\nrg --version は 16.0.0。', yomi: 'パスに足すと、ウィッチ アール ジーで、見つかる。アール ジー、バージョンは、16.0.0。' },
  { id: 'search', hold: 0.5, text: '試しに、詩のファイル poem.txt を探す。\nrg body poem.txt で、\nbody を含む 3 行が出た。', yomi: '試しに、詩のファイル、ポエム ドット テキストを探す。アール ジー、ボディ、ポエム ドット テキストで、ボディを含む、3行が出た。' },
  { id: 'flags', hold: 0.5, text: '-i で大文字と小文字を区別せず、\n-n で行の番号をつける。\nHow で始まる 6 行目と 7 行目。', yomi: 'アイで、大文字と小文字を、区別せず、エヌで、行の番号をつける。ハウで始まる、6行目と、7行目。' },
  { id: 'help', hold: 0.4, text: '使い方は rg --help で読める。\nこれで、速くて Rust らしい\n検索の道具が使える。', yomi: '使い方は、アール ジー、ヘルプで読める。これで、速くて、ラストらしい、検索の道具が、使える。' },
  // --- 4 入れられるもの・入れられないもの
  { id: 'ch4', text: '4. 入れられるもの・入れられないもの', yomi: '次は、入れられるものと、入れられないもの。' },
  { id: 'rand', hold: 0.5, text: 'ライブラリの rand を入れようとすると、エラー。\nバイナリがないので、入れるものがない。\nライブラリは cargo add で依存に足す。', yomi: 'ライブラリの、ランドを、入れようとすると、エラー。バイナリがないので、入れるものがない。ライブラリは、カーゴ アッドで、依存に足す。' },
  { id: 'local', hold: 0.5, text: '自分のパッケージも、--path で入れられる。\n--lib で作った greet はエラー。\nmain.rs のある hello は入って、動いた。', yomi: '自分のパッケージも、パスで、入れられる。リブで作った、グリートは、エラー。メイン ドット アール エスのある、ハローは、入って、動いた。' },
  { id: 'list', hold: 0.5, text: '入れたものの一覧は cargo install --list。\nいらなくなったら cargo uninstall。rg が消えた。', yomi: '入れたものの一覧は、カーゴ インストール、リスト。いらなくなったら、カーゴ アンインストール。アール ジーが、消えた。' },
  // --- まとめ
  { id: 'recap', hold: 0.5, text: 'cargo install で入れる。\n入れられるのは、バイナリがあるものだけ。\n置き場所は .cargo/bin、PATH に入れておく。', yomi: 'カーゴ インストールで入れる。入れられるのは、バイナリが、あるものだけ。置き場所は、ドット カーゴの、ビン。パスに、入れておく。' },
  { id: 'answer', hold: 0.5, text: '答え。cargo install で入れる。\n.cargo/bin が PATH に入っていれば、\nふつうのコマンドとして動く。', yomi: '答え。カーゴ インストールで入れる。ドット カーゴの、ビンが、パスに、入っていれば、ふつうの、コマンドとして動く。' },
  { id: 'outro', text: '教材は The Rust Programming Language 第 14 章。次は、Cargo を自分のコマンドで広げる。', yomi: '教材は、ザ ラスト プログラミング ランゲージ、第14章。次は、カーゴを、自分のコマンドで、広げる。じゃあ、また。' },
];
