/**
 * 第 64 回「async を支えるトレイト ― Future トレイトの定義・Poll（Ready と Pending）・await は裏で poll を呼ぶ・
 * ランタイムが poll してまだなら眠らせる・Future を Vec に入れて join_all（Listing 17-23）・cannot be unpinned の E0277・
 * 自分を指す参照と、動かしたときの危険・Pin で中の値を固定する・Unpin は動かしても安全という印・
 * pin! で直る（Listing 17-24）・Stream トレイト（Poll と Option を重ねる）・StreamExt の next・
 * async ブロックは Unpin でない（手元で試した）・Box::pin でも直る（手元で試した）」
 * （The Rust Programming Language 第 17 章 17.5）。
 * 根拠: book/src/ch17-05-traits-for-async.md（code.ts の FUTURE・POLL・STREAM は本文の定義、L1723・L1724・STREAMEXT は本文の Listing そのもの）、
 * 手元の Mac（rustc 1.100.1・cargo 1.100.1・trpl 0.3.0）で本当に動かして録った出力 recorded/ep64（logs.ts）。
 *   e0277 … Listing 17-23 の cargo build（本文でもコンパイルできない例。本文は最後のエラー 1 つだけを載せるが、手元では同じ E0277 が 3 つ出る。版の違い）
 *   pin … Listing 17-24 の cargo run
 *   手元で確かめた（本文にはない）:
 *     unpin … recorded/ep64/unpin.rs。T: Unpin を求める関数に String と async ブロックを渡す。String は通り、async ブロックだけ E0277。
 *     boxpin … recorded/ep64/boxpin.rs。Listing 17-23 を、エラーの note にある Box::pin で直した（Vec<Pin<Box<dyn Future<Output = ()>>>>）。17-24 と同じ出力。
 * 問い「Future を Vec に入れて join_all に渡したら、cannot be unpinned と言われた。どうすれば渡せる？」に、
 * pin! で固定して Pin に包む（Vec<Pin<&mut dyn Future<Output = ()>>>）、で答える。
 */
import type { Line } from '../../makeVideo';

