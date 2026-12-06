#!/bin/sh
# Rebuilds everything in assets/kit/ and the preview images used on the Kit page.
# Needs Node with docx + Playwright, LibreOffice (soffice) and pdftoppm. Run from the repo root.
set -e
python3 tools/kit/extract.py
node tools/kit/build.js
node tools/kit/checklist.js
tmp=$(mktemp -d)
for f in assets/kit/*.docx; do
  soffice --headless --convert-to pdf --outdir "$tmp" "$f" >/dev/null 2>&1
  b=$(basename "$f" .docx)
  # page 2 is the template itself (page 1 holds the instructions)
  pdftoppm -png -r 110 -f 2 -l 2 -singlefile "$tmp/$b.pdf" "assets/kit/$b"
done
