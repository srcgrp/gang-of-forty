#!/bin/sh
# Builds bundled shops (those with a "build" script in package.json).
# Usage: scripts/build-shops.sh [slug...]   (no args = every shop)
# Output lands in shops/<slug>/dist. Prints failed slugs to failed-shops.txt
# and exits 1 if any shop failed.
cd "$(dirname "$0")/.." || exit 1
[ $# -eq 0 ] && set -- $(ls shops)
: > failed-shops.txt

for slug in "$@"; do
  dir="shops/$slug"
  [ -f "$dir/package.json" ] || continue
  node -e "process.exit(require('./$dir/package.json').scripts?.build ? 0 : 1)" || continue

  echo "::group::build $slug"
  # --base=./ keeps asset URLs relative so the shop works under /shops/<slug>/.
  if (cd "$dir" && npm ci --no-audit --no-fund && npm run build -- --base=./); then
    echo "::endgroup::"
  else
    echo "::endgroup::"
    echo "::warning::shop $slug failed to build"
    echo "$slug" >> failed-shops.txt
  fi
done

[ -s failed-shops.txt ] && exit 1
exit 0
