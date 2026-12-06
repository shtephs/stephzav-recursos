// Builds the editable Word templates of "Kit para aplicar".
// Style: a scientific article in black and white, in the website's font (Helvetica Neue,
// the fallback for Apple's system font): running heads, folios, margin notes, hairline rules.
// Run from the repo root via: sh tools/kit/previews.sh
const fs = require('fs');
const path = require('path');
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, BorderStyle,
  AlignmentType, LevelFormat, Header, Footer, PageBreak, TabStopType, VerticalAlign, TableLayoutType,
  ShadingType, PageNumber,
} = require('docx');

const root = path.resolve(__dirname, '../..');
const C = require('./content.js');
let T; // current language

// ---------- design tokens --------------------------------------------------------
const SANS = 'Helvetica Neue', SERIF = 'Helvetica Neue', MONO = 'Helvetica Neue';
const BROWN = '000000', BURG = '000000', GREY = '6B6B6B', RULE = 'BFBFBF';
const AUTHOR = 'Stephanie Zavala';
const TOTAL = '06';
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

// ---------- (01) CV ---------------------------------------------------------------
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
    ...sec(S.interest[0], [marginRow(S.interest[1], [P(R(S.interest[2], { size: 20 }), { after: 0, line: 300, align: AlignmentType.JUSTIFIED })])]),
    ...sec(S.education[0], entries(S.education[1])),
    ...sec(S.research[0], entries(S.research[1])),
    ...sec(S.work[0], entries(S.work[1])),
    ...sec(S.pubs[0], [marginRow(S.pubs[1], [P(R(S.pubs[2], { size: 19 }).concat(R(S.pubs[3], { size: 19, italics: true }), R(S.pubs[4], { size: 19 })), { after: 0 })])]),
    ...sec(S.awards[0], [marginRow(S.awards[1], line(S.awards[2]))]),
    ...sec(S.skills[0], S.skills[1].map(([k, v], i, a) => marginRow(k, line(v), { mb: i === a.length - 1 ? 120 : 40 }))),
    P(R(c.refs, { size: 16, italics: true, color: '333333' }), { before: 300, border: { top: ln(2, BROWN, 6) }, after: 0 }),
  ];
  const instr = instructionsPage('01', c.title, c.lead, [
    ...c.lists,
    { t: c.clinicHead, steps: c.clinic.map(([how, what, shows]) => [how, `${what}. ${c.shows} ${shows}.`]) },
  ]);
  return { file: c.file, doc: makeDoc({ title: c.title, instr, main, head: runningHead(c.runHead, c.name.toUpperCase()), foot: runningFoot(c.foot) }) };
}

// ---------- (02) Writing guide for the motivation letter -----------------------------
function guia() {
  const g = T.guia;
  const write = (lines) => table(Array.from({ length: lines }, () => new TableRow({ children: [cell([P('', { after: 0 })], CW, { mt: 260, borders: { ...NB, bottom: ln(2, RULE) } })] })), [CW]);
  const block = (n, [title, why, prompts, lines]) => [
    P([...mono(n, { size: 15, bold: true }), new TextRun({ text: '    ' }), ...sans(title, { size: 30 })], { before: 360, after: 80, keepNext: true, border: { bottom: ln(6) } }),
    P(R(why, { size: 19, color: '333333' }), { after: 120, keepNext: true }),
    ...prompts.map((t) => P(R(t, { size: 19 }), { num: 'dash', after: 30, line: 270, keepNext: true })),
    write(lines),
  ];
  const main = [
    tab(mono(`${T.kit} · ${T.tplOf('02', TOTAL)}`, { size: 14, cs: 10 }), mono(g.notSent, { size: 13, bold: true }), { after: 480 }),
    P(sans(g.title, { size: 52 }), { line: 0, after: 160 }),
    P(R(g.intro, { size: 21 }), { after: 240, line: 320 }),
    table([new TableRow({ children: [cell([
      P(sans(g.noAI[0], { size: 16, bold: true, cs: 30, caps: true }), { after: 60 }),
      P(R(g.noAI[1], { size: 20 }), { after: 0 }),
    ], CW, { mt: 200, mb: 200, ml: 240, mr: 240, borders: { top: ln(8), bottom: ln(8), left: ln(8), right: ln(8) } })] })], [CW]),
    ...g.blocks.flatMap((b, i) => block(String(i + 1).padStart(2, '0'), b)),
    P(sans(g.nextHead, { size: 16, bold: true, cs: 30, caps: true }), { before: 400, after: 100, border: { bottom: ln(6) }, keepNext: true }),
    ...g.next.map((t) => P(R(t, { size: 19 }), { num: 'dash', after: 40, line: 280 })),
  ];
  const doc = new Document({ ...docProps(g.title),
    sections: [{ properties: { page }, headers: { default: runningHead(...g.runHead) }, footers: { default: runningFoot(T.by) }, children: main }],
  });
  return { file: g.file, doc };
}

