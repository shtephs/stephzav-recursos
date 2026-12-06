// Builds the editable Word templates of "Kit para aplicar".
// Run from the repo root:  node tools/kit/build.js && sh tools/kit/previews.sh
// Tips on the instructions pages come from tools/kit/kit.json (python3 tools/kit/extract.py).
const fs = require('fs');
const path = require('path');
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, BorderStyle,
  AlignmentType, LevelFormat, Header, Footer, PageBreak, TabStopType, VerticalAlign, TableLayoutType,
} = require('docx');

const root = path.resolve(__dirname, '../..');
const K = JSON.parse(fs.readFileSync(path.join(__dirname, 'kit.json'), 'utf8'));
const out = path.join(root, 'assets/kit');
fs.mkdirSync(out, { recursive: true });

const FONT = 'Arial';
const AUTHOR = 'Stephanie Zavala';
const GREY = '6B6B6B', LIGHT = 'BDBDBD';
const W = 12240, H = 15840, M = 1080;      // US Letter, 0.75 in margins
const CW = W - 2 * M;                      // 10080 DXA
const NONE = { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' };
const NB = { top: NONE, bottom: NONE, left: NONE, right: NONE, insideHorizontal: NONE, insideVertical: NONE };
const line = (size = 4, color = '000000', space = 4) => ({ style: BorderStyle.SINGLE, size, color, space });

// ---------- text helpers ------------------------------------------------------
// "Texto con [campo] editable" -> runs; [campo] is grey so it is easy to spot and replace.
function R(text, o = {}) {
  const parts = String(text).split(/(\[[^\]]+\])/g).filter(Boolean);
  return parts.map((t) => new TextRun({ text: t, font: FONT, size: o.size || 20, bold: o.bold, italics: o.italics,
    color: t.startsWith('[') ? GREY : (o.color || '000000'), characterSpacing: o.cs, allCaps: o.caps }));
}
const P = (text, o = {}) => new Paragraph({ children: Array.isArray(text) ? text : R(text, o), alignment: o.align,
  spacing: { before: o.before || 0, after: o.after ?? 100, line: o.line || 290 }, keepNext: o.keepNext, border: o.border,
  tabStops: o.tabs, indent: o.indent, numbering: o.num ? { reference: o.num, level: 0 } : undefined });
const kicker = (t, o = {}) => P(t, { size: 15, bold: true, cs: 40, caps: true, after: o.after ?? 80, before: o.before || 0, color: o.color, keepNext: true, align: o.align });
const bullet = (t, o = {}) => P(t, { num: 'dash', after: 50, size: o.size || 19, line: 280 });
const spacer = (pts = 120) => new Paragraph({ children: [], spacing: { before: 0, after: pts } });

const cell = (children, w, o = {}) => new TableCell({ width: { size: w, type: WidthType.DXA }, borders: o.borders || NB,
  margins: { top: o.mt ?? 0, bottom: o.mb ?? 0, left: o.ml ?? 0, right: o.mr ?? 0 }, verticalAlign: o.v, children });
const table = (rows, widths, o = {}) => new Table({ width: { size: widths.reduce((a, b) => a + b), type: WidthType.DXA },
  columnWidths: widths, layout: TableLayoutType.FIXED, borders: o.borders || NB, rows });

// ---------- shared pieces -----------------------------------------------------
const page = { size: { width: W, height: H }, margin: { top: 1000, bottom: 900, left: M, right: M, header: 500, footer: 450 } };
const numbering = { config: [
  { reference: 'dash', levels: [{ level: 0, format: LevelFormat.BULLET, text: '–', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 300, hanging: 240 } } } }] },
] };
const credit = (extra = '') => new Footer({ children: [P(`Plantilla de ${AUTHOR}${extra}`, { size: 14, color: GREY, after: 0 })] });
const emptyHeader = () => new Header({ children: [new Paragraph({ children: [] })] });
const emptyFooter = () => new Footer({ children: [new Paragraph({ children: [] })] });

