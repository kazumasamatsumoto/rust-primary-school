# 動画の作り方（毎日 2 本の自動の回もこれに従う）

教材 The Rust Programming Language（`book/`、rust-lang/book の複製。サブモジュール）を、`EPISODES.md` の順に 1 本 4〜5 分の動画にし、
YouTube に**予約投稿**する。毎日 2:00 に作成を始め、公開は 1 日 2 本、**7:30 と 19:30**（同じチャンネルの Angular の動画が 7:00 なので、30 分ずらす）。2026-12-05 19:30 から 2 本に増やした。

## 守ること
- 日本語。**Rust の初心者向け**（プログラミングは少し触ったことがある人）。専門用語は初めて出るときに一言で言い換える。
- 本文の内容に沿う。本文に書いていないことを足すときは、手元で動かして確かめたことだけ。作業中に見つけた不具合は動画に入れず、報告に書く。
- 1 本ずつ単独で通じるようにする（「前回の」と言わない）。最初に「問い」を 1 つ立て、**答えを冒頭で先に言い**、最後にもう一度言う（下の「冒頭 30 秒の型」）。
- 冒頭 30 秒の型（第 76 回から試す。ユーザーの指示、2026-12-10。最初の 1 分で離れる人が多いため、結論と中身を先に見せる）。場面はこの順で、4 つ合わせて 30 秒以内。
  1. `hook` … その回でいちばん意外な結果を、コードや出力の画面つきで見せる（今までどおり）。
  2. `question` … 問いを 1 つ。
  3. `answer1st` … 「先に答え。」で始め、最後の `answer` と同じ結論を 1〜2 行で言い、画面にも大きく出す。
  4. `map` … 「この動画で分かること」として、章の題（2〜3 個）を一覧で出す。
  - 教材の紹介の場面（今までの `setup`）は冒頭に置かない。「手元で動かして録った」は最初の出力の場面で一言そえ、教材名は最後の場面と説明欄で出す。
  - 最後の `answer` は残す（同じ結論をもう一度言う）。
- 画面のコードは本文と一字一句同じ（`src/videos/<回>/snippets.json` → `node scripts/code.mjs <回>` で切り出し、`node scripts/verify-code.mjs` が「すべて一致」）。
  本文の Listing は `book/listings/` のファイルからも引ける。`book/` は**読むだけで変更しない**。
- 画面の出力は作らない。手元で `cargo run` などを本当に動かし、`recorded/<回>/*.txt` に録る。
  録る場所は作業用の一時フォルダで行い、記録の中のパスは `<work>` に置き換える（`scripts/logs.mjs` は個人のパスが残っていると止まる）。
- 画面・字幕・記録・説明欄に /Users/… のパス・メールアドレス・秘密情報を出さない。
- テンポは Fireship 風。章カードはスライド、ほかはフェード。BGM なし。4〜5 分（場面 25〜32 個）。
- 声は VOICEVOX 青山龍星（エンジンは http://127.0.0.1:50021。Angular のセッションが常に起動している。**止めない・2 つ目を起動しない**。
  `curl -s http://127.0.0.1:50021/version` で確かめ、落ちているときだけ起動する）。`SPEED=1.05 node scripts/voice.mjs <回>`。
  読み（yomi）に英字を残さない。rustc は「ラスト シー」、Cargo は「カーゴ」、.rs は「ドット アール エス」。
- render は `--concurrency=5`（CPU の半分。夜中は Angular のジョブと重なる）。
- 最後の場面で、教材の章と「次回：…」を出す。
- PR・issue は出さない。有料サービスは使わない。

