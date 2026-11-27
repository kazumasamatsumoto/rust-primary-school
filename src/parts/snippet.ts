/** 画面に出すコード。start は実物の行番号。scripts/verify-code.mjs で実物と照合する。 */
export interface Snippet {
  /** 画面の窓の上に出す名前（例: main.rs）。無ければ file */
  label?: string;
  /** どこのファイルか（既定は book = The Rust Programming Language の複製）。recorded は手元で録った記録 */
  repo?: 'book' | 'recorded';
  file: string;
  start: number;
  code: string;
}
