// Builds the editable Word templates for "Kit para aplicar" from tools/kit/kit.json.
// Run from the repo root:  python3 tools/kit/extract.py && node tools/kit/build.js
const fs = require('fs');
const path = require('path');
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, BorderStyle,
  AlignmentType, LevelFormat, Header, Footer, PageNumber, ShadingType, PageBreak,
} = require('docx');

const root = path.resolve(__dirname, '../..');
const K = JSON.parse(fs.readFileSync(path.join(__dirname, 'kit.json'), 'utf8'));
const out = path.join(root, 'assets/kit');
fs.mkdirSync(out, { recursive: true });

const FONT = 'Arial';
const AUTHOR = 'Stephanie Zavala';
const GREY = '6B6B6B';
const W = 12240, H = 15840, M = 1080;      // US Letter, 0.75in margins
const CW = W - 2 * M;                      // content width (DXA)
const none = { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' };
const noBorders = { top: none, bottom: none, left: none, right: none };

// --- small helpers ---------------------------------------------------------
const run = (t, o = {}) => new TextRun({ text: t, font: FONT, ...o });
const runsFrom = (segs, o = {}) => segs.filter((s) => s.t).map((s) =>
  s.ph ? run(`[${s.t}]`, { ...o, color: GREY }) : run(s.t, { ...o, bold: s.b || o.bold }));
const p = (children, o = {}) => new Paragraph({ children: Array.isArray(children) ? children : [children], ...o });
const rule = (sz = 6) => { const b = { style: BorderStyle.SINGLE, size: sz, color: '000000', space: 4 }; return { bottom: b, between: b }; };

const label = (t) => p(run(t.toUpperCase(), { size: 15, bold: true, characterSpacing: 30 }), { spacing: { before: 280, after: 80 }, border: rule(4), keepNext: true });
const body = (children, o = {}) => p(children, { spacing: { after: 100, line: 300 }, ...o });
const bullet = (children) => p(children, { numbering: { reference: 'dots', level: 0 }, spacing: { after: 60, line: 290 } });
const check = (children) => p(children, { numbering: { reference: 'boxes', level: 0 }, spacing: { after: 90, line: 290 }, border: { bottom: { style: BorderStyle.SINGLE, size: 2, color: 'CCCCCC', space: 5 }, between: { style: BorderStyle.SINGLE, size: 2, color: 'CCCCCC', space: 5 } } });
const bigTitle = (t) => p(run(t, { size: 56 }), { spacing: { after: 360 } });

// The deletable instructions block: a bordered box on its own page.
function instructions(title, children) {
  const head = [
    p([run('INSTRUCCIONES', { size: 15, bold: true, characterSpacing: 40 }), run('     Borra esta página antes de usar tu documento.', { size: 17, color: GREY })], { spacing: { after: 200 } }),
    p(run(title, { size: 40 }), { spacing: { after: 240 } }),
  ];
  const foot = [p(run(`Plantilla de ${AUTHOR} · Kit para aplicar`, { size: 15, color: GREY }), { spacing: { before: 300 } })];
  const box = new Table({
    width: { size: CW, type: WidthType.DXA }, columnWidths: [CW],
    rows: [new TableRow({ children: [new TableCell({
      width: { size: CW, type: WidthType.DXA },
      margins: { top: 300, bottom: 300, left: 360, right: 360 },
      borders: { top: { style: BorderStyle.SINGLE, size: 12, color: '000000' }, bottom: { style: BorderStyle.SINGLE, size: 12, color: '000000' }, left: { style: BorderStyle.SINGLE, size: 12, color: '000000' }, right: { style: BorderStyle.SINGLE, size: 12, color: '000000' } },
      children: [...head, ...children, ...foot],
    })] })],
  });
  return [box, p(new PageBreak())];
}

function listsBlock(lists) {
  return lists.flatMap((l) => [label(l.t), ...l.items.map((it) => bullet(runsFrom(it, { size: 19 })))]);
}

function grid(head, rows, widths) {
  const cell = (children, w, isHead) => new TableCell({
    width: { size: w, type: WidthType.DXA }, margins: { top: 80, bottom: 80, left: 0, right: 160 },
    borders: { top: none, left: none, right: none, bottom: { style: BorderStyle.SINGLE, size: isHead ? 8 : 2, color: isHead ? '000000' : 'BBBBBB' } },
    children,
  });
  return new Table({
    width: { size: widths.reduce((a, b) => a + b), type: WidthType.DXA }, columnWidths: widths,
    rows: [
      new TableRow({ tableHeader: true, children: head.map((h, i) => cell([p(run(h.toUpperCase(), { size: 14, bold: true, characterSpacing: 20 }))], widths[i], true)) }),
      ...rows.map((r) => new TableRow({ cantSplit: true, children: r.map((c, i) => cell([p(runsFrom(c, { size: 18 }))], widths[i])) })),
    ],
  });
}

// Lines from a web template -> paragraphs. Section headers, indented continuation lines and bullets.
function templateLines(lines, { size = 21, mail = false } = {}) {
  const outp = [];
  let blank = 0;
  for (const ln of lines) {
    if (!ln.length || ln.every((s) => !s.t.trim())) { blank++; continue; }
    if (ln.length === 1 && ln[0].h) { outp.push(label(ln[0].t)); blank = 0; continue; }
    const first = ln[0].t || '';
    const lead = /^\s+/.exec(first);
    const segs = ln.map((s, i) => (i === 0 && !s.ph ? { ...s, t: s.t.replace(/^\s+/, '') } : s));
    const isBullet = segs[0].t.startsWith('•');
    if (isBullet) segs[0] = { ...segs[0], t: segs[0].t.replace(/^•\s*/, '') };
    // collapse runs of spaces used for alignment on the web
    const clean = segs.map((s) => (s.ph ? s : { ...s, t: s.t.replace(/\s{2,}/g, '   ') }));
    const spacingBefore = mail && blank ? 200 : 0;
    if (isBullet) outp.push(p(runsFrom(clean, { size }), { numbering: { reference: 'dots', level: 0 }, spacing: { after: 40, line: 300 } }));
    else outp.push(p(runsFrom(clean, { size }), { indent: lead && !mail ? { left: 1200 } : undefined, spacing: { before: spacingBefore, after: mail ? 0 : 40, line: 300 } }));
    blank = 0;
  }
  return outp;
}

const credit = () => new Footer({ children: [p([run(`Plantilla de ${AUTHOR}`, { size: 14, color: GREY })])] });
const instrHeader = (t) => new Header({ children: [p([run('Kit para aplicar', { size: 18 }), run('\t' + t, { size: 18 })], { tabStops: [{ type: 'right', position: CW }], border: rule(4) })] });
const pageNo = () => new Footer({ children: [p([run('', { size: 14 }), new TextRun({ children: [PageNumber.CURRENT], font: FONT, size: 14 })], { alignment: AlignmentType.RIGHT })] });

const page = { size: { width: W, height: H }, margin: { top: M + 200, bottom: M, left: M, right: M, header: 600, footer: 500 } };

function makeDoc(title, instrChildren, mainChildren, { creditOnMain }) {
  return new Document({
    creator: AUTHOR, title, description: `Plantilla de ${AUTHOR} · Kit para aplicar`,
    styles: { default: { document: { run: { font: FONT, size: 20 } } } },
    numbering: { config: [
      { reference: 'dots', levels: [{ level: 0, format: LevelFormat.BULLET, text: '–', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 360, hanging: 260 } } } }] },
      { reference: 'boxes', levels: [{ level: 0, format: LevelFormat.BULLET, text: '☐', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 400, hanging: 400 } }, run: { font: 'Segoe UI Symbol' } } }] },
    ] },
    sections: [
      { properties: { page }, headers: { default: instrHeader(title) }, footers: { default: credit() }, children: instructions(title, instrChildren) },
      { properties: { page }, headers: { default: new Header({ children: [p(run(''))] }) }, footers: { default: creditOnMain ? credit() : pageNo() }, children: mainChildren },
    ],
  });
}