// Page 1 of every template: instructions to read and then delete.
function instructionsPage(title, intro, blocks) {
  const head = [
    P([...R('Kit para aplicar', { size: 16 }), new TextRun({ text: '\tBorra esta página antes de usar tu documento', font: FONT, size: 16, color: GREY })],
      { tabs: [{ type: TabStopType.RIGHT, position: CW - 720 }], border: { bottom: line(4) }, after: 360 }),
    P(title, { size: 52, after: 160, line: 240 }),
    P(intro, { size: 21, after: 300, line: 310 }),
  ];
  const body = blocks.flatMap((b) => {
    if (b.steps) {
      return [kicker(b.t, { before: 200, after: 120 }),
        table(b.steps.map((s, i) => new TableRow({ cantSplit: true, children: [
          cell([P(String(i + 1).padStart(2, '0'), { size: 18, bold: true, after: 0 })], 700, { mt: 110, mb: 110, borders: { ...NB, top: line(2, LIGHT, 0) } }),
          cell([P(s[0], { size: 20, bold: true, after: 30 }), ...(s[1] ? [P(s[1], { size: 18, color: '333333', after: 0, line: 270 })] : [])],
            CW - 720 - 700, { mt: 110, mb: 110, borders: { ...NB, top: line(2, LIGHT, 0) } }),
        ] })), [700, CW - 720 - 700])];
    }
    return [kicker(b.t, { before: 240, after: 100 }), ...b.items.map((i) => bullet(i))];
  });
  const inner = [...head, ...body, P(`Plantilla de ${AUTHOR}`, { size: 15, color: GREY, before: 360, after: 0 })];
  return [
    table([new TableRow({ children: [cell(inner, CW, { mt: 360, mb: 360, ml: 360, mr: 360,
      borders: { top: line(12), bottom: line(12), left: line(12), right: line(12) } })] })], [CW]),
    new Paragraph({ children: [new PageBreak()] }),
  ];
}
const segText = (segs) => segs.map((s) => (s.ph ? `[${s.t}]` : s.t)).join('').replace(/\s+/g, ' ').trim();
const tipsFrom = (lists) => lists.map((l) => ({ t: l.t, items: l.items.map(segText) }));

function makeDoc({ title, instr, main, footer }) {
  return new Document({
    creator: AUTHOR, title, description: `Plantilla de ${AUTHOR} · Kit para aplicar`,
    styles: { default: { document: { run: { font: FONT, size: 20 } } } }, numbering,
    sections: [
      { properties: { page }, headers: { default: emptyHeader() }, footers: { default: emptyFooter() }, children: instr },
      { properties: { page }, headers: { default: emptyHeader() }, footers: { default: footer || emptyFooter() }, children: main },
    ],
  });
}

// Letterhead used by the CV, the motivation letter and the referee sheet.
function letterhead(name, role, contact, { rule = true, size = 56 } = {}) {
  return [
    table([new TableRow({ children: [
      cell([P(name, { size, after: 60, line: 260 }), P(role, { size: 20, color: '333333', after: 0 })], 6300, { v: VerticalAlign.BOTTOM }),
      cell(contact.map((c) => P(c, { size: 17, align: AlignmentType.RIGHT, after: 20 })), CW - 6300, { v: VerticalAlign.BOTTOM }),
    ] })], [6300, CW - 6300]),
    rule ? P('', { border: { bottom: line(12, '000000', 1) }, after: 280 }) : spacer(320),
  ];
}

