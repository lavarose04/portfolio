#!/bin/sh
# 从作品集仓库根目录运行。只同步本地 main，不提交、不推送。
set -eu
stop() { printf '%s\n' "$1" >&2; exit 1; }

root=$(git rev-parse --show-toplevel)
cd "$root"
# 普通克隆直接使用 main，兼容另有草稿工作树的本地布局。
if [ "$(git branch --show-current)" = local-draft ]; then
  [ -f output/github-main/.git ] || stop '未找到 main 工作树，请用 git worktree list 核对。'
  cd output/github-main
fi
case "$(git remote get-url origin)" in
  https://github.com/lavarose04/portfolio|https://github.com/lavarose04/portfolio.git|git@github.com:lavarose04/portfolio|git@github.com:lavarose04/portfolio.git|ssh://git@github.com/lavarose04/portfolio.git) ;;
  *) stop 'origin 与作品集仓库不符，请核对仓库地址。' ;;
esac
[ "$(git branch --show-current)" = main ] || stop '当前不在 main，已保留原分支。'
printf '同步目录 %s\n' "$PWD"
git fetch --no-tags origin refs/heads/main:refs/remotes/origin/main
target=$(git rev-parse --verify 'refs/remotes/origin/main^{commit}')
local_head=$(git rev-parse --verify HEAD)
changes=$(git status --porcelain --untracked-files=normal)
if [ -n "$changes" ]; then
  printf '%s\n' "$changes" >&2
  stop 'main 工作树有本地改动，已获取远端版本，工作区未更新。'
fi
if [ "$local_head" != "$target" ]; then
  git merge-base --is-ancestor "$local_head" "$target" ||
    stop '本地有远端未包含的提交，已停止同步。请先比较 HEAD 和 origin/main。'
  git merge --ff-only --no-autostash --no-overwrite-ignore "$target"
fi
[ "$(git rev-parse HEAD)" = "$target" ] || stop '同步后版本不一致，请检查。'
printf '本地 main 与本次获取的 origin/main 一致，提交为 %s\n' "$target"
git status --short --branch
