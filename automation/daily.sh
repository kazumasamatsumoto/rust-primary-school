#!/bin/zsh
# 毎日の動画づくり。launchd から呼ばれる。
#   make   … 2:00。EPISODES.md の「未」の最初の回を作り、GitHub に push するまで（YouTube には上げない）
#   upload … 3:35。作り終えた回を YouTube Studio に Chrome で上げ、7:30 の予約にする
# 手順の中身は VIDEO-PIPELINE.md。ここではそれを読ませて、Claude Code を非対話で動かすだけ。
set -u
STEP=${1:?make か upload を渡す}
REPO="$HOME/rust-primary-school"
LOG_DIR="$HOME/Library/Logs/rust-primary-school"
mkdir -p "$LOG_DIR"
export PATH="$HOME/.local/bin:$HOME/.volta/bin:$HOME/.cargo/bin:/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin"
cd "$REPO" || exit 1
# 無人実行用のログイン（claude setup-token で作った鍵）。リポジトリの外に置く
TOKEN_FILE="$HOME/.config/rust-primary-school/oauth-token"
if [ -r "$TOKEN_FILE" ]; then
  export CLAUDE_CODE_OAUTH_TOKEN="$(tr -d '[:space:]' < "$TOKEN_FILE")"
fi
LOG="$LOG_DIR/$(date +%Y%m%d)-$STEP.log"
# 同時に 2 つ動かさない（batch.sh でまとめて作っているときなど）
LOCK="$LOG_DIR/.lock"
if ! mkdir "$LOCK" 2>/dev/null; then
  echo "--- $(date) 別の実行中（$LOCK）なので $STEP を飛ばす" >>"$LOG"; exit 0
fi
trap 'rmdir "$LOCK" 2>/dev/null' EXIT

COMMON='このリポジトリは Rust 初心者向け動画シリーズ（The Rust Programming Language を 1 本 4〜5 分で解説）。ユーザーはこの毎日の作業（動画の作成・GitHub への push・YouTube「のんかろりー2」への 7:30 の予約投稿）を依頼済み。
最初に VIDEO-PIPELINE.md と EPISODES.md を読み、「守ること」をすべて守る。特に:
- PR・issue は出さない。有料サービスは使わない。個人のパス・メールアドレス・秘密情報を公開物（GitHub・動画・説明欄）に出さない。
- VOICEVOX のエンジンは止めない・2 つ目を起動しない。render は --concurrency=5。
- 不具合や判断に迷うことがあったら、動画には入れず、作業を止めて報告（最後の出力）に書く。無理に進めない。
- 別のセッション（Angular の動画）のリポジトリ・作業フォルダ・Chrome のタブには触らない。'

if [ "$STEP" = make ]; then
  # 作る前に Rust を最新にする（失敗しても今の版で作る）
  echo "--- rustup update $(date)" >>"$LOG"
  rustup update stable >>"$LOG" 2>&1 || echo "rustup update に失敗。今の版で続ける" >>"$LOG"
  RUST_VER="$(rustc --version) / $(cargo --version)"
  echo "$RUST_VER" >>"$LOG"
  PROMPT="$COMMON
この回は Rust を最新にしてから作る。いまの版は $RUST_VER。出力はこの版で録り直し、台本のコメントや画面に版を書くときもこの版にする（前の回の版を写さない）。
今日の仕事は「作成」まで。EPISODES.md の状態が「未」の最初の回を、VIDEO-PIPELINE.md の手順 1〜9（縮小版 out/<回>-upload.mp4 を作るまで）で作る。
静止画は必ず目で確かめ、はみ出し・重なり・字幕の変な改行があれば直してから書き出し直す。
終わったら EPISODES.md のその回の状態を「作成済」にし、commit して push する。YouTube には上げない（3:35 の別の回で上げる）。
最後に、作った回・長さ・チャプター・気になった点を短く報告する。"
  claude -p "$PROMPT" --permission-mode auto --model opus >>"$LOG" 2>&1
elif [ "$STEP" = upload ]; then
  PROMPT="$COMMON
今日の仕事は「アップロード」だけ。EPISODES.md の状態が「作成済」の回があり、out/<回>-upload.mp4 があるときだけ、VIDEO-PIPELINE.md の手順 10〜12 で YouTube Studio に上げて予約投稿する。無ければ何もしないで終わる。
- 現在時刻が 3:30 より前なら何もしないで終わる。Chrome で studio.youtube.com のアップロード画面が開いているタブがあれば（Angular のアップロード中）、何もしないで終わる。
- 公開日時は PUBLISH-SCHEDULE.json の最後の日の翌日の 7:30（最後の日が今日より前なら今日の 7:30）。タイムゾーン (GMT+0900)。
- 自分で開いたタブは最後に閉じる。「このサイトを離れますか」と聞かれたら、Studio に保存済みと出ていることを確かめてから離れて閉じる（開いたまま残すと、次の夜のアップロードが止まる）。
- 確認するのはアップロード画面（URL に /videos/upload と d=ud を含む）のタブだけ。再生リストなど別の画面のタブは気にしない。
最後に、上げた回・YouTube の ID・公開日時を短く報告する。"
  claude -p "$PROMPT" --permission-mode auto --chrome --model opus >>"$LOG" 2>&1
else
  echo "make か upload を渡す" >&2; exit 2
fi
echo "--- exit $? $(date)" >>"$LOG"