// --- the four templates ----------------------------------------------------
const docs = [];

// CV
{
  const c = K.cv;
  const instr = [body(run(c.lead, { size: 20 })), ...listsBlock(c.lists), label('Cómo contar lo que hiciste en clínica'),
    grid(c.table.head, c.table.rows, [2300, 4600, CW - 2 * 360 - 2300 - 4600])];
  // Name line becomes the big title of the CV.
  const lines = c.tpl.lines.slice();
  const main = [];
  const iName = lines.findIndex((l) => l.some((s) => s.ph && /Nombre Apellido/.test(s.t)));
  main.push(p(runsFrom(lines[iName], { size: 44 }), { spacing: { after: 120 } }));
  lines.splice(iName, 1);
  main.push(...templateLines(lines.filter((l) => !(l.length === 1 && l[0].h && /Datos de contacto/.test(l[0].t)))));
  docs.push({ id: 'cv', file: 'cv-academico', title: 'CV académico', doc: makeDoc('CV académico', instr, main, { creditOnMain: false }) });
}

// Emails
{
  const c = K.correo;
  const instr = [body(run(c.lead, { size: 20 })), ...listsBlock(c.lists)];
  const main = c.tpl.flatMap((t, i) => [
    ...(i ? [p(new PageBreak())] : []),
    p([run(t.head[0].toUpperCase(), { size: 15, bold: true, characterSpacing: 30 }), run('     ' + t.head[1], { size: 17, color: GREY })], { border: rule(8), spacing: { after: 280 } }),
    ...templateLines(t.lines, { mail: true }),
  ]);
  docs.push({ id: 'correo', file: 'correo-asesor', title: 'Correo a un posible asesor', doc: makeDoc('Correo a un posible asesor', instr, main, { creditOnMain: false }) });
}

