#!/bin/sh
# Rebuilds the "Trabajo fuera de la clínica" pages, templates and preview images.
# Text lives in tools/empleo/content.js. Needs Node with docx + Playwright, Python with openpyxl,
# LibreOffice (soffice) and pdftoppm. Run from the repo root.
set -e
node tools/empleo/kit-docx.js
node tools/empleo/kit-pdf.js
python3 tools/empleo/tracker.py
tmp=$(mktemp -d)
for f in assets/empleo/es/*.docx assets/empleo/en/*.docx assets/empleo/es/*.xlsx assets/empleo/en/*.xlsx; do
  d=$(dirname "$f"); b=$(basename "$f"); b=${b%.*}
  zip -d "$f" '*/' >/dev/null 2>&1 || true
  soffice --headless --convert-to pdf --outdir "$tmp" "$f" >/dev/null 2>&1
  # page 1 holds the instructions; page 2 is the template itself
  case "$f" in
    *.xlsx) # landscape sheet: keep the top-left corner, in the same portrait shape as the other previews
      pdftoppm -png -r 190 -f 2 -l 2 -singlefile "$tmp/$b.pdf" "$tmp/$b"
      python3 -c "import sys; from PIL import Image; im=Image.open(sys.argv[1]); y=int(im.height*0.08); h=int(im.height*0.80); w=int(h*935/1210); x=int(im.width*0.055); im.crop((x,y,x+w,y+h)).resize((935,1210)).save(sys.argv[2])" "$tmp/$b.png" "$d/$b.png" ;;
    *) pdftoppm -png -r 110 -f 2 -l 2 -singlefile "$tmp/$b.pdf" "$d/$b" ;;
  esac
done
node tools/empleo/pages.js
python3 tools/i18n/build.py
