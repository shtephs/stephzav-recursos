// Builds the editable Word template of "Trabajo fuera de la clínica" (CV for non-clinical jobs)
// in the same style as the Kit para aplicar templates (helpers copied from tools/kit/build.js).
// Run from the repo root via: sh tools/empleo/build.sh
const fs = require('fs');
const path = require('path');
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, BorderStyle,
  AlignmentType, LevelFormat, Header, Footer, PageBreak, TabStopType, VerticalAlign, TableLayoutType,
  ShadingType, PageNumber,
} = require('docx');

const root = path.resolve(__dirname, '../..');
const C = require('./content.js');
let T; // current language: the kit strings of content.js plus the CV
// ---------- design tokens --------------------------------------------------------
const SANS = 'Helvetica Neue', SERIF = 'Helvetica Neue', MONO = 'Helvetica Neue';
const BROWN = '000000', BURG = '000000', GREY = '6B6B6B', RULE = 'BFBFBF';
const AUTHOR = 'Stephanie Zavala';
const TOTAL = '03';
const W = 12240, H = 15840, M = 1080, CW = W - 2 * M;     // US Letter, 0.75 in margins
const NONE = { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' };
const NB = { top: NONE, bottom: NONE, left: NONE, right: NONE, insideHorizontal: NONE, insideVertical: NONE };
const ln = (size = 4, color = BROWN, space = 0) => ({ style: BorderStyle.SINGLE, size, color, space });

// ---------- text ----------------------------------------------------------------
// "text with [field]" -> runs; [fields] are grey so they are easy to find and replace.
function R(text, o = {}) {
  return String(text).split(/(\[[^\]]+\])/g).filter(Boolean).map((t) => new TextRun({
    text: t, font: o.font || SERIF, size: o.size || 21, bold: o.bold, italics: o.italics,
    color: t.startsWith('[') ? GREY : (o.color || '000000'), characterSpacing: o.cs, allCaps: o.caps,
  }));
}
const P = (runs, o = {}) => new Paragraph({
  children: Array.isArray(runs) ? runs : R(runs, o), alignment: o.align,
  spacing: { before: o.before || 0, after: o.after ?? 120, line: o.line === 0 ? undefined : (o.line || 300) }, keepNext: o.keepNext,
  border: o.border, tabStops: o.tabs, indent: o.indent, shading: o.shade ? { type: ShadingType.CLEAR, color: 'auto', fill: o.shade } : undefined,
  numbering: o.num ? { reference: o.num, level: 0 } : undefined,
});
const mono = (t, o = {}) => R(t, { font: MONO, size: o.size || 15, color: o.color || '000000', bold: o.bold, cs: o.cs, caps: o.caps });
const sans = (t, o = {}) => R(t, { font: SANS, size: o.size || 20, color: o.color || '000000', bold: o.bold, cs: o.cs, caps: o.caps });
const spacer = (after = 120) => new Paragraph({ children: [], spacing: { before: 0, after } });
const tab = (left, right, o = {}) => P([...left, new TextRun({ text: '\t' }), ...right], { tabs: [{ type: TabStopType.RIGHT, position: o.width || CW }], after: o.after ?? 0, border: o.border, before: o.before });

const cell = (children, w, o = {}) => new TableCell({
  width: { size: w, type: WidthType.DXA }, borders: o.borders || NB, verticalAlign: o.v,
  shading: o.fill ? { type: ShadingType.CLEAR, color: 'auto', fill: o.fill } : undefined,
  margins: { top: o.mt ?? 0, bottom: o.mb ?? 0, left: o.ml ?? 0, right: o.mr ?? 0 }, children,
});
const table = (rows, widths, o = {}) => new Table({
  width: { size: widths.reduce((a, b) => a + b), type: WidthType.DXA }, columnWidths: widths,
  layout: TableLayoutType.FIXED, borders: o.borders || NB, rows,
});