// ---------- 1. CV ---------------------------------------------------------------
function cv() {
  const LBL = 2300, BODY = CW - LBL;
  const entry = (title, date, place, bullets = []) => [
    P([...R(title, { size: 20, bold: true }), new TextRun({ text: '\t' + date, font: FONT, size: 18, bold: true })],
      { tabs: [{ type: TabStopType.RIGHT, position: BODY - 40 }], after: 20, keepNext: true }),
    P(place, { size: 15, cs: 20, caps: true, color: '444444', after: bullets.length ? 60 : 140 }),
    ...bullets.map((b) => bullet(b, { size: 18 })),
    ...(bullets.length ? [spacer(80)] : []),
  ];
  const section = (label, children) => new TableRow({ cantSplit: false, children: [
    cell([P(label, { size: 15, bold: true, cs: 30, caps: true, align: AlignmentType.RIGHT, after: 0 })], LBL, { mt: 160, mb: 120, mr: 360, borders: { ...NB, top: line(4, '000000', 0) } }),
    cell(children, BODY, { mt: 160, mb: 120, borders: { ...NB, top: line(4, '000000', 0) } }),
  ] });
  const main = [
    ...letterhead('[Nombre Apellido]', 'Médica Veterinaria Zootecnista', ['[correo@dominio.com]', '[+52 000 000 0000]', '[Ciudad, País]', 'ORCID [0000-0000-0000-0000]'], { rule: false }),
    table([
      section('Interés de investigación', [P('[Epidemiología de enfermedades zoonóticas en sistemas de producción de pequeña escala, con énfasis en tu tema.]', { size: 19, line: 300, after: 0 })]),
      section('Formación', [
        ...entry('Médica Veterinaria Zootecnista', '[20XX – 20XX]', '[Universidad] · [País]', ['Promedio: [8.7/10]', 'Tesis: “[Título de la tesis]”. Asesor(a): [Nombre]']),
        ...entry('[Diplomado o curso relevante]', '[20XX]', '[Institución] · [N] horas'),
      ]),
      section('Investigación', [
        ...entry('[Rol]', '[20XX – 20XX]', '[Laboratorio o proyecto] · [Institución]', ['[Qué hiciste, con qué método y cuántos datos o muestras.]', '[Resultado concreto: presentación, reporte o base de datos.]']),
      ]),
      section('Experiencia clínica', [
        ...entry('Médica Veterinaria', '[20XX – 20XX]', '[Clínica o empresa] · [Ciudad]', ['Registré y organicé datos de [N] pacientes en [programa].', 'Tomé y envié [N] muestras para diagnóstico de [patógeno].']),
      ]),
      section('Publicaciones y presentaciones', [P('[Apellido N], [Coautores]. ([Año]). [Título]. [Revista o congreso]. [DOI]', { size: 19, after: 0 })]),
      section('Becas y premios', [P('[Año]  [Nombre], [Institución que lo otorga]', { size: 19, after: 0 })]),
      section('Habilidades', [
        P([...R('Análisis de datos  ', { size: 19, bold: true }), ...R('[R, SPSS, Excel avanzado]', { size: 19 })], { after: 40 }),
        P([...R('Laboratorio  ', { size: 19, bold: true }), ...R('[PCR, ELISA, necropsia, microbiología]', { size: 19 })], { after: 40 }),
        P([...R('SIG y campo  ', { size: 19, bold: true }), ...R('[QGIS, muestreo en granja]', { size: 19 })], { after: 0 }),
      ]),
      section('Idiomas', [P('Español, nativo  ·  Inglés, [B2] ([IELTS 6.5], [2026])', { size: 19, after: 0 })]),
      section('Referencias', [P('Disponibles a solicitud.', { size: 19, after: 0 })]),
    ], [LBL, BODY]),
  ];
  const c = K.cv;
  const instr = instructionsPage('CV académico', c.lead, [
    ...tipsFrom(c.lists),
    { t: 'Cómo contar lo que hiciste en clínica', steps: c.table.rows.map((r) => [segText(r[1]).replace(/^"|"$/g, ''), `${segText(r[0])} · muestra: ${segText(r[2]).toLowerCase()}`]) },
  ]);
  return { file: 'cv-academico', title: 'CV académico', doc: makeDoc({ title: 'CV académico', instr, main }) };
}

