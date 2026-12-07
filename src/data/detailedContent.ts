export interface ServiceSubArea {
  title: string;
  description: string;
}

export interface ServiceDetail {
  id: string;
  title: string;
  shortLabel: string;
  tagline: string;
  overview: string;
  subAreas: ServiceSubArea[];
  transversalStreams?: ServiceSubArea[];
  deliverables: string[];
  methodology: { step: string; title: string; detail: string }[];
  metrics: { value: string; label: string }[];
  faqs: { question: string; answer: string }[];
}

export interface ClientSegment {
  id: string;
  title: string;
  description: string;
}

export interface CaseStudy {
  id: string;
  sector:
    | 'Contratistas e Ingeniería'
    | 'Sector Privado'
    | 'Administración Pública'
    | 'Formación y Expansión';
  clientProfile: string;
  title: string;
  challenge: string;
  solution: string;
  impactValue: string;
  impactLabel: string;
  timeframe: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  outcome: string;
}

export const SERVICE_DETAILS: ServiceDetail[] = [
  {
    id: 'auditoria-forense',
    title: 'División de Auditoría, Aseguramiento y Auditoría Forense',
    shortLabel: 'Auditoría y Forense',
    tagline:
      'Revisión independiente, control interno e investigación técnica en la administración privada y pública.',
    overview:
      'Ejecutamos procesos de revisión independiente, control interno e investigación técnica en todas las áreas de la administración privada y pública, aportando diagnósticos claros, evidencia objetiva y recomendaciones accionables.',
    subAreas: [
      {
        title: 'Auditoría Forense (Especialidad Estratégica)',
        description:
          'Investigación profunda, técnica y documentada orientada a detectar, rastrear y cuantificar irregularidades, fraudes potenciales, desvíos de recursos, sobrefacturación, partidas o APU distorsionados, alteraciones de registros e inconsistencias entre lo reportado documentalmente y la realidad operativa o de campo. Entregamos hallazgos trazables y evidencia contable, financiera y técnico-operativa para respaldar decisiones de la alta dirección, acciones correctivas o requerimientos de control.',
      },
      {
        title: 'Auditoría Interna',
        description:
          'Evaluación periódica o permanente de procesos administrativos y contables, segregación de funciones, controles internos, gestión de riesgos, custodia de bienes e inventarios y ejecución presupuestaria para prevenir fugas y fortalecer la gobernanza.',
      },
      {
        title: 'Auditoría Externa y Aseguramiento',
        description:
          'Revisión independiente de estados financieros, registros contables, rendiciones, inventarios y expedientes contractuales para emitir informes, diagnósticos y certificaciones con rigor profesional.',
      },
    ],
    transversalStreams: [
      {
        title: 'Contable y Financiera',
        description:
          'Razonabilidad de saldos, conciliaciones, reclasificación de gastos, revisión de nómina y prestaciones sociales.',
      },
      {
        title: 'Fiscal y de Cumplimiento',
        description:
          'Diagnóstico preventivo de deberes formales y materiales (ISLR, IVA, retenciones), identificación de contingencias y evaluación de defensibilidad ante fiscalizaciones.',
      },
      {
        title: 'Costos, Presupuestos, Bienes y Contrataciones',
        description:
          'Auditoría de estructuras de costos y APU, revisión de cotizaciones y presupuestos, verificación física de activos e inventarios, y auditoría de expedientes, valoraciones y ejecución de obras, bienes, servicios y flotas.',
      },
      {
        title: 'Operativa y Administrativa',
        description:
          'Revisión de flujos de compras, almacén, rendiciones y controles de campo frente a soportes documentales.',
      },
    ],
    deliverables: [
      'Informes de Auditoría Forense con cuantificación y evidencia técnico-operativa trazable.',
      'Evaluaciones de control interno, segregación de funciones y matriz de riesgos.',
      'Dictámenes de auditoría externa sobre estados financieros, rendiciones y contratos.',
      'Verificación física de bienes, inventarios, obras y flotas frente a soportes documentales.',
      'Plan priorizado de remediación, gobernanza y cierre de brechas de control.',
    ],
    methodology: [
      {
        step: '01',
        title: 'Planeación y Alcance',
        detail:
          'Definimos objetivos, riesgos críticos y pruebas sustantivas documentales y de campo.',
      },
      {
        step: '02',
        title: 'Investigación y Verificación',
        detail:
          'Contrastamos registros contables, APU, compras y presupuestos contra la realidad operativa.',
      },
      {
        step: '03',
        title: 'Evidencia y Cuantificación',
        detail:
          'Documentamos hallazgos objetivos con soporte contable, financiero y técnico verificable.',
      },
      {
        step: '04',
        title: 'Dictamen y Blindaje',
        detail:
          'Entregamos recomendaciones accionables para respaldar a la alta dirección y fortalecer controles.',
      },
    ],
    metrics: [
      { value: '3', label: 'Frentes: Interna, Externa y Forense' },
      { value: '4', label: 'Vertientes transversales de auditoría' },
      { value: '100%', label: 'Evidencia objetiva y trazable' },
    ],
    faqs: [
      {
        question: '¿Qué diferencia a la Auditoría Forense de una auditoría financiera común?',
        answer:
          'La Auditoría Forense investiga a profundidad irregularidades, sobrefacturación, desvíos de recursos, partidas o APU distorsionados e inconsistencias entre los documentos y la realidad de campo, produciendo evidencia técnica y cuantificada para la alta dirección o requerimientos de control.',
      },
      {
        question: '¿Realizan auditorías tanto en empresas privadas como en entes públicos?',
        answer:
          'Sí. Intervenimos en toda la administración privada y pública evaluando estados financieros, control fiscal, expedientes contractuales, bienes, obras, servicios y flotas.',
      },
    ],
  },
  {
    id: 'ingenieria-costos',
    title: 'División de Ingeniería y Análisis de Costos',
    shortLabel: 'Ingeniería de Costos',
    tagline:
      'Diseccionamos milimétricamente cada componente operativo y contractual para garantizar rentabilidad.',
    overview:
      'Diseccionamos milimétricamente cada componente operativo y contractual para que cada presupuesto sea competitivo, ejecutable y rentable, integrando levantamientos técnicos en campo con estructuras presupuestarias reales y auditables.',
    subAreas: [
      {
        title: 'Análisis de Precios Unitarios (APU) y Estructuración de Partidas',
        description:
          'Elaboración, revisión, conciliación y modelado masivo de partidas para obras civiles, eléctricas, mecánicas, mantenimiento industrial, servicios y suministros.',
      },
      {
        title: 'Presupuestos de Obra, Mantenimiento y Flotas',
        description:
          'Cálculo técnico de costos directos e indirectos, rendimientos, equipos, materiales, mano de obra y costos operativos de flotas vehiculares.',
      },
      {
        title: 'Contrataciones y Licitaciones (Sector Público y Privado)',
        description:
          'Estructuración técnica y económica de ofertas, cronogramas de ejecución, evaluación de cotizaciones y acompañamiento en procesos bajo normativa de contratación pública y privada.',
      },
      {
        title: 'Traducción Técnica de Campo a Costos',
        description:
          'Levantamientos e inspecciones técnicas convertidas en estructuras presupuestarias reales y auditables.',
      },
    ],
    deliverables: [
      'Análisis de Precios Unitarios (APU) y modelado masivo de partidas.',
      'Presupuestos detallados de obra civil, eléctrica, mecánica, mantenimiento y flotas.',
      'Cronogramas de ejecución y estructuración técnico-económica de licitaciones.',
      'Evaluación técnica de cotizaciones, rendimientos y costos directos e indirectos.',
      'Informes de levantamientos en campo traducidos a estructuras presupuestarias auditables.',
    ],
    methodology: [
      {
        step: '01',
        title: 'Inspección y Levantamiento',
        detail:
          'Verificamos en campo especificaciones, rendimientos, materiales, equipos y flotas.',
      },
      {
        step: '02',
        title: 'Ingeniería de Partidas (APU)',
        detail:
          'Desglosamos costos directos, indirectos, mano de obra y parámetros técnicos exactos.',
      },
      {
        step: '03',
        title: 'Oferta y Cronograma',
        detail:
          'Estructuramos presupuestos competitivos, cronogramas y expedientes para licitación.',
      },
      {
        step: '04',
        title: 'Control de Ejecución',
        detail:
          'Auditamos valoraciones, desviaciones y conciliaciones durante toda la ejecución contractual.',
      },
    ],
    metrics: [
      { value: 'APU', label: 'Modelado masivo y conciliación de partidas' },
      { value: 'Campo', label: 'Traducción técnica directa a costos reales' },
      { value: '100%', label: 'Apego a contratación pública y privada' },
    ],
    faqs: [
      {
        question: '¿Elaboran APU para cualquier tipo de obra o servicio?',
        answer:
          'Sí. Estructuramos, revisamos y conciliamos partidas para obras civiles, eléctricas, mecánicas, mantenimiento industrial, servicios generales, suministros y costos operativos de flotas vehiculares.',
      },
      {
        question: '¿Pueden acompañarnos en procesos de licitación pública y privada?',
        answer:
          'Sí, estructuramos la oferta técnica y económica, cronogramas de ejecución y evaluación de cotizaciones bajo la normativa vigente de contratación pública y privada.',
      },
    ],
  },
  {
    id: 'blindaje-tributario',
    title: 'División Fiscal y de Blindaje Tributario',
    shortLabel: 'Blindaje Tributario',
    tagline:
      'Protegemos el patrimonio de la organización mediante planificación proactiva y apego legal.',
    overview:
      'Protegemos el patrimonio de la organización mediante planificación proactiva y estricto apego al marco legal venezolano, anticipando contingencias y fortaleciendo la defensibilidad ante cualquier fiscalización.',
    subAreas: [
      {
        title: 'Planificación y Optimización Fiscal',
        description:
          'Estrategias legales para gestionar eficientemente la carga tributaria (ISLR, IVA, retenciones y tributos parafiscales/municipales).',
      },
      {
        title: 'Cumplimiento y Regularización Tributaria',
        description:
          'Diagnóstico, puesta al día y control de deberes formales, libros fiscales y declaraciones.',
      },
      {
        title: 'Defensibilidad y Acompañamiento ante Fiscalizaciones',
        description:
          'Preparación documental, revisión de expedientes y soporte técnico frente a requerimientos de la administración tributaria.',
      },
    ],
    deliverables: [
      'Estrategia integral de planificación y optimización fiscal (ISLR, IVA y retenciones).',
      'Control y gestión de tributos parafiscales y municipales.',
      'Diagnóstico y regularización completa de deberes formales y libros fiscales.',
      'Preparación de expedientes documentales de alta defensibilidad.',
      'Acompañamiento técnico directo ante requerimientos y fiscalizaciones.',
    ],
    methodology: [
      {
        step: '01',
        title: 'Diagnóstico Tributario',
        detail:
          'Revisamos declaraciones, libros fiscales, retenciones y deberes formales y materiales.',
      },
      {
        step: '02',
        title: 'Regularización',
        detail:
          'Ponemos al día obligaciones atrasadas y corregimos inconsistencias prevenibles.',
      },
      {
        step: '03',
        title: 'Arquitectura Fiscal',
        detail:
          'Diseñamos estrategias legales para gestionar eficientemente la carga impositiva.',
      },
      {
        step: '04',
        title: 'Defensa y Acompañamiento',
        detail:
          'Blindamos expedientes y brindamos soporte técnico continuo ante la administración tributaria.',
      },
    ],
    metrics: [
      { value: 'ISLR · IVA', label: 'Retenciones, parafiscales y municipales' },
      { value: '100%', label: 'Apego al marco legal venezolano' },
      { value: '360°', label: 'Defensibilidad ante fiscalizaciones' },
    ],
    faqs: [
      {
        question: '¿Pueden regularizar deberes formales y declaraciones atrasadas?',
        answer:
          'Sí. Como parte de nuestra etapa de saneamiento y regularización tributaria, diagnosticamos brechas históricas, ponemos al día libros fiscales y declaraciones e instalamos controles preventivos.',
      },
      {
        question: '¿Acompañan a la empresa durante fiscalizaciones?',
        answer:
          'Sí, preparamos la documentación de respaldo, auditamos previamente los expedientes y brindamos acompañamiento técnico frente a requerimientos de la administración tributaria.',
      },
    ],
  },
  {
    id: 'contabilidad-certificaciones',
    title: 'División de Contabilidad Corporativa y Certificaciones',
    shortLabel: 'Contabilidad y SEPC-4',
    tagline:
      'Ordenamos la base financiera para convertir cada registro en información gerencial confiable.',
    overview:
      'Ordenamos la base financiera de la empresa para convertir los registros en información gerencial confiable, abarcando desde la reconstrucción y saneamiento contable hasta certificaciones profesionales de inventarios (SEPC-4) y tableros ejecutivos.',
    subAreas: [
      {
        title: 'Contabilidad Corporativa y Regularización',
        description:
          'Reconstrucción y saneamiento contable, reclasificación de cuentas y actualización de estados financieros.',
      },
      {
        title: 'Gestión Laboral y Nómina',
        description:
          'Estructuración de nómina, cálculo de pasivos laborales y prestaciones sociales conforme a la legislación vigente.',
      },
      {
        title: 'Certificaciones y Dossiers Contables (SEPC-4)',
        description:
          'Levantamiento, valoración y certificación de inventarios y elaboración de dossiers técnicos bajo estándares profesionales (incluyendo SEPC-4).',
      },
      {
        title: 'Análisis Financiero y Control de Gestión',
        description:
          'Evaluación de rentabilidad, flujo de caja y diseño de tableros ejecutivos para la toma de decisiones.',
      },
    ],
    deliverables: [
      'Reconstrucción, saneamiento contable y reclasificación técnica de partidas.',
      'Estados financieros actualizados y confiables para la alta dirección.',
      'Estructuración de nómina, cálculo de pasivos laborales y prestaciones sociales.',
      'Levantamiento, valoración y certificación de inventarios (incluyendo SEPC-4).',
      'Análisis de rentabilidad, flujo de caja y tableros ejecutivos de control de gestión.',
    ],
    methodology: [
      {
        step: '01',
        title: 'Saneamiento Contable',
        detail:
          'Corregimos contabilidades atrasadas, depuramos saldos y reclasificamos cuentas.',
      },
      {
        step: '02',
        title: 'Orden Laboral y Activos',
        detail:
          'Actualizamos nómina, pasivos laborales e inventarios con soporte verificable.',
      },
      {
        step: '03',
        title: 'Certificación y Dossiers',
        detail:
          'Emitimos certificaciones de inventario (SEPC-4) y dossiers técnicos profesionales.',
      },
      {
        step: '04',
        title: 'Control de Gestión',
        detail:
          'Instalamos tableros ejecutivos de flujo de caja y rentabilidad para decidir con certeza.',
      },
    ],
    metrics: [
      { value: 'SEPC-4', label: 'Certificaciones y dossiers profesionales' },
      { value: '100%', label: 'Cumplimiento en nómina y prestaciones' },
      { value: 'BI', label: 'Tableros ejecutivos de rentabilidad y caja' },
    ],
    faqs: [
      {
        question: '¿Realizan reconstrucción de contabilidades atrasadas?',
        answer:
          'Sí. Saneamos contabilidades atrasadas, reclasificamos partidas y actualizamos estados financieros, estructuras laborales y administrativas desordenadas.',
      },
      {
        question: '¿Qué incluye la certificación de inventarios SEPC-4?',
        answer:
          'Realizamos el levantamiento físico, valoración técnica y emisión del dossier y certificación profesional conforme a la normativa SEPC-4 vigente.',
      },
    ],
  },
  {
    id: 'formacion-ejecutiva',
    title: 'División de Formación Ejecutiva: Cursos, Charlas y Conferencias',
    shortLabel: 'Formación Ejecutiva',
    tagline:
      'Transferimos conocimiento práctico y criterio aplicable directamente a la realidad empresarial e institucional.',
    overview:
      'Transferimos conocimiento técnico y práctico a directivos, equipos operativos, instituciones, gremios y emprendedores mediante programas de formación diseñados para prevenir fugas, fortalecer el control interno y elevar la eficiencia de costos.',
    subAreas: [
      {
        title: 'Cursos y Talleres Técnicos Especializados',
        description:
          'Formación práctica en ingeniería de costos y elaboración de APU, auditoría interna, externa y fundamentos de auditoría forense, planificación tributaria, contabilidad aplicada y control de gestión.',
      },
      {
        title: 'Charlas Corporativas In-Company',
        description:
          'Programas diseñados a la medida para capacitar equipos administrativos, contables, de compras, ingeniería y supervisión de campo en prevención de fugas, control interno y eficiencia de costos.',
      },
      {
        title: 'Conferencias y Ponencias',
        description:
          'Participación en eventos empresariales, gremiales, institucionales y académicos sobre estrategia financiera, blindaje fiscal, control de costos y gestión de riesgos.',
      },
    ],
    deliverables: [
      'Cursos y talleres prácticos en ingeniería de costos y elaboración de APU.',
      'Formación en auditoría interna, externa y fundamentos de auditoría forense.',
      'Capacitación en planificación tributaria, contabilidad aplicada y control de gestión.',
      'Programas in-company a la medida para equipos administrativos, compras e ingeniería.',
      'Conferencias y ponencias para gremios, empresas, instituciones y eventos académicos.',
    ],
    methodology: [
      {
        step: '01',
        title: 'Detección de Brechas',
        detail:
          'Identificamos las necesidades técnicas reales de tu equipo administrativo o de campo.',
      },
      {
        step: '02',
        title: 'Diseño a la Medida',
        detail:
          'Construimos casos prácticos alineados a tu industria, normativa y procesos internos.',
      },
      {
        step: '03',
        title: 'Transferencia Práctica',
        detail:
          'Dictamos talleres dinámicos con herramientas, matrices y criterios de aplicación inmediata.',
      },
      {
        step: '04',
        title: 'Acompañamiento Post-Formación',
        detail:
          'Validamos la adopción de los nuevos estándares en el día a día de tu organización.',
      },
    ],
    metrics: [
      { value: '100%', label: 'Enfoque práctico aplicable desde el día uno' },
      { value: 'In-Company', label: 'Programas diseñados para tu equipo' },
      { value: 'Gremios', label: 'Conferencias empresariales e institucionales' },
    ],
    faqs: [
      {
        question: '¿Pueden diseñar una charla o taller in-company para nuestra empresa?',
        answer:
          'Sí. Adaptamos los contenidos a la medida de tus equipos administrativos, contables, de compras, ingeniería y supervisión de campo, en modalidad presencial o virtual.',
      },
      {
        question: '¿Participan como conferencistas en eventos gremiales o académicos?',
        answer:
          'Sí, ofrecemos conferencias y ponencias especializadas en estrategia financiera, blindaje fiscal, ingeniería de costos, APU y gestión de riesgos.',
      },
    ],
  },
];

