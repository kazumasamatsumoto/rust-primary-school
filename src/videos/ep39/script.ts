/**
 * 第 39 回「環境変数 IGNORE_CASE・失敗するテスト case_insensitive・to_lowercase とシャドーイング・Config の ignore_case・env::var と is_ok」
 * （The Rust Programming Language 第 12 章 12.5）。
 * 根拠: book/src/ch12-05-working-with-environment-variables.md と、その listings（code.ts）、
 * 手元の Mac（rustc 1.100.1・cargo 1.100.1）で本当に動かして録った出力 recorded/ep39（logs.ts）。
 * 各 Listing のフォルダ（Cargo.toml・poem.txt・src）を一時フォルダの minigrep に写して、そのまま動かした。
 *   l1220 … Listing 12-20 で cargo test（E0425 cannot find function `search_case_insensitive`）
 *   l1221 … Listing 12-21 で cargo test（2 passed）
 *   l1222 … Listing 12-22 で cargo build（E0063 missing field `ignore_case`。本文は「まだコンパイルできない」とだけ書く）
 *   l1223 … Listing 12-23 で cargo run -- to poem.txt を、IGNORE_CASE なし・IGNORE_CASE=1・IGNORE_CASE=0 で
 *           （本文は IGNORE_CASE=1 の出力を手で書いている。録った出力も同じ 4 行。
 *             IGNORE_CASE=0 は本文に無い。「値は見ず、設定されているかだけ」を手元で確かめた）
 * 問い「環境変数ひとつで、探し方を切り替えるには？」に、
 * 小文字にそろえて比べる関数を足し、Config の ignore_case で選び、env::var(...).is_ok() で決める、で答える。
 */
import type { Line } from '../../makeVideo';

