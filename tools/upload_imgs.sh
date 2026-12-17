#!/bin/bash
cd /workspace/chats/9c56add313d5a69cee6f10ac/orebro-demos
MAP=tools/img_urls.txt
touch "$MAP"
for f in $(find dist/assets/img -name '*.jpg' | sort); do
  rel=${f#dist/assets/img/}
  existing=$(grep -F "$rel|" "$MAP" | head -1 | cut -d'|' -f2)
  if [ -n "$existing" ]; then continue; fi
  url=""
  for attempt in 1 2 3 4 5 6; do
    resp=$(curl -sL --max-time 30 -F "files[]=@$f" "https://pomf.lain.la/upload.php")
    url=$(printf '%s' "$resp" | python3 -c "import sys,json
try:
    d=json.load(sys.stdin)
    print(d['files'][0]['url'] if d.get('success') else '')
except Exception:
    print('')")
    if [ -n "$url" ]; then break; fi
    sleep 8
  done
  if [ -z "$url" ]; then
    resp=$(curl -sL --max-time 30 -F "files[]=@$f" "https://qu.ax/upload.php")
    url=$(printf '%s' "$resp" | python3 -c "import sys,json
try:
    d=json.load(sys.stdin)
    print(d['files'][0]['url'] if d.get('success') else '')
except Exception:
    print('')")
  fi
  grep -v -F "$rel|" "$MAP" > "$MAP.tmp" || true
  mv "$MAP.tmp" "$MAP"
  echo "$rel|$url" >> "$MAP"
  echo "$rel -> $url"
  sleep 4
done
echo UPLOAD_DONE
