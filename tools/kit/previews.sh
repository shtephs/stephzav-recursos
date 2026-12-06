#!/bin/sh
# Rebuilds everything in assets/kit/es and assets/kit/en and the preview images used on the Kit page.
# Text lives in tools/kit/content.js. Needs Node with docx + Playwright, LibreOffice (soffice) and pdftoppm.
# Run from the repo root.
set -e
node tools/kit/build.js
node tools/kit/checklist.js
tmp=$(mktemp -d)
for f in assets/kit/es/*.docx assets/kit/en/*.docx; do
  d=$(dirname "$f"); b=$(basename "$f" .docx)
  zip -d "$f" '*/' >/dev/null 2>&1 || true
  soffice --headless --convert-to pdf --outdir "$tmp" "$f" >/dev/null 2>&1
  # page 2 is the template itself (page 1 holds the instructions); the writing guide has no instructions page
  pg=2; case "$b" in guia-escribir|writing-guide) pg=1 ;; esac
  pdftoppm -png -r 110 -f $pg -l $pg -singlefile "$tmp/$b.pdf" "$d/$b"
done
