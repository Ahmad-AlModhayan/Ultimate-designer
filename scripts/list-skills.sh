#!/usr/bin/env bash
set -euo pipefail

REPO="$(cd "$(dirname "$0")/.." && pwd)"

for bucket in workflows foundations; do
  echo "=== $bucket ==="
  find "$REPO/skills/$bucket" -maxdepth 2 -name SKILL.md | sort | while read -r f; do
    basename "$(dirname "$f")"
  done
done
