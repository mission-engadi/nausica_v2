#!/usr/bin/env bash
# Deploys to Firebase without shipping local secrets.
# Firebase copies every .env.* file in the project root into the SSR function, and
# Next.js would load .env.local in production. Production secrets come from Secret
# Manager instead (firebase.json → frameworksBackend.secrets), so local env files are
# moved aside for the deploy and always put back, even if the deploy fails.
set -euo pipefail
cd "$(dirname "$0")/.."

stash="$(mktemp -d)"
restore() {
  for f in "$stash"/.env*; do
    [ -e "$f" ] && mv -n "$f" .
  done
  rmdir "$stash" 2>/dev/null || true
}
trap restore EXIT

for f in .env .env.local .env.*.local; do
  [ -e "$f" ] && mv "$f" "$stash/"
done

rm -rf .next/dev .next/cache .firebase
firebase deploy "$@"
