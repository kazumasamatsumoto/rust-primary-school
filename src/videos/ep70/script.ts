/**
 * 第 70 回「合わないことがあるパターン ― refutable と irrefutable・必ず合うパターンだけを受け取る場所（引数・let・for）・
 * 条件の構文（if let・while let・let...else）・let に Some(x) で E0005（Listing 19-8）・let...else で直す（Listing 19-9）・
 * Some(3) と None を渡す（手元で試した）・for と引数に Some(x) で E0005（手元で試した）・
 * let...else に必ず合う x で警告（Listing 19-10）・if let に必ず合う x で警告（手元で試した）・
 * match の腕と最後の腕（手元で試した）・腕が 1 つの match（手元で試した）」
 * （The Rust Programming Language 第 19 章 19.2）。
 * 根拠: book/src/ch19-02-refutability.md（code.ts の L19xx は本文の Listing のファイル）、
 * 手元の Mac（rustc 1.100.1・cargo 1.100.1）で本当に動かして録った出力 recorded/ep70（logs.ts）。
 *   letsome・letx … Listing 19-8・19-10 をそのまま cargo run。
 *   手元で確かめた（本文にはない）:
 *     letelse … recorded/ep70/letelsemain.rs（let...else に Some(3) と None を渡す）。
 *     forsome・param … for の後ろ・関数の引数に Some(x)。どちらも E0005。
 *     iflet … if let x = 5。irrefutable_let_patterns の警告。
 *     lastarm … 必ず合う x の腕を None の腕より先に置く。unreachable pattern の警告。
 *     onearm … 腕が 1 つで必ず合う match。警告なしで動く。
 *   Listing 19-10 の手元の出力には、本文の出力にない unused variable の警告も出た（画面では本文と同じ警告の行だけ選ぶ）。
 * 問い「合わないことがあるパターンは、どこに書ける？」に、
 * if let・while let・let...else・match（let・for・引数には書けない）、で答える。
 */
import type { Line } from '../../makeVideo';