// ---------- 2. Emails -----------------------------------------------------------
function emails() {
  const c = K.correo;
  const mail = (tpl, to, i) => {
    const lines = tpl.lines.map((ln) => ln.map((s) => (s.ph ? `[${s.t}]` : (s.b ? s.t : s.t))).join(''));
    // first line holds the subject when present
    let subject = '';
    if (/^(Subject|Asunto):/.test(lines[0])) subject = lines.shift().replace(/^(Subject|Asunto):\s*/, '');
    else subject = 'Re: [asunto de tu primer correo]';
    const paras = lines.join('\n').trim().split(/\n\s*\n/).map((b) => b.split('\n'));
    const fieldRow = (k, v) => new TableRow({ children: [
      cell([P(k, { size: 16, bold: true, cs: 20, caps: true, after: 0 })], 1300, { mt: 90, mb: 90, borders: { ...NB, bottom: line(2, LIGHT, 0) } }),
      cell([P(v, { size: 19, after: 0 })], CW - 1300, { mt: 90, mb: 90, borders: { ...NB, bottom: line(2, LIGHT, 0) } }),
    ] });
    return [
      ...(i ? [new Paragraph({ children: [new PageBreak()] })] : []),
      P([...R(tpl.head[0], { size: 15, bold: true, cs: 40, caps: true }), new TextRun({ text: '\t' + tpl.head[1], font: FONT, size: 16, color: GREY })],
        { tabs: [{ type: TabStopType.RIGHT, position: CW }], after: 200 }),
      table([fieldRow(i === 0 ? 'To' : 'Para', to), fieldRow(i === 0 ? 'Subject' : 'Asunto', subject), fieldRow(i === 0 ? 'Attach' : 'Adjunto', i === 2 ? '—' : (i === 0 ? '[Apellido_Nombre_CV.pdf]' : '[Apellido_Nombre_CV.pdf]'))], [1300, CW - 1300], { borders: { ...NB, top: line(8) } }),
      spacer(320),
      ...paras.map((ls) => P(ls.flatMap((l, j) => [...(j ? [new TextRun({ break: 1 })] : []), ...R(l, { size: 21 })]), { after: 220, line: 320 })),
    ];
  };
  const tos = ['[profesor@universidad.edu]', '[profesor@universidad.edu]', '[profesor@universidad.edu]'];
  const main = c.tpl.flatMap((t, i) => mail(t, tos[i], i));
  const instr = instructionsPage('Correo a un posible asesor', c.lead, tipsFrom(c.lists));
  return { file: 'correo-asesor', title: 'Correo a un posible asesor', doc: makeDoc({ title: 'Correo a un posible asesor', instr, main }) };
}

// ---------- 3. Motivation letter ------------------------------------------------
function motivos() {
  const instr = instructionsPage('Carta de motivos',
    'La carta de motivos cuenta por qué quieres este programa y por qué tiene sentido para ti. Antes de escribirla, contesta estas preguntas en una hoja aparte. Cada respuesta se vuelve un párrafo de la carta.',
    [{ t: 'Qué escribir, paso a paso', steps: [
      ['Lee la convocatoria completa', 'Subraya la extensión, el idioma y cualquier pregunta que pidan contestar. Si hacen preguntas concretas, respóndelas en ese orden.'],
      ['¿Por qué este programa?', 'Anota dos cosas concretas: una línea de investigación, un profesor o grupo, un curso, un laboratorio. Nada que sirva para cualquier universidad.'],
      ['¿De dónde viene tu interés?', 'Piensa en un caso, un momento o un problema de tu trabajo que te dejó una pregunta. Uno basta.'],
      ['¿Qué sabes hacer ya?', 'Dos o tres logros con números. Usa la tabla del CV para pasar tu experiencia clínica a habilidades de investigación.'],
      ['¿Qué quieres investigar?', 'Tu pregunta en una línea. No tiene que ser definitiva, pero sí concreta.'],
      ['¿Qué harás después?', 'Dónde te ves al terminar y cómo te ayuda este programa a llegar ahí.'],
      ['Ármala y recórtala', 'Una página, salvo que pidan otra cosa. Léela en voz alta, quita lo que se repita y pide a alguien que la lea antes de enviarla.'],
    ] }]);
  const body = [
    'Me dirijo a ustedes para presentar mi solicitud a [nombre del programa] de [universidad], con ingreso en [fecha]. Me interesa en particular [línea de investigación o grupo], porque [razón concreta: un proyecto, un profesor, un laboratorio].',
    'Soy médica veterinaria zootecnista por [universidad] y tengo [N] años de experiencia en [clínica / campo]. En [clínica o proyecto], [caso o problema concreto que te dejó una pregunta]. Esa experiencia me llevó a interesarme por [tema].',
    'Durante este tiempo he [logro concreto con número] y [segundo logro con número]. También [curso, diplomado o colaboración relevante], donde aprendí [habilidad o método].',
    'En [nombre del programa] quiero investigar [tu pregunta en una línea]. Creo que el trabajo de [profesor o grupo] sobre [tema] es el lugar adecuado para hacerlo, y que mi experiencia en [área] puede aportar [qué aportas].',
    'Al terminar, quiero [meta concreta: dónde te ves y qué harás]. Agradezco su tiempo y quedo a sus órdenes para cualquier información adicional.',
  ];
  const main = [
    ...letterhead('[Nombre Apellido]', 'Médica Veterinaria Zootecnista', ['[correo@dominio.com]', '[+52 000 000 0000]', '[Ciudad, País]']),
    P('[Ciudad], [día] de [mes] de [año]', { size: 19, align: AlignmentType.RIGHT, after: 360 }),
    P('Comité de admisión', { size: 20, bold: true, after: 20 }),
    P('[Nombre del programa]', { size: 20, after: 20 }),
    P('[Universidad]', { size: 20, after: 320 }),
    P([...R('Asunto: ', { size: 20, bold: true }), ...R('Carta de motivos · [nombre del programa]', { size: 20 })], { after: 320, border: { bottom: line(2, LIGHT, 8) } }),
    P('Estimado comité:', { size: 21, after: 220 }),
    ...body.map((b) => P(b, { size: 21, after: 220, line: 330, align: AlignmentType.JUSTIFIED })),
    P('Atentamente,', { size: 21, before: 120, after: 600 }),
    P('[Nombre Apellido]', { size: 21, bold: true, after: 20 }),
    P('Médica Veterinaria Zootecnista', { size: 19, color: '333333', after: 0 }),
  ];
  return { file: 'carta-motivos', title: 'Carta de motivos', doc: makeDoc({ title: 'Carta de motivos', instr, main }) };
}

