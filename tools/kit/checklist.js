// Builds the printable checklist PDF (and its preview) from tools/kit/kit.json.
// Run from the repo root: node tools/kit/checklist.js
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '../..');
const K = JSON.parse(fs.readFileSync(path.join(__dirname, 'kit.json'), 'utf8')).documentos;
const txt = (segs) => segs.map((s) => s.t).join('').replace(/\s+/g, ' ').trim()
  .replace(/&/g, '&amp;').replace(/</g, '&lt;');

const html = `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><title>Checklist de documentos</title><style>
@page { size: Letter; margin: 0.6in 0.7in 0.6in; }
* { margin: 0; padding: 0; box-sizing: border-box; }
body { font-family: -apple-system, "SF Pro Text", Inter, "Helvetica Neue", Arial, sans-serif; color: #000; font-size: 9.6pt; line-height: 1.45; }
.top { display: flex; justify-content: space-between; font-size: 8pt; border-bottom: 1px solid #000; padding-bottom: 6pt; }
.top span:last-child { color: #555; }
h1 { font-size: 38pt; font-weight: 400; letter-spacing: -0.03em; line-height: 1; margin: 26pt 0 10pt; }
.lead { max-width: 4.6in; font-size: 10pt; color: #222; }
.fields { display: grid; grid-template-columns: 1fr 1fr; gap: 0 24pt; margin: 20pt 0 22pt; }
.f { border-bottom: 1px solid #000; padding: 14pt 0 3pt; font-size: 7pt; font-weight: 600; letter-spacing: .12em; text-transform: uppercase; }
.cols { columns: 2; column-gap: 28pt; }
.g { break-inside: avoid; margin-bottom: 16pt; }
.g h2 { font-size: 7.5pt; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; border-bottom: 1.5px solid #000; padding-bottom: 4pt; margin-bottom: 2pt; }
.g li { list-style: none; display: grid; grid-template-columns: 16pt 1fr; padding: 6pt 0; border-bottom: 1px solid #d6d6d6; font-size: 9pt; }
.g li::before { content: ""; width: 9pt; height: 9pt; border: 1px solid #000; margin-top: 1.5pt; }
.note { break-inside: avoid; border: 1px solid #000; padding: 10pt 12pt; font-size: 8.6pt; margin-top: 4pt; }
.note b { display: block; font-size: 7.5pt; letter-spacing: .14em; text-transform: uppercase; margin-bottom: 4pt; }
.foot { position: fixed; bottom: 0; left: 0; right: 0; display: flex; justify-content: space-between; font-size: 7pt; color: #555; }
</style></head><body>
<div class="top"><span>Kit para aplicar</span><span>Imprímela y palomea lo que ya tienes</span></div>
<h1>Checklist de documentos</h1>
<p class="lead">${K.lead}</p>
<div class="fields"><div class="f">Programa</div><div class="f">Fecha límite</div></div>
<div class="cols">
${K.lists.map((l) => `<div class="g"><h2>${l.t}</h2><ul>${l.items.map((i) => `<li><span>${txt(i)}</span></li>`).join('')}</ul></div>`).join('')}
${K.notes.map((n) => `<div class="note"><b>${n.label}</b>${txt(n.p)}</div>`).join('')}
</div>
<div class="foot"><span>Checklist de Stephanie Zavala</span><span>Kit para aplicar</span></div>
</body></html>`;

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.setContent(html);
  const pdf = path.join(root, 'assets/kit/checklist-documentos.pdf');
  await p.pdf({ path: pdf, format: 'Letter', printBackground: true, preferCSSPageSize: true });
  await b.close();
  execFileSync('pdftoppm', ['-png', '-r', '110', '-f', '1', '-l', '1', '-singlefile', pdf, pdf.replace(/\.pdf$/, '')]);
  console.log('wrote checklist-documentos.pdf', execFileSync('pdfinfo', [pdf]).toString().match(/Pages:\s+\d+/)[0]);
})();