// ---------- page furniture --------------------------------------------------------
const page = { size: { width: W, height: H }, margin: { top: 1150, bottom: 1000, left: M, right: M, header: 560, footer: 500 } };
const numbering = { config: [
  { reference: 'dash', levels: [{ level: 0, format: LevelFormat.BULLET, text: '–', alignment: AlignmentType.LEFT,
    style: { paragraph: { indent: { left: 280, hanging: 240 } }, run: { font: SERIF } } }] },
] };
// Running head: mono, small, brown hairline under it.
const runningHead = (left, right) => new Header({ children: [tab(mono(left, { size: 14 }), mono(right, { size: 14 }), { border: { bottom: ln(4, BROWN, 6) } })] });
// Running foot: note on the left, folio on the right.
const runningFoot = (left) => new Footer({ children: [P([
  ...mono(left, { size: 13, color: GREY }), new TextRun({ text: '\t' }),
  new TextRun({ children: [PageNumber.CURRENT], font: MONO, size: 16, color: BROWN, bold: true }),
], { tabs: [{ type: TabStopType.RIGHT, position: CW }], after: 0 })] });

// Title block, like the opening of an article: big sans title, italic serif deck, mono metadata band.
function titleBlock(title, deck, meta) {
  return [
    P(sans(title, { size: 52 }), { line: 0, after: 120 }),
    ...(deck ? [P(R(deck, { size: 21, color: '333333' }), { after: 220, line: 300 })] : []),
    table([new TableRow({ children: meta.map((m, i) => cell([P(mono(m, { size: 14 }), { after: 0, align: i === meta.length - 1 ? AlignmentType.RIGHT : AlignmentType.LEFT })],
      Math.floor(CW / meta.length), { mt: 70, mb: 70 })) })], meta.map(() => Math.floor(CW / meta.length)),
      { borders: { ...NB, top: ln(8, BROWN), bottom: ln(2, BROWN) } }),
    spacer(320),
  ];
}
// Section head: burgundy mono number, sans small caps label, hairline.
const sectionHead = (n, label, o = {}) => P([...sans(label, { size: 16, bold: true, cs: 30, caps: true })], { border: { bottom: ln(2, RULE, 4) }, before: o.before ?? 260, after: 140, keepNext: true });
// Two-column row: mono margin note on the left, content on the right.
const MARGIN = 2100, BODY = CW - MARGIN;
const marginRow = (note, children, o = {}) => new TableRow({ cantSplit: o.cantSplit ?? true, children: [
  cell(note ? [P(mono(note, { size: 14, color: o.noteColor || '333333' }), { after: 0, line: 260 })] : [P('', { after: 0 })], MARGIN, { mt: o.mt ?? 60, mb: o.mb ?? 120, mr: 240 }),
  cell(children, BODY, { mt: o.mt ?? 60, mb: o.mb ?? 120 }),
] });
const marginTable = (rows) => table(rows, [MARGIN, BODY]);

// ---------- instructions page (page 1, to delete) ---------------------------------
function instructionsPage(num, title, deck, blocks) {
  const inner = [
    tab(mono(`${T.kit} · ${T.tplOf(num, TOTAL)}`, { size: 14, cs: 10 }), mono(T.deleteNote, { size: 13, bold: true }), { width: CW - 720, after: 360 }),
    P(sans(T.instructions, { size: 18, bold: true, cs: 40, caps: true }), { after: 60 }),
    P(sans(title, { size: 48 }), { line: 0, after: 140 }),
    P(R(deck, { size: 20 }), { after: 200, line: 290 }),
  ];
  blocks.forEach((b) => {
    inner.push(P([...sans(b.t, { size: 16, bold: true, cs: 30, caps: true })],
      { border: { bottom: ln(4, BROWN, 4) }, before: 160, after: 60, keepNext: true }));
    if (b.steps) {
      inner.push(table(b.steps.map((s, i) => new TableRow({ cantSplit: true, children: [
        cell([P(mono(String(i + 1).padStart(2, '0'), { size: 16, color: BROWN, bold: true }), { after: 0 })], 620, { mt: 60, mb: 60, borders: { ...NB, bottom: ln(2, RULE) } }),
        cell([P(sans(s[0], { size: 18, bold: true }), { after: 10 }), ...(s[1] ? [P(R(s[1], { size: 18 }), { after: 0, line: 260 })] : [])],
          CW - 720 - 620, { mt: 60, mb: 60, borders: { ...NB, bottom: ln(2, RULE) } }),
      ] })), [620, CW - 720 - 620]));
    } else {
      b.items.forEach((t) => inner.push(P(R(t, { size: 18 }), { num: 'dash', after: 20, line: 260 })));
    }
  });
  inner.push(P(mono(T.credit, { size: 13, color: '333333' }), { before: 280, after: 0 }));
  return [
    table([new TableRow({ children: [cell(inner, CW, { mt: 360, mb: 360, ml: 360, mr: 360,
      borders: { top: ln(8), bottom: ln(8), left: ln(8), right: ln(8) } })] })], [CW]),
    new Paragraph({ children: [new PageBreak()] }),
  ];
}

