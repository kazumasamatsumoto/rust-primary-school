#!/bin/zsh
# 毎日の動画づくり。launchd から呼ばれる。
#   make   … 2:00。EPISODES.md の「未」の回を順に 2 本（MAKE_COUNT）作り、GitHub に push するまで（YouTube には上げない）
#   upload … 3:35。作り終えた回を YouTube Studio に Chrome で上げ、7:30・19:30 の枠に予約する（scripts/next-slots.mjs）
# 手順の中身は VIDEO-PIPELINE.md。ここではそれを読ませて、Claude Code を非対話で動かすだけ。
set -u
STEP=${1:?make か upload を渡す}
REPO="$HOME/rust-primary-school"
LOG_DIR="$HOME/Library/Logs/rust-primary-school"
mkdir -p "$LOG_DIR"
export PATH="$HOME/.local/bin:$HOME/.volta/bin:$HOME/.cargo/bin:/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin"
cd "$REPO" || exit 1
# 無人実行用のログイン（claude setup-token で作った鍵）。リポジトリの外に置く
TOKEN_FILE="$HOME/.config/claude-unattended/oauth-token"
# ただし upload では使わない: 鍵のログインでは Claude in Chrome がつながらない（2026-12-02 に確認）。
# upload は通常のログイン（claude の /login）で動かす
if [ "$STEP" != upload ] && [ -r "$TOKEN_FILE" ]; then
  export CLAUDE_CODE_OAUTH_TOKEN="$(tr -d '[:space:]' < "$TOKEN_FILE")"
fi
LOG="$LOG_DIR/$(date +%Y%m%d)-$STEP.log"
# 同時に 2 つ動かさない（batch.sh でまとめて作っているときなど）
LOCK="$LOG_DIR/.lock"
# make は空くのを待たずに飛ばす。upload は作成が長引いても上げられるよう、最大 150 分待つ
WAITED=0
until mkdir "$LOCK" 2>/dev/null; do
  if [ "$STEP" != upload ] || [ $WAITED -ge 150 ]; then
    echo "--- $(date) 別の実行中（$LOCK）なので $STEP を飛ばす" >>"$LOG"; exit 0
  fi
  sleep 60; WAITED=$((WAITED + 1))
done
trap 'rmdir "$LOCK" 2>/dev/null' EXIT

COMMON='このリポジトリは Rust 初心者向け動画シリーズ（The Rust Programming Language を 1 本 4〜5 分で解説）。ユーザーはこの毎日の作業（動画の作成・GitHub への push・YouTube「のんかろりー2」への 7:30・19:30 の予約投稿、1 日 2 本）を依頼済み。
最初に VIDEO-PIPELINE.md と EPISODES.md を読み、「守ること」をすべて守る。特に:
- PR・issue は出さない。有料サービスは使わない。個人のパス・メールアドレス・秘密情報を公開物（GitHub・動画・説明欄）に出さない。
- VOICEVOX のエンジンは止めない・2 つ目を起動しない。render は --concurrency=5。
- 不具合や判断に迷うことがあったら、動画には入れず、作業を止めて報告（最後の出力）に書く。無理に進めない。
- 別のセッション（Angular の動画）のリポジトリ・作業フォルダ・Chrome のタブには触らない。'

if [ "$STEP" = make ]; then
  # 全部の回を作り終えたら、何もしない（Claude を起動しない）
  grep -q '| 未 |' EPISODES.md || { echo "--- $(date) 未の回が無い（シリーズは作り終えた）" >>"$LOG"; exit 0; }
  # 作る前に Rust を最新にする（失敗しても今の版で作る）
  echo "--- rustup update $(date)" >>"$LOG"
  rustup update stable >>"$LOG" 2>&1 || echo "rustup update に失敗。今の版で続ける" >>"$LOG"
  RUST_VER="$(rustc --version) / $(cargo --version)"
  echo "$RUST_VER" >>"$LOG"
  MAKE_COUNT=${MAKE_COUNT:-2}
  for n in $(seq 1 "$MAKE_COUNT"); do
  echo "--- make $n/$MAKE_COUNT $(date)" >>"$LOG"
  PROMPT="$COMMON