export const ABOUT_TABS = {
  firma: {
    essenceParagraphs: [
      'Gotta Strategy es una firma de consultoría corporativa, financiera, fiscal, de auditoría y de ingeniería de costos concebida para otorgar control absoluto, rentabilidad y respaldo técnico-legal a las organizaciones.',
      'No operamos como gestores tradicionales; actuamos como el arquitecto financiero, auditor y director de operaciones de los números de nuestros clientes.',
      'Integramos bajo una misma firma dos mundos que rara vez convergen con igual rigor: el blindaje fiscal-tributario, la contabilidad corporativa y la auditoría (interna, externa y forense), junto con una división especializada en ingeniería y análisis de costos.',
    ],
    values: [
      {
        title: 'Precisión Quirúrgica en Costos',
        description:
          'Capacidad técnica para desglosar, auditar y blindar cada centavo de la operación.',
      },
      {
        title: 'Visión Fiscal Estratégica',
        description:
          'Anticipación tributaria para proteger el patrimonio y evitar sanciones.',
      },
      {
        title: 'Rigor Auditor y Forense',
        description:
          'Mirada crítica, investigativa y objetiva para detectar irregularidades y cerrar brechas de control.',
      },
      {
        title: 'Versatilidad Integral',
        description:
          'Dominio simultáneo de la alta gerencia financiera y la realidad operativa de campo en lo público y lo privado.',
      },
      {
        title: 'Enfoque en Resultados y Formación',
        description:
          'No solo resolvemos problemas; dejamos sistemas ordenados y equipos capacitados.',
      },
    ],
  },
  valueCycle: [
    {
      step: '01',
      verb: 'ASESORAMOS',
      summary:
        'Diseñamos la arquitectura financiera, tributaria, de control y de costos antes de que la organización asuma riesgos o compromisos contractuales.',
    },
    {
      step: '02',
      verb: 'ARREGLAMOS',
      summary:
        'Saneamos contabilidades atrasadas, reclasificamos partidas, regularizamos deberes formales y corregimos estructuras presupuestarias, laborales y administrativas desordenadas.',
    },
    {
      step: '03',
      verb: 'CONTROLAMOS',
      summary:
        'Blindamos la gestión mediante auditoría interna, externa y forense, evaluando procesos, registros, bienes, contratos y cumplimiento normativo.',
    },
    {
      step: '04',
      verb: 'EJECUTAMOS',
      summary:
        'Construimos Análisis de Precios Unitarios (APU), presupuestos de obra, flotas y mantenimiento, cronogramas de ejecución, certificaciones de inventario (SEPC-4) y verificaciones técnicas en oficina y en campo.',
    },
    {
      step: '05',
      verb: 'GUIAMOS',
      summary:
        'Transferimos criterio técnico y práctico a directivos, equipos operativos, instituciones y emprendedores a través de cursos, charlas y conferencias de alto impacto.',
    },
    {
      step: '06',
      verb: 'Y TAMBIÉN ASESORAMOS',
      summary:
        'Mantenemos un acompañamiento consultivo continuo junto a la alta gerencia para sostener el orden, anticipar contingencias y maximizar cada resultado.',
    },
  ],
  clientSegments: [
    {
      id: 'contratistas',
      title: 'Empresas Contratistas y de Ingeniería',
      description:
        'Blindaje en APU, presupuestos de obra y flotas, cronogramas, licitaciones y auditoría de ejecución contractual.',
    },
    {
      id: 'sector-privado',
      title: 'Compañías del Sector Privado',
      description:
        'Asesoría fiscal proactiva, saneamiento contable, control interno, auditoría forense preventiva/correctiva y tableros de gestión.',
    },
    {
      id: 'administracion-publica',
      title: 'Entes y Empresas de la Administración Pública',
      description:
        'Auditoría interna, externa y forense, control fiscal, revisión de presupuestos y contrataciones, valoraciones técnicas e infraestructura.',
    },
    {
      id: 'emprendedores',
      title: 'Emprendedores y Empresas en Expansión',
      description:
        'Diseño de estructura contable, fiscal, de costos y control interno desde el día uno para crecer sin desorden ni contingencias.',
    },
    {
      id: 'instituciones',
      title: 'Instituciones, Gremios y Equipos Corporativos',
      description:
        'Capacitación técnica y ejecutiva mediante cursos, charlas y conferencias especializadas.',
    },
  ] as ClientSegment[],
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'caso-contratistas',
    sector: 'Contratistas e Ingeniería',
    clientProfile: 'Empresas Contratistas y de Ingeniería · Obra y Flotas',
    title: 'Blindaje en APU, presupuestos de obra, mantenimiento y licitaciones',
    challenge:
      'Presupuestos de obra y costos operativos de flotas desactualizados, partidas distorsionadas y brechas entre lo levantado en campo y las ofertas licitadas.',
    solution:
      'Modelado técnico de APU, traducción de inspecciones de campo a costos reales, cronogramas de ejecución y auditoría integral de expedientes contractuales.',
    impactValue: 'APU 360°',
    impactLabel: 'Presupuestos competitivos, ejecutables y auditables',
    timeframe: 'Oficina y verificación en campo',
  },
  {
    id: 'caso-privado',
    sector: 'Sector Privado',
    clientProfile: 'Compañías del Sector Privado · Control y Forense',
    title: 'Auditoría forense, saneamiento contable y blindaje fiscal',
    challenge:
      'Contabilidades atrasadas, irregularidades en compras y almacén, inconsistencias entre registros e inventarios físicos y exposición a contingencias tributarias.',
    solution:
      'Investigación forense documentada, reconstrucción contable, certificación de inventarios SEPC-4, regularización de ISLR/IVA/retenciones y tableros de control.',
    impactValue: '100%',
    impactLabel: 'Evidencia trazable y deberes formales al día',
    timeframe: 'Saneamiento y control continuo',
  },
  {
    id: 'caso-publico',
    sector: 'Administración Pública',
    clientProfile: 'Entes y Empresas de la Administración Pública',
    title: 'Auditoría integral, control fiscal y revisión de contrataciones',
    challenge:
      'Necesidad de verificación objetiva en expedientes de obras, bienes, servicios, flotas y cumplimiento normativo bajo estándares de contratación pública.',
    solution:
      'Auditoría interna, externa y forense sobre presupuestos, APU, valoraciones técnicas, verificación física de activos y recomendaciones accionables de gobernanza.',
    impactValue: 'Rigor',
    impactLabel: 'Respaldo técnico-legal en contrataciones y bienes',
    timeframe: 'Gestión preventiva y correctiva',
  },
  {
    id: 'caso-formacion',
    sector: 'Formación y Expansión',
    clientProfile: 'Emprendedores, Gremios e Instituciones',
    title: 'Arquitectura desde el día uno y formación técnica in-company',
    challenge:
      'Equipos administrativos, de compras y supervisión de campo sin criterios homogéneos de control interno, elaboración de APU ni prevención de fugas.',
    solution:
      'Diseño de estructura contable, fiscal y de costos desde el inicio, acompañado de cursos técnicos, charlas corporativas in-company y conferencias especializadas.',
    impactValue: 'Ciclo 6x',
    impactLabel: 'Sistemas ordenados y equipos técnicos capacitados',
    timeframe: 'Acompañamiento consultivo continuo',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    quote:
      'Gotta Strategy no opera como un gestor tradicional: ordenaron toda nuestra contabilidad atrasada, certificaron nuestros inventarios bajo SEPC-4 y nos blindaron frente a fiscalizaciones con absoluto rigor técnico.',
    author: 'Dirección General',
    role: 'Empresa del Sector Privado',
    company: 'Operación Comercial e Industrial',
    outcome: 'Saneamiento contable, SEPC-4 y blindaje tributario',
  },
  {
    id: 'test-2',
    quote:
      'Su capacidad para traducir los levantamientos técnicos de campo en Análisis de Precios Unitarios reales y auditar cada partida nos permitió presentar licitaciones competitivas y proteger cada margen.',
    author: 'Gerencia de Proyectos e Ingeniería',
    role: 'Empresa Contratista',
    company: 'Obras, Mantenimiento y Flotas',
    outcome: 'Estructuración de APU y control contractual en campo',
  },
];