const docProps = (title) => ({ creator: AUTHOR, title, description: T.descr,
  styles: { default: { document: { run: { font: SERIF, size: 21 } } } }, numbering });
function makeDoc({ title, instr, main, head, foot }) {
  return new Document({ ...docProps(title),
    sections: [
      { properties: { page }, headers: { default: new Header({ children: [spacer(0)] }) }, footers: { default: new Footer({ children: [spacer(0)] }) }, children: instr },
      { properties: { page, titlePage: false }, headers: { default: head }, footers: { default: foot }, children: main },
    ],
  });
}

// ---------- (01) CV for non-clinical jobs --------------------------------------------
function cv() {
  const c = T.cv, S = c.sections;
  const entry = (title, place, bullets = []) => [
    P(sans(title, { size: 20, bold: true }), { after: 10, keepNext: true }),
    P(R(place, { italics: true, size: 19, color: '333333' }), { after: bullets.length ? 60 : 0 }),
    ...bullets.map((b) => P(R(b, { size: 19 }), { num: 'dash', after: 30, line: 270 })),
  ];
  const sec = (label, rows) => [sectionHead('', label), marginTable(rows)];
  const entries = (list) => list.map(([d, t, p, b]) => marginRow(d, entry(t, p, b)));
  const line = (t) => [P(R(t, { size: 19 }), { after: 0 })];
  const main = [
    P(sans(c.name, { size: 52 }), { line: 0, after: 80 }),
    P(R(c.role, { size: 21, color: '333333' }), { after: 200 }),
    table([new TableRow({ children: c.contact.map((t, i, a) =>
      cell([P(mono(t, { size: 14 }), { after: 0, align: i === a.length - 1 ? AlignmentType.RIGHT : AlignmentType.LEFT })], Math.floor(CW / 4), { mt: 70, mb: 70 })) })],
      [0, 0, 0, 0].map(() => Math.floor(CW / 4)), { borders: { ...NB, top: ln(8, BROWN), bottom: ln(2, BROWN) } }),
    spacer(120),
    ...sec(S.profile[0], [marginRow('', [P(R(S.profile[1], { size: 20 }), { after: 0, line: 300 })])]),
    ...sec(S.work[0], entries(S.work[1])),
    ...sec(S.education[0], entries(S.education[1])),
    ...sec(S.skills[0], S.skills[1].map(([k, v], i, a) => marginRow(k, line(v), { mb: i === a.length - 1 ? 120 : 40 }))),
    P(R(c.refs, { size: 16, italics: true, color: '333333' }), { before: 300, border: { top: ln(2, BROWN, 6) }, after: 0 }),
  ];
  const instr = instructionsPage('01', c.title, c.lead, [
    ...c.lists,
    { t: c.clinicHead, steps: c.clinic.map(([how, what, shows]) => [how, `${what}. ${c.shows} ${shows}.`]) },
  ]);
  return { file: c.file, doc: makeDoc({ title: c.title, instr, main, head: runningHead(c.runHead, c.name.toUpperCase()), foot: runningFoot(c.foot) }) };
}

(async () => {
  for (const lang of Object.keys(C)) {
    const L = C[lang];
    T = { ...L.kit, kit: L.kit.name, cv: L.cv };
    const out = path.join(root, 'assets/empleo', L.dir);
    fs.mkdirSync(out, { recursive: true });
    const d = cv();
    fs.writeFileSync(path.join(out, d.file + '.docx'), await Packer.toBuffer(d.doc));
    console.log('wrote', L.dir + '/' + d.file + '.docx');
  }
})();
