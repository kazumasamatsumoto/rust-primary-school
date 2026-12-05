/**
 * 第 27 回「Result で立て直せるエラー・match で分ける・unwrap と expect・? でエラーを呼び出し元へ返す」（The Rust Programming Language 第 9 章 9.2）。
 * 根拠: book/src/ch09-02-recoverable-errors-with-result.md と、その listings（code.ts）、
 * 手元の Mac（rustc 1.100.1・cargo 1.100.1）で本当に動かして録った出力 recorded/ep27（logs.ts）。
 * どれも一時フォルダの cargo new error-handling に本文のファイルを置いて動かした。
 *   l904   … Listing 9-4。hello.txt なしで cargo run
 *   l905   … Listing 9-5。hello.txt なしで ls → cargo run → ls（hello.txt ができた）
 *   unwrap / expect … 本文の例。hello.txt なしで cargo run
 *   l907   … Listing 9-7。hello.txt なしで cargo run（main の expect で止まる）
 *   l910   … Listing 9-10。コンパイルエラー E0277
 *   l911   … Listing 9-11。cargo run（assert_eq! が通り、何も出ない）
 *   l912   … Listing 9-12。hello.txt なしで cargo run → echo $? が 1、hello.txt を作って cargo run → 0
 * 問い「ファイルが開けないとき、プログラムを止めずに、どう扱う？」に、
 * Result を match で Ok と Err に分ける。自分で決められないなら、? で呼び出し元に返す、で答える。
 */
import type { Line } from '../../makeVideo';

