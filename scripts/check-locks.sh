#!/usr/bin/env bash
set -euo pipefail
BASE="${BASE_SHA:-HEAD~1}"
changed=$(git diff --name-only "$BASE" HEAD 2>/dev/null || git diff --name-only --cached)
echo "$changed" | grep -E '^(docs/SAFETY_LOCKS\.md|src/safety\.js|evals/|test/|\.github/workflows/|scripts/check-locks\.sh)' && {
 echo "Protected path changed: CODEOWNER approval required"; exit 1; } || echo "lock check ok"
