// Builds one downloadable PDF template (plus a preview image) per resource of "Kit para aplicar".
// Usage, from the repo root: node tools/pdf/build.js   (needs Playwright and pdftoppm)
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '../..');
const css = fs.readFileSync(path.join(__dirname, 'print.css'), 'utf8');
const outDir = path.join(root, 'assets/pdf');
fs.mkdirSync(outDir, { recursive: true });

(async () => {
  const browser = await chromium.launch();
  const src = await browser.newPage();
  await src.goto('file://' + path.join(root, 'plantillas-posgrado.html'));

  // Pull the pieces each template needs from the web page, so the PDFs stay in sync with it.
  const P = await src.evaluate(() => {
    const q = (s) => document.querySelector(s);
    const qa = (s) => [...document.querySelectorAll(s)];
    const lists = (scope) => qa(scope + ' .req-card').map((c) => ({ t: c.querySelector('.req-title').textContent.trim(), items: [...c.querySelectorAll('li')].map((l) => l.innerHTML) }));
    const tpl = (scope) => qa(scope + ' .template').map((t) => ({ head: [...t.querySelectorAll('.template-head span')].map((s) => s.textContent.trim()), body: t.querySelector('.template-body').innerHTML }));
    return {
      cv: { lead: q('#cv .lead-p').textContent.trim(), lists: lists('#cv'), table: q('#cv table').outerHTML, tpl: tpl('#cv')[0] },
      correo: { lead: q('#correo .lead-p').textContent.trim(), lists: lists('#correo'), tpl: tpl('#correo') },
      documentos: { lead: q('#documentos .lead-p').textContent.trim(), lists: lists('#documentos'), notes: qa('#documentos .notice').map((n) => n.innerHTML) },
      cartas: { lead: q('#cartas .lead-p').textContent.trim(), steps: qa('#cartas .roadmap-step').map((s) => ({ t: s.querySelector('.step-title').textContent.trim(), d: s.querySelector('.step-desc').textContent.trim() })) },
    };
  });

  const side = (lists) => lists.map((l) => `<h4>${l.t}</h4><ul>${l.items.map((i) => `<li>${i}</li>`).join('')}</ul>`).join('');

  const docs = [
    { id: 'cv', file: 'cv-academico', title: 'CV académico', kind: 'Plantilla',
      html: `<h1 class="title">CV académico</h1>
        <div class="meta"><span>PLANTILLA</span><span>${P.cv.tpl.head[1]}</span></div>
        <div class="grid"><aside class="side"><p>${P.cv.lead}</p>${side(P.cv.lists)}</aside>
        <div class="main"><div class="cv">${P.cv.tpl.body}</div></div></div>
        <div class="page-break"></div>
        <div class="grid"><aside class="side"><h4>Tu experiencia clínica</h4><p>Usa esta tabla para pasar lo que hiciste en clínica a tu CV.</p></aside>
        <div class="main"><span class="label">Cómo contar lo que hiciste en clínica</span>${P.cv.table}</div></div>` },
    { id: 'correo', file: 'correo-asesor', title: 'Correo a un posible asesor', kind: 'Plantilla',
      html: `<h1 class="title">Correo a un posible asesor</h1>
        <div class="meta"><span>PLANTILLA</span><span>Inglés, español y seguimiento</span></div>
        ${P.correo.tpl.map((t, i) => `${i ? '<div class="page-break"></div>' : ''}
        <div class="grid"><aside class="side">${i === 0 ? `<p>${P.correo.lead}</p>${side(P.correo.lists)}` : ''}</aside>
        <div class="main"><span class="label">${t.head[0]}<small>${t.head[1]}</small></span><div class="mail">${t.body}</div></div></div>`).join('')}` },
    { id: 'documentos', file: 'checklist-documentos', title: 'Checklist de documentos', kind: 'Checklist',
      html: `<h1 class="title">Checklist de documentos</h1>
        <div class="meta"><span>CHECKLIST</span><span>Para imprimir y palomear</span></div>
        <div class="grid"><aside class="side"><p>${P.documentos.lead}</p></aside>
        <div class="main">${P.documentos.lists.map((l) => `<div class="group"><h3>${l.t}</h3><ul>${l.items.map((i) => `<li>${i}</li>`).join('')}</ul></div>`).join('')}
        ${P.documentos.notes.map((n) => `<div class="note">${n}</div>`).join('')}</div></div>` },
    { id: 'cartas', file: 'hoja-cartas', title: 'Cartas de recomendación', kind: 'Hoja para llenar',
      html: `<h1 class="title">Cartas de recomendación</h1>
        <div class="meta"><span>HOJA PARA LLENAR</span><span>Mándasela a quien te recomienda junto con tu CV</span></div>
        <div class="grid"><aside class="side"><p>${P.cartas.lead}</p><h4>Cómo pedirla</h4><ol>${P.cartas.steps.map((s) => `<li><b>${s.t}.</b> ${s.d}</li>`).join('')}</ol></aside>
        <div class="main">
          <div class="field"><b>Programa</b><span></span></div>
          <div class="field"><b>Fecha límite</b><span></span></div>
          <div class="field"><b>Cómo se envía</b><span></span></div>
          <div class="lines"><h3>Mis logros</h3><p>Tres a cinco cosas concretas que hice, con números.</p>
            ${[1, 2, 3, 4, 5].map((n) => `<div class="line"><span>${n}</span><span></span></div>`).join('')}</div>
          <div class="lines"><h3>Qué quiero investigar</h3>${'<div class="blank"></div>'.repeat(4)}</div>
        </div></div>` },
  ];

  const manifest = {};
  for (const d of docs) {
    const page = await browser.newPage();
    await page.setContent(`<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><title>${d.title}</title><style>${css}</style></head><body>${d.html}</body></html>`);
    const pdfPath = path.join(outDir, d.file + '.pdf');
    const head = `<div style="width:100%;margin:0 0.7in;padding-top:0.3in;display:flex;justify-content:space-between;font-family:Inter,-apple-system,sans-serif;font-size:16px;color:#000;letter-spacing:-0.01em"><span>Kit para aplicar</span><span class="pageNumber"></span></div>`;
    const foot = `<div style="width:100%;margin:0 0.7in;display:flex;justify-content:space-between;font-family:Inter,-apple-system,sans-serif;font-size:7px;color:#444"><span>${d.title}</span><span>${d.kind}</span></div>`;
    await page.pdf({ path: pdfPath, format: 'Letter', printBackground: true, displayHeaderFooter: true, headerTemplate: head, footerTemplate: foot, preferCSSPageSize: true });
    // Preview of page 1 for the website.
    execFileSync('pdftoppm', ['-png', '-r', '110', '-f', '1', '-l', '1', '-singlefile', pdfPath, path.join(outDir, d.file)]);
    const info = execFileSync('pdfinfo', [pdfPath]).toString();
    manifest[d.id] = { file: d.file, pages: Number(/Pages:\s+(\d+)/.exec(info)[1]) };
    console.log('wrote', d.file, manifest[d.id].pages, 'pages');
    await page.close();
  }
  fs.writeFileSync(path.join(__dirname, 'manifest.json'), JSON.stringify(manifest, null, 2));
  await browser.close();
})();
