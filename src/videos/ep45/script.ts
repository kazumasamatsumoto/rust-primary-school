/**
 * 第 45 回「リリースプロファイル・dev と release・opt-level・初期値を上書きする」
 * （The Rust Programming Language 第 14 章 14.1）。
 * 根拠: book/src/ch14-01-release-profiles.md（code.ts）と、
 * 手元の Mac（rustc 1.100.1・cargo 1.100.1）で本当に動かして録った出力 recorded/ep45（logs.ts）。
 *   build    … cargo new hello_cargo → cargo build → cargo build --release → ls target
 *   override … 本文どおり [profile.dev] opt-level = 1 を Cargo.toml に足して、cargo build（[optimized + debuginfo] に変わる）、
 *              cargo build --release（[optimized] のまま）、cargo run（dev プロファイルで Hello, world!）
 * 問い「cargo build と --release、何が違う？」に、
 * 使う設定の組（プロファイル）が違う。dev は早くコンパイル、release は速く動く。Cargo.toml で変えられる、で答える。
 */
import type { Line } from '../../makeVideo';

export const SCRIPT: Line[] = [
  // --- 導入
  { id: 'hook', hold: 0.4, text: 'cargo build と、cargo build --release。\n同じコードを、2 通りにビルドできる。', yomi: 'カーゴ ビルドと、カーゴ ビルド、リリース。同じコードを、2通りに、ビルドできる。' },
  { id: 'question', hold: 0.4, text: 'この 2 つ、\n何が違う？', yomi: 'この2つ、何が違う。' },
  { id: 'setup', hold: 0.4, text: '教材は The Rust Programming Language の第 14 章。\n出力は、手元の Mac で動かして録った。', yomi: '教材は、ザ ラスト プログラミング ランゲージの、第14章。出力は、手元のマックで、動かして録った。' },
  // --- 1 2 つのプロファイル
  { id: 'ch1', text: '1. 2 つのプロファイル', yomi: 'まずは、2つのプロファイル。' },
  { id: 'profile', hold: 0.5, text: 'リリースプロファイルは、\nコンパイルの設定をまとめた、用意済みの組。\n組ごとに、別々に変えられる。', yomi: 'リリース プロファイルは、コンパイルの設定をまとめた、用意済みの組。組ごとに、別々に、変えられる。' },
  { id: 'two', hold: 0.5, text: 'Cargo の主なプロファイルは 2 つ。\ncargo build は dev、\ncargo build --release は release を使う。', yomi: 'カーゴの、主なプロファイルは、2つ。カーゴ ビルドは、デブ。カーゴ ビルド、リリースは、リリースを使う。' },
  { id: 'defaults', hold: 0.5, text: 'dev は開発中に向いた初期値、\nrelease は、できたものを配るときに\n向いた初期値を持っている。', yomi: 'デブは、開発中に向いた、初期値。リリースは、できたものを、配るときに向いた、初期値を、持っている。' },
  { id: 'bookout', hold: 0.5, text: 'プロファイルの名前は、ビルドの出力で\nもう見ている。\nFinished の行の、dev と release。', yomi: 'プロファイルの名前は、ビルドの出力で、もう見ている。フィニッシュトの行の、デブと、リリース。' },
  { id: 'myout', hold: 0.5, text: '手元でも、cargo new で作って、\n両方ビルドした。\n同じく、dev と release が出る。', yomi: '手元でも、カーゴ ニューで作って、両方、ビルドした。同じく、デブと、リリースが出る。' },
  { id: 'brackets', hold: 0.6, text: '角かっこの中も違う。\ndev は unoptimized、つまり最適化なし。\nrelease は optimized、最適化あり。', yomi: '角かっこの中も、違う。デブは、アンオプティマイズド、つまり、最適化なし。リリースは、オプティマイズド、最適化あり。' },
  { id: 'target', hold: 0.5, text: 'できたものの置き場所も、分かれる。\ntarget の中に、\ndebug と release のフォルダ。', yomi: 'できたものの、置き場所も、分かれる。ターゲットの中に、デバッグと、リリースの、フォルダ。' },
  // --- 2 opt-level
  { id: 'ch2', text: '2. opt-level', yomi: '次は、オプト レベル。' },
  { id: 'nosection', hold: 0.5, text: 'Cargo.toml に [profile.*] の節を\n書いていなければ、\nどのプロファイルも初期値で動く。', yomi: 'カーゴ トムルに、プロファイルの節を、書いていなければ、どのプロファイルも、初期値で動く。' },
  { id: 'defaultvals', hold: 0.5, text: 'たとえば opt-level の初期値。\ndev は 0、\nrelease は 3。', yomi: 'たとえば、オプト レベルの初期値。デブは、ゼロ。リリースは、3。' },
  { id: 'optlevel', hold: 0.5, text: 'opt-level は、最適化をどれだけかけるか。\n最適化は、速く動くように\nコードを作り変えること。0 から 3 まで。', yomi: 'オプト レベルは、最適化を、どれだけかけるか。最適化は、速く動くように、コードを、作り変えること。ゼロから、3まで。' },
  { id: 'tradeoff', hold: 0.5, text: 'ただし、最適化を増やすほど、\nコンパイルに時間がかかる。\n速さと待ち時間の、取り引き。', yomi: 'ただし、最適化を、増やすほど、コンパイルに、時間がかかる。速さと、待ち時間の、取り引き。' },
  { id: 'dev0', hold: 0.6, text: '開発中は、何度もコンパイルする。\n動きが遅くてもいいから、早くコンパイルしたい。\nだから dev は 0。', yomi: '開発中は、何度も、コンパイルする。動きが遅くても、いいから、早く、コンパイルしたい。だから、デブは、ゼロ。' },
  { id: 'release3', hold: 0.6, text: 'release でコンパイルするのは 1 回。\nでも、できたプログラムは何度も動かす。\nだから時間をかけて 3。', yomi: 'リリースで、コンパイルするのは、1回。でも、できたプログラムは、何度も動かす。だから、時間をかけて、3。' },
  // --- 3 初期値を上書きする
  { id: 'ch3', text: '3. 初期値を上書きする', yomi: '次は、初期値を、上書きする。' },
  { id: 'override', hold: 0.5, text: '開発中も少し最適化したいなら、\nCargo.toml にこの 2 行を足す。\ndev の opt-level を 1 にする。', yomi: '開発中も、少し、最適化したいなら、カーゴ トムルに、この2行を足す。デブの、オプト レベルを、1にする。' },
  { id: 'subset', hold: 0.5, text: '上書きされるのは、書いたところだけ。\nほかの設定は、\ndev の初期値のまま。', yomi: '上書きされるのは、書いたところだけ。ほかの設定は、デブの、初期値のまま。' },
  { id: 'tried', hold: 0.5, text: '手元の Cargo.toml の最後に、\n本のとおり、\nこの 2 行を足した。', yomi: '手元の、カーゴ トムルの最後に、本のとおり、この2行を、足した。' },
  { id: 'rebuilt', hold: 0.6, text: 'cargo build をし直すと、\n角かっこの中が\noptimized + debuginfo に変わった。', yomi: 'カーゴ ビルドを、し直すと、角かっこの中が、オプティマイズド プラス デバッグ インフォに、変わった。' },
  { id: 'keep', hold: 0.5, text: 'debuginfo は、そのまま残っている。\n書かなかった設定は、\ndev の初期値のまま、ということ。', yomi: 'デバッグ インフォは、そのまま、残っている。書かなかった設定は、デブの、初期値のまま、ということ。' },
  { id: 'level1', hold: 0.5, text: '1 は、初期値の 0 より多く、\nrelease の 3 より少ない最適化。\nその間を取った形。', yomi: '1は、初期値のゼロより多く、リリースの3より、少ない最適化。その間を、取った形。' },
  { id: 'independent', hold: 0.5, text: 'release のほうは、変わらず optimized。\nプロファイルは、\nそれぞれ別々に設定される。', yomi: 'リリースのほうは、変わらず、オプティマイズド。プロファイルは、それぞれ、別々に、設定される。' },
  { id: 'run', hold: 0.5, text: 'cargo run も、dev プロファイルを使う。\nFinished の行に、同じ optimized + debuginfo。\nそして、プログラムが動く。', yomi: 'カーゴ ランも、デブ プロファイルを使う。フィニッシュトの行に、同じ、オプティマイズド プラス デバッグ インフォ。そして、プログラムが動く。' },
  { id: 'docs', hold: 0.5, text: '設定できる項目と、その初期値の一覧は、\nCargo のドキュメントの、\nプロファイルのページにある。', yomi: '設定できる項目と、その初期値の一覧は、カーゴの、ドキュメントの、プロファイルのページに、ある。' },
  // --- まとめ
  { id: 'recap', hold: 0.5, text: 'cargo build は dev、--release は release。\nopt-level の初期値は 0 と 3。\nCargo.toml の [profile.*] で上書きできる。', yomi: 'カーゴ ビルドは、デブ。リリース付きは、リリース。オプト レベルの初期値は、ゼロと、3。カーゴ トムルの、プロファイルの節で、上書きできる。' },
  { id: 'answer', hold: 0.5, text: '答え。使うプロファイルが違う。\ndev は早くコンパイルでき、\nrelease は速く動くように最適化される。', yomi: '答え。使うプロファイルが、違う。デブは、早く、コンパイルでき、リリースは、速く動くように、最適化される。' },
  { id: 'outro', text: '教材は The Rust Programming Language 第 14 章。次は、クレートを crates.io に公開する。', yomi: '教材は、ザ ラスト プログラミング ランゲージ、第14章。次は、クレートを、クレーツ アイオーに、公開する。じゃあ、また。' },
];
