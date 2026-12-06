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
const K = JSON.parse(fs.readFileSync(path.join(__dirname, 'kit.json'), 'utf8'));
const out = path.join(root, 'assets/kit');
fs.mkdirSync(out, { recursive: true });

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
const segText = (segs) => segs.map((s) => (s.ph ? `[${s.t}]` : s.t)).join('').replace(/\s+/g, ' ').trim();
function instructionsPage(num, title, deck, blocks) {
  const inner = [
    tab(mono(`KIT PARA APLICAR · PLANTILLA (${num}) DE ${TOTAL}`, { size: 14, cs: 10 }), mono('BORRA ESTA PÁGINA ANTES DE USAR TU DOCUMENTO', { size: 13, bold: true }), { width: CW - 720, after: 360 }),
    P(sans('Instrucciones', { size: 18, bold: true, cs: 40, caps: true }), { after: 60 }),
    P(sans(title, { size: 48 }), { line: 0, after: 140 }),
    P(R(deck, { size: 20 }), { after: 200, line: 290 }),
  ];
  blocks.forEach((b, bi) => {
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
  inner.push(P(mono(`Plantilla de ${AUTHOR}. Úsala y adáptala para tu aplicación.`, { size: 13, color: '333333' }), { before: 280, after: 0 }));
  return [
    table([new TableRow({ children: [cell(inner, CW, { mt: 360, mb: 360, ml: 360, mr: 360,
      borders: { top: ln(8), bottom: ln(8), left: ln(8), right: ln(8) } })] })], [CW]),
    new Paragraph({ children: [new PageBreak()] }),
  ];
}

function makeDoc({ title, instr, main, head, foot }) {
  return new Document({
    creator: AUTHOR, title, description: `Plantilla de ${AUTHOR} · Kit para aplicar`,
    styles: { default: { document: { run: { font: SERIF, size: 21 } } } }, numbering,
    sections: [
      { properties: { page }, headers: { default: new Header({ children: [spacer(0)] }) }, footers: { default: new Footer({ children: [spacer(0)] }) }, children: instr },
      { properties: { page, titlePage: false }, headers: { default: head }, footers: { default: foot }, children: main },
    ],
  });
}

// ---------- (01) CV ---------------------------------------------------------------
function cv() {
  const entry = (title, place, bullets = []) => [
    P(sans(title, { size: 20, bold: true }), { after: 10, keepNext: true }),
    P(R(place, { italics: true, size: 19, color: '333333' }), { after: bullets.length ? 60 : 0 }),
    ...bullets.map((b) => P(R(b, { size: 19 }), { num: 'dash', after: 30, line: 270 })),
  ];
  let n = 0;
  const sec = (label, rows) => [sectionHead(String(++n).padStart(2, '0'), label), marginTable(rows)];
  const main = [
    P(sans('[Nombre Apellido]', { size: 52 }), { line: 0, after: 80 }),
    P(R('Médica Veterinaria Zootecnista · [Interés principal, en pocas palabras]', { size: 21, color: '333333' }), { after: 200 }),
    table([new TableRow({ children: ['[correo@dominio.com]', '[+52 000 000 0000]', '[Ciudad, País]', 'ORCID [0000-0000-0000-0000]'].map((t, i, a) =>
      cell([P(mono(t, { size: 14 }), { after: 0, align: i === a.length - 1 ? AlignmentType.RIGHT : AlignmentType.LEFT })], Math.floor(CW / 4), { mt: 70, mb: 70 })) })],
      [0, 0, 0, 0].map(() => Math.floor(CW / 4)), { borders: { ...NB, top: ln(8, BROWN), bottom: ln(2, BROWN) } }),
    spacer(120),
    ...sec('Interés de investigación', [marginRow('Resumen', [P(R('[Epidemiología de enfermedades zoonóticas en sistemas de producción de pequeña escala, con énfasis en tu tema.] Dos o tres líneas, como el resumen de un artículo.', { size: 20 }), { after: 0, line: 300, align: AlignmentType.JUSTIFIED })])]),
    ...sec('Formación', [
      marginRow('[20XX] – [20XX]', entry('Médica Veterinaria Zootecnista', '[Universidad], [País]', ['Promedio: [8.7/10]', 'Tesis: “[Título de la tesis]”. Asesor(a): [Nombre]'])),
      marginRow('[20XX]', entry('[Diplomado o curso relevante]', '[Institución], [N] horas')),
    ]),
    ...sec('Investigación', [marginRow('[20XX] – [20XX]', entry('[Rol]', '[Laboratorio o proyecto], [Institución]', ['[Qué hiciste, con qué método y cuántos datos o muestras.]', '[Resultado concreto: presentación, reporte o base de datos.]']))]),
    ...sec('Experiencia relevante', [marginRow('[20XX] – [20XX]', entry('[Puesto relevante a tu campo]', '[Institución, clínica o empresa], [Ciudad]', ['Registré y organicé datos de [N] pacientes en [programa].', 'Tomé y envié [N] muestras para diagnóstico de [patógeno].']))]),
    ...sec('Publicaciones y presentaciones', [marginRow('[Año]', [P(R('[Apellido N], [Coautores]. [Título]. ', { size: 19 }).concat(R('[Revista o congreso]', { size: 19, italics: true }), R('. [DOI]', { size: 19 })), { after: 0 })])]),
    ...sec('Becas y premios', [marginRow('[Año]', [P(R('[Nombre], [Institución que lo otorga]', { size: 19 }), { after: 0 })])]),
    ...sec('Habilidades e idiomas', [
      marginRow('Datos', [P(R('[R, SPSS, Excel avanzado]', { size: 19 }), { after: 0 })], { mb: 40 }),
      marginRow('Laboratorio', [P(R('[PCR, ELISA, necropsia, microbiología]', { size: 19 }), { after: 0 })], { mb: 40 }),
      marginRow('SIG y campo', [P(R('[QGIS, muestreo en granja]', { size: 19 }), { after: 0 })], { mb: 40 }),
      marginRow('Idiomas', [P(R('Español, nativo · Inglés, [B2] ([IELTS 6.5], [2026])', { size: 19 }), { after: 0 })]),
    ]),
    P(R('Referencias disponibles a solicitud.', { size: 16, italics: true, color: '333333' }), { before: 300, border: { top: ln(2, BROWN, 6) }, after: 0 }),
  ];
  const c = K.cv;
  const instr = instructionsPage('01', 'CV académico', c.lead, [
    ...c.lists.map((l) => ({ t: l.t, items: l.items.map(segText) })),
    { t: 'Cómo contar lo que hiciste en clínica', steps: c.table.rows.map((r) => [segText(r[1]).replace(/^"|"$/g, ''), `${segText(r[0])}. Muestra ${segText(r[2]).toLowerCase()}.`]) },
  ]);
  return { file: 'cv-academico', doc: makeDoc({ title: 'CV académico', instr, main,
    head: runningHead('CURRICULUM VITAE', '[NOMBRE APELLIDO]'), foot: runningFoot('[Nombre Apellido] · CV académico') }) };
}

// ---------- (02) Writing guide for the motivation letter -----------------------------
function guia() {
  const write = (lines) => table(Array.from({ length: lines }, () => new TableRow({ children: [cell([P('', { after: 0 })], CW, { mt: 260, borders: { ...NB, bottom: ln(2, RULE) } })] })), [CW]);
  const block = (n, title, why, prompts, lines) => [
    P([...mono(n, { size: 15, bold: true }), new TextRun({ text: '    ' }), ...sans(title, { size: 30 })], { before: 360, after: 80, keepNext: true, border: { bottom: ln(6) } }),
    P(R(why, { size: 19, color: '333333' }), { after: 120, keepNext: true }),
    ...prompts.map((t) => P(R(t, { size: 19 }), { num: 'dash', after: 30, line: 270, keepNext: true })),
    write(lines),
  ];
  const main = [
    tab(mono(`KIT PARA APLICAR · PLANTILLA (02) DE ${TOTAL}`, { size: 14, cs: 10 }), mono('PARA TI, NO SE ENVÍA', { size: 13, bold: true }), { after: 480 }),
    P(sans('Guía para empezar a escribir', { size: 52 }), { line: 0, after: 160 }),
    P(R('La carta de motivación es de lo más importante en una aplicación. Al comité de investigación o de trabajo le interesa saber quién eres, por qué te interesa y qué quieres lograr o hacer después. Contesta estas tres preguntas con tus palabras; cada respuesta se vuelve un párrafo de tu carta.', { size: 21 }), { after: 240, line: 320 }),
    table([new TableRow({ children: [cell([
      P(sans('No uses IA para esto', { size: 16, bold: true, cs: 30, caps: true }), { after: 60 }),
      P(R('Las cartas hechas con IA son genéricas y el comité lo nota. Lo que hace única tu carta son tus casos, tus números y tus razones.', { size: 20 }), { after: 0 }),
    ], CW, { mt: 200, mb: 200, ml: 240, mr: 240, borders: { top: ln(8), bottom: ln(8), left: ln(8), right: ln(8) } })] })], [CW]),
    ...block('01', 'Quién eres', 'Tu formación y lo que ya sabes hacer.', [
      'Qué estudiaste, dónde y cuándo.',
      'Un caso, un momento o un problema de tu trabajo que te dejó una pregunta. Uno basta.',
      'Dos o tres logros con números: cuántos casos, muestras, personas o meses.',
    ], 6),
    ...block('02', 'Por qué te interesa', 'Por qué este programa y no cualquier otro.', [
      'Dos cosas concretas del programa: una línea de investigación, un profesor o grupo, un curso, un laboratorio.',
      'Cómo se conecta con la pregunta que te dejó tu experiencia.',
    ], 5),
    ...block('03', 'Qué quieres lograr después', 'Lo que quieres investigar y hacia dónde vas.', [
      'Tu pregunta de investigación en una línea. No tiene que ser definitiva, pero sí concreta.',
      'Dónde te ves al terminar y cómo te ayuda este programa a llegar ahí.',
    ], 5),
    P(sans('De la guía a tu carta', { size: 16, bold: true, cs: 30, caps: true }), { before: 400, after: 100, border: { bottom: ln(6) }, keepNext: true }),
    ...[
      'Lee la convocatoria completa: extensión, idioma y preguntas que pidan contestar. Si hacen preguntas concretas, respóndelas en ese orden.',
      'Abre la plantilla de carta de motivación y pasa cada respuesta a su párrafo.',
      'Una página, salvo que pidan otra cosa. Léela en voz alta, quita lo que se repita y pide a alguien que la lea antes de enviarla.',
    ].map((t) => P(R(t, { size: 19 }), { num: 'dash', after: 40, line: 280 })),
  ];
  const doc = new Document({
    creator: AUTHOR, title: 'Guía para empezar a escribir', description: `Plantilla de ${AUTHOR} · Kit para aplicar`,
    styles: { default: { document: { run: { font: SERIF, size: 21 } } } }, numbering,
    sections: [{ properties: { page }, headers: { default: runningHead('GUÍA PARA EMPEZAR A ESCRIBIR', 'CARTA DE MOTIVACIÓN') }, footers: { default: runningFoot(`Plantilla de ${AUTHOR}`) }, children: main }],
  });
  return { file: 'guia-escribir', doc };
}

// ---------- (03) Motivation letter --------------------------------------------------
function motivos() {
  const instr = instructionsPage('03', 'Carta de motivación',
    'Es de lo más importante de tu aplicación: al comité le interesa saber quién eres, por qué te interesa y qué quieres lograr después. Antes de escribirla, llena la Guía para empezar a escribir. Las cartas hechas con IA son genéricas: no uses IA para esto.',
    [{ t: 'Qué escribir, paso a paso', steps: [
      ['Lee la convocatoria completa', 'Subraya la extensión, el idioma y cualquier pregunta que pidan contestar. Si hacen preguntas concretas, respóndelas en ese orden.'],
      ['¿Por qué este programa?', 'Anota dos cosas concretas: una línea de investigación, un profesor o grupo, un curso, un laboratorio. Nada que sirva para cualquier universidad.'],
      ['¿De dónde viene tu interés?', 'Piensa en un caso, un momento o un problema de tu trabajo que te dejó una pregunta. Uno basta.'],
      ['¿Qué sabes hacer ya?', 'Dos o tres logros con números. Usa la tabla del CV para pasar tu experiencia clínica a habilidades de investigación.'],
      ['¿Qué quieres investigar?', 'Tu pregunta en una línea. No tiene que ser definitiva, pero sí concreta.'],
      ['¿Qué harás después?', 'Dónde te ves al terminar y cómo te ayuda este programa a llegar ahí.'],
      ['Ármala y recórtala', 'Una página, salvo que pidan otra cosa. Léela en voz alta, quita lo que se repita y pide a alguien que la lea antes de enviarla.'],
    ] }]);
  const paras = [
    ['Programa', 'Me dirijo a ustedes para presentar mi solicitud a [nombre del programa] de [universidad], con ingreso en [fecha]. Me interesa en particular [línea de investigación o grupo], porque [razón concreta: un proyecto, un profesor, un laboratorio].'],
    ['Origen', 'Soy médica veterinaria zootecnista por [universidad] y tengo [N] años de experiencia en [clínica / campo]. En [clínica o proyecto], [caso o problema concreto que te dejó una pregunta]. Esa experiencia me llevó a interesarme por [tema].'],
    ['Experiencia', 'Durante este tiempo he [logro concreto con número] y [segundo logro con número]. También [curso, diplomado o colaboración relevante], donde aprendí [habilidad o método].'],
    ['Pregunta', 'En [nombre del programa] quiero investigar [tu pregunta en una línea]. Creo que el trabajo de [profesor o grupo] sobre [tema] es el lugar adecuado para hacerlo, y que mi experiencia en [área] puede aportar [qué aportas].'],
    ['Después', 'Al terminar, quiero [meta concreta: dónde te ves y qué harás]. Agradezco su tiempo y quedo a sus órdenes para cualquier información adicional.'],
  ];
  const main = [
    ...titleBlock('Carta de motivación', 'Solicitud de ingreso a [nombre del programa], [universidad].', ['[NOMBRE APELLIDO]', '[CIUDAD], [DÍA DE MES DE AÑO]', 'INGRESO [FECHA]']),
    P(sans('Comité de admisión', { size: 20, bold: true }), { after: 0 }),
    P(R('[Nombre del programa], [Universidad]', { size: 20 }), { after: 360 }),
    P(R('Estimado comité:', { size: 21 }), { after: 200 }),
    ...paras.map(([, t]) => P(R(t, { size: 21 }), { after: 200, line: 320, align: AlignmentType.JUSTIFIED })),
    P(R('Atentamente,', { size: 21 }), { before: 120, after: 560 }),
    P(sans('[Nombre Apellido]', { size: 20, bold: true }), { after: 0 }),
    P(R('Médica Veterinaria Zootecnista · [correo@dominio.com]', { size: 18, color: '333333' }), { after: 0 }),
  ];
  return { file: 'carta-motivacion', doc: makeDoc({ title: 'Carta de motivación', instr, main,
    head: runningHead('CARTA DE MOTIVACIÓN', '[NOMBRE DEL PROGRAMA] · [UNIVERSIDAD]'), foot: runningFoot('[Nombre Apellido] · Carta de motivación') }) };
}

// ---------- (04) Emails ------------------------------------------------------------
function emails() {
  const c = K.correo;
  const titles = ['Primer correo', 'Primer correo', 'Seguimiento'];
  const main = c.tpl.flatMap((t, i) => {
    const lines = t.lines.map((l) => l.map((s) => (s.ph ? `[${s.t}]` : s.t)).join(''));
    let subject = /^(Subject|Asunto):/.test(lines[0]) ? lines.shift().replace(/^(Subject|Asunto):\s*/, '') : 'Re: [asunto de tu primer correo]';
    const paras = lines.join('\n').trim().split(/\n\s*\n/).map((b) => b.split('\n'));
    const en = i !== 1;
    return [
      ...(i ? [new Paragraph({ children: [new PageBreak()] })] : []),
      P(mono(t.head[0].toUpperCase(), { size: 15, bold: true, cs: 20 }), { after: 100 }),
      P(sans(titles[i], { size: 44 }), { line: 0, after: 100 }),
      P(R(t.head[1] + '.', { size: 20, color: '333333' }), { after: 260 }),
      table([[en ? 'To' : 'Para', '[profesor@universidad.edu]'], [en ? 'Subject' : 'Asunto', subject], [en ? 'Attach' : 'Adjunto', i === 2 ? '—' : '[Apellido_Nombre_CV.pdf]']].map(([k, v]) => new TableRow({ children: [
        cell([P(mono(k.toUpperCase(), { size: 14, cs: 20 }), { after: 0 })], MARGIN, { mt: 80, mb: 80, borders: { ...NB, bottom: ln(2, RULE) } }),
        cell([P(R(v, { size: 20 }), { after: 0 })], BODY, { mt: 80, mb: 80, borders: { ...NB, bottom: ln(2, RULE) } }),
      ] })), [MARGIN, BODY], { borders: { ...NB, top: ln(8, BROWN) } }),
      spacer(300),
      marginTable(paras.map((ls) => marginRow('', [P(ls.flatMap((l, j) => [...(j ? [new TextRun({ break: 1 })] : []), ...R(l, { size: 21 })]), { after: 0, line: 320 })], { mb: 200 }))),
    ];
  });
  const instr = instructionsPage('04', 'Correo a un posible asesor', c.lead, c.lists.map((l) => ({ t: l.t, items: l.items.map(segText) })));
  return { file: 'correo-asesor', doc: makeDoc({ title: 'Correo a un posible asesor', instr, main,
    head: runningHead('CORRESPONDENCIA', 'CORREO A UN POSIBLE ASESOR'), foot: runningFoot('Copia el texto en tu correo y borra lo que no uses') }) };
}

// ---------- (05) Referee sheet -------------------------------------------------------
function cartas() {
  const c = K.cartas;
  const instr = instructionsPage('05', 'Cartas de recomendación', c.lead + ' Llena la hoja de la siguiente página y mándasela a quien te recomienda junto con tu CV.',
    [{ t: 'Cómo pedirla', steps: c.steps.map((s) => [s.t, s.d]) }]);
  const field = (k, v) => marginRow(k.toUpperCase(), [P(R(v, { size: 20 }), { after: 0 })], { mt: 110, mb: 110 });
  const main = [
    ...titleBlock('Para tu carta de recomendación', 'Gracias por apoyarme. Aquí va lo que necesitas para escribirla.', ['DE [NOMBRE APELLIDO]', '[CORREO@DOMINIO.COM]', 'ENVIADA EL [FECHA]']),
    sectionHead('01', 'Datos', { before: 0 }),
    marginTable([field('Programa', '[Nombre del programa], [universidad]'), field('Fecha límite', '[día de mes de año], [hora y zona horaria]'), field('Cómo se envía', '[plataforma, enlace o correo]'), field('Me conoces por', '[materia, trabajo o proyecto], [años]')]),
    sectionHead('02', 'Mis logros'),
    P(R('Tres a cinco cosas concretas que hice, con números.', { size: 18, italics: true, color: GREY }), { after: 100 }),
    marginTable([1, 2, 3, 4, 5].map((n) => marginRow(String(n).padStart(2, '0'), [P(R('[Qué hiciste, con un número: cuántos casos, muestras, personas o meses.]', { size: 20 }), { after: 0 })], { noteColor: BURG, mt: 90, mb: 90 }))),
    sectionHead('03', 'Qué quiero investigar'),
    table([new TableRow({ children: [cell([P(R('[Tu pregunta de investigación en una o dos líneas, y por qué te importa.]', { size: 21, italics: true }), { after: 0, line: 320 })], CW, { mt: 200, mb: 700, ml: 0, mr: 0, borders: { ...NB, top: ln(2, RULE), bottom: ln(2, RULE) } })] })], [CW]),
  ];
  return { file: 'hoja-cartas', doc: makeDoc({ title: 'Cartas de recomendación', instr, main,
    head: runningHead('HOJA PARA CARTA DE RECOMENDACIÓN', '[NOMBRE APELLIDO]'), foot: runningFoot(`Plantilla de ${AUTHOR}`) }) };
}

(async () => {
  for (const d of [cv(), guia(), motivos(), emails(), cartas()]) {
    fs.writeFileSync(path.join(out, d.file + '.docx'), await Packer.toBuffer(d.doc));
    console.log('wrote', d.file + '.docx');
  }
})();
