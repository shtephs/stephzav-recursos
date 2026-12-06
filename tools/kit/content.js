// All text of the "Kit para aplicar" templates, in Spanish and American English.
// This file is the source: edit it here, then run `sh tools/kit/previews.sh`.
// Text in [square brackets] is a field for the reader to replace (rendered grey).

module.exports = {
  es: {
    dir: 'es',
    kit: 'KIT PARA APLICAR', tplOf: (n, t) => `PLANTILLA (${n}) DE ${t}`, deleteNote: 'BORRA ESTA PÁGINA ANTES DE USAR TU DOCUMENTO',
    instructions: 'Instrucciones', credit: 'Plantilla de Stephanie Zavala. Úsala y adáptala para tu aplicación.',
    by: 'Plantilla de Stephanie Zavala', descr: 'Plantilla de Stephanie Zavala · Kit para aplicar',

    cv: {
      file: 'cv-academico', title: 'CV académico',
      lead: 'Tu CV para un posgrado no es el mismo que usas para buscar trabajo en clínica. Aquí la idea es mostrar que puedes investigar: lo que estudiaste, con qué datos has trabajado, qué has escrito y qué sabes hacer. Tu experiencia clínica cuenta, solo hay que contarla de otra forma.',
      lists: [
        { t: 'Forma', items: [
          'Lo más reciente primero.',
          'Dos páginas para maestría y dos o tres para doctorado, si la convocatoria no pide otra cosa.',
          'En Reino Unido, Estados Unidos y Canadá no se pone foto, edad ni estado civil.',
          'Guárdalo en PDF con tu nombre: Apellido_Nombre_CV.pdf.',
        ] },
        { t: 'Qué incluir', items: [
          'Tu promedio con la escala (por ejemplo, 8.7 de 10).',
          'Tu ORCID, aunque todavía no publiques. Es gratis.',
          'Programas y técnicas que sí manejas: R, Excel, QGIS, PCR, lo que aplique.',
          'Números en vez de adjetivos: "atendí 1,200 consultas" dice más que "amplia experiencia".',
          'Idiomas con nivel y certificado, si lo tienes.',
        ] },
      ],
      clinicHead: 'Cómo contar lo que hiciste en clínica', shows: 'Muestra',
      clinic: [
        ['Registré y organicé datos de [N] pacientes en [programa]', 'Llevar expedientes', 'manejo de datos'],
        ['Identifiqué casos de [enfermedad] en [zona] y los reporté a [autoridad]', 'Notar varios casos parecidos', 'vigilancia'],
        ['Tomé y envié [N] muestras para diagnóstico de [patógeno]', 'Mandar muestras al laboratorio', 'muestreo'],
        ['Coordiné una campaña de [N] animales con [N] personas', 'Campañas de vacunación o esterilización', 'trabajo de campo'],
        ['Presenté el caso [título] en [evento, año]', 'Presentar casos', 'comunicación'],
        ['Título, asesor, método y resultado en dos líneas', 'Tesis de licenciatura', 'investigación'],
      ],
      runHead: 'CURRICULUM VITAE', foot: '[Nombre Apellido] · CV académico',
      name: '[Nombre Apellido]', role: 'Médica Veterinaria Zootecnista · [Interés principal, en pocas palabras]',
      contact: ['[correo@dominio.com]', '[+52 000 000 0000]', '[Ciudad, País]', 'ORCID [0000-0000-0000-0000]'],
      sections: {
        interest: ['Interés de investigación', 'Resumen', '[Epidemiología de enfermedades zoonóticas en sistemas de producción de pequeña escala, con énfasis en tu tema.] Dos o tres líneas, como el resumen de un artículo.'],
        education: ['Formación', [
          ['[20XX] – [20XX]', 'Médica Veterinaria Zootecnista', '[Universidad], [País]', ['Promedio: [8.7/10]', 'Tesis: “[Título de la tesis]”. Asesor(a): [Nombre]']],
          ['[20XX]', '[Diplomado o curso relevante]', '[Institución], [N] horas', []],
        ]],
        research: ['Investigación', [['[20XX] – [20XX]', '[Rol]', '[Laboratorio o proyecto], [Institución]', ['[Qué hiciste, con qué método y cuántos datos o muestras.]', '[Resultado concreto: presentación, reporte o base de datos.]']]]],
        work: ['Experiencia relevante', [['[20XX] – [20XX]', '[Puesto relevante a tu campo]', '[Institución, clínica o empresa], [Ciudad]', ['Registré y organicé datos de [N] pacientes en [programa].', 'Tomé y envié [N] muestras para diagnóstico de [patógeno].']]]],
        pubs: ['Publicaciones y presentaciones', '[Año]', '[Apellido N], [Coautores]. [Título]. ', '[Revista o congreso]', '. [DOI]'],
        awards: ['Becas y premios', '[Año]', '[Nombre], [Institución que lo otorga]'],
        skills: ['Habilidades e idiomas', [['Datos', '[R, SPSS, Excel avanzado]'], ['Laboratorio', '[PCR, ELISA, necropsia, microbiología]'], ['SIG y campo', '[QGIS, muestreo en granja]'], ['Idiomas', 'Español, nativo · Inglés, [B2] ([IELTS 6.5], [2026])']]],
      },
      refs: 'Referencias disponibles a solicitud.',
    },

    guia: {
      file: 'guia-escribir', title: 'Guía para empezar a escribir', notSent: 'PARA TI, NO SE ENVÍA',
      runHead: ['GUÍA PARA EMPEZAR A ESCRIBIR', 'CARTA DE MOTIVACIÓN'],
      intro: 'La carta de motivación es de lo más importante en una aplicación. Al comité de investigación o de trabajo le interesa saber quién eres, por qué te interesa y qué quieres lograr o hacer después. Contesta estas tres preguntas con tus palabras; cada respuesta se vuelve un párrafo de tu carta.',
      noAI: ['No uses IA para esto', 'Las cartas hechas con IA son genéricas y el comité lo nota. Lo que hace única tu carta son tus casos, tus números y tus razones.'],
      blocks: [
        ['Quién eres', 'Tu formación y lo que ya sabes hacer.', ['Qué estudiaste, dónde y cuándo.', 'Un caso, un momento o un problema de tu trabajo que te dejó una pregunta. Uno basta.', 'Dos o tres logros con números: cuántos casos, muestras, personas o meses.'], 6],
        ['Por qué te interesa', 'Por qué este programa y no cualquier otro.', ['Dos cosas concretas del programa: una línea de investigación, un profesor o grupo, un curso, un laboratorio.', 'Cómo se conecta con la pregunta que te dejó tu experiencia.'], 5],
        ['Qué quieres lograr después', 'Lo que quieres investigar y hacia dónde vas.', ['Tu pregunta de investigación en una línea. No tiene que ser definitiva, pero sí concreta.', 'Dónde te ves al terminar y cómo te ayuda este programa a llegar ahí.'], 5],
      ],
      nextHead: 'De la guía a tu carta',
      next: [
        'Lee la convocatoria completa: extensión, idioma y preguntas que pidan contestar. Si hacen preguntas concretas, respóndelas en ese orden.',
        'Abre la plantilla de carta de motivación y pasa cada respuesta a su párrafo.',
        'Una página, salvo que pidan otra cosa. Léela en voz alta, quita lo que se repita y pide a alguien que la lea antes de enviarla.',
      ],
    },

    carta: {
      file: 'carta-motivacion', title: 'Carta de motivación',
      deck: 'Es de lo más importante de tu aplicación: al comité le interesa saber quién eres, por qué te interesa y qué quieres lograr después. Antes de escribirla, llena la Guía para empezar a escribir. Las cartas hechas con IA son genéricas: no uses IA para esto.',
      stepsHead: 'Qué escribir, paso a paso',
      steps: [
        ['Lee la convocatoria completa', 'Subraya la extensión, el idioma y cualquier pregunta que pidan contestar. Si hacen preguntas concretas, respóndelas en ese orden.'],
        ['¿Por qué este programa?', 'Anota dos cosas concretas: una línea de investigación, un profesor o grupo, un curso, un laboratorio. Nada que sirva para cualquier universidad.'],
        ['¿De dónde viene tu interés?', 'Piensa en un caso, un momento o un problema de tu trabajo que te dejó una pregunta. Uno basta.'],
        ['¿Qué sabes hacer ya?', 'Dos o tres logros con números. Usa la tabla del CV para pasar tu experiencia clínica a habilidades de investigación.'],
        ['¿Qué quieres investigar?', 'Tu pregunta en una línea. No tiene que ser definitiva, pero sí concreta.'],
        ['¿Qué harás después?', 'Dónde te ves al terminar y cómo te ayuda este programa a llegar ahí.'],
        ['Ármala y recórtala', 'Una página, salvo que pidan otra cosa. Léela en voz alta, quita lo que se repita y pide a alguien que la lea antes de enviarla.'],
      ],
      sub: 'Solicitud de ingreso a [nombre del programa], [universidad].',
      meta: ['[NOMBRE APELLIDO]', '[CIUDAD], [DÍA DE MES DE AÑO]', 'INGRESO [FECHA]'],
      to: ['Comité de admisión', '[Nombre del programa], [Universidad]'], greet: 'Estimado comité:',
      paras: [
        'Me dirijo a ustedes para presentar mi solicitud a [nombre del programa] de [universidad], con ingreso en [fecha]. Me interesa en particular [línea de investigación o grupo], porque [razón concreta: un proyecto, un profesor, un laboratorio].',
        'Soy médica veterinaria zootecnista por [universidad] y tengo [N] años de experiencia en [clínica / campo]. En [clínica o proyecto], [caso o problema concreto que te dejó una pregunta]. Esa experiencia me llevó a interesarme por [tema].',
        'Durante este tiempo he [logro concreto con número] y [segundo logro con número]. También [curso, diplomado o colaboración relevante], donde aprendí [habilidad o método].',
        'En [nombre del programa] quiero investigar [tu pregunta en una línea]. Creo que el trabajo de [profesor o grupo] sobre [tema] es el lugar adecuado para hacerlo, y que mi experiencia en [área] puede aportar [qué aportas].',
        'Al terminar, quiero [meta concreta: dónde te ves y qué harás]. Agradezco su tiempo y quedo a sus órdenes para cualquier información adicional.',
      ],
      close: 'Atentamente,', sign: ['[Nombre Apellido]', 'Médica Veterinaria Zootecnista · [correo@dominio.com]'],
      runHead: ['CARTA DE MOTIVACIÓN', '[NOMBRE DEL PROGRAMA] · [UNIVERSIDAD]'], foot: '[Nombre Apellido] · Carta de motivación',
    },

    correo: {
      file: 'correo-asesor', title: 'Correo a un posible asesor',
      lead: 'Escribirle a quien podría dirigir tu tesis es normal, y muchas veces es el primer paso. Que no te contesten no dice nada de ti: la gente está ocupada. Escribe a varios grupos a la vez y manda un solo seguimiento.',
      lists: [
        { t: 'Antes de escribir', items: [
          'Lee dos o tres artículos recientes del grupo y quédate con algo concreto que puedas mencionar.',
          'Revisa la página del laboratorio. A veces dice si tienen lugares o cómo quieren que los contactes; si es así, sigue esas instrucciones.',
          'En Europa el doctorado muchas veces se publica como vacante. Búscala antes de escribir.',
          'Escribe en el idioma del grupo. Si dudas, en inglés.',
        ] },
        { t: 'El correo', items: [
          'Corto, que se lea en el celular.',
          'Un asunto claro: nivel, tema y cuándo quieres empezar.',
          'Un correo por persona, con su nombre y algo de su trabajo. Nada de copias masivas.',
          'Adjunta solo tu CV en PDF.',
          'Si no contestan en 10 a 14 días, manda un seguimiento y sigue con otros grupos.',
        ] },
      ],
      fields: ['Para', 'Asunto', 'Adjunto'], attach: '[Apellido_Nombre_CV.pdf]', to: '[profesor@universidad.edu]',
      emails: [
        { kicker: 'Primer correo', title: 'Primer correo', note: 'Para grupos en LATAM o España.',
          subject: 'Aspirante a [maestría / doctorado] – [tema] – ingreso [agosto 2027]', paras: [
            ['Estimado/a Dr./Dra. [Apellido]:'],
            ['Soy médica veterinaria zootecnista ([Universidad, País]) con [N] años de experiencia en [clínica / campo], y me interesa realizar un [posgrado] bajo su dirección.'],
            ['Leí su artículo de [año] sobre [tema], y [una frase concreta sobre lo que te interesó o la pregunta que te dejó].'],
            ['En [clínica / proyecto] [un logro concreto con número]. Me gustaría continuar esa línea estudiando [pregunta de investigación en una línea].'],
            ['¿Tiene previsto recibir estudiantes para el ingreso de [fecha]? Si es así, le agradecería una llamada breve o una orientación sobre el proceso de admisión. Planeo solicitar la beca [nombre] para financiar mis estudios.'],
            ['Adjunto mi CV. Muchas gracias por su tiempo.'],
            ['Saludos cordiales,', '[Nombre completo], MVZ', '[ORCID] · [teléfono]'],
          ] },
        { kicker: 'Seguimiento', title: 'Seguimiento', note: 'De 10 a 14 días después. Respóndelo en el mismo hilo.',
          subject: 'Re: [asunto de tu primer correo]', noAttach: true, paras: [
            ['Estimado/a Dr./Dra. [Apellido]:'],
            ['Le escribo para dar seguimiento a mi mensaje sobre un posible lugar en su grupo para [maestría / doctorado], con ingreso en [fecha]. Sé que tiene muchos pendientes, así que una respuesta breve sobre si recibirá estudiantes ya me ayudaría a organizar mis solicitudes.'],
            ['Saludos cordiales,', '[Nombre completo]'],
          ] },
      ],
      runHead: ['CORRESPONDENCIA', 'CORREO A UN POSIBLE ASESOR'], foot: 'Copia el texto en tu correo y borra lo que no uses',
    },

    cartas: {
      file: 'hoja-cartas', title: 'Cartas de recomendación',
      lead: 'Quien te recomienda escribe mejor si le das material. Ayúdale con hechos, no con adjetivos. Llena la hoja de la siguiente página y mándasela a quien te recomienda junto con tu CV.',
      stepsHead: 'Cómo pedirla',
      steps: [
        ['Pídela con cuatro a seis semanas de tiempo', 'Dile la fecha límite, el programa, cómo se envía y mándale tu CV.'],
        ['Mándale una hoja con tus logros', 'Tres a cinco cosas concretas que hiciste, con números, y qué quieres investigar.'],
        ['Recuérdale una semana antes', 'Un mensaje corto y amable. Ojo con la zona horaria del cierre.'],
      ],
      sheetTitle: 'Para tu carta de recomendación', sheetDeck: 'Gracias por apoyarme. Aquí va lo que necesitas para escribirla.',
      meta: ['DE [NOMBRE APELLIDO]', '[CORREO@DOMINIO.COM]', 'ENVIADA EL [FECHA]'],
      dataHead: 'Datos', data: [['Programa', '[Nombre del programa], [universidad]'], ['Fecha límite', '[día de mes de año], [hora y zona horaria]'], ['Cómo se envía', '[plataforma, enlace o correo]'], ['Me conoces por', '[materia, trabajo o proyecto], [años]']],
      winsHead: 'Mis logros', winsNote: 'Tres a cinco cosas concretas que hice, con números.', win: '[Qué hiciste, con un número: cuántos casos, muestras, personas o meses.]',
      qHead: 'Qué quiero investigar', q: '[Tu pregunta de investigación en una o dos líneas, y por qué te importa.]',
      runHead: ['HOJA PARA CARTA DE RECOMENDACIÓN', '[NOMBRE APELLIDO]'],
    },

    docs: {
      file: 'documentos-generales', title: 'Guía de documentos generales', top: ['Kit para aplicar · Plantilla (06) de 06', 'Imprímela y palomea lo que ya tienes'],
      lead: '<b>No aplica para todos.</b> Es una lista general: cada programa y cada beca piden cosas distintas. Marca solo lo que pide tu convocatoria y olvida el resto.',
      meta: ['Programa', 'Fecha límite'], foot: 'Plantilla de Stephanie Zavala · Kit para aplicar',
      lists: [
        { t: 'Identidad', items: ['Pasaporte vigente. Revisa cuánto tiempo de vigencia pide el país al que vas.', 'Identificación oficial (en México, INE o pasaporte).', 'Acta de nacimiento (y CURP en México).', 'Actas de tus dependientes, si viajan contigo.'] },
        { t: 'Escuela', items: ['Título de licenciatura (y cédula profesional en México).', 'Certificado de calificaciones con tu promedio.', 'Constancia de promedio, si tu certificado no lo trae.', 'Título y calificaciones de maestría, si vas a doctorado.'] },
        { t: 'Idioma', items: ['Certificado vigente (IELTS, TOEFL u otro). Revisa el puntaje que pide tu programa.', 'Revisa también cuánto tiempo aceptan tu resultado.'] },
        { t: 'Lo que escribes tú', items: ['CV académico.', 'Carta de motivación.', 'Propuesta de investigación, si la piden.', 'Lista de publicaciones, si tienes.'] },
        { t: 'Cartas', items: ['Cartas de recomendación. Cuántas, lo decide cada programa.', 'Carta de aceptación del programa o del asesor.', 'Carta de invitación, si es una estancia.'] },
        { t: 'Beca SECIHTI (México)', items: ['Tu perfil al día en rizoma.secihti.mx.', 'Cuenta bancaria mexicana a tu nombre.', 'Si ya tuviste beca antes, haber cerrado ese trámite.'] },
      ],
      note: ['Apostilla y traducciones', 'La apostilla es el sello que hace válido un documento oficial en otro país. No siempre la piden al aplicar: muchas veces basta con copias simples y te piden lo apostillado hasta que te aceptan. Lee tu convocatoria antes de pagar trámites.'],
    },
  },

  en: {
    dir: 'en',
    kit: 'APPLICATION KIT', tplOf: (n, t) => `TEMPLATE (${n}) OF ${t}`, deleteNote: 'DELETE THIS PAGE BEFORE USING YOUR DOCUMENT',
    instructions: 'Instructions', credit: 'Template by Stephanie Zavala. Use it and adapt it for your application.',
    by: 'Template by Stephanie Zavala', descr: 'Template by Stephanie Zavala · Application Kit',

    cv: {
      file: 'academic-cv', title: 'Academic CV',
      lead: 'The CV for a graduate program is not the one you use to look for a clinic job. The goal here is to show that you can do research: what you studied, what data you have worked with, what you have written, and what you know how to do. Your clinical experience counts; you just need to describe it differently.',
      lists: [
        { t: 'Format', items: [
          'Most recent first.',
          'Two pages for a master’s and two or three for a PhD, unless the call asks for something else.',
          'In the UK, the US, and Canada, leave out your photo, age, and marital status.',
          'Save it as a PDF with your name: Lastname_Firstname_CV.pdf.',
        ] },
        { t: 'What to include', items: [
          'Your GPA with its scale (for example, 8.7 out of 10).',
          'Your ORCID iD, even if you have not published yet. It is free.',
          'Software and techniques you actually use: R, Excel, QGIS, PCR, whatever applies.',
          'Numbers instead of adjectives: "saw 1,200 patients" says more than "extensive experience."',
          'Languages with level and certificate, if you have one.',
        ] },
      ],
      clinicHead: 'How to describe your clinical work', shows: 'Shows',
      clinic: [
        ['Recorded and organized data for [N] patients in [software]', 'Keeping medical records', 'data management'],
        ['Identified cases of [disease] in [area] and reported them to [authority]', 'Noticing several similar cases', 'surveillance'],
        ['Collected and shipped [N] samples for [pathogen] testing', 'Sending samples to the lab', 'sampling'],
        ['Coordinated a campaign for [N] animals with a team of [N]', 'Vaccination or spay/neuter campaigns', 'fieldwork'],
        ['Presented the case [title] at [event, year]', 'Presenting cases', 'communication'],
        ['Title, advisor, method, and result in two lines', 'Undergraduate thesis', 'research'],
      ],
      runHead: 'CURRICULUM VITAE', foot: '[First Last] · Academic CV',
      name: '[First Last]', role: 'Doctor of Veterinary Medicine · [Main interest, in a few words]',
      contact: ['[email@domain.com]', '[+1 000 000 0000]', '[City, Country]', 'ORCID [0000-0000-0000-0000]'],
      sections: {
        interest: ['Research interests', 'Summary', '[Epidemiology of zoonotic diseases in small-scale production systems, with a focus on your topic.] Two or three lines, like the abstract of a paper.'],
        education: ['Education', [
          ['[20XX] – [20XX]', 'Doctor of Veterinary Medicine (DVM)', '[University], [Country]', ['GPA: [8.7/10]', 'Thesis: “[Thesis title].” Advisor: [Name]']],
          ['[20XX]', '[Relevant certificate or course]', '[Institution], [N] hours', []],
        ]],
        research: ['Research experience', [['[20XX] – [20XX]', '[Role]', '[Lab or project], [Institution]', ['[What you did, with which method and how much data or how many samples.]', '[A concrete result: presentation, report, or dataset.]']]]],
        work: ['Relevant experience', [['[20XX] – [20XX]', '[Position relevant to your field]', '[Institution, clinic, or company], [City]', ['Recorded and organized data for [N] patients in [software].', 'Collected and shipped [N] samples for [pathogen] testing.']]]],
        pubs: ['Publications and presentations', '[Year]', '[Lastname F], [Coauthors]. [Title]. ', '[Journal or conference]', '. [DOI]'],
        awards: ['Scholarships and awards', '[Year]', '[Name], [Awarding institution]'],
        skills: ['Skills and languages', [['Data', '[R, SPSS, advanced Excel]'], ['Laboratory', '[PCR, ELISA, necropsy, microbiology]'], ['GIS and field', '[QGIS, on-farm sampling]'], ['Languages', 'Spanish, native · English, [C1] ([TOEFL iBT 100], [2026])']]],
      },
      refs: 'References available upon request.',
    },

    guia: {
      file: 'writing-guide', title: 'Writing Starter Guide', notSent: 'FOR YOU, NOT TO BE SENT',
      runHead: ['WRITING STARTER GUIDE', 'STATEMENT OF PURPOSE'],
      intro: 'The statement of purpose is one of the most important parts of an application. The admissions or hiring committee wants to know who you are, why you are interested, and what you want to achieve or do afterward. Answer these three questions in your own words; each answer becomes a paragraph of your statement.',
      noAI: ['Do not use AI for this', 'Statements written with AI are generic, and committees notice. What makes yours unique are your cases, your numbers, and your reasons.'],
      blocks: [
        ['Who you are', 'Your training and what you already know how to do.', ['What you studied, where, and when.', 'One case, moment, or problem from your work that left you with a question. One is enough.', 'Two or three achievements with numbers: how many cases, samples, people, or months.'], 6],
        ['Why you are interested', 'Why this program and not any other.', ['Two specific things about the program: a research area, a professor or group, a course, a lab.', 'How it connects to the question your experience left you with.'], 5],
        ['What you want to achieve next', 'What you want to research and where you are headed.', ['Your research question in one line. It does not have to be final, but it should be specific.', 'Where you see yourself when you finish and how this program helps you get there.'], 5],
      ],
      nextHead: 'From the guide to your statement',
      next: [
        'Read the full call: length, language, and any questions you are asked to answer. If they ask specific questions, answer them in that order.',
        'Open the statement of purpose template and move each answer into its paragraph.',
        'One page, unless they ask for something else. Read it out loud, cut anything repeated, and ask someone to read it before you send it.',
      ],
    },

    carta: {
      file: 'statement-of-purpose', title: 'Statement of Purpose',
      deck: 'It is one of the most important parts of your application: the committee wants to know who you are, why you are interested, and what you want to achieve afterward. Before you write it, fill out the Writing Starter Guide. Statements written with AI are generic: do not use AI for this.',
      stepsHead: 'What to write, step by step',
      steps: [
        ['Read the full call', 'Underline the length, the language, and any questions you are asked to answer. If they ask specific questions, answer them in that order.'],
        ['Why this program?', 'Write down two specific things: a research area, a professor or group, a course, a lab. Nothing that would work for any university.'],
        ['Where does your interest come from?', 'Think of a case, a moment, or a problem from your work that left you with a question. One is enough.'],
        ['What can you already do?', 'Two or three achievements with numbers. Use the table in the CV template to turn clinical experience into research skills.'],
        ['What do you want to research?', 'Your question in one line. It does not have to be final, but it should be specific.'],
        ['What will you do afterward?', 'Where you see yourself when you finish and how this program helps you get there.'],
        ['Put it together and trim it', 'One page, unless they ask for something else. Read it out loud, cut anything repeated, and ask someone to read it before you send it.'],
      ],
      sub: 'Application to [program name], [university].',
      meta: ['[FIRST LAST]', '[CITY], [MONTH DAY, YEAR]', 'START [TERM]'],
      to: ['Admissions Committee', '[Program name], [University]'], greet: 'Dear Members of the Admissions Committee,',
      paras: [
        'I am writing to apply to the [program name] at [university], starting in [term]. I am particularly interested in [research area or group] because [specific reason: a project, a professor, a lab].',
        'I earned my Doctor of Veterinary Medicine degree from [university] and have [N] years of experience in [clinical practice / fieldwork]. At [clinic or project], [a specific case or problem that left you with a question]. That experience led me to [topic].',
        'During this time, I have [concrete achievement with a number] and [second achievement with a number]. I also completed [relevant course, certificate, or collaboration], where I learned [skill or method].',
        'In the [program name], I want to study [your question in one line]. The work of [professor or group] on [topic] is the right place to do it, and my experience in [area] can contribute [what you bring].',
        'After I finish, I plan to [specific goal: where you see yourself and what you will do]. Thank you for your time and consideration.',
      ],
      close: 'Sincerely,', sign: ['[First Last]', 'Doctor of Veterinary Medicine · [email@domain.com]'],
      runHead: ['STATEMENT OF PURPOSE', '[PROGRAM NAME] · [UNIVERSITY]'], foot: '[First Last] · Statement of Purpose',
    },

    correo: {
      file: 'email-to-advisor', title: 'Email to a Potential Advisor',
      lead: 'Writing to someone who could supervise your thesis is normal, and it is often the first step. If they do not reply, it says nothing about you: people are busy. Write to several groups at once and send only one follow-up.',
      lists: [
        { t: 'Before you write', items: [
          'Read two or three recent papers from the group and pick one specific thing you can mention.',
          'Check the lab’s website. It sometimes says whether they have openings or how they want to be contacted; if so, follow those instructions.',
          'In Europe, PhD positions are often posted as job openings. Look for one before you write.',
          'Write in the group’s language. If in doubt, use English.',
        ] },
        { t: 'The email', items: [
          'Short enough to read on a phone.',
          'A clear subject line: degree, topic, and when you want to start.',
          'One email per person, with their name and something about their work. No mass emails.',
          'Attach only your CV as a PDF.',
          'If they do not reply in 10 to 14 days, send one follow-up and keep going with other groups.',
        ] },
      ],
      fields: ['To', 'Subject', 'Attachment'], attach: '[Lastname_Firstname_CV.pdf]', to: '[professor@university.edu]',
      emails: [
        { kicker: 'First email', title: 'First email', note: 'For any group that works in English.',
          subject: 'Prospective [MSc / PhD] student – [topic] – [term, e.g., Fall 2027]', paras: [
            ['Dear Professor [Last name],'],
            ['I am a veterinarian (DVM, [University, Country]) with [N] years of [clinical / field] experience, and I am interested in pursuing a [PhD / MSc] in your group.'],
            ['I read your [year] paper on [topic], and [one specific sentence: what you found interesting or how it connects to a question you have].'],
            ['In my work at [clinic / project], I [one concrete thing you did, with a number]. I would like to build on this by studying [your research question in one line].'],
            ['Are you planning to take new students for [term]? If so, I would be grateful for a short call or for advice on the best way to apply. I am also applying for [scholarship name], which would fund my studies.'],
            ['I have attached my CV. Thank you for your time.'],
            ['Best regards,', '[Full name], DVM', '[ORCID] · [phone]'],
          ] },
        { kicker: 'Follow-up', title: 'Follow-up', note: '10 to 14 days later. Reply in the same thread.',
          subject: 'Re: [subject of your first email]', noAttach: true, paras: [
            ['Dear Professor [Last name],'],
            ['I am following up on my message below about a possible [PhD / MSc] position in your group for [term]. I understand you are very busy, so a short reply on whether you are taking students would already help me plan my applications.'],
            ['Best regards,', '[Full name]'],
          ] },
      ],
      runHead: ['CORRESPONDENCE', 'EMAIL TO A POTENTIAL ADVISOR'], foot: 'Copy the text into your email and delete what you do not use',
    },

    cartas: {
      file: 'recommendation-letter-sheet', title: 'Letters of Recommendation',
      lead: 'People write better letters when you give them material. Help them with facts, not adjectives. Fill out the sheet on the next page and send it to your recommender along with your CV.',
      stepsHead: 'How to ask',
      steps: [
        ['Ask four to six weeks ahead', 'Tell them the deadline, the program, and how the letter is submitted, and send your CV.'],
        ['Send them a sheet with your achievements', 'Three to five specific things you did, with numbers, and what you want to research.'],
        ['Remind them one week before', 'A short, friendly message. Watch the time zone of the deadline.'],
      ],
      sheetTitle: 'For your letter of recommendation', sheetDeck: 'Thank you for supporting me. Here is what you need to write it.',
      meta: ['FROM [FIRST LAST]', '[EMAIL@DOMAIN.COM]', 'SENT ON [DATE]'],
      dataHead: 'Details', data: [['Program', '[Program name], [university]'], ['Deadline', '[Month Day, Year], [time and time zone]'], ['How to submit', '[portal, link, or email]'], ['You know me from', '[course, job, or project], [years]']],
      winsHead: 'My achievements', winsNote: 'Three to five specific things I did, with numbers.', win: '[What you did, with a number: how many cases, samples, people, or months.]',
      qHead: 'What I want to research', q: '[Your research question in one or two lines, and why it matters to you.]',
      runHead: ['SHEET FOR LETTER OF RECOMMENDATION', '[FIRST LAST]'],
    },

    docs: {
      file: 'general-documents', title: 'General Documents Guide', top: ['Application Kit · Template (06) of 06', 'Print it and check off what you have'],
      lead: '<b>It does not apply to everyone.</b> This is a general list: every program and scholarship asks for different things. Check only what your call asks for and skip the rest.',
      meta: ['Program', 'Deadline'], foot: 'Template by Stephanie Zavala · Application Kit',
      lists: [
        { t: 'Identity', items: ['Valid passport. Check how much validity the destination country requires.', 'Government-issued ID (in Mexico, INE or passport).', 'Birth certificate (and CURP in Mexico).', 'Certificates for your dependents, if they travel with you.'] },
        { t: 'School', items: ['Bachelor’s or professional degree (and cédula profesional in Mexico).', 'Official transcript with your GPA.', 'GPA certificate, if your transcript does not show it.', 'Master’s degree and transcript, if you are applying for a PhD.'] },
        { t: 'Language', items: ['Valid test score (IELTS, TOEFL, or other). Check the score your program requires.', 'Also check how long they accept your result.'] },
        { t: 'What you write', items: ['Academic CV.', 'Statement of purpose.', 'Research proposal, if required.', 'List of publications, if you have any.'] },
        { t: 'Letters', items: ['Letters of recommendation. Each program decides how many.', 'Acceptance letter from the program or advisor.', 'Invitation letter, for a research stay.'] },
        { t: 'SECIHTI scholarship (Mexico)', items: ['Your profile up to date at rizoma.secihti.mx.', 'A Mexican bank account in your name.', 'If you had a scholarship before, that file closed.'] },
      ],
      note: ['Apostille and translations', 'An apostille is the certification that makes an official document valid in another country. It is not always required when you apply: often simple copies are enough, and apostilled documents are requested only after you are accepted. Read your call before paying for any paperwork.'],
    },
  },
};
