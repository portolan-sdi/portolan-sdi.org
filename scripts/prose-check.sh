#!/usr/bin/env bash
# Run the org prose check the way the Vale workflow runs it, plus a check of
# the post, tutorial, and case study titles and summaries.
#
# The prek hook and the Prek workflow call this script. It runs
# scripts/prose_check.sh from a portolan-ops checkout of main, and that script
# takes the rules from the v1 tag, the same rules the Vale workflow uses. The
# v1 tag itself predates prose_check.sh, so the checkout must be main. This
# script finds portolan-ops in this order:
#
#   1. $PORTOLAN_OPS, a checkout of main with its tags (the Prek workflow
#      sets it)
#   2. ../portolan-ops next to the main checkout of this repo
#   3. a clone in ${XDG_CACHE_HOME:-~/.cache}/portolan-ops
#
# Arguments pass through to portolan-ops scripts/prose_check.sh, for example
# --base origin/main.
set -euo pipefail

root=$(git rev-parse --show-toplevel)
cd "$root"

# A git hook runs with GIT_DIR and GIT_INDEX_FILE set to this repo. With
# them set, `git -C <portolan-ops>` reads this repo, not portolan-ops.
unset GIT_DIR GIT_WORK_TREE GIT_INDEX_FILE GIT_COMMON_DIR GIT_PREFIX \
  GIT_OBJECT_DIRECTORY GIT_ALTERNATE_OBJECT_DIRECTORIES

ops=${PORTOLAN_OPS:-}
if [ -z "$ops" ]; then
  # A worktree shares the main checkout's .git folder, so look next to the
  # main checkout, not next to the worktree.
  main=$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")
  if [ -x "$main/../portolan-ops/scripts/prose_check.sh" ]; then
    ops=$(cd "$main/../portolan-ops" && pwd)
  else
    ops=${XDG_CACHE_HOME:-$HOME/.cache}/portolan-ops
    if [ ! -d "$ops/.git" ]; then
      git clone --quiet https://github.com/portolan-sdi/portolan-ops "$ops"
    fi
  fi
fi
if ! git -C "$ops" rev-parse --quiet --verify v1 > /dev/null; then
  git -C "$ops" fetch --quiet --tags --force
fi

# The summaries live in TypeScript strings, which Vale does not read.
pnpm exec tsx scripts/extract-post-copy.mts

# Local checkouts hold folders that CI never sees: other worktrees, build
# output, and test reports. Skip them so a local run matches CI.
exec "$ops/scripts/prose_check.sh" --ops-ref v1 \
  --glob '!{.worktrees,node_modules,.next,test-results,playwright-report}/**' \
  "$@"