export const SCRIPT: Line[] = [
  // --- 導入
  { id: 'hook', hold: 0.5, text: 'Future を Vec に入れて、\njoin_all でまとめて待とうとした。\nすると「cannot be unpinned」。', yomi: 'フューチャーを、ベックに入れて、ジョイン オールで、まとめて、待とうとした。すると、キャノット ビー アンピンド。' },
  { id: 'question', hold: 0.4, text: 'Future を Vec に入れて\njoin_all に渡すには、\nどうすればいい？', yomi: 'フューチャーを、ベックに入れて、ジョイン オールに、渡すには、どうすれば、いい。' },
  { id: 'setup', hold: 0.4, text: '教材は The Rust Programming Language の第 17 章。\n出力は、手元の Mac で動かして録った。', yomi: '教材は、ザ ラスト プログラミング ランゲージの、第17章。出力は、手元のマックで、動かして録った。' },
  // --- 1 Future トレイト
  { id: 'ch1', text: '1. Future トレイト', yomi: 'まずは、フューチャー トレイト。' },
  { id: 'future', hold: 0.5, text: 'これが Future の定義。\nOutput は、できあがる値の型。\npoll は、もうできたかを聞くメソッド。', yomi: 'これが、フューチャーの、定義。アウトプットは、できあがる、値の型。ポールは、もう、できたかを、聞く、メソッド。' },
  { id: 'poll', hold: 0.5, text: 'poll が返すのは Poll。\nReady は、できた。値が入っている。\nPending は、まだ。', yomi: 'ポールが、返すのは、ポール型。レディは、できた。値が、入っている。ペンディングは、まだ。' },
  { id: 'option', hold: 0.5, text: '形は Option に似ている。\nでも Pending は「値が無い」ではなく、\n「あとで、また聞いて」。', yomi: '形は、オプションに、似ている。でも、ペンディングは、値が無い、ではなく、あとで、また聞いて。' },
  { id: 'await', hold: 0.5, text: 'await は、裏で poll を呼ぶコードになる。\nPending なら、また聞く。\nつまり、ループが要る。', yomi: 'アウェイトは、裏で、ポールを呼ぶ、コードになる。ペンディングなら、また聞く。つまり、ループが要る。' },
  { id: 'runtime', hold: 0.5, text: 'ただ聞き続けると、ブロックしてしまう。\nそこでランタイムが、ほかの Future に\n切り替え、あとでまた poll する。', yomi: 'ただ、聞き続けると、ブロック、してしまう。そこで、ランタイムが、ほかの、フューチャーに、切り替え、あとで、また、ポールする。' },
  // --- 2 Pin と Unpin
  { id: 'ch2', text: '2. Pin と Unpin', yomi: '次は、ピンと、アンピン。' },
  { id: 'l1723', hold: 0.5, text: '3 つの Future を Box に入れ、\nトレイトオブジェクトとして Vec にまとめ、\njoin_all で待つ。', yomi: '3つの、フューチャーを、ボックスに入れ、トレイト オブジェクトとして、ベックに、まとめ、ジョイン オールで、待つ。' },
  { id: 'e0277', hold: 0.5, text: 'ところが E0277。\ndyn Future は Unpin を実装していない。\nnote は、pin! マクロを使えと言う。', yomi: 'ところが、イー ゼロ ニ ナナ ナナ。ダイン フューチャーは、アンピンを、実装していない。ノートは、ピン マクロを、使え、と言う。' },
  { id: 'selfref', hold: 0.5, text: 'async ブロックは、状態機械になる。\nその中に、自分自身を指す参照が\nできることがある。', yomi: 'アシンク ブロックは、状態機械になる。その中に、自分自身を、指す、参照が、できることが、ある。' },
  { id: 'move', hold: 0.5, text: 'それを動かすと、参照は古い場所を\n指したまま。そこはもう、\n別のことに使われるかもしれない。', yomi: 'それを、動かすと、参照は、古い場所を、指したまま。そこは、もう、別のことに、使われるかも、しれない。' },
  { id: 'pin', hold: 0.5, text: 'そこで Pin。ポインタを Pin で包むと、\n指す先の値は、もう動かせない。\n固定されるのは、Box ではなく中身。', yomi: 'そこで、ピン。ポインタを、ピンで包むと、指す先の値は、もう、動かせない。固定されるのは、ボックスではなく、中身。' },
  { id: 'unpin', hold: 0.5, text: 'Unpin は、「動かしても安全」という印。\nSend や Sync と同じ、\n中身の無いマーカートレイト。', yomi: 'アンピンは、動かしても、安全、という印。センドや、シンクと同じ、中身の無い、マーカー トレイト。' },
  { id: 'most', hold: 0.5, text: '数や String など、ほとんどの型は\n自動で Unpin。気にするのは、\n自分を指す参照があるときだけ。', yomi: '数や、ストリングなど、ほとんどの型は、自動で、アンピン。気にするのは、自分を指す、参照が、あるときだけ。' },
  { id: 'l1724', hold: 0.5, text: '直し方。それぞれの async ブロックを\npin! で固定し、Vec の型を\nPin<&mut dyn Future> にする。', yomi: '直し方。それぞれの、アシンク ブロックを、ピン マクロで、固定し、ベックの型を、ピン、アンド ミュート、ダイン フューチャーに、する。' },
  { id: 'pinrun', hold: 0.5, text: '動いた。2 つの送り手のメッセージが、\n交互に届いた。', yomi: '動いた。2つの、送り手の、メッセージが、交互に、届いた。' },
  { id: 'rare', hold: 0.5, text: 'Pin と Unpin が本当に要るのは、\nライブラリやランタイムを作るとき。\nエラーに出たら、思い出せばいい。', yomi: 'ピンと、アンピンが、本当に要るのは、ライブラリや、ランタイムを、作るとき。エラーに出たら、思い出せば、いい。' },
  // --- 3 Stream トレイト
  { id: 'ch3', text: '3. Stream トレイト', yomi: '次は、ストリーム トレイト。' },
  { id: 'stream', hold: 0.5, text: 'Stream は、Iterator の「並び」と、\nFuture の「時間」を合わせた形。\nメソッドは poll_next。', yomi: 'ストリームは、イテレータの、並びと、フューチャーの、時間を、合わせた形。メソッドは、ポール ネクスト。' },
  { id: 'nested', hold: 0.5, text: '返すのは、Poll の中に Option。\n外の Poll は、もうできたか。\n中の Option は、まだ続くか。', yomi: '返すのは、ポールの中に、オプション。外の、ポールは、もう、できたか。中の、オプションは、まだ、続くか。' },
  { id: 'streamext', hold: 0.5, text: 'いつもの next は、StreamExt にある。\nStream を実装するだけで、\nStreamExt の道具が使える。', yomi: 'いつもの、ネクストは、ストリーム エクストに、ある。ストリームを、実装するだけで、ストリーム エクストの、道具が、使える。' },
  // --- 4 手元で試した
  { id: 'ch4', text: '4. 手元で試した', yomi: '最後は、手元で、試した。' },
  { id: 'unpincode', hold: 0.5, text: 'Unpin を求める関数を作った。\nString と async ブロックを、\nそれぞれ渡してみる。', yomi: 'アンピンを、求める、関数を、作った。ストリングと、アシンク ブロックを、それぞれ、渡してみる。' },
  { id: 'unpinrun', hold: 0.5, text: 'エラーは、async ブロックの 1 つだけ。\nString は Unpin。\nasync ブロックは、Unpin ではなかった。', yomi: 'エラーは、アシンク ブロックの、1つだけ。ストリングは、アンピン。アシンク ブロックは、アンピンでは、なかった。' },
  { id: 'boxpin', hold: 0.5, text: 'note のもう 1 つの案、Box::pin でも\n直してみた。Box::new を Box::pin に、\n型を Pin<Box<…>> にする。', yomi: 'ノートの、もう1つの案、ボックス ピンでも、直してみた。ボックス ニューを、ボックス ピンに、型を、ピン、ボックスに、する。' },
  { id: 'boxpinrun', hold: 0.5, text: 'これも動いた。\n出力は、pin! のときと同じ。', yomi: 'これも、動いた。出力は、ピン マクロの、ときと、同じ。' },
  // --- まとめ
  { id: 'recap', hold: 0.5, text: 'Future は poll で進む。\nPin は、中の値を動かさない。\nStream は Poll と Option を重ねる。', yomi: 'フューチャーは、ポールで、進む。ピンは、中の値を、動かさない。ストリームは、ポールと、オプションを、重ねる。' },
  { id: 'answer', hold: 0.5, text: '答え。pin! で固定して、\nPin に包んでから Vec に入れる。\nこれで join_all に渡せる。', yomi: '答え。ピン マクロで、固定して、ピンに包んでから、ベックに入れる。これで、ジョイン オールに、渡せる。' },
  { id: 'outro', text: '教材は The Rust Programming Language 第 17 章。次は、Future・タスク・スレッド。どう使い分ける？', yomi: '教材は、ザ ラスト プログラミング ランゲージ、第17章。次は、フューチャー、タスク、スレッド。どう、使い分ける。じゃあ、また。' },
];