export const SCRIPT: Line[] = [
  // --- 導入
  { id: 'hook', hold: 0.5, text: 'let で Some(x) を受けると、\nコンパイルが通らない。\nif let なら通るのに。', yomi: 'レットで、サム エックスを、受けると、コンパイルが、通らない。イフ レットなら、通るのに。' },
  { id: 'question', hold: 0.4, text: '合わないことがあるパターンは、\nどこに書ける？', yomi: '合わないことが、ある、パターンは、どこに、書ける。' },
  { id: 'setup', hold: 0.4, text: '教材は The Rust Programming Language の第 19 章。\n出力は、手元の Mac で動かして録った。', yomi: '教材は、ザ ラスト プログラミング ランゲージの、第19章。出力は、手元のマックで、動かして録った。' },
  { id: 'two', hold: 0.5, text: 'パターンには 2 種類ある。\n必ず合う irrefutable と、\n合わないことがある refutable。', yomi: 'パターンには、2種類、ある。必ず、合う、イリフュータブルと、合わないことが、ある、リフュータブル。' },
  // --- 1
  { id: 'ch1', text: '1. 必ず合う・合わないことがある', yomi: 'まずは、必ず合う、パターンと、合わないことが、ある、パターン。' },
  { id: 'irref', hold: 0.5, text: 'let x = 5; の x は、何にでも合う。\n失敗しようがないので、irrefutable。', yomi: 'レット エックス イコール ゴの、エックスは、何にでも、合う。失敗しようが、ないので、イリフュータブル。' },
  { id: 'ref', hold: 0.5, text: 'if let の Some(x) は、\n値が None なら合わない。\nだから refutable。', yomi: 'イフ レットの、サム エックスは、値が、ナンなら、合わない。だから、リフュータブル。' },
  { id: 'places', hold: 0.5, text: '関数の引数、let、for は、\n必ず合うパターンだけを受け取る。\n合わなかったとき、することがないから。', yomi: '関数の、引数、レット、フォーは、必ず、合う、パターンだけを、受け取る。合わなかったとき、することが、ないから。' },
  { id: 'cond', hold: 0.5, text: 'if let、while let、let...else は、\nどちらも受け取る。\n必ず合うほうには、警告が出る。', yomi: 'イフ レット、ホワイル レット、レット エルスは、どちらも、受け取る。必ず、合うほうには、警告が、出る。' },
  { id: 'why', hold: 0.5, text: 'これらは、合ったか合わないかで\n動きを変えるための構文。\n必ず合うなら、分ける意味がない。', yomi: 'これらは、合ったか、合わないかで、動きを、変えるための、構文。必ず、合うなら、分ける、意味が、ない。' },
  { id: 'errors', hold: 0.5, text: 'ふだんは、気にしなくていい。\nエラーに出てきたら、\nパターンか、書く場所を変える。', yomi: 'ふだんは、気にしなくて、いい。エラーに、出てきたら、パターンか、書く場所を、変える。' },
  // --- 2
  { id: 'ch2', text: '2. let・for・引数に Some(x)', yomi: '次は、レット、フォー、引数に、サム エックスを、書く。' },
  { id: 'l1908', hold: 0.5, text: 'let で、Option の値を\nSome(x) で受けてみる。\n値は None。', yomi: 'レットで、オプションの、値を、サム エックスで、受けてみる。値は、ナン。' },
  { id: 'e0005', hold: 0.5, text: 'E0005。let に、\n合わないことがあるパターンを書いた。\nNone が扱われていない。', yomi: 'イー ゼロ ゼロ ゼロ ゴ。レットに、合わないことが、ある、パターンを、書いた。ナンが、扱われて、いない。' },
  { id: 'help', hold: 0.5, text: 'let には、必ず合うパターンが要る。\nヘルプは、let...else を勧めている。', yomi: 'レットには、必ず、合う、パターンが、要る。ヘルプは、レット エルスを、勧めている。' },
  { id: 'l1909', hold: 0.5, text: 'let...else に変える。\n合わなければ、波かっこの中が動く。\nここでは return で抜ける。', yomi: 'レット エルスに、変える。合わなければ、波かっこの、中が、動く。ここでは、リターンで、抜ける。' },
  { id: 'letelse', hold: 0.5, text: '手元で、関数 show に\nSome(3) と None を渡してみた。', yomi: '手元で、関数、ショーに、サム サンと、ナンを、渡して、みた。' },
  { id: 'letelserun', hold: 0.5, text: 'Some(3) は合い、x = 3。\nNone は合わず、else に入って no value。', yomi: 'サム サンは、合い、エックス イコール サン。ナンは、合わず、エルスに、入って、ノー バリュー。' },
  { id: 'forsome', hold: 0.5, text: '手元で、for の後ろにも Some(x) を書いた。\nVec の中には None もある。', yomi: '手元で、フォーの、後ろにも、サム エックスを、書いた。ベックの、中には、ナンも、ある。' },
  { id: 'forerr', hold: 0.5, text: 'これも E0005。\nfor のパターンで、None が扱われていない。', yomi: 'これも、イー ゼロ ゼロ ゼロ ゴ。フォーの、パターンで、ナンが、扱われて、いない。' },
  { id: 'param', hold: 0.5, text: '関数の引数に Some(x) を書いても、\nやはり E0005。', yomi: '関数の、引数に、サム エックスを、書いても、やはり、イー ゼロ ゼロ ゼロ ゴ。' },
  // --- 3
  { id: 'ch3', text: '3. 条件の構文に、必ず合うパターン', yomi: '最後は、条件の、構文に、必ず、合う、パターンを、書く。' },
  { id: 'l1910', hold: 0.5, text: '逆に、let...else に\n必ず合う x を書いてみる。', yomi: '逆に、レット エルスに、必ず、合う、エックスを、書いてみる。' },
  { id: 'letx', hold: 0.5, text: 'エラーではなく、警告。\nこのパターンはいつも合うので、\nelse には決して届かない。', yomi: 'エラーではなく、警告。この、パターンは、いつも、合うので、エルスには、決して、届かない。' },
  { id: 'iflet', hold: 0.5, text: '手元で、if let x = 5 も試した。\nif let は無意味、let にしては、と出る。', yomi: '手元で、イフ レット エックス イコール ゴも、試した。イフ レットは、無意味、レットに、しては、と出る。' },
  { id: 'arms', hold: 0.5, text: 'match の腕は、合わないことがあるパターン。\n最後の腕だけ、必ず合うパターンで\n残りを受ける。', yomi: 'マッチの、腕は、合わないことが、ある、パターン。最後の、腕だけ、必ず、合う、パターンで、残りを、受ける。' },
  { id: 'lastarm', hold: 0.5, text: '手元で、必ず合う x を先に置いた。\n後ろの None には、決して届かない。', yomi: '手元で、必ず、合う、エックスを、先に、置いた。後ろの、ナンには、決して、届かない。' },
  { id: 'onearm', hold: 0.5, text: '腕が 1 つで必ず合う match は、\n警告なしで動く。\nただ、let で書けば足りる。', yomi: '腕が、1つで、必ず、合う、マッチは、警告なしで、動く。ただ、レットで、書けば、足りる。' },
  // --- まとめ
  { id: 'recap', hold: 0.5, text: '必ず合うものだけ受け取る場所と、\nどちらも受け取る場所がある。\nmatch は、最後の腕だけ必ず合う。', yomi: '必ず、合う、ものだけ、受け取る、場所と、どちらも、受け取る、場所が、ある。マッチは、最後の、腕だけ、必ず、合う。' },
  { id: 'answer', hold: 0.5, text: '答え。if let、while let、\nlet...else、match の腕。\nlet、for、引数には書けない。', yomi: '答え。イフ レット、ホワイル レット、レット エルス、マッチの、腕。レット、フォー、引数には、書けない。' },
  { id: 'outro', text: '教材は The Rust Programming Language 第 19 章。\n次は、パターンの書き方。', yomi: '教材は、ザ ラスト プログラミング ランゲージ、第19章。次は、パターンの、書き方。じゃあ、また。' },
];