// ---------- (03) Motivation letter --------------------------------------------------
function carta() {
  const c = T.carta;
  const instr = instructionsPage('03', c.title, c.deck, [{ t: c.stepsHead, steps: c.steps }]);
  const main = [
    ...titleBlock(c.title, c.sub, c.meta),
    P(sans(c.to[0], { size: 20, bold: true }), { after: 0 }),
    P(R(c.to[1], { size: 20 }), { after: 360 }),
    P(R(c.greet, { size: 21 }), { after: 200 }),
    ...c.paras.map((t) => P(R(t, { size: 21 }), { after: 200, line: 320, align: AlignmentType.JUSTIFIED })),
    P(R(c.close, { size: 21 }), { before: 120, after: 560 }),
    P(sans(c.sign[0], { size: 20, bold: true }), { after: 0 }),
    P(R(c.sign[1], { size: 18, color: '333333' }), { after: 0 }),
  ];
  return { file: c.file, doc: makeDoc({ title: c.title, instr, main, head: runningHead(...c.runHead), foot: runningFoot(c.foot) }) };
}

// ---------- (04) Emails ------------------------------------------------------------
function correo() {
  const c = T.correo;
  const main = c.emails.flatMap((e, i) => [
    ...(i ? [new Paragraph({ children: [new PageBreak()] })] : []),
    P(mono(e.kicker.toUpperCase(), { size: 15, bold: true, cs: 20 }), { after: 100 }),
    P(sans(e.title, { size: 44 }), { line: 0, after: 100 }),
    P(R(e.note, { size: 20, color: '333333' }), { after: 260 }),
    table([[c.fields[0], c.to], [c.fields[1], e.subject], [c.fields[2], e.noAttach ? '—' : c.attach]].map(([k, v]) => new TableRow({ children: [
      cell([P(mono(k.toUpperCase(), { size: 14, cs: 20 }), { after: 0 })], MARGIN, { mt: 80, mb: 80, borders: { ...NB, bottom: ln(2, RULE) } }),
      cell([P(R(v, { size: 20 }), { after: 0 })], BODY, { mt: 80, mb: 80, borders: { ...NB, bottom: ln(2, RULE) } }),
    ] })), [MARGIN, BODY], { borders: { ...NB, top: ln(8, BROWN) } }),
    spacer(300),
    marginTable(e.paras.map((ls) => marginRow('', [P(ls.flatMap((l, j) => [...(j ? [new TextRun({ break: 1 })] : []), ...R(l, { size: 21 })]), { after: 0, line: 320 })], { mb: 200 }))),
  ]);
  const instr = instructionsPage('04', c.title, c.lead, c.lists);
  return { file: c.file, doc: makeDoc({ title: c.title, instr, main, head: runningHead(...c.runHead), foot: runningFoot(c.foot) }) };
}

// ---------- (05) Referee sheet -------------------------------------------------------
function cartas() {
  const c = T.cartas;
  const instr = instructionsPage('05', c.title, c.lead, [{ t: c.stepsHead, steps: c.steps }]);
  const field = (k, v) => marginRow(k.toUpperCase(), [P(R(v, { size: 20 }), { after: 0 })], { mt: 110, mb: 110 });
  const main = [
    ...titleBlock(c.sheetTitle, c.sheetDeck, c.meta),
    sectionHead('', c.dataHead, { before: 0 }),
    marginTable(c.data.map(([k, v]) => field(k, v))),
    sectionHead('', c.winsHead),
    P(R(c.winsNote, { size: 18, italics: true, color: GREY }), { after: 100 }),
    marginTable([1, 2, 3, 4, 5].map((n) => marginRow(String(n).padStart(2, '0'), [P(R(c.win, { size: 20 }), { after: 0 })], { noteColor: BURG, mt: 90, mb: 90 }))),
    sectionHead('', c.qHead),
    table([new TableRow({ children: [cell([P(R(c.q, { size: 21, italics: true }), { after: 0, line: 320 })], CW, { mt: 200, mb: 700, ml: 0, mr: 0, borders: { ...NB, top: ln(2, RULE), bottom: ln(2, RULE) } })] })], [CW]),
  ];
  return { file: c.file, doc: makeDoc({ title: c.title, instr, main, head: runningHead(...c.runHead), foot: runningFoot(T.by) }) };
}

(async () => {
  for (const lang of Object.keys(C)) {
    T = C[lang];
    const out = path.join(root, 'assets/kit', T.dir);
    fs.mkdirSync(out, { recursive: true });
    for (const d of [cv(), guia(), carta(), correo(), cartas()]) {
      fs.writeFileSync(path.join(out, d.file + '.docx'), await Packer.toBuffer(d.doc));
      console.log('wrote', T.dir + '/' + d.file + '.docx');
    }
  }
})();
