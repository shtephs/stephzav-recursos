// Builds the downloadable PDFs from the guide pages.
// Usage (from the repo root): node tools/pdf/build.js
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '../..');
const css = fs.readFileSync(path.join(__dirname, 'print.css'), 'utf8');

const docs = [
  { src: 'posgradosybecas.html', out: 'assets/pdf/road-to-postgrad.pdf', title: 'Road to postgrad', kind: 'Becas y posgrados', edition: 'Guía 2027',
    intro: 'Programas, becas, requisitos y una línea de tiempo para aplicar a un posgrado.' },
  { src: 'plantillas-posgrado.html', out: 'assets/pdf/kit-para-aplicar.pdf', title: 'Kit para aplicar', kind: 'Plantillas', edition: 'CV, correos, checklist',
    intro: 'Plantillas y recomendaciones para armar tu aplicación.' },
];

(async () => {
  const browser = await chromium.launch();
  for (const d of docs) {
    const page = await browser.newPage();
    await page.goto('file://' + path.join(root, d.src));
    await page.addStyleTag({ content: css });
    await page.evaluate((d) => {
      const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
      // "Más detalles": show the content, drop the toggle.
      document.querySelectorAll('details.more').forEach((m) => {
        const div = el('div', 'p-more');
        [...m.childNodes].forEach((n) => { if (!(n.nodeName === 'SUMMARY')) div.appendChild(n); });
        m.replaceWith(div);
      });
      // Country subfolders become a left label + content.
      document.querySelectorAll('details.sub').forEach((s) => {
        const sum = s.querySelector(':scope > summary');
        const label = el('div', 'p-label');
        const extra = sum.querySelector('span');
        if (extra) extra.remove();
        label.textContent = sum.textContent.trim();
        sum.remove();
        const body = el('div', 'p-subbody');
        [...s.childNodes].forEach((n) => body.appendChild(n));
        const wrap = el('div', 'p-sub');
        wrap.append(label, body);
        s.replaceWith(wrap);
      });
      // Placeholder note in the Kit refers to blue on the web.
      document.querySelectorAll('.ph').forEach((p) => { if (p.textContent.trim() === 'azul') p.textContent = 'subrayado'; });
      // Drawers become full sections, one per page.
      const main = document.querySelector('main');
      const titles = [];
      document.querySelectorAll('details.drawer').forEach((dr) => {
        const t = dr.querySelector(':scope > summary .t').textContent.trim();
        titles.push(t);
        const sec = el('section', 'p-sec');
        sec.appendChild(el('h2', null, t));
        const body = el('div', 'p-body');
        const db = dr.querySelector(':scope > .drawer-body');
        [...db.childNodes].forEach((n) => body.appendChild(n));
        sec.appendChild(body);
        dr.replaceWith(sec);
      });
      const cover = el('section', 'p-cover');
      cover.innerHTML = `<div><h1>${d.title}</h1><p class="p-intro">${d.intro}</p></div>
        <div class="p-meta"><div class="k">${d.kind}<br>${d.edition}</div><ol>${titles.map((t) => `<li>${t}</li>`).join('')}</ol></div>`;
      main.prepend(cover);
    }, d);
    const head = `<div style="width:100%;margin:0 0.7in;padding-top:0.32in;display:flex;justify-content:space-between;font-family:Inter,-apple-system,sans-serif;font-size:17px;color:#000;letter-spacing:-0.01em">
      <span>${d.title}</span><span class="pageNumber"></span></div>`;
    const foot = `<div style="width:100%;margin:0 0.7in;display:flex;justify-content:space-between;font-family:Inter,-apple-system,sans-serif;font-size:7px;color:#444">
      <span>© 2026 Stephanie Zavala</span><span>${d.kind}</span></div>`;
    await page.pdf({ path: path.join(root, d.out), format: 'Letter', printBackground: true, displayHeaderFooter: true,
      headerTemplate: head, footerTemplate: foot, preferCSSPageSize: true });
    console.log('wrote', d.out);
  }
  await browser.close();
})();
