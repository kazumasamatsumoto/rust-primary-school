# Rust 小学校（rust-primary-school）

Rust の初心者向けに、公式の教材 **The Rust Programming Language**（https://doc.rust-lang.org/book/）を 1 本 4〜5 分の動画で順に解説するシリーズの、
台本・画面・サンプルの記録をまとめたリポジトリです。動画は YouTube で毎日 2 本、7:30 と 19:30 に公開します。
再生リスト: https://www.youtube.com/playlist?list=PLJAPmGp-klUo

| 回 | 内容 |
|---|---|
| 第 1 回 | [はじめの一歩：rustc と Cargo](https://youtu.be/qrzuelK0_Wc)（第 1 章 Getting Started） |

全体の予定と進み具合は [EPISODES.md](EPISODES.md) にあります。

## 中身

- `src/videos/<回>/script.ts` … 台本（字幕と読み上げ）
- `src/videos/<回>/snippets.json` → `code.ts` … 画面に出すコード。教材の本文から行範囲で切り出したもので、`scripts/verify-code.mjs` で一字一句同じかを確かめています
- `recorded/<回>/` … 手元で `rustc` や `cargo` を本当に動かして録った出力（画面のターミナルはこれをそのまま流しています）
- `src/videos/<回>/Scenes.tsx` … 場面（[Remotion](https://www.remotion.dev/) の React コンポーネント）
- `book/` … 教材 [rust-lang/book](https://github.com/rust-lang/book) のサブモジュール（変更はしていません）

## 自分で動画を作る

```console
$ git clone --recurse-submodules https://github.com/kazumasamatsumoto/rust-primary-school.git
$ cd rust-primary-school
$ npm install
$ node scripts/verify-code.mjs          # 画面のコードが教材と同じか
$ SPEED=1.05 node scripts/voice.mjs ep01 # 声を作る（VOICEVOX のエンジンが http://127.0.0.1:50021 で動いていること）
$ npx remotion studio                    # ブラウザで見る
$ npx remotion render ep01 out/ep01.mp4  # 書き出す
```

手順の全部は [VIDEO-PIPELINE.md](VIDEO-PIPELINE.md) にあります。

## クレジットとライセンス

- 教材: *The Rust Programming Language* by Steve Klabnik, Carol Nichols, and Chris Krycho, with contributions from the Rust Community.
  MIT または Apache-2.0（https://github.com/rust-lang/book）
- 声: VOICEVOX:青山龍星
- このリポジトリの台本・スクリプト: MIT または Apache-2.0（[LICENSE-MIT](LICENSE-MIT)・[LICENSE-APACHE](LICENSE-APACHE)）