export const SCRIPT: Line[] = [
  // --- 導入
  { id: 'hook', hold: 0.4, text: 'minigrep で to を探すと、\n大文字の To で始まる行は出てこない。\n大文字と小文字を区別しているからだ。', yomi: 'ミニグレップで、トゥーを探すと、大文字のトゥーで始まる行は、出てこない。大文字と小文字を、区別しているからだ。' },
  { id: 'question', hold: 0.4, text: '環境変数ひとつで、\n探し方を切り替えるには？', yomi: '環境変数ひとつで、探し方を、切り替えるには。' },
  { id: 'setup', hold: 0.4, text: '教材は The Rust Programming Language の第 12 章。\n画面の出力は、手元の Mac で動かして録った。', yomi: '教材は、ザ ラスト プログラミング ランゲージの、第12章。画面の出力は、手元のマックで、動かして録った。' },
  // --- 1 環境変数
  { id: 'ch1', text: '1. 環境変数', yomi: 'まずは、環境変数。' },
  { id: 'envvar', hold: 0.5, text: '環境変数は、プログラムの外から渡す設定。\n名前と値の組で、\nターミナルからプログラムに渡る。', yomi: '環境変数は、プログラムの外から渡す設定。名前と値の組で、ターミナルから、プログラムに渡る。' },
  { id: 'why', hold: 0.5, text: 'コマンドラインの引数でもできるが、\n毎回打つことになる。環境変数なら一度決めれば、\nそのターミナルの間ずっと効く。', yomi: 'コマンドラインの引数でもできるが、毎回打つことになる。環境変数なら、一度決めれば、そのターミナルの間、ずっと効く。' },
  // --- 2 失敗するテスト
  { id: 'ch2', text: '2. 失敗するテスト', yomi: '次は、失敗するテストを書く。' },
  { id: 'l1220a', hold: 0.5, text: 'Listing 12-20。前からあるテストは\ncase_sensitive に改名し、Duct tape. の行を足す。\n大文字の D だから、duct には合わない。', yomi: 'リスティング、12の20。前からあるテストは、ケース センシティブに改名し、ダクト テープの行を足す。大文字のディーだから、小文字のダクトには、合わない。' },
  { id: 'l1220b', hold: 0.5, text: '新しいテスト case_insensitive。\n探す言葉は rUsT。Rust: と Trust me. の\n2 行が返ってくるはず。', yomi: '新しいテスト、ケース インセンシティブ。探す言葉は、大文字小文字の混じったラスト。ラスト コロンと、トラスト ミーの、2行が、返ってくるはず。' },
  { id: 'fail', hold: 0.5, text: 'cargo test。search_case_insensitive が\nまだ無いので、コンパイルできない。\ncannot find function。', yomi: 'カーゴ テスト。サーチ ケース インセンシティブが、まだ無いので、コンパイルできない。キャノット ファインド ファンクション。' },
  // --- 3 小文字にそろえる
  { id: 'ch3', text: '3. 小文字にそろえる', yomi: '次は、小文字にそろえて比べる。' },
  { id: 'l1221', hold: 0.5, text: 'Listing 12-21。中身は search とほぼ同じ。\n違うのは、query と各行を\nto_lowercase で小文字にしてから比べるところ。', yomi: 'リスティング、12の21。中身は、サーチと、ほぼ同じ。違うのは、クエリと各行を、トゥー ロワーケースで、小文字にしてから、比べるところ。' },
  { id: 'shadow', hold: 0.5, text: '小文字にした query を、同じ名前の変数に入れ、\n元の query を覆い隠す。シャドーイングだ。\nrUsT も RUST も、rust として探す。', yomi: '小文字にしたクエリを、同じ名前の変数に入れ、元のクエリを、覆い隠す。シャドーイングだ。どんな書き方のラストも、小文字のラストとして探す。' },
  { id: 'string', hold: 0.5, text: 'to_lowercase は新しい String を作る。\nだから query は String になり、\ncontains には & を付けて渡す。', yomi: 'トゥー ロワーケースは、新しいストリングを作る。だから、クエリは、ストリングになり、コンテインズには、アンパサンドを付けて渡す。' },
  { id: 'unicode', hold: 0.5, text: 'to_lowercase は基本的な Unicode を扱えるが、\n100 パーセント正確ではない。\n本物のアプリなら、もう一手間かける。', yomi: 'トゥー ロワーケースは、基本的なユニコードを扱えるが、100パーセント正確ではない。本物のアプリなら、もう一手間かける。' },
  { id: 'pass', hold: 0.5, text: 'cargo test。case_sensitive も\ncase_insensitive も ok。\n2 passed。', yomi: 'カーゴ テスト。ケース センシティブも、ケース インセンシティブも、オーケー。2パスト。' },
  // --- 4 Config で選ぶ
  { id: 'ch4', text: '4. Config で選ぶ', yomi: '次は、コンフィグで選ぶ。' },
  { id: 'cfg', hold: 0.5, text: 'Config 構造体に、\nignore_case というフィールドを足す。\n型は bool。true か false。', yomi: 'コンフィグ構造体に、イグノア ケースという、フィールドを足す。型は、ブール。トゥルーか、フォールス。' },
  { id: 'l1222', hold: 0.5, text: 'Listing 12-22。run は ignore_case を見て、\nsearch_case_insensitive か search を呼ぶ。\nif の結果を、そのまま results に入れる。', yomi: 'リスティング、12の22。ランは、イグノア ケースを見て、サーチ ケース インセンシティブか、サーチを呼ぶ。イフの結果を、そのまま、リザルツに入れる。' },
  { id: 'missing', hold: 0.5, text: 'これでは、まだコンパイルできない。\nConfig を作るところで、\nignore_case に値を入れていないからだ。', yomi: 'これでは、まだ、コンパイルできない。コンフィグを作るところで、イグノア ケースに、値を入れていないからだ。' },
  // --- 5 環境変数を読む
  { id: 'ch5', text: '5. 環境変数を読む', yomi: '次は、環境変数を読む。' },
  { id: 'l1223', hold: 0.5, text: 'Listing 12-23。標準ライブラリの\nenv モジュールの var 関数に、\n環境変数の名前 IGNORE_CASE を渡す。', yomi: 'リスティング、12の23。標準ライブラリの、エンブ モジュールの、バー関数に、環境変数の名前、イグノア ケースを渡す。' },
  { id: 'result', hold: 0.5, text: 'env::var は Result を返す。\n設定されていれば、値の入った Ok。\n設定されていなければ Err。', yomi: 'エンブ バーは、リザルトを返す。設定されていれば、値の入った、オーケー。設定されていなければ、エラー。' },
  { id: 'isok', hold: 0.5, text: '値の中身は気にしない。\n設定されているかどうかだけ。\nだから unwrap ではなく is_ok で見る。', yomi: '値の中身は、気にしない。設定されているか、どうかだけ。だから、アンラップではなく、イズ オーケーで見る。' },
  // --- 6 動かす
  { id: 'ch6', text: '6. 動かしてみる', yomi: '最後は、動かしてみる。' },
  { id: 'run1', hold: 0.5, text: 'IGNORE_CASE なしで to を探す。\n小文字の to を含む 2 行だけ。\nいままでどおり。', yomi: 'イグノア ケースなしで、トゥーを探す。小文字のトゥーを含む、2行だけ。いままでどおり。' },
  { id: 'run2', hold: 0.5, text: 'IGNORE_CASE=1 を前に付けると 4 行。\n大文字の To で始まる行も出た。', yomi: 'イグノア ケース イコール 1を、前に付けると、4行。大文字のトゥーで始まる行も、出た。' },
  { id: 'run0', hold: 0.5, text: '試しに IGNORE_CASE=0 でも 4 行。\n値は見ずに、\n設定されているかだけを見ているからだ。', yomi: '試しに、イグノア ケース イコール ゼロでも、4行。値は見ずに、設定されているか、だけを見ているからだ。' },
  { id: 'powershell', hold: 0.5, text: 'PowerShell では、設定と実行を分けて打つ。\nこの設定はセッションの間残るので、\n要らなくなったら Remove-Item で消す。', yomi: 'パワーシェルでは、設定と実行を、分けて打つ。この設定は、セッションの間、残るので、要らなくなったら、リムーブ アイテムで消す。' },
  // --- まとめ
  { id: 'recap', hold: 0.5, text: '失敗するテストから始め、小文字にそろえて比べる。\nConfig の ignore_case で選び、\nenv::var の is_ok で決める。', yomi: '失敗するテストから始め、小文字にそろえて比べる。コンフィグの、イグノア ケースで選び、エンブ バーの、イズ オーケーで決める。' },
  { id: 'answer', hold: 0.5, text: '答え。環境変数が設定されているかを\nenv::var で確かめ、\nその結果で、呼ぶ関数を選ぶ。', yomi: '答え。環境変数が、設定されているかを、エンブ バーで確かめ、その結果で、呼ぶ関数を選ぶ。' },
  { id: 'outro', text: '教材は The Rust Programming Language 第 12 章。次は、エラーを標準エラーに出す。', yomi: '教材は、ザ ラスト プログラミング ランゲージ、第12章。次は、エラーを、標準エラーに出す。じゃあ、また。' },
];