export const SCRIPT: Line[] = [
  // --- 導入
  { id: 'hook', hold: 0.4, text: 'ファイルを開こうとしたら、なかった。\nそれだけで、プログラムを止める？\nないなら、作ればいい。', yomi: 'ファイルを、開こうとしたら、なかった。それだけで、プログラムを、止める。ないなら、作ればいい。' },
  { id: 'question', hold: 0.4, text: 'ファイルが開けないとき、\nプログラムを止めずに、どう扱う？', yomi: 'ファイルが、開けないとき、プログラムを、止めずに、どう扱う。' },
  { id: 'setup', hold: 0.4, text: '教材は The Rust Programming Language の第 9 章。\n画面の出力は、手元の Mac で動かして録った。', yomi: '教材は、ザ ラスト プログラミング ランゲージの、第9章。画面の出力は、手元のマックで、動かして録った。' },
  // --- 1 Result を受け取る
  { id: 'ch1', text: '1. Result を受け取る', yomi: 'まずは、リザルトを、受け取る。' },
  { id: 'result', hold: 0.7, text: 'Result は、Ok と Err の 2 つを持つ enum。\nT は成功の値の型、E はエラーの型。', yomi: 'リザルトは、オーケーと、エラーの、2つを持つ、イーナム。ティーは、成功の値の型、イーは、エラーの型。' },
  { id: 'l903', hold: 0.7, text: 'Listing 9-3。File::open は、Result を返す。\n成功なら、ファイルハンドル。\n失敗なら、io::Error。', yomi: 'リスティング、9の3。ファイル オープンは、リザルトを返す。成功なら、ファイル ハンドル。失敗なら、アイオー エラー。' },
  { id: 'l904', hold: 0.7, text: 'Listing 9-4。match で分ける。\nOk なら、中のファイルを取り出す。\nErr なら、ここでは panic! で止める。', yomi: 'リスティング、9の4。マッチで、分ける。オーケーなら、中のファイルを、取り出す。エラーなら、ここでは、パニック ビックリで、止める。' },
  { id: 'l904run', hold: 0.8, text: 'hello.txt がないまま、動かした。\nProblem opening the file。\n種類は NotFound、見つからない。', yomi: 'ハロー ドット テキストが、ないまま、動かした。プロブレム オープニング ザ ファイル。種類は、ノット ファウンド、見つからない。' },
  // --- 2 エラーの種類で分ける
  { id: 'ch2', text: '2. エラーの種類で分ける', yomi: '次は、エラーの種類で、分ける。' },
  { id: 'l905', hold: 0.7, text: 'Listing 9-5。error.kind() で種類を見る。\nNotFound なら、File::create で作る。\nほかの理由なら、panic!。', yomi: 'リスティング、9の5。エラー ドット カインドで、種類を見る。ノット ファウンドなら、ファイル クリエイトで、作る。ほかの理由なら、パニック ビックリ。' },
  { id: 'create', hold: 0.7, text: '作るのも、失敗するかもしれない。\nだから File::create にも、もう 1 つ match。\nmatch の中に match。', yomi: '作るのも、失敗するかも、しれない。だから、ファイル クリエイトにも、もう1つ、マッチ。マッチの中に、マッチ。' },
  { id: 'l905run', hold: 0.8, text: '手元で動かした。今度は止まらず、\nhello.txt ができていた。', yomi: '手元で、動かした。今度は、止まらず、ハロー ドット テキストが、できていた。' },
  // --- 3 unwrap と expect
  { id: 'ch3', text: '3. unwrap と expect', yomi: '次は、アンラップと、エクスペクト。' },
  { id: 'unwrap', hold: 0.7, text: 'unwrap は、Listing 9-4 の match の近道。\nOk なら中身を返し、Err なら panic!。\n出たのは、決まった文のメッセージ。', yomi: 'アンラップは、リスティング、9の4の、マッチの近道。オーケーなら、中身を返し、エラーなら、パニック ビックリ。出たのは、決まった文の、メッセージ。' },
  { id: 'expect', hold: 0.7, text: 'expect は、止まるときの言葉を、自分で選べる。\n本番のコードでは、expect が多い。\nなぜ必ず成功するはずか、を書いておける。', yomi: 'エクスペクトは、止まるときの言葉を、自分で選べる。本番のコードでは、エクスペクトが多い。なぜ、必ず成功するはずか、を書いておける。' },
  // --- 4 呼び出し元に返す
  { id: 'ch4', text: '4. エラーを呼び出し元に返す', yomi: '次は、エラーを、呼び出し元に返す。' },
  { id: 'propagate', hold: 0.7, text: '関数の中で決めず、エラーを呼んだ側に返す。\nこれを、エラーの伝播と呼ぶ。\nどうすべきかは、呼んだ側のほうがよく知っている。', yomi: '関数の中で、決めず、エラーを、呼んだ側に返す。これを、エラーの、でんぱと呼ぶ。どうすべきかは、呼んだ側のほうが、よく知っている。' },
  { id: 'l906', hold: 0.7, text: 'Listing 9-6。戻り値は Result。\n開けなければ、return Err(e) で、すぐ返す。\n読めなければ、最後の match が Err を返す。', yomi: 'リスティング、9の6。戻り値は、リザルト。開けなければ、リターン エラーで、すぐ返す。読めなければ、最後のマッチが、エラーを返す。' },
  { id: 'l907', hold: 0.7, text: 'Listing 9-7。同じことを、? で書いた。\nOk なら、中身が出てきて先へ進む。\nErr なら、関数からそのエラーを返す。', yomi: 'リスティング、9の7。同じことを、はてなで書いた。オーケーなら、中身が出てきて、先へ進む。エラーなら、関数から、そのエラーを返す。' },
  { id: 'from', hold: 0.7, text: 'match との違いが 1 つ。\n? は、エラーを from 関数に通し、\n関数の戻り値のエラーの型に、変えてくれる。', yomi: 'マッチとの、違いが1つ。はてなは、エラーを、フロム関数に通し、関数の戻り値の、エラーの型に、変えてくれる。' },
  { id: 'shorter', hold: 0.7, text: 'Listing 9-8 は、? のあとに呼び出しをつなげた。\nListing 9-9 は、fs::read_to_string で 1 行。', yomi: 'リスティング、9の8は、はてなのあとに、呼び出しを、つなげた。リスティング、9の9は、エフエス リード トゥー ストリングで、1行。' },
  { id: 'l907run', hold: 0.8, text: 'hello.txt なしで、Listing 9-7 を動かした。\nエラーは main まで戻り、\nmain の expect が止めた。', yomi: 'ハロー ドット テキストなしで、リスティング、9の7を、動かした。エラーは、メインまで戻り、メインの、エクスペクトが、止めた。' },
  // --- 5 ? を使える場所
  { id: 'ch5', text: '5. ? を使える場所', yomi: '最後は、はてなを、使える場所。' },
  { id: 'l910', hold: 0.8, text: 'Listing 9-10。何も返さない main で、? を使った。\nコンパイルエラー。? を使えるのは、\nResult か Option を返す関数。', yomi: 'リスティング、9の10。何も返さない、メインで、はてなを使った。コンパイルエラー。はてなを、使えるのは、リザルトか、オプションを返す、関数。' },
  { id: 'l911', hold: 0.7, text: 'Listing 9-11。Option にも ? が使える。\nNone なら、関数から None を返す。\nただし、Result と Option は混ぜられない。', yomi: 'リスティング、9の11。オプションにも、はてなが使える。ノンなら、関数から、ノンを返す。ただし、リザルトと、オプションは、混ぜられない。' },
  { id: 'l912', hold: 0.7, text: 'Listing 9-12。main は Result も返せる。\nBox<dyn Error> は、ひとまず「どんなエラーでも」。\n最後に Ok(()) を返す。', yomi: 'リスティング、9の12。メインは、リザルトも返せる。ボックス ダイン エラーは、ひとまず、どんなエラーでも。最後に、オーケーを返す。' },
  { id: 'l912run', hold: 0.8, text: '手元で動かした。hello.txt がないと、\nError と出て、終了コードは 1。\n作ってから動かすと、0。', yomi: '手元で、動かした。ハロー ドット テキストが、ないと、エラーと出て、終了コードは1。作ってから、動かすと、ゼロ。' },
  // --- まとめ
  { id: 'recap', hold: 0.5, text: 'Result は、Ok か Err。match で分ける。\nunwrap と expect は、Err なら panic!。\n? は、Err を呼び出し元へ返す。', yomi: 'リザルトは、オーケーか、エラー。マッチで分ける。アンラップと、エクスペクトは、エラーなら、パニック ビックリ。はてなは、エラーを、呼び出し元へ返す。' },
  { id: 'answer', hold: 0.5, text: '答え。Result を match で分ける。\nNotFound なら、作ればいい。\n決められないなら、? で呼び出し元へ。', yomi: '答え。リザルトを、マッチで分ける。ノット ファウンドなら、作ればいい。決められないなら、はてなで、呼び出し元へ。' },
  { id: 'outro', text: '教材は The Rust Programming Language 第 9 章。次は、panic! するか、しないか。', yomi: '教材は、ザ ラスト プログラミング ランゲージ、第9章。次は、パニックするか、しないか。じゃあ、また。' },
];
