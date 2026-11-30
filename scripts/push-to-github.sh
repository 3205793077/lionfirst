#!/usr/bin/env bash
#
# 推送到 GitHub（带 token 的临时 remote，推完自动还原为无凭证地址）
#
# 用法：
#   REPO_URL="https://github.com/<user>/<repo>.git" GITHUB_TOKEN="<token>" \
#     bash scripts/push-to-github.sh [branch]
#
# 强制覆盖远程（丢弃远程已有历史）：
#   FORCE=1 REPO_URL=... GITHUB_TOKEN=... bash scripts/push-to-github.sh [branch]
#
# 说明：
# - token 只临时写入 remote url，推送完成立刻还原，不会留在 .git/config 里
# - 适合 fine-grained token（只勾这一个仓库的 Contents: Read and write）

set -euo pipefail

REPO_URL="${REPO_URL:-}"
GITHUB_TOKEN="${GITHUB_TOKEN:-}"
BRANCH="${1:-main}"

if [[ -z "$REPO_URL" || -z "$GITHUB_TOKEN" ]]; then
  echo "用法: REPO_URL=https://github.com/<user>/<repo>.git GITHUB_TOKEN=<token> bash $0 [branch]" >&2
  exit 1
fi

cd "$(dirname "$0")/.."

if ! git rev-parse --git-dir > /dev/null 2>&1; then
  echo "不是 git 仓库" >&2
  exit 1
fi

if [[ -z "$(git status --porcelain)" ]]; then
  echo "工作区干净，无需新增提交"
else
  git add -A
  git commit -m "chore: 更新项目文件"
  echo "已创建提交"
fi

CURRENT_BRANCH="$(git rev-parse --abbrev-ref HEAD)"
echo "当前分支: $CURRENT_BRANCH → 目标分支: $BRANCH"

# 临时写入带 token 的 remote
if git remote get-url origin > /dev/null 2>&1; then
  git remote set-url origin "https://x-access-token:${GITHUB_TOKEN}@github.com/${REPO_URL#*github.com/}"
else
  git remote add origin "https://x-access-token:${GITHUB_TOKEN}@github.com/${REPO_URL#*github.com/}"
fi

cleanup() {
  git remote set-url origin "$REPO_URL" 2>/dev/null || true
  echo "已还原 origin 地址（token 已从配置移除）"
}
trap cleanup EXIT

if [[ "$CURRENT_BRANCH" != "$BRANCH" ]]; then
  git branch -M "$BRANCH"
fi

git push ${FORCE:+--force} -u origin "$BRANCH"

echo
echo "✅ 推送完成: $REPO_URL ($BRANCH)"
