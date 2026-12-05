/**
 * サムネイルに出す言葉。1 回につき 1 行。
 * title は大きく出す題（短く）、glyph は右に大きく置く記号、tags は下の札に並べるキーワード。
 * 題とキーワードは、その回の script.ts の先頭コメント（回の題）から取る。
 */
export type Thumb = { no: number; title: string; glyph: string; tags: string[] };

export const THUMBS: Record<string, Thumb> = {
  ep01: { no: 1, title: 'はじめの\n一歩', glyph: 'cargo', tags: ['rustc', 'Cargo', 'Hello, world!'] },
  ep02: { no: 2, title: '数当てゲーム\n前半', glyph: '?', tags: ['入力', 'rand', '乱数'] },
  ep03: { no: 3, title: '数当てゲーム\n後半', glyph: 'loop', tags: ['match', 'loop', 'エラー処理'] },
  ep04: { no: 4, title: '変数と\n可変性', glyph: 'mut', tags: ['let', 'mut', 'const'] },
  ep05: { no: 5, title: 'データ型', glyph: 'i32', tags: ['整数', 'bool', 'char', '配列'] },
  ep06: { no: 6, title: '関数', glyph: 'fn', tags: ['パラメータ', '文と式', '返り値'] },
  ep07: { no: 7, title: 'コメント', glyph: '//', tags: ['書き方', '置き場所'] },
  ep08: { no: 8, title: '制御\nフロー', glyph: 'if', tags: ['if', 'loop', 'while', 'for'] },
  ep09: { no: 9, title: '所有権', glyph: 'move', tags: ['move', 'clone', 'Copy'] },
  ep10: { no: 10, title: '参照と\n借用', glyph: '&', tags: ['&', '&mut', '借用のルール'] },
  ep11: { no: 11, title: 'スライス', glyph: '[..]', tags: ['&str', '範囲 [..]'] },
  ep12: { no: 12, title: '構造体', glyph: 'struct', tags: ['フィールド', '省略記法', '更新記法'] },
  ep13: { no: 13, title: '構造体を\n使う', glyph: 'dbg!', tags: ['#[derive(Debug)]', 'dbg!'] },
  ep14: { no: 14, title: 'メソッド', glyph: 'impl', tags: ['&self', '自動参照', '関連関数'] },
  ep15: { no: 15, title: '列挙型', glyph: 'enum', tags: ['バリアント', 'データ', 'Option'] },
  ep16: { no: 16, title: 'match', glyph: '=>', tags: ['パターン', 'Option', '漏れなく', '_'] },
  ep17: { no: 17, title: 'if let と\nlet...else', glyph: 'if let', tags: ['短く書く', 'else', 'ハッピーパス'] },
  ep18: { no: 18, title: 'パッケージ\nとクレート', glyph: 'crate', tags: ['バイナリ', 'ライブラリ', 'Cargo.toml'] },
  ep19: { no: 19, title: 'モジュール', glyph: 'mod', tags: ['pub', '非公開', 'モジュールツリー'] },
  ep20: { no: 20, title: 'パス', glyph: '::', tags: ['絶対パス', '相対パス', 'super', 'pub'] },
  ep21: { no: 21, title: 'use で\n近道', glyph: 'use', tags: ['as', 'pub use', '{ }', '*'] },
  ep22: { no: 22, title: 'ファイル\nに分ける', glyph: 'mod.rs', tags: ['mod 宣言', 'フォルダ', 'モジュールツリー'] },
  ep23: { no: 23, title: 'ベクタ', glyph: 'vec!', tags: ['push', '[] と get', 'for', 'enum'] },
  ep24: { no: 24, title: '文字列', glyph: 'String', tags: ['push_str', 'format!', 'UTF-8', 'chars'] },
  ep25: { no: 25, title: 'ハッシュ\nマップ', glyph: 'entry', tags: ['insert', 'get', 'or_insert', '上書き'] },
  ep26: { no: 26, title: 'パニック', glyph: 'panic!', tags: ['巻き戻し', 'abort', 'RUST_BACKTRACE'] },
  ep27: { no: 27, title: '立て直せる\nエラー', glyph: 'Result', tags: ['match', 'unwrap と expect', '? 演算子'] },
  ep28: { no: 28, title: 'panic!\nするか', glyph: 'Guess', tags: ['まず Result', '例・試作・テスト', '契約'] },
  ep29: { no: 29, title: 'ジェネリクス', glyph: '<T>', tags: ['fn・struct', 'enum・impl', '単相化'] },
  ep30: { no: 30, title: 'トレイト', glyph: 'trait', tags: ['impl … for', 'デフォルト実装', 'トレイト境界'] },
  ep31: { no: 31, title: 'ライフタイム', glyph: "'a", tags: ['ぶら下がり参照', '借用チェッカー', '省略の規則'] },
  ep32: { no: 32, title: 'テストの\n書き方', glyph: '#[test]', tags: ['assert!', 'assert_eq!', 'should_panic'] },
  ep33: { no: 33, title: 'テストの\n動かし方', glyph: '--', tags: ['--test-threads', '--show-output', '#[ignore]'] },
  ep34: { no: 34, title: 'テストの\n整理', glyph: 'tests/', tags: ['#[cfg(test)]', '統合テスト', 'common/mod.rs'] },
  ep35: { no: 35, title: 'コマンドライン\n引数', glyph: 'env::args', tags: ['cargo run --', 'collect', 'Vec<String>'] },
  ep36: { no: 36, title: 'ファイル\nを読む', glyph: 'std::fs', tags: ['poem.txt', 'read_to_string', 'expect'] },
  ep37: { no: 37, title: 'リファクタ\nリング', glyph: 'Config', tags: ['Config::build', 'run', 'process::exit'] },
  ep38: { no: 38, title: 'テスト\n駆動開発', glyph: 'TDD', tags: ['#[test]', 'lines', 'contains', 'push'] },
  ep39: { no: 39, title: '環境変数', glyph: 'env::var', tags: ['IGNORE_CASE', 'to_lowercase', 'is_ok'] },
  ep40: { no: 40, title: '標準エラー\nに出す', glyph: 'eprintln!', tags: ['stdout と stderr', '> output.txt', 'println!'] },
};
