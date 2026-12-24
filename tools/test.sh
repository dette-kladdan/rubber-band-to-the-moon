#!/bin/bash
# Syntax, röktest och apptest. Skriver bara ut det som gick fel, och sist "rök 0" och "app 0" när allt är bra
cd "$(dirname "$0")/.."; T=$(mktemp -d)
python3 - "$T/k.js" <<'P'
import re,sys
open(sys.argv[1],'w').write(max(re.findall(r'<script>(.*?)</script>',open('app/index.html').read(),re.S),key=len))
P
node --check "$T/k.js" || exit 1
(timeout 170 node tools/smoke-test.js >"$T/a" 2>&1; echo "rök $?" >>"$T/a") & (timeout 90 node tools/app-test.js >"$T/b" 2>&1; echo "app $?" >>"$T/b") & wait
grep -hv "^OK" "$T/a" "$T/b" | cut -c1-600; r=$(cat "$T/a" "$T/b" | grep -c "^rök 0$\|^app 0$"); rm -r "$T"; [ "$r" = 2 ]