// Checklist
{
  const c = K.documentos;
  const instr = [body(run(c.lead, { size: 20 })), ...c.notes.flatMap((n) => [label(n.label), body(runsFrom(n.p, { size: 19 }))])];
  const main = [bigTitle('Checklist de documentos'),
    ...c.lists.flatMap((l) => [label(l.t), ...l.items.map((it) => check(runsFrom(it, { size: 20 })))])];
  docs.push({ id: 'documentos', file: 'checklist-documentos', title: 'Checklist de documentos', doc: makeDoc('Checklist de documentos', instr, main, { creditOnMain: true }) });
}

// Recommendation letters: a sheet to fill in and send to the referee
{
  const c = K.cartas;
  const instr = [body(run(c.lead, { size: 20 })), label('Cómo pedirla'),
    ...c.steps.map((s) => bullet([run(s.t + '. ', { bold: true, size: 19 }), run(s.d, { size: 19 })])),
    body(run('Llena la hoja de la siguiente página y mándasela a quien te recomienda junto con tu CV.', { size: 19 }), { spacing: { before: 200 } })];
  const field = (t) => p([run(t, { size: 20, bold: true }), run('\t', { size: 20 })], { tabStops: [{ type: 'left', position: 2600 }], border: rule(4), spacing: { before: 280, after: 60 } });
  const lineN = (n) => p(run(n ? String(n) : ' ', { size: 18, color: GREY }), { border: { bottom: { style: BorderStyle.SINGLE, size: 2, color: '999999', space: 4 }, between: { style: BorderStyle.SINGLE, size: 2, color: '999999', space: 4 } }, spacing: { before: 340, after: 0 } });
  const main = [bigTitle('Para mi carta de recomendación'),
    field('Mi nombre'), field('Programa'), field('Fecha límite'), field('Cómo se envía'),
    label('Mis logros'), p(run('Tres a cinco cosas concretas que hice, con números.', { size: 18, color: GREY })),
    ...[1, 2, 3, 4, 5].map(lineN),
    label('Qué quiero investigar'), ...[0, 0, 0, 0].map(() => lineN(0))];
  docs.push({ id: 'cartas', file: 'hoja-cartas', title: 'Cartas de recomendación', doc: makeDoc('Cartas de recomendación', instr, main, { creditOnMain: true }) });
}

(async () => {
  for (const d of docs) {
    fs.writeFileSync(path.join(out, d.file + '.docx'), await Packer.toBuffer(d.doc));
    console.log('wrote', d.file + '.docx');
  }
})();