// ---------- 4. Referee sheet ----------------------------------------------------
function cartas() {
  const c = K.cartas;
  const instr = instructionsPage('Cartas de recomendación', c.lead + ' Llena la hoja de la siguiente página y mándasela a quien te recomienda junto con tu CV.',
    [{ t: 'Cómo pedirla', steps: c.steps.map((s) => [s.t, s.d]) }]);
  const LBL = 2600;
  const field = (k, v) => new TableRow({ children: [
    cell([P(k, { size: 16, bold: true, cs: 20, caps: true, after: 0 })], LBL, { mt: 140, mb: 140, borders: { ...NB, bottom: line(2, LIGHT, 0) } }),
    cell([P(v, { size: 20, after: 0 })], CW - LBL, { mt: 140, mb: 140, borders: { ...NB, bottom: line(2, LIGHT, 0) } }),
  ] });
  const numbered = (n) => new TableRow({ cantSplit: true, children: [
    cell([P(String(n).padStart(2, '0'), { size: 18, bold: true, after: 0 })], 700, { mt: 160, mb: 160, borders: { ...NB, bottom: line(2, LIGHT, 0) } }),
    cell([P('[Qué hiciste, con un número: cuántos casos, muestras, personas o meses.]', { size: 19, after: 0 })], CW - 700, { mt: 160, mb: 160, borders: { ...NB, bottom: line(2, LIGHT, 0) } }),
  ] });
  const main = [
    ...letterhead('Para tu carta de recomendación', 'Gracias por apoyarme. Aquí va lo que necesitas.', ['[Nombre Apellido]', '[correo@dominio.com]', '[+52 000 000 0000]'], { size: 40 }),
    table([field('Programa', '[Nombre del programa], [universidad]'), field('Fecha límite', '[día de mes de año], [hora y zona horaria]'), field('Cómo se envía', '[plataforma, enlace o correo]'), field('Me conoces por', '[materia, trabajo o proyecto], [años]')], [LBL, CW - LBL], { borders: { ...NB, top: line(8) } }),
    spacer(300),
    kicker('Mis logros', { after: 60 }),
    P('Tres a cinco cosas concretas que hice, con números.', { size: 18, color: GREY, after: 80 }),
    table([1, 2, 3, 4, 5].map(numbered), [700, CW - 700], { borders: { ...NB, top: line(8) } }),
    spacer(300),
    kicker('Qué quiero investigar', { after: 80 }),
    table([new TableRow({ children: [cell([P('[Tu pregunta de investigación en una o dos líneas, y por qué te importa.]', { size: 20, after: 0, line: 320 })], CW, { mt: 160, mb: 900, borders: { ...NB, top: line(8), bottom: line(2, LIGHT, 0) } })] })], [CW]),
  ];
  return { file: 'hoja-cartas', title: 'Cartas de recomendación', doc: makeDoc({ title: 'Cartas de recomendación', instr, main, footer: credit() }) };
}

(async () => {
  for (const d of [cv(), emails(), motivos(), cartas()]) {
    fs.writeFileSync(path.join(out, d.file + '.docx'), await Packer.toBuffer(d.doc));
    console.log('wrote', d.file + '.docx');
  }
})();