export const CONTACT_DETAILS = {
  caracas: 'Caracas: Bajo agenda previa.',
  sanJuan:
    'Urb. Pariapan, Sector 1, Vereda 14, Qta #10, 2da planta, Oficina Nro. 1, San Juan de los Morros.',
  schedule: [
    { day: 'Horario de Atención', hours: 'Lunes a Viernes de 8:00 a.m. a 5:00 p.m.' },
    { day: 'Caracas', hours: 'Atención presencial bajo agenda previa' },
    {
      day: 'San Juan de los Morros',
      hours: 'Urb. Pariapan, Sector 1, Vereda 14, Qta #10, 2da planta, Oficina Nro. 1',
    },
  ],
  faqs: [
    {
      question: '¿Cómo agendar una reunión con Gotta Strategy?',
      answer:
        'Puedes completar el formulario de contacto, escribirnos directamente por WhatsApp al +58 412 034 8809 o enviar tu solicitud a gottastrategy@gmail.com. Atendemos de lunes a viernes de 8:00 a.m. a 5:00 p.m., en nuestra oficina de San Juan de los Morros y en Caracas bajo agenda previa.',
    },
    {
      question: '¿Atienden tanto al sector privado como a la administración pública?',
      answer:
        'Sí. Intervenimos en empresas contratistas y de ingeniería, compañías privadas, entes y empresas de la administración pública, emprendedores en expansión, instituciones y gremios.',
    },
    {
      question: '¿Pueden realizar levantamientos técnicos y verificaciones en campo?',
      answer:
        'Sí. Nuestra División de Ingeniería de Costos y nuestra División de Auditoría realizan inspecciones en campo, verificaciones físicas de activos, inventarios, obras y flotas para contrastar la realidad operativa con los registros.',
    },
    {
      question: '¿Ofrecen certificaciones SEPC-4 y cursos in-company para equipos?',
      answer:
        'Sí. Emitimos certificaciones de inventarios y dossiers contables bajo estándares profesionales (incluyendo SEPC-4), y diseñamos cursos técnicos, charlas in-company y conferencias a la medida.',
    },
  ],
};
