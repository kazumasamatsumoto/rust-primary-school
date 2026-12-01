#!/bin/zsh
# 先の回をまとめて作って予約する: automation/batch.sh <本数>
# daily.sh の make → upload を 1 本ずつ順にまわす。どこかで止まったらそこでやめる。
set -u
N=${1:?本数を渡す}
REPO="$HOME/rust-primary-school"
cd "$REPO" || exit 1
count() { grep -c '| 済 |' EPISODES.md; }
for i in $(seq 1 "$N"); do
  before=$(count)
  echo "=== $i/$N make $(date)"
  MAKE_COUNT=1 zsh automation/daily.sh make
  grep -q '| 作成済 |' EPISODES.md || { echo "作成済の回が無い。止める"; exit 1; }
  echo "=== $i/$N upload $(date)"
  zsh automation/daily.sh upload
  git pull -q --ff-only 2>/dev/null
  [ "$(count)" -gt "$before" ] || { echo "予約まで進まなかった。止める"; exit 1; }
  echo "=== $i/$N done: $(tail -1 PUBLISH-SCHEDULE.json | head -1) $(date)"
done
echo "=== all done $(date)"
