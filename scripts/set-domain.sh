#!/bin/sh
# usage: scripts/set-domain.sh mag7basket.xyz   (after the Cloudflare zone exists)
set -e
cd "$(dirname "$0")/.."
D="$1"
sed -i "" "s#https://basket.qubit-web.workers.dev#https://$D#g" public/*.html
python3 - "$D" <<'EOF'
import json,sys
d=sys.argv[1];w=json.load(open('wrangler.json'))
w['routes']=[{"pattern":d,"custom_domain":True},{"pattern":"www."+d,"custom_domain":True}]
json.dump(w,open('wrangler.json','w'),indent=2)
EOF
npx --yes wrangler@4 deploy
git commit -am "Domain $D" && git push
