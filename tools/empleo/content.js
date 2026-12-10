// All text of "Trabajo fuera de la clínica" (the guide pages and its three templates),
// in Spanish and American English. Edit here, then run `sh tools/empleo/build.sh`.
// Links were checked on Dec 10 2026. Search terms come from real postings seen on
// Computrabajo, OCC, Laborum, ZonaJobs, InfoJobs, elempleo and Magneto in 2026.

const L = (label, url, note) => ({ label, url, note });

module.exports = {
  es: {
    lang: 'es-MX', dir: 'es', file: 'trabajo-fuera-de-la-clinica.html', other: 'jobs-beyond-the-clinic.html',
    otherLabel: 'Read in English →', otherLang: 'en',
    title: 'Trabajo fuera de la clínica',
    nav: { home: 'Inicio', becas: 'Becas y posgrados', kit: 'Plantillas', jobs: 'Trabajo' },
    skip: 'Ir al contenido',
    lead: 'Cómo encontrar trabajo de veterinaria que no es dar consulta: industria, inocuidad, gobierno, investigación, contenido y telemedicina, en línea o presencial. Aquí no hay vacantes; hay qué escribir en el buscador y dónde buscar en México, Chile, Perú, Colombia, España y Argentina.',
    tools: ['Toca una carpeta para abrirla', 'Abrir todo', 'Cerrar todo'],
    footer: 'Recursos gratuitos en español e inglés.',

    terms: {
      id: 'palabras', t: 'Qué escribir en el buscador', m: 'por área',
      intro: 'Si buscas solo "veterinario" te salen clínicas. Busca por el nombre del puesto. Estos nombres salen de vacantes reales publicadas en 2026; abajo de cada grupo van los que se usan en inglés.',
      enLabel: 'En inglés',
      groups: [
        { t: 'Industria farmacéutica y salud animal', d: 'Laboratorios que venden medicamentos, vacunas y alimento.',
          es: ['asesor técnico veterinario', 'representante técnico comercial', 'visitador médico veterinario', 'gerente de producto veterinario', 'asuntos regulatorios', 'farmacovigilancia'],
          en: ['technical services veterinarian', 'professional services veterinarian', 'product manager animal health', 'regulatory affairs', 'pharmacovigilance'] },
        { t: 'Nutrición y producción animal', d: 'Empresas de alimento, aditivos, genética y granjas grandes.',
          es: ['especialista técnico comercial', 'gerente de territorio nutrición animal', 'asesor técnico avícola', 'asesor técnico porcino', 'auditor de procesos MVZ'],
          en: ['technical service manager', 'animal nutrition technical manager'] },
        { t: 'Inocuidad y calidad de alimentos', d: 'Plantas de carne, lácteos y empacadoras.',
          es: ['MVZ TIF (México)', 'inocuidad alimentaria', 'aseguramiento de calidad', 'inspector sanitario', 'supervisor de bienestar animal'],
          en: ['food safety', 'quality assurance', 'animal welfare auditor'] },
        { t: 'Gobierno y salud pública', d: 'Sanidad animal, vigilancia y control de alimentos.',
          es: ['veterinario oficial (España)', 'sanidad animal', 'vigilancia epidemiológica', 'zoonosis', 'analista + el nombre de la autoridad sanitaria de tu país'],
          en: ['veterinary epidemiologist', 'animal health officer', 'One Health'] },
        { t: 'Investigación', d: 'Universidades, centros de investigación y estudios clínicos.',
          es: ['médico veterinario de bioterio', 'animalario', 'comité de ética animal (CICUAL, CICUA)', 'monitor de ensayos clínicos', 'asistente de investigación'],
          en: ['laboratory animal veterinarian', 'clinical research associate', 'research associate'] },
        { t: 'Contenido y educación', d: 'Escribir, enseñar y capacitar.',
          es: ['creador de contenido veterinaria', 'contenidos académicos veterinaria', 'redactor científico', 'capacitador técnico', 'relator (Chile)'],
          en: ['veterinary writer', 'medical writer', 'veterinary content writer'] },
        { t: 'Telemedicina', d: 'Orientación por chat, llamada o video.',
          es: ['veterinario virtual', 'veterinario online', 'videoconsulta veterinaria', 'videollamada', 'teleorientación veterinaria'],
          en: ['telehealth veterinarian', 'telemedicine veterinarian', 'remote veterinarian'] },
      ],
    },

    how: {
      id: 'como', t: 'Cómo buscar mejor', m: 'búsquedas listas',
      tips: [
        { t: 'Cambia la palabra de tu carrera según el país', p: 'En México y Colombia las vacantes dicen MVZ o médico veterinario zootecnista. En Chile, Perú y Argentina, médico veterinario. En España, veterinario o veterinaria.' },
        { t: 'Para trabajo en línea, usa la palabra local', p: 'Home office en México, remoto en casi toda Latinoamérica, teletrabajo en España y Argentina, remote en inglés. Además, usa el filtro de modalidad del portal: Computrabajo, elempleo y Bumeran lo tienen.' },
        { t: 'Lee bien qué significa "remoto"', p: 'Muchas vacantes remotas en inglés dicen "US only" o "EU only": solo contratan a quien vive ahí. Busca "LATAM", "Latin America" o tu país en la descripción antes de aplicar.' },
        { t: 'Guarda la búsqueda y activa alertas', p: 'Mejor varias alertas precisas, una por puesto, que una general. Así te llega lo nuevo sin revisar todos los días.' },
      ],
      boolHead: 'Búsquedas para copiar en LinkedIn',
      boolNote: 'LinkedIn acepta comillas para frases exactas y AND, OR y NOT en mayúsculas. En Computrabajo, OCC, InfoJobs y Bumeran escribe un puesto a la vez y usa los filtros.',
      bool: [
        '("asesor técnico" OR "representante técnico") AND (veterinario OR MVZ) NOT clínica',
        '("asuntos regulatorios" OR farmacovigilancia) AND veterinario',
        '("inocuidad" OR "aseguramiento de calidad") AND ("médico veterinario" OR MVZ)',
        '("veterinario virtual" OR teleorientación OR videoconsulta) AND veterinario',
        '("technical services" OR "professional services") AND veterinarian AND (LATAM OR "Latin America")',
      ],
    },

    countries: {
      id: 'paises', t: 'Dónde buscar, por país', m: '6 países',
      intro: 'En cada país hay portales privados, un portal de empleo público y la autoridad sanitaria, que contrata veterinarios para sanidad e inocuidad. LinkedIn e Indeed sirven en todos.',
      heads: ['Portales de empleo', 'Empleo público', 'Autoridad sanitaria'],
      list: [
        { name: 'México', groups: [
          [L('OCC Mundial', 'https://www.occ.com.mx/', 'tiene categoría de veterinaria y agricultura'), L('Computrabajo', 'https://mx.computrabajo.com/'), L('Indeed', 'https://mx.indeed.com/')],
          [L('Trabajaen', 'https://www.trabajaen.gob.mx/', 'plazas del gobierno federal; las convocatorias también salen en el DOF'), L('Portal del Empleo', 'https://www.empleo.gob.mx/', 'del Servicio Nacional de Empleo')],
          [L('SENASICA', 'https://www.gob.mx/senasica', 'sus plazas se publican en Trabajaen'), { label: 'Plantas TIF', note: 'contratan MVZ para inspección; busca "MVZ TIF"' }],
        ] },
        { name: 'Chile', groups: [
          [L('Laborum', 'https://www.laborum.cl/empleos-area-salud-medicina-y-farmacia-subarea-veterinaria.html', 'tiene subárea de veterinaria'), L('Trabajando.com', 'https://www.trabajando.cl/trabajo-veterinario'), L('Chiletrabajos', 'https://www.chiletrabajos.cl/'), L('Computrabajo', 'https://cl.computrabajo.com/')],
          [L('Empleos Públicos', 'https://www.empleospublicos.cl/', 'concursos del Estado'), L('Bolsa Nacional de Empleo', 'https://www.bne.cl/', 'tiene portal agro')],
          [L('SAG', 'https://www.sag.gob.cl/ambitos-de-accion/medicos-veterinarios', 'publica llamados a médicos veterinarios')],
        ] },
        { name: 'Perú', groups: [
          [L('Computrabajo', 'https://pe.computrabajo.com/'), L('Bumeran', 'https://www.bumeran.com.pe/')],
          [L('Talento Perú', 'https://www.servir.gob.pe/talento-peru/', 'portal único de empleos y prácticas del Estado')],
          [L('SENASA', 'https://www.senasa.gob.pe/senasa/cas-2026-en-proceso/', 'publica convocatorias CAS para veterinarios')],
        ] },
        { name: 'Colombia', groups: [
          [L('elempleo', 'https://www.elempleo.com/co/ofertas-empleo/trabajo-veterinario-modalidad-remoto', 'filtro de modalidad remota'), L('Computrabajo', 'https://co.computrabajo.com/'), L('Magneto', 'https://www.magneto365.com/co/empleos'), L('Indeed', 'https://co.indeed.com/')],
          [L('Servicio Público de Empleo', 'https://www.serviciodeempleo.gov.co/'), L('CNSC', 'https://www.cnsc.gov.co/', 'concursos de carrera en el Estado')],
          [L('ICA', 'https://www.ica.gov.co/', 'convocatorias de empleo y prácticas en Talento Humano')],
        ] },
        { name: 'España', groups: [
          [L('InfoJobs', 'https://www.infojobs.net/ofertas-trabajo/veterinario'), L('Indeed', 'https://es.indeed.com/')],
          [L('Punto de Acceso General', 'https://administracion.gob.es/pag_Home/empleoPublico.html', 'buscador de empleo público y oposiciones')],
          [{ label: 'Veterinario oficial', note: 'las comunidades autónomas convocan oposiciones y bolsas; búscalas en el mismo buscador' }],
        ] },
        { name: 'Argentina', groups: [
          [L('Bumeran', 'https://www.bumeran.com.ar/'), L('ZonaJobs', 'https://www.zonajobs.com.ar/'), L('Computrabajo', 'https://ar.computrabajo.com/')],
          [L('Portal Empleo', 'https://portalempleo.gob.ar/', 'de la Secretaría de Trabajo')],
          [L('SENASA', 'https://www.argentina.gob.ar/senasa/recursos-humanos', 'puedes dejar tu CV; los llamados suelen ser de marzo a septiembre')],
        ] },
      ],
    },

    companies: {
      id: 'empresas', t: 'Empresas de salud animal', m: 'páginas de empleo',
      intro: 'Las grandes publican todo en su propia página, y muchas veces ahí sale antes que en los portales. Entra y filtra por tu país.',
      list: [
        L('Zoetis', 'https://www.zoetis.com/join-us/careers-at-zoetis'),
        L('Elanco', 'https://www.elanco.com/en-us/careers/joining-the-team/search-jobs'),
        L('Boehringer Ingelheim', 'https://www.boehringer-ingelheim.com/careers'),
        L('MSD Salud Animal', 'https://jobs.msd.com/gb/en/latam-overview'),
        L('Virbac', 'https://corporate.virbac.com/home/career.html'),
        L('Ceva', 'https://www.ceva.com/en/Careers/'),
        L('Dechra', 'https://careers.dechra.com/'),
      ],
      note: 'Busca también laboratorios y empresas de alimento de tu país en LinkedIn y síguelas: así te salen sus vacantes.',
    },

    orgs: {
      id: 'organismos', t: 'Organismos internacionales', m: 'OPS, FAO, OMSA, IICA',
      intro: 'Contratan veterinarios para sanidad animal, inocuidad y salud pública. Muchas plazas son consultorías por proyecto y casi todas piden inglés.',
      list: [
        L('OPS', 'https://www.paho.org/es/carreras-ops', 'Organización Panamericana de la Salud'),
        L('FAO', 'https://www.fao.org/employment/how-to-apply/en/', 'también tiene página para las Américas'),
        L('OMSA', 'https://www.woah.org/es/carrera/', 'Organización Mundial de Sanidad Animal; puestos y consultorías'),
        L('IICA', 'https://iica.int/en/job-opportunities', 'Instituto Interamericano de Cooperación para la Agricultura'),
      ],
    },

    tele: {
      id: 'telemedicina', t: 'Telemedicina y trabajo en línea', m: 'en español e inglés',
      intro: 'En español todavía hay pocas plataformas de telemedicina, y cada una pide algo distinto. Antes de aplicar, pregunta qué título o licencia aceptan y de qué país.',
      es: [
        L('JustAnswer Veterinaria', 'https://www.justanswer.es/veterinaria/', 'respondes preguntas de dueños en español; verifican tu título y haces un examen'),
        L('Barkibu', 'https://barkibu.factorial.com/', 'España; empresa de seguros de salud para mascotas que trabaja 100% en remoto'),
        L('1DOC3', 'https://www.1doc3.com/', 'Colombia; incluye veterinaria en sus planes de consulta en línea'),
      ],
      esNote: 'Las tiendas y cadenas de mascotas también contratan: en 2026 salieron vacantes de "veterinario virtual" en Chile y de atención por videollamada en Argentina. Usa las palabras de telemedicina de la primera carpeta.',
      enHead: 'En inglés',
      en: [
        L('FirstVet', 'https://firstvet.com/uk/for-veterinarians', 'Reino Unido, países nórdicos y Estados Unidos'),
        L('Vetster', 'https://vetster.com/en/blog/for-vets/growing-your-virtual-practice-with-multiple-licenses', 'por ahora solo con licencia de Canadá, Reino Unido o Estados Unidos'),
      ],
      freeHead: 'Proyectos por tu cuenta',
      free: [L('Workana', 'https://www.workana.com/', 'hay proyectos de redacción sobre veterinaria en español')],
    },

    scams: {
      id: 'estafas', t: 'Cómo detectar ofertas falsas', m: 'antes de enviar tus datos',
      intro: 'Nunca pagues para conseguir un trabajo. Desconfía si pasa alguna de estas cosas:',
      signs: [
        'Te piden dinero por capacitación, materiales, seguro o una "comisión".',
        'Te ofrecen el puesto sin entrevista, solo con tu CV.',
        'Te llega una oferta que no pediste.',
        'Te piden tu identificación o tu cuenta bancaria antes de una entrevista.',
        'El sueldo es muy alto para un trabajo remoto que no pide experiencia.',
        'Te escriben desde un correo gratuito y no del dominio de la empresa.',
        'Buscas la empresa en internet y casi no aparece.',
      ],
      checkHead: 'Para revisar',
      check: [
        L('INCIBE', 'https://www.incibe.es/ciudadania/falsas-ofertas-empleo', 'señales de ofertas falsas'),
        L('OPS', 'https://www.paho.org/es/carreras-ops/cuidado-con-ofertas-trabajo-fraudulentas', 'no cobra en ninguna etapa de selección'),
        L('FTC', 'https://consumidor.ftc.gov/system/files/consumer_ftc_gov/pdf/982A-PIO-Jobs-TearSheet-2022-ES-508.pdf', 'hoja sobre estafas de empleo, en español'),
      ],
      tip: 'Antes de dar tus datos, busca el nombre de la empresa con las palabras "estafa" o "queja".',
    },

    kitDrawer: {
      id: 'plantillas', t: 'Plantillas para tu búsqueda', m: 'ES · EN',
      dl: ['Descargar en español', 'Download in English'], how: 'Cómo usarla', preview: 'Vista previa',
    },

    // ----- templates ---------------------------------------------------------------
    kit: {
      name: 'TRABAJO FUERA DE LA CLÍNICA', tplOf: (n, t) => `PLANTILLA (${n}) DE ${t}`, deleteNote: 'BORRA ESTA PÁGINA ANTES DE USAR TU DOCUMENTO',
      instructions: 'Instrucciones', credit: 'Plantilla de Stephanie Zavala. Úsala y adáptala para cada vacante.',
      by: 'Plantilla de Stephanie Zavala', descr: 'Plantilla de Stephanie Zavala · Trabajo fuera de la clínica',
    },

    cv: {
      file: 'cv-industria', title: 'CV para trabajo fuera de la clínica', label: 'Plantilla editable',
      card: 'Un CV para industria, gobierno, investigación o telemedicina. Va primero lo que lograste y lo que sabes hacer, no la lista de cirugías. Incluye una tabla para contar tu experiencia clínica como habilidades que buscan las empresas.',
      howTo: ['Ábrela en Word, Google Docs o Pages.', 'Cambia lo que está entre corchetes y borra la primera página de instrucciones.', 'Adapta el perfil y las habilidades a cada vacante y guárdala como PDF.'],
      lead: 'Quien revisa CVs para un puesto fuera de la clínica los lee rápido y busca dos cosas: que sepas hacer lo que pide la vacante y que tengas resultados. Tu experiencia clínica sirve, solo hay que contarla con las palabras de la empresa.',
      lists: [
        { t: 'Forma', items: [
          'Una página si tienes menos de cinco años de experiencia; dos como máximo.',
          'Lo más reciente primero.',
          'Usa las mismas palabras que la vacante: muchas empresas filtran CVs con un programa que busca esas palabras.',
          'Guárdalo en PDF con tu nombre: Apellido_Nombre_CV.pdf.',
        ] },
        { t: 'Qué incluir', items: [
          'Un perfil de tres líneas con el puesto que buscas.',
          'Logros con números: cuántos clientes, casos, muestras, personas o ventas.',
          'Programas que manejas: Excel, Power BI, R, sistemas de gestión, lo que aplique.',
          'Idiomas con nivel real y certificado, si lo tienes.',
          'Tu cédula o colegiatura si el puesto la pide, y tu perfil de LinkedIn.',
        ] },
      ],
      clinicHead: 'Cómo contar lo que hiciste en clínica', shows: 'Muestra',
      clinic: [
        ['Expliqué tratamientos y presupuestos a [N] clientes al mes', 'Hablar con los dueños', 'comunicación y venta consultiva'],
        ['Controlé el inventario de [N] productos de [clínica]', 'Llevar la farmacia', 'manejo de producto'],
        ['Reporté [N] reacciones adversas a [laboratorio o autoridad]', 'Avisar de un efecto raro de un medicamento', 'farmacovigilancia'],
        ['Capacité a [N] personas en [tema]', 'Enseñar a auxiliares o estudiantes', 'capacitación técnica'],
        ['Atendí [N] consultas por chat o video', 'Resolver dudas por WhatsApp', 'telemedicina'],
        ['Apliqué [norma o protocolo] en [granja o planta]', 'Seguir protocolos de bioseguridad', 'calidad e inocuidad'],
      ],
      runHead: 'CURRICULUM VITAE', foot: '[Nombre Apellido] · CV',
      name: '[Nombre Apellido]', role: 'Médica Veterinaria Zootecnista · [Puesto que buscas]',
      contact: ['[correo@dominio.com]', '[+52 000 000 0000]', '[Ciudad, País]', '[linkedin.com/in/tu-nombre]'],
      sections: {
        profile: ['Perfil', '[Médica veterinaria con [N] años de experiencia en [área]. Busco un puesto de [puesto] en [industria o sector], donde pueda aplicar [dos habilidades que pida la vacante].]'],
        work: ['Experiencia', [
          ['[20XX] – hoy', '[Puesto]', '[Empresa o clínica], [Ciudad]', ['[Logro con número: qué hiciste y qué resultado tuvo.]', '[Otro logro con número.]', '[Una responsabilidad que se parezca a la vacante.]']],
          ['[20XX] – [20XX]', '[Puesto]', '[Empresa o clínica], [Ciudad]', ['[Logro con número.]', '[Logro con número.]']],
        ]],
        education: ['Formación', [
          ['[20XX]', 'Médica Veterinaria Zootecnista', '[Universidad], [País]', ['Cédula profesional: [número], si aplica.']],
          ['[20XX]', '[Diplomado, curso o certificación]', '[Institución], [N] horas', []],
        ]],
        skills: ['Habilidades', [['Técnicas', '[farmacología, inocuidad, bienestar animal, normatividad]'], ['Programas', '[Excel avanzado, Power BI, CRM, SAP]'], ['Idiomas', 'Español, nativo · Inglés, [B2] ([certificado], [año])']]],
      },
      refs: 'Referencias disponibles a solicitud.',
    },

    linkedin: {
      file: 'checklist-linkedin', title: 'Tu perfil de LinkedIn', label: 'PDF para imprimir',
      card: 'Una lista para revisar tu perfil, punto por punto, para que aparezcas cuando un reclutador busque lo que tú haces.',
      howTo: ['Imprímela o ábrela junto a tu perfil.', 'Palomea cada punto que ya tienes.', 'Revísala de nuevo cada vez que cambies de puesto objetivo.'],
      top: ['Trabajo fuera de la clínica · Plantilla (02) de 03', 'Palomea lo que ya tienes'],
      lead: 'Los reclutadores buscan perfiles con las mismas palabras que usan en sus vacantes. Si tu perfil solo dice "MVZ", no te encuentran para un puesto de asesor técnico o de calidad.',
      meta: ['Puesto que buscas', 'Fecha de revisión'], foot: 'Plantilla de Stephanie Zavala · Trabajo fuera de la clínica',
      lists: [
        { t: 'Lo básico', items: ['Foto donde se vea bien tu cara.', 'Titular con el puesto que buscas y tu área, no solo tu carrera.', 'Ciudad y país reales, para que te encuentren en búsquedas locales.', 'URL personalizada con tu nombre.'] },
        { t: 'Acerca de', items: ['Tres a cinco líneas: qué sabes hacer y en qué quieres trabajar.', 'Un logro con número.', 'Las palabras que se repiten en las vacantes que te interesan.'] },
        { t: 'Experiencia', items: ['Cada puesto con dos o tres logros con números.', 'Prácticas, servicio social y tesis también cuentan.', 'Proyectos fuera de la clínica: capacitaciones, campañas, contenido.'] },
        { t: 'Aptitudes', items: ['Agrega las aptitudes que piden las vacantes.', 'Pon arriba las tres que más te importan.', 'Pide recomendaciones a jefes o colegas que te conozcan.'] },
        { t: 'Para que te contacten', items: ['Activa "Open to work" con los puestos, la modalidad y los países que te interesan.', 'Si tienes trabajo, elige que solo lo vean los reclutadores.', 'Sigue a las empresas donde quieres trabajar y activa alertas de empleo.'] },
        { t: 'Idioma', items: ['Si buscas en otros países, crea tu perfil también en inglés.', 'Escribe tus idiomas con el nivel real.'] },
      ],
      note: ['Tus datos', 'No pongas tu dirección ni tu teléfono en el perfil público. El correo basta, y los reclutadores pueden escribirte por mensaje.'],
    },

    tracker: {
      file: 'registro-postulaciones', title: 'Registro de postulaciones', label: 'Hoja de cálculo',
      card: 'Una hoja para anotar a dónde aplicaste, en qué va cada proceso y cuándo hacer seguimiento.',
      howTo: ['Ábrela en Excel, Google Sheets o Numbers.', 'Borra la fila de ejemplo y agrega una fila por vacante.', 'La fecha de seguimiento se calcula sola: una semana después de aplicar.'],
      sheet: 'Postulaciones', sheetHelp: 'Instrucciones',
      cols: ['Fecha en que aplicaste', 'Empresa', 'Puesto', 'País', 'Modalidad', 'Dónde la viste (enlace)', 'Contacto', 'Estado', 'Seguimiento', 'Notas'],
      status: ['Por aplicar', 'Aplicado', 'Entrevista', 'Prueba técnica', 'Oferta', 'No seleccionado', 'Sin respuesta'],
      modes: ['Presencial', 'Remoto', 'Híbrido'],
      example: ['Representante técnico comercial', 'México', 'Híbrido', 'https://www.linkedin.com/jobs/', '[Nombre de quien recluta]', 'Aplicado', 'Fila de ejemplo: bórrala.'],
      exampleCompany: '[Empresa de ejemplo]',
      help: [
        'Registro de postulaciones',
        'Plantilla de Stephanie Zavala · Trabajo fuera de la clínica',
        '',
        'Cómo usarla',
        '1. Ve a la hoja "Postulaciones". Llena una fila por cada vacante a la que apliques.',
        '2. Escribe la fecha en que aplicaste en la primera columna. La columna Seguimiento suma siete días sola.',
        '3. Elige el Estado y la Modalidad de la lista que aparece en la celda.',
        '4. La primera fila, en gris, es un ejemplo. Bórrala cuando empieces.',
        '',
        'Sugerencias',
        '- Si en la fecha de seguimiento no te han contestado, escribe un mensaje corto a quien recluta.',
        '- Guarda el enlace de cada vacante: muchas se borran cuando cierran.',
        '- Puedes borrar esta hoja de instrucciones.',
      ],
    },
  },

  en: {
    lang: 'en-US', dir: 'en', file: 'jobs-beyond-the-clinic.html', other: 'trabajo-fuera-de-la-clinica.html',
    otherLabel: 'Leer en español →', otherLang: 'es',
    title: 'Jobs beyond the clinic',
    nav: { home: 'Home', becas: 'Grad school and scholarships', kit: 'Templates', jobs: 'Jobs' },
    skip: 'Skip to content',
    lead: 'How to find veterinary work that is not seeing patients: industry, food safety, government, research, content, and telehealth, online or on site. There are no job listings here; there is what to type in the search bar and where to look in Mexico, Chile, Peru, Colombia, Spain, and Argentina.',
    tools: ['Tap a folder to open it', 'Open all', 'Close all'],
    footer: 'Free resources in Spanish and English.',

    terms: {
      id: 'search-terms', t: 'What to type in the search bar', m: 'by area',
      intro: 'If you only search "veterinarian," you get clinics. Search by job title instead. These titles come from real postings published in 2026. Most job boards in these countries are in Spanish, so the Spanish titles come first; the English ones are below each group.',
      enLabel: 'In English',
      groups: [
        { t: 'Pharma and animal health industry', d: 'Companies that sell drugs, vaccines, and feed.',
          es: ['asesor técnico veterinario', 'representante técnico comercial', 'visitador médico veterinario', 'gerente de producto veterinario', 'asuntos regulatorios', 'farmacovigilancia'],
          en: ['technical services veterinarian', 'professional services veterinarian', 'product manager animal health', 'regulatory affairs', 'pharmacovigilance'] },
        { t: 'Nutrition and animal production', d: 'Feed, additive, and genetics companies, and large farms.',
          es: ['especialista técnico comercial', 'gerente de territorio nutrición animal', 'asesor técnico avícola', 'asesor técnico porcino', 'auditor de procesos MVZ'],
          en: ['technical service manager', 'animal nutrition technical manager'] },
        { t: 'Food safety and quality', d: 'Meat, dairy, and packing plants.',
          es: ['MVZ TIF (Mexico)', 'inocuidad alimentaria', 'aseguramiento de calidad', 'inspector sanitario', 'supervisor de bienestar animal'],
          en: ['food safety', 'quality assurance', 'animal welfare auditor'] },
        { t: 'Government and public health', d: 'Animal health, surveillance, and food control.',
          es: ['veterinario oficial (Spain)', 'sanidad animal', 'vigilancia epidemiológica', 'zoonosis', 'analista + the name of your country’s animal health agency'],
          en: ['veterinary epidemiologist', 'animal health officer', 'One Health'] },
        { t: 'Research', d: 'Universities, research centers, and clinical trials.',
          es: ['médico veterinario de bioterio', 'animalario', 'comité de ética animal (CICUAL, CICUA)', 'monitor de ensayos clínicos', 'asistente de investigación'],
          en: ['laboratory animal veterinarian', 'clinical research associate', 'research associate'] },
        { t: 'Content and education', d: 'Writing, teaching, and training.',
          es: ['creador de contenido veterinaria', 'contenidos académicos veterinaria', 'redactor científico', 'capacitador técnico', 'relator (Chile)'],
          en: ['veterinary writer', 'medical writer', 'veterinary content writer'] },
        { t: 'Telehealth', d: 'Advice by chat, phone, or video.',
          es: ['veterinario virtual', 'veterinario online', 'videoconsulta veterinaria', 'videollamada', 'teleorientación veterinaria'],
          en: ['telehealth veterinarian', 'telemedicine veterinarian', 'remote veterinarian'] },
      ],
    },

    how: {
      id: 'how-to-search', t: 'How to search better', m: 'ready-made searches',
      tips: [
        { t: 'Use the local word for your degree', p: 'In Mexico and Colombia, postings say MVZ or médico veterinario zootecnista. In Chile, Peru, and Argentina, médico veterinario. In Spain, veterinario or veterinaria.' },
        { t: 'For online work, use the local word', p: 'Home office in Mexico, remoto in most of Latin America, teletrabajo in Spain and Argentina, remote in English. Also use the job board’s work-type filter: Computrabajo, elempleo, and Bumeran have one.' },
        { t: 'Check what "remote" means', p: 'Many remote postings in English say "US only" or "EU only": they only hire people who live there. Look for "LATAM," "Latin America," or your country in the description before you apply.' },
        { t: 'Save your search and turn on alerts', p: 'Several narrow alerts, one per job title, work better than one broad alert. New postings come to you without checking every day.' },
      ],
      boolHead: 'Searches to copy into LinkedIn',
      boolNote: 'LinkedIn accepts quotes for exact phrases and AND, OR, and NOT in capital letters. On Computrabajo, OCC, InfoJobs, and Bumeran, type one job title at a time and use the filters.',
      bool: [
        '("asesor técnico" OR "representante técnico") AND (veterinario OR MVZ) NOT clínica',
        '("asuntos regulatorios" OR farmacovigilancia) AND veterinario',
        '("inocuidad" OR "aseguramiento de calidad") AND ("médico veterinario" OR MVZ)',
        '("veterinario virtual" OR teleorientación OR videoconsulta) AND veterinario',
        '("technical services" OR "professional services") AND veterinarian AND (LATAM OR "Latin America")',
      ],
    },

    countries: {
      id: 'by-country', t: 'Where to look, by country', m: '6 countries',
      intro: 'Each country has private job boards, a public-sector job portal, and an animal health agency that hires veterinarians for animal health and food safety. LinkedIn and Indeed work everywhere.',
      heads: ['Job boards', 'Public sector', 'Animal health agency'],
      list: [
        { name: 'Mexico', groups: [
          [L('OCC Mundial', 'https://www.occ.com.mx/', 'has a veterinary and agriculture category'), L('Computrabajo', 'https://mx.computrabajo.com/'), L('Indeed', 'https://mx.indeed.com/')],
          [L('Trabajaen', 'https://www.trabajaen.gob.mx/', 'federal government jobs; calls are also published in the DOF'), L('Portal del Empleo', 'https://www.empleo.gob.mx/', 'from the National Employment Service')],
          [L('SENASICA', 'https://www.gob.mx/senasica', 'its jobs are posted on Trabajaen'), { label: 'TIF plants', note: 'hire MVZs for inspection; search "MVZ TIF"' }],
        ] },
        { name: 'Chile', groups: [
          [L('Laborum', 'https://www.laborum.cl/empleos-area-salud-medicina-y-farmacia-subarea-veterinaria.html', 'has a veterinary subcategory'), L('Trabajando.com', 'https://www.trabajando.cl/trabajo-veterinario'), L('Chiletrabajos', 'https://www.chiletrabajos.cl/'), L('Computrabajo', 'https://cl.computrabajo.com/')],
          [L('Empleos Públicos', 'https://www.empleospublicos.cl/', 'government job openings'), L('Bolsa Nacional de Empleo', 'https://www.bne.cl/', 'has an agriculture portal')],
          [L('SAG', 'https://www.sag.gob.cl/ambitos-de-accion/medicos-veterinarios', 'posts calls for veterinarians')],
        ] },
        { name: 'Peru', groups: [
          [L('Computrabajo', 'https://pe.computrabajo.com/'), L('Bumeran', 'https://www.bumeran.com.pe/')],
          [L('Talento Perú', 'https://www.servir.gob.pe/talento-peru/', 'the single portal for government jobs and internships')],
          [L('SENASA', 'https://www.senasa.gob.pe/senasa/cas-2026-en-proceso/', 'posts CAS contract openings for veterinarians')],
        ] },
        { name: 'Colombia', groups: [
          [L('elempleo', 'https://www.elempleo.com/co/ofertas-empleo/trabajo-veterinario-modalidad-remoto', 'has a remote filter'), L('Computrabajo', 'https://co.computrabajo.com/'), L('Magneto', 'https://www.magneto365.com/co/empleos'), L('Indeed', 'https://co.indeed.com/')],
          [L('Servicio Público de Empleo', 'https://www.serviciodeempleo.gov.co/'), L('CNSC', 'https://www.cnsc.gov.co/', 'civil service competitions')],
          [L('ICA', 'https://www.ica.gov.co/', 'job and internship calls under Talento Humano')],
        ] },
        { name: 'Spain', groups: [
          [L('InfoJobs', 'https://www.infojobs.net/ofertas-trabajo/veterinario'), L('Indeed', 'https://es.indeed.com/')],
          [L('Punto de Acceso General', 'https://administracion.gob.es/pag_Home/empleoPublico.html', 'search for public jobs and civil service exams')],
          [{ label: 'Veterinario oficial', note: 'regional governments run exams and job pools; find them in the same search' }],
        ] },
        { name: 'Argentina', groups: [
          [L('Bumeran', 'https://www.bumeran.com.ar/'), L('ZonaJobs', 'https://www.zonajobs.com.ar/'), L('Computrabajo', 'https://ar.computrabajo.com/')],
          [L('Portal Empleo', 'https://portalempleo.gob.ar/', 'from the Labor Secretariat')],
          [L('SENASA', 'https://www.argentina.gob.ar/senasa/recursos-humanos', 'you can leave your CV; calls usually run March to September')],
        ] },
      ],
    },

    companies: {
      id: 'companies', t: 'Animal health companies', m: 'career pages',
      intro: 'Large companies post everything on their own career page, often before it reaches job boards. Open it and filter by your country.',
      list: [
        L('Zoetis', 'https://www.zoetis.com/join-us/careers-at-zoetis'),
        L('Elanco', 'https://www.elanco.com/en-us/careers/joining-the-team/search-jobs'),
        L('Boehringer Ingelheim', 'https://www.boehringer-ingelheim.com/careers'),
        L('MSD Animal Health', 'https://jobs.msd.com/gb/en/latam-overview'),
        L('Virbac', 'https://corporate.virbac.com/home/career.html'),
        L('Ceva', 'https://www.ceva.com/en/Careers/'),
        L('Dechra', 'https://careers.dechra.com/'),
      ],
      note: 'Also look up the drug and feed companies in your country on LinkedIn and follow them, so their openings show up for you.',
    },

    orgs: {
      id: 'organizations', t: 'International organizations', m: 'PAHO, FAO, WOAH, IICA',
      intro: 'They hire veterinarians for animal health, food safety, and public health. Many roles are project-based consultancies, and almost all ask for English.',
      list: [
        L('PAHO', 'https://www.paho.org/en/careers-paho', 'Pan American Health Organization'),
        L('FAO', 'https://www.fao.org/employment/how-to-apply/en/', 'also has a page for the Americas'),
        L('WOAH', 'https://www.woah.org/en/career/', 'World Organisation for Animal Health; jobs and consultancies'),
        L('IICA', 'https://iica.int/en/job-opportunities', 'Inter-American Institute for Cooperation on Agriculture'),
      ],
    },

    tele: {
      id: 'telehealth', t: 'Telehealth and online work', m: 'in Spanish and English',
      intro: 'There are still few telehealth platforms in Spanish, and each one asks for something different. Before you apply, ask which degree or license they accept and from which country.',
      es: [
        L('JustAnswer Veterinaria', 'https://www.justanswer.es/veterinaria/', 'you answer pet owners’ questions in Spanish; they verify your degree and you take a test'),
        L('Barkibu', 'https://barkibu.factorial.com/', 'Spain; a pet health insurance company that works fully remote'),
        L('1DOC3', 'https://www.1doc3.com/', 'Colombia; includes veterinary care in its online consultation plans'),
      ],
      esNote: 'Pet stores and chains hire too: in 2026 there were "veterinario virtual" openings in Chile and video-call roles in Argentina. Use the telehealth terms from the first folder.',
      enHead: 'In English',
      en: [
        L('FirstVet', 'https://firstvet.com/uk/for-veterinarians', 'UK, Nordic countries, and the US'),
        L('Vetster', 'https://vetster.com/en/blog/for-vets/growing-your-virtual-practice-with-multiple-licenses', 'for now, only with a license from Canada, the UK, or the US'),
      ],
      freeHead: 'Freelance projects',
      free: [L('Workana', 'https://www.workana.com/', 'has veterinary writing projects in Spanish')],
    },

    scams: {
      id: 'scams', t: 'How to spot fake job offers', m: 'before you send your details',
      intro: 'Never pay to get a job. Be careful if any of these happen:',
      signs: [
        'They ask for money for training, materials, insurance, or a "fee."',
        'They offer you the job without an interview, based only on your CV.',
        'You get an offer you never applied for.',
        'They ask for your ID or bank account before an interview.',
        'The pay is very high for a remote job that needs no experience.',
        'They write from a free email account, not the company’s domain.',
        'You search for the company online and find almost nothing.',
      ],
      checkHead: 'Where to check',
      check: [
        L('INCIBE', 'https://www.incibe.es/ciudadania/falsas-ofertas-empleo', 'warning signs of fake offers, in Spanish'),
        L('PAHO', 'https://www.paho.org/es/carreras-ops/cuidado-con-ofertas-trabajo-fraudulentas', 'never charges at any stage of hiring'),
        L('FTC', 'https://consumer.ftc.gov/articles/job-scams', 'job scams'),
      ],
      tip: 'Before you share your details, search the company name with the words "scam" or "complaint."',
    },

    kitDrawer: {
      id: 'templates', t: 'Templates for your search', m: 'ES · EN',
      dl: ['Descargar en español', 'Download in English'], how: 'How to use it', preview: 'Preview',
    },

    kit: {
      name: 'JOBS BEYOND THE CLINIC', tplOf: (n, t) => `TEMPLATE (${n}) OF ${t}`, deleteNote: 'DELETE THIS PAGE BEFORE USING YOUR DOCUMENT',
      instructions: 'Instructions', credit: 'Template by Stephanie Zavala. Use it and adapt it for each job.',
      by: 'Template by Stephanie Zavala', descr: 'Template by Stephanie Zavala · Jobs beyond the clinic',
    },

    cv: {
      file: 'industry-cv', title: 'CV for jobs beyond the clinic', label: 'Editable template',
      card: 'A CV for industry, government, research, or telehealth. What you achieved and what you can do come first, not a list of surgeries. It includes a table to describe your clinical experience as the skills companies look for.',
      howTo: ['Open it in Word, Google Docs, or Pages.', 'Replace the text in brackets and delete the first page of instructions.', 'Adapt the profile and skills to each job and save it as a PDF.'],
      lead: 'People who screen CVs for non-clinical roles read fast and look for two things: that you can do what the job asks and that you have results. Your clinical experience counts; you just need to describe it in the company’s words.',
      lists: [
        { t: 'Format', items: [
          'One page if you have less than five years of experience; two at most.',
          'Most recent first.',
          'Use the same words as the job posting: many companies screen CVs with software that looks for those words.',
          'Save it as a PDF with your name: LastName_FirstName_CV.pdf.',
        ] },
        { t: 'What to include', items: [
          'A three-line profile with the job you are looking for.',
          'Achievements with numbers: how many clients, cases, samples, people, or sales.',
          'Software you use: Excel, Power BI, R, management systems, whatever applies.',
          'Languages with your real level and a certificate, if you have one.',
          'Your license number if the job requires it, and your LinkedIn profile.',
        ] },
      ],
      clinicHead: 'How to describe your clinical work', shows: 'Shows',
      clinic: [
        ['Explained treatments and estimates to [N] clients a month', 'Talking with owners', 'communication and consultative selling'],
        ['Managed inventory of [N] products at [clinic]', 'Running the pharmacy', 'product management'],
        ['Reported [N] adverse events to [company or agency]', 'Reporting an unusual drug reaction', 'pharmacovigilance'],
        ['Trained [N] people in [topic]', 'Teaching assistants or students', 'technical training'],
        ['Handled [N] consultations by chat or video', 'Answering questions on WhatsApp', 'telehealth'],
        ['Applied [standard or protocol] at [farm or plant]', 'Following biosecurity protocols', 'quality and food safety'],
      ],
      runHead: 'CURRICULUM VITAE', foot: '[First Last] · CV',
      name: '[First Last]', role: 'Doctor of Veterinary Medicine · [Job you are looking for]',
      contact: ['[email@domain.com]', '[+1 000 000 0000]', '[City, Country]', '[linkedin.com/in/your-name]'],
      sections: {
        profile: ['Profile', '[Veterinarian with [N] years of experience in [area]. Looking for a [job title] role in [industry or sector], where I can apply [two skills the posting asks for].]'],
        work: ['Experience', [
          ['[20XX] – present', '[Job title]', '[Company or clinic], [City]', ['[Achievement with a number: what you did and what came of it.]', '[Another achievement with a number.]', '[A responsibility similar to the job you want.]']],
          ['[20XX] – [20XX]', '[Job title]', '[Company or clinic], [City]', ['[Achievement with a number.]', '[Achievement with a number.]']],
        ]],
        education: ['Education', [
          ['[20XX]', 'Doctor of Veterinary Medicine', '[University], [Country]', ['License number: [number], if applicable.']],
          ['[20XX]', '[Diploma, course, or certification]', '[Institution], [N] hours', []],
        ]],
        skills: ['Skills', [['Technical', '[pharmacology, food safety, animal welfare, regulations]'], ['Software', '[advanced Excel, Power BI, CRM, SAP]'], ['Languages', 'Spanish, native · English, [B2] ([certificate], [year])']]],
      },
      refs: 'References available on request.',
    },

    linkedin: {
      file: 'linkedin-checklist', title: 'Your LinkedIn profile', label: 'Printable PDF',
      card: 'A checklist to review your profile point by point, so you show up when a recruiter searches for what you do.',
      howTo: ['Print it or open it next to your profile.', 'Check off each point you already have.', 'Go through it again whenever you change your target job.'],
      top: ['Jobs beyond the clinic · Template (02) of 03', 'Check off what you have'],
      lead: 'Recruiters search for profiles with the same words they use in their postings. If your profile only says "DVM," they will not find you for a technical services or quality role.',
      meta: ['Target job', 'Review date'], foot: 'Template by Stephanie Zavala · Jobs beyond the clinic',
      lists: [
        { t: 'The basics', items: ['A photo where your face is clearly visible.', 'A headline with the job you want and your field, not just your degree.', 'Your real city and country, so you show up in local searches.', 'A custom URL with your name.'] },
        { t: 'About', items: ['Three to five lines: what you can do and where you want to work.', 'One achievement with a number.', 'The words that repeat in the postings you like.'] },
        { t: 'Experience', items: ['Each role with two or three achievements with numbers.', 'Internships, social service, and your thesis count too.', 'Projects outside the clinic: trainings, campaigns, content.'] },
        { t: 'Skills', items: ['Add the skills the postings ask for.', 'Pin the three that matter most to you.', 'Ask managers or colleagues who know your work for recommendations.'] },
        { t: 'So they contact you', items: ['Turn on "Open to work" with the roles, work types, and countries you want.', 'If you have a job, choose recruiters only.', 'Follow the companies you want to work for and set job alerts.'] },
        { t: 'Language', items: ['If you are searching in other countries, add a profile in a second language.', 'List your languages at your real level.'] },
      ],
      note: ['Your information', 'Do not put your address or phone number on your public profile. Your email is enough, and recruiters can message you.'],
    },

    tracker: {
      file: 'application-tracker', title: 'Application tracker', label: 'Spreadsheet',
      card: 'A sheet to log where you applied, where each process stands, and when to follow up.',
      howTo: ['Open it in Excel, Google Sheets, or Numbers.', 'Delete the sample row and add one row per job.', 'The follow-up date fills in on its own: one week after you apply.'],
      sheet: 'Applications', sheetHelp: 'Instructions',
      cols: ['Date applied', 'Company', 'Job title', 'Country', 'Work type', 'Where you saw it (link)', 'Contact', 'Status', 'Follow up', 'Notes'],
      status: ['To apply', 'Applied', 'Interview', 'Technical test', 'Offer', 'Not selected', 'No answer'],
      modes: ['On site', 'Remote', 'Hybrid'],
      example: ['Technical services veterinarian', 'Mexico', 'Hybrid', 'https://www.linkedin.com/jobs/', '[Recruiter name]', 'Applied', 'Sample row: delete it.'],
      exampleCompany: '[Sample company]',
      help: [
        'Application tracker',
        'Template by Stephanie Zavala · Jobs beyond the clinic',
        '',
        'How to use it',
        '1. Go to the "Applications" sheet. Fill in one row for each job you apply to.',
        '2. Type the date you applied in the first column. The Follow up column adds seven days on its own.',
        '3. Pick the Status and Work type from the list in the cell.',
        '4. The first row, in gray, is a sample. Delete it when you start.',
        '',
        'Tips',
        '- If you have not heard back by the follow-up date, send a short message to the recruiter.',
        '- Save the link to each posting: many disappear when they close.',
        '- You can delete this instructions sheet.',
      ],
    },
  },
};
