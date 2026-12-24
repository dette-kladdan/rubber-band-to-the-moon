#!/bin/bash
# Skickar upp main och väntar tills sidan på nätet är exakt samma som app/index.html
cd "$(dirname "$0")/.."; R=dette-kladdan/rubber-band-to-the-moon; om=0
git push -q origin main || exit 1
for i in $(seq 1 24); do
 curl -s -m 8 "https://dette-kladdan.github.io/rubber-band-to-the-moon/?x=$RANDOM" | cmp -s - app/index.html && { echo "LIVE IDENTISK"; exit 0; }
 [ $om = 0 ] && gh api "repos/$R/actions/runs?per_page=1" --jq '.workflow_runs[0]|.head_sha+" "+(.conclusion//"")' | grep -q "$(git rev-parse HEAD) failure" && { om=1; echo "GitHub strulade, startar om"; gh api -X POST repos/$R/actions/workflows/pages.yml/dispatches -f ref=main; }
 sleep 5
done
echo "INTE LIVE ÄN"; exit 1
