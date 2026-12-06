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
@page { size: Letter; margin: 0.55in 0.75in 0.6in; }
* { margin: 0; padding: 0; box-sizing: border-box; }
:root { --brown: #2d120d; --blue: #cde3e8; --soft: #ebf4f6; --burg: #6b0b0c; --rule: #c9c2bc;
  --sans: -apple-system, "SF Pro Display", Inter, Arial, sans-serif; --serif: Georgia, Gelasio, serif; --mono: "SF Mono", Menlo, "JetBrains Mono", "Courier New", monospace; }
body { font-family: var(--serif); color: #000; font-size: 9.6pt; line-height: 1.45; }
.top { display: flex; justify-content: space-between; font-family: var(--mono); font-size: 6.8pt; letter-spacing: .04em; text-transform: uppercase; border-bottom: 1px solid var(--brown); padding-bottom: 5pt; }
.top span:last-child { color: var(--burg); font-weight: 700; }
.kick { font-family: var(--mono); font-size: 7pt; letter-spacing: .14em; color: var(--burg); font-weight: 700; margin: 24pt 0 6pt; }
h1 { font-family: var(--sans); font-size: 40pt; font-weight: 400; letter-spacing: -0.03em; line-height: 1; color: var(--brown); }
.lead { max-width: 4.8in; font-size: 10.5pt; font-style: italic; color: #222; margin-top: 10pt; }
.meta { display: grid; grid-template-columns: 1fr 1fr; gap: 0 24pt; border-top: 2px solid var(--brown); border-bottom: 1px solid var(--brown); margin: 18pt 0 20pt; padding: 6pt 0 14pt; }
.meta div { font-family: var(--mono); font-size: 6.8pt; letter-spacing: .08em; text-transform: uppercase; }
.cols { columns: 2; column-gap: 26pt; }
.g { break-inside: avoid; margin-bottom: 14pt; }
.g h2 { font-family: var(--sans); font-size: 7.2pt; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; border-bottom: 1px solid var(--rule); padding-bottom: 4pt; margin-bottom: 1pt; }
.g h2 b { font-family: var(--mono); color: var(--burg); margin-right: 6pt; }
.g li { list-style: none; display: grid; grid-template-columns: 15pt 1fr; padding: 5pt 0; border-bottom: 1px solid #e4e0dc; font-size: 9pt; }
.g li::before { content: ""; width: 8.5pt; height: 8.5pt; border: 1px solid var(--brown); margin-top: 1.5pt; }
.note { break-inside: avoid; background: var(--soft); border-left: 3px solid var(--brown); padding: 9pt 11pt; font-size: 8.6pt; }
.note b { display: block; font-family: var(--mono); font-size: 6.8pt; letter-spacing: .12em; text-transform: uppercase; color: var(--burg); margin-bottom: 4pt; }
.foot { position: fixed; bottom: 0; left: 0; right: 0; display: flex; justify-content: space-between; font-family: var(--mono); font-size: 6.5pt; color: #555; border-top: 1px solid var(--brown); padding-top: 4pt; }
.foot b { color: var(--brown); font-size: 8pt; }
</style></head><body>
<div class="top"><span>Kit para aplicar · Plantilla (05) de 05</span><span>Imprímela y palomea lo que ya tienes</span></div>
<div class="kick">CHECKLIST</div>
<h1>Checklist de documentos</h1>
<p class="lead">${K.lead}</p>
<div class="meta"><div>Programa</div><div>Fecha límite</div></div>
<div class="cols">
${K.lists.map((l, i) => `<div class="g"><h2><b>(${String(i + 1).padStart(2, '0')})</b>${l.t}</h2><ul>${l.items.map((i) => `<li><span>${txt(i)}</span></li>`).join('')}</ul></div>`).join('')}
${K.notes.map((n) => `<div class="note"><b>${n.label}</b>${txt(n.p)}</div>`).join('')}
</div>
<div class="foot"><span>Plantilla de Stephanie Zavala · Kit para aplicar</span><b>1</b></div>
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
