#!/usr/bin/env bash
# Downloads every Pexels photo the site uses and saves fast WebP copies (400/800/1600 px)
# into assets/img/. Then set  imageMode: "local"  in assets/js/data.js.
# Needs: curl and cwebp (sudo apt install webp  /  brew install webp) or ImageMagick.
set -euo pipefail
cd "$(dirname "$0")/.."
ids=$(grep -ohE '\b[0-9]{6,8}\b' assets/js/data.js assets/js/app.js | sort -u)
mkdir -p assets/img
for id in $ids; do
  [ -f "assets/img/$id-1600.webp" ] && continue
  echo "→ $id"
  tmp=$(mktemp --suffix=.jpg)
  curl -fsSL "https://images.pexels.com/photos/$id/pexels-photo-$id.jpeg?auto=compress&cs=tinysrgb&w=1600" -o "$tmp" || { echo "  skip $id"; continue; }
  for w in 400 800 1600; do
    if command -v cwebp >/dev/null; then cwebp -quiet -q 78 -resize "$w" 0 "$tmp" -o "assets/img/$id-$w.webp"
    else convert "$tmp" -resize "${w}x" -quality 78 "assets/img/$id-$w.webp"; fi
  done
  rm -f "$tmp"
done
echo "Done. Now set imageMode: \"local\" in assets/js/data.js"
