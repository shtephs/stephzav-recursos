// Builds the LinkedIn checklist PDF (and its preview) from tools/empleo/content.js,
// with the same layout as tools/kit/checklist.js. Run from the repo root: node tools/empleo/kit-pdf.js
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '../..');
const C = require('./content.js');
const txt = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');

const html = (lang, K) => `<!DOCTYPE html><html lang="${lang}"><head><meta charset="utf-8"><title>${K.title}</title><style>
@page { size: Letter; margin: 0.55in 0.75in 0.6in; }
* { margin: 0; padding: 0; box-sizing: border-box; }
:root { --brown: #000; --burg: #000; --soft: #fff; --rule: #bfbfbf;
  --sans: -apple-system, "SF Pro Display", Inter, Arial, sans-serif; --serif: var(--sans); --mono: var(--sans); }
body { font-family: var(--serif); color: #000; font-size: 9.6pt; line-height: 1.45; }
.top { display: flex; justify-content: space-between; font-family: var(--mono); font-size: 6.8pt; letter-spacing: .04em; text-transform: uppercase; border-bottom: 1px solid var(--brown); padding-bottom: 5pt; }
.top span:last-child { color: var(--burg); font-weight: 700; }
.kick { font-family: var(--mono); font-size: 7pt; letter-spacing: .14em; color: var(--burg); font-weight: 700; margin: 24pt 0 6pt; }
h1 { margin-top: 28pt; font-family: var(--sans); font-size: 32pt; font-weight: 400; letter-spacing: -0.03em; line-height: 1; color: var(--brown); }
.lead { max-width: 4.8in; font-size: 10pt; color: #333; margin-top: 10pt; }
.meta { display: grid; grid-template-columns: 1fr 1fr; gap: 0 24pt; border-top: 2px solid var(--brown); border-bottom: 1px solid var(--brown); margin: 18pt 0 20pt; padding: 6pt 0 14pt; }
.meta div { font-family: var(--mono); font-size: 6.8pt; letter-spacing: .08em; text-transform: uppercase; }
.cols { columns: 2; column-gap: 26pt; }
.g { break-inside: avoid; margin-bottom: 14pt; }
.g h2 { font-family: var(--sans); font-size: 7.2pt; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; border-bottom: 1px solid var(--rule); padding-bottom: 4pt; margin-bottom: 1pt; }
.g h2 b { font-family: var(--mono); color: var(--burg); margin-right: 6pt; }
.g li { list-style: none; display: grid; grid-template-columns: 15pt 1fr; padding: 5pt 0; border-bottom: 1px solid #e4e0dc; font-size: 9pt; }
.g li::before { content: ""; width: 8.5pt; height: 8.5pt; border: 1px solid var(--brown); margin-top: 1.5pt; }
.note { break-inside: avoid; border: 1px solid #000; padding: 9pt 11pt; font-size: 8.6pt; }
.note b { display: block; font-family: var(--mono); font-size: 6.8pt; letter-spacing: .12em; text-transform: uppercase; color: var(--burg); margin-bottom: 4pt; }
.foot { position: fixed; bottom: 0; left: 0; right: 0; display: flex; justify-content: space-between; font-family: var(--mono); font-size: 6.5pt; color: #555; border-top: 1px solid var(--brown); padding-top: 4pt; }
.foot b { color: var(--brown); font-size: 8pt; }
</style></head><body>
<div class="top"><span>${K.top[0]}</span><span>${K.top[1]}</span></div>
<h1>${K.title}</h1>
<p class="lead">${K.lead}</p>
<div class="meta"><div>${K.meta[0]}</div><div>${K.meta[1]}</div></div>
<div class="cols">
${K.lists.map((l) => `<div class="g"><h2>${l.t}</h2><ul>${l.items.map((i) => `<li><span>${txt(i)}</span></li>`).join('')}</ul></div>`).join('')}
<div class="note"><b>${K.note[0]}</b>${txt(K.note[1])}</div>
</div>
<div class="foot"><span>${K.foot}</span><b>1</b></div>
</body></html>`;

(async () => {
  const b = await chromium.launch();
  for (const lang of Object.keys(C)) {
    const T = C[lang], K = T.linkedin;
    const p = await b.newPage();
    await p.setContent(html(lang, K));
    const pdf = path.join(root, 'assets/empleo', T.dir, K.file + '.pdf');
    await p.pdf({ path: pdf, format: 'Letter', printBackground: true, preferCSSPageSize: true });
    await p.close();
    execFileSync('pdftoppm', ['-png', '-r', '110', '-f', '1', '-l', '1', '-singlefile', pdf, pdf.replace(/\.pdf$/, '')]);
    console.log('wrote', T.dir + '/' + K.file + '.pdf', execFileSync('pdfinfo', [pdf]).toString().match(/Pages:\s+\d+/)[0]);
  }
  await b.close();
})();
