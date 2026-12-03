#!/bin/zsh
# 上げ終わった回の生成物を消す。daily.sh upload の最後に呼ばれる（手でも動かせる）。
# 消すのは out/ の下・public/voice/ の下（どちらも .gitignore 済み）と書き出しのキャッシュだけ。台本・音声・記録など Git に入っているものは消さない。
set -u
REPO="$HOME/rust-primary-school"
cd "$REPO/out" 2>/dev/null || exit 0
# 1) 予約まで済んだ（EPISODES.md で「済」の）回の mp4 と静止画
for ep in $(grep -o '^| ep[0-9]* |[^|]*|[^|]*|[^|]*| 済 |' "$REPO/EPISODES.md" | grep -o 'ep[0-9]*'); do
  for f in "$ep.mp4" "$ep-upload.mp4" "stills/$ep" "stills/$ep-grid" "thumbs/$ep.png" "../public/voice/$ep"; do
    [ -e "$f" ] && { rm -rf -- "$f"; echo "消した: out/$f" | sed "s#out/\.\./##"; }
  done
done
# 2) 「未」なのに残っている作りかけの mp4（途中で止まった回）。3 日より古いものだけ
find . -maxdepth 1 -name 'ep*.mp4' -mtime +3 -print -delete | sed 's#^\./#消した（古い作りかけ）: out/#'
# 3) 書き出しのキャッシュが 1GB を超えたら空にする（次の書き出しが少し遅くなるだけ）
CACHE="$REPO/node_modules/.cache"
if [ -d "$CACHE" ] && [ "$(du -sk "$CACHE" | cut -f1)" -gt 1048576 ]; then
  rm -rf -- "$CACHE"; echo "消した: node_modules/.cache（1GB 超え）"
fi
echo "out の残り: $(du -sh . | cut -f1)"