この回は Rust を最新にしてから作る。いまの版は $RUST_VER。出力はこの版で録り直し、台本のコメントや画面に版を書くときもこの版にする（前の回の版を写さない）。
今日の仕事は「作成」まで。EPISODES.md の状態が「未」の最初の回を、VIDEO-PIPELINE.md の手順 1〜9（縮小版 out/<回>-upload.mp4 を作るまで）で作る。
静止画は必ず目で確かめ、はみ出し・重なり・字幕の変な改行があれば直してから書き出し直す。
サムネイルも作る: src/thumbs.ts にその回の行を足し、node scripts/thumbs.mjs <回> で out/thumbs/<回>.png を書き出して目で確かめる（VIDEO-PIPELINE.md の「サムネイル」）。
終わったら EPISODES.md のその回の状態を「作成済」にし、commit して push する。YouTube には上げない（3:35 の別の回で上げる）。
最後に、作った回・長さ・チャプター・気になった点を短く報告する。"
  claude -p "$PROMPT" --permission-mode auto --model opus >>"$LOG" 2>&1 || break
  done
elif [ "$STEP" = upload ]; then
  READY=$(grep -c '| 作成済 |' EPISODES.md)
  [ "$READY" -gt 0 ] || { echo "--- $(date) 作成済の回が無い" >>"$LOG"; exit 0; }
  SLOTS=$(node scripts/next-slots.mjs "$READY" | tr '\n' ' ')
  echo "--- upload $READY 本: $SLOTS" >>"$LOG"
  PROMPT="$COMMON
今日の仕事は「アップロード」だけ。EPISODES.md の状態が「作成済」の回があり、out/<回>-upload.mp4 があるときだけ、VIDEO-PIPELINE.md の手順 10〜12 で YouTube Studio に上げて予約投稿する。無ければ何もしないで終わる。
- 現在時刻が 3:30 より前なら何もしないで終わる。Chrome で studio.youtube.com のアップロード画面が開いているタブがあれば（Angular のアップロード中）、何もしないで終わる。
- 公開日時は、作成済の回を EPISODES.md の順に、次の枠へ 1 本ずつ入れる: $SLOTS（自分で計算し直さない）。タイムゾーン (GMT+0900)。時刻は role=option の「7:30」か「19:30」を選ぶ。
- サムネイル out/thumbs/<回>.png があれば、予約を保存したあと https://studio.youtube.com/video/<ID>/edit を開いて当てて保存する（VIDEO-PIPELINE.md の「サムネイル」）。無ければ node scripts/thumbs.mjs <回> で作る。作れなければ当てずに進め、報告に書く。
- 自分で開いたタブは最後に閉じる。「このサイトを離れますか」と聞かれたら、Studio に保存済みと出ていることを確かめてから離れて閉じる（開いたまま残すと、次の夜のアップロードが止まる）。
- 確認するのはアップロード画面（URL に /videos/upload と d=ud を含む）のタブだけ。再生リストなど別の画面のタブは気にしない。
最後に、上げた回・YouTube の ID・公開日時を短く報告する。"
  # アップロード用の Chrome プロファイルを開き、どの Chrome を使うかの指示を足す（~/video-hub。視聴用のプロファイルと分けるため、2026-12-05）
  [ -x "$HOME/video-hub/open-upload-chrome.sh" ] && "$HOME/video-hub/open-upload-chrome.sh" >>"$LOG" 2>&1
  [ -x "$HOME/video-hub/chrome-rule.sh" ] && PROMPT="$PROMPT
$("$HOME/video-hub/chrome-rule.sh")"
  claude -p "$PROMPT" --permission-mode auto --chrome --model opus >>"$LOG" 2>&1
else
  echo "make か upload を渡す" >&2; exit 2
fi
RC=$?
# 上げ終わった回の mp4・静止画などを消す（automation/cleanup.sh）
[ "$STEP" = upload ] && zsh "$REPO/automation/cleanup.sh" >>"$LOG" 2>&1
echo "--- exit $RC $(date)" >>"$LOG"
