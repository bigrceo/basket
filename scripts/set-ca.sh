#!/bin/sh
# usage: scripts/set-ca.sh 0x...
set -e
cd "$(dirname "$0")/.."
sed -i "" "s#ca:'[^']*'#ca:'$1'#" public/brand.js
npx --yes wrangler@4 deploy
git commit -am "Set CA $1" && (git push || true)