## 手順
1. `EPISODES.md` の「未」の最初の行の本文（book/src/<ファイル>）を読む。
2. 一時フォルダで本文のコードを動かし、出力を `recorded/<回>/` に録る（パスは `<work>` に）。
3. `src/videos/<回>/` に `script.ts`・`snippets.json`・`Scenes.tsx` を作る（手本は `src/videos/ep01`）。`src/Root.tsx` に Composition を足す。
4. `node scripts/code.mjs <回>` → `node scripts/logs.mjs <回>` → `SPEED=1.05 node scripts/voice.mjs <回>` → `npx tsc --noEmit` → `node scripts/verify-code.mjs`。
5. `npx remotion render <回> out/<回>.mp4 --concurrency=5`。
6. `node scripts/stills.mjs <回>` で各場面の 85% の位置の静止画を out/stills/<回>/ に出し、目で確かめる（はみ出し・重なり・空の場面）。
7. `node scripts/chapters.mjs <回>` で説明欄のチャプターを出す。
8. git commit → `git push`（GitHub: kazumasamatsumoto/rust-primary-school、公開）。
9. 10MB 未満に縮める（Chrome の file_upload は 1 回 10MB まで）: `node scripts/shrink.mjs <回>` → out/<回>-upload.mp4。
10. YouTube Studio（チャンネル「のんかろりー2」UC2vH2sKsZKshRb2Y-QlNsUQ）に Chrome で上げる。**3:30 より後**に始める（Angular のアップロードが 2:10〜3:00 ごろ）。
    - 始める前に、studio.youtube.com のアップロード画面が他のタブで開いていないか確かめる。開いていたら待つ。
    - 必ず https://studio.youtube.com/channel/UC2vH2sKsZKshRb2Y-QlNsUQ/videos/upload?d=ud から開く。
    - 毎回、アップロードの前にチャンネルを確かめる（ユーザーの指示、2026-12-05。ユーザーは視聴用の「のんかろりー」とアップロード用の「のんかろりー2」を分けている）。https://studio.youtube.com/channel/UC2vH2sKsZKshRb2Y-QlNsUQ を開き、左上のチャンネル名が「のんかろりー2」であることを見る。「このページを表示する権限がありません」と出たり、別のチャンネルだったりしたら、https://www.youtube.com/account を開き、右上のアイコン →「アカウントを切り替える」→（一覧に無ければ下の「その他のアカウント」から）「のんかろりー2」を選び、もう一度確かめてから進む。パスワードやログインを求められたら、入れずに止めて報告する。
    - ファイルの入力欄は find で「file-input」を探して file_upload に渡す（ボタンを押すと OS のダイアログで止まる）。
    - タイトルの形: `【Rust入門 第N回】<主題> ― <ひとこと>（The Rust Programming Language 第N章）`（例: 【Rust入門 第1回】rustc と Cargo ― 書いて、コンパイルして、動かす（The Rust Programming Language 第1章））。
    - タイトル・説明に山かっこ（< >）は使えない。`Vec<T>` は「Vec T」「Vec（T）」などと書く。
    - 説明: 紹介 1〜2 文・0:00 から始まるチャプター・「教材: The Rust Programming Language 第 N 章（https://doc.rust-lang.org/book/<ページ>.html、MIT / Apache-2.0）」・
      教材のリポジトリ https://github.com/kazumasamatsumoto/rust-primary-school ・「VOICEVOX:青山龍星」。
    - 再生リストは「Rust入門（The Rust Programming Language）」（https://www.youtube.com/playlist?list=PLJAPmGp-klUo 、公開日の古い順）にチェックを入れる。
    - 子ども向けは「いいえ」。公開設定は「スケジュールを設定」→ `node scripts/next-slots.mjs <本数>` が出す次の枠（7:30・19:30）、
      タイムゾーン (GMT+0900)。時刻は座標でなく role=option の「7:30」「19:30」を選ぶ。チェックが「問題は検出されませんでした」になってから保存。
11. `EPISODES.md` の行を埋め（状態「済」・YouTube の ID・長さ・公開日時）、`PUBLISH-SCHEDULE.json` に { id, episode, at } を足して commit → push。
12. 上げ終わった out/<回>.mp4・out/<回>-upload.mp4 は消す（1 本 50〜100MB）。
    自動の回では、upload の最後に `automation/cleanup.sh` が「済」の回の mp4・静止画・声（public/voice は Git に入れない。作り直しは voice.mjs）と、1GB を超えた書き出しキャッシュを消す。

## 毎日の自動実行（launchd）
- `automation/daily.sh make` … 毎日 2:00（`~/Library/LaunchAgents/com.rust-primary-school.make.plist`）。手順 1〜9 で 2 本（`MAKE_COUNT`）作り、EPISODES.md を「作成済」にして push。作る前に `rustup update stable` で Rust を最新にし、その版で出力を録る（回ごとに版が変わることがある）。
- `automation/daily.sh upload` … 毎日 3:35（`com.rust-primary-school.upload.plist`）。「作成済」の回を手順 10〜12 で上げる。
- 無人実行のログインは `claude setup-token` で作った鍵を `~/.config/claude-unattended/oauth-token（他のプロジェクトと共通）`（chmod 600・リポジトリの外）に置く。daily.sh の make が読んで `CLAUDE_CODE_OAUTH_TOKEN` に入れる。upload は鍵を使わず通常のログインで動かす（鍵のログインでは Claude in Chrome がつながらない）。通常のログインが切れたら、対話の claude で /login し直す。
- 記録は `~/Library/Logs/rust-primary-school/<日付>-<make|upload>.log`。
- Mac が眠っていた時刻の分は、起きたときに 1 回だけ走る。アップロードには Claude in Chrome の拡張が接続した Chrome が開いている必要がある。
- 止める: `launchctl bootout gui/$(id -u)/com.rust-primary-school.make`（upload も同じ）。

## サムネイル

- 作るとき（手順 6 のあと）: `src/thumbs.ts` にその回の行を足す（title = 大きく出す題。7 文字を超えるなら `\n` で 2 行に。glyph = 右に置く記号やキーワード 1 つ、前後の回と重ならないもの。tags = 下に並べるキーワード 2〜4 個、横にはみ出さない数）。言葉はその回の `script.ts` の題から取る。
- `node scripts/thumbs.mjs <回>` で `out/thumbs/<回>.png`（1280×720）に書き出し、目で確かめる（題と記号が重ならない・札がはみ出さない）。`src/thumbs.ts` は動画と一緒に commit する。
- 見た目は `src/parts/Thumbnail.tsx`。全部の回で共通（変えたら `node scripts/thumbs.mjs` で全部書き出し直して、当て直す）。
- 当てるとき（手順 10 で予約を保存したあと）: `https://studio.youtube.com/video/<ID>/edit` を開き、find で「file-input」を探して `out/thumbs/<回>.png` を file_upload に渡す。サムネイルの欄が変わったのを見てから右上の「保存」を押し、「変更を保存しました」を確かめる。
- 第 1〜13 回は 2026-12-03 に手で当てた。第 14 回からは自動（daily.sh の make が作り、upload が当てる）。上げ終わった png は cleanup.sh が消す（作り直せる）。
