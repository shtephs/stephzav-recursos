#!/bin/sh
# Renders page 2 (the template itself, after the instructions page) of each Word file as a PNG preview.
# Needs LibreOffice (soffice) and pdftoppm. Run from the repo root: sh tools/kit/previews.sh
set -e
tmp=$(mktemp -d)
for f in assets/kit/*.docx; do
  soffice --headless --convert-to pdf --outdir "$tmp" "$f" >/dev/null 2>&1
  b=$(basename "$f" .docx)
  pdftoppm -png -r 110 -f 2 -l 2 -singlefile "$tmp/$b.pdf" "assets/kit/$b"
done
