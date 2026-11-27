export interface ServiceDetail {
  id: string;
  title: string;
  shortLabel: string;
  tagline: string;
  overview: string;
  deliverables: string[];
  methodology: { step: string; title: string; detail: string }[];
  metrics: { value: string; label: string }[];
  faqs: { question: string; answer: string }[];
}

export interface CaseStudy {
  id: string;
  sector: 'Manufactura e Industria' | 'Comercio y Retail' | 'Construcción e Ingeniería' | 'Servicios Corporativos';
  clientProfile: string;
  title: string;
  challenge: string;
  solution: string;
  impactValue: string;
  impactLabel: string;
  timeframe: string;
}

export interface TeamMember {
  id: string;
  initials: string;
  name: string;
  role: string;
  specialty: string;
  experience: string;
  bio: string;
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
    id: 'planificacion-tributaria',
    title: 'Planificación Tributaria y Fiscal',
    shortLabel: 'Tributaria y Fiscal',
    tagline: 'Estructuración legal que protege tu patrimonio y optimiza la carga impositiva.',
    overview:
      'Diseñamos estrategias fiscales preventivas ajustadas al marco tributario venezolano vigente (ISLR, IVA, IGTF, tributos municipales y contribuciones parafiscales). Nuestro objetivo es eliminar riesgos sancionatorios y maximizar el flujo de caja operativo con absoluto respaldo jurídico.',
    deliverables: [
      'Diagnóstico integral de cumplimiento y matriz de riesgos fiscales.',
      'Planificación tributaria anual y proyecciones de anticipos e ISLR.',
      'Revisión preventiva de deberes formales ante fiscalizaciones.',
      'Asesoría en estructura societaria, dividendos y precios de transferencia.',
      'Acompañamiento técnico ante requerimientos y recursos administrativos.',
    ],
    methodology: [
      {
        step: '01',
        title: 'Auditoría Diagnóstica',
        detail: 'Evaluamos declaraciones históricas, libros fiscales y contingencias latentes.',
      },
      {
        step: '02',
        title: 'Arquitectura Fiscal',
        detail: 'Modelamos escenarios tributarios óptimos bajo estricto apego a la ley.',
      },
      {
        step: '03',
        title: 'Blindaje Documental',
        detail: 'Estandarizamos soportes, expedientes y calendarios de obligaciones.',
      },
      {
        step: '04',
        title: 'Monitoreo Continuo',
        detail: 'Comité mensual de actualización normativa y ajuste de proyecciones.',
      },
    ],
    metrics: [
      { value: '100%', label: 'Cumplimiento en deberes formales' },
      { value: '-28%', label: 'Reducción promedio de contingencias' },
      { value: '24h', label: 'Tiempo de respuesta ante consultas fiscales' },
    ],
    faqs: [
      {
        question: '¿Trabajan con Contribuyentes Especiales?',
        answer:
          'Sí. Contamos con protocolos especializados para Sujetos Pasivos Especiales, incluyendo gestión quincenal de retenciones IVA/ISLR, IGTF y calendarios estrictos de declaración.',
      },
      {
        question: '¿El servicio incluye atención ante fiscalizaciones?',
        answer:
          'Sí, acompañamos técnicamente a tu equipo financiero durante todo el proceso de revisión documental, actas de reparo y sustentación técnica.',
      },
    ],
  },
  {
    id: 'contabilidad-corporativa',
    title: 'Contabilidad Corporativa',
    shortLabel: 'Contabilidad',
    tagline: 'Información financiera oportuna, transparente y lista para la toma de decisiones.',
    overview:
      'Transformamos el departamento contable en un centro de inteligencia gerencial. Estructuramos registros bajo VEN-NIF y estándares internacionales, garantizando cierres mensuales puntuales, conciliaciones exactas y reportes bimoneda claros para junta directiva.',
    deliverables: [
      'Contabilidad integral bajo normativa VEN-NIF y reportes gerenciales bimoneda.',
      'Cierres mensuales garantizados dentro de los primeros 5 días hábiles.',
      'Conciliaciones bancarias, cuentas por cobrar, pagar e inventarios.',
      'Estados financieros comparativos, flujo de caja y análisis de variaciones.',
      'Integración y depuración de sistemas ERP y procesos administrativos.',
    ],
    methodology: [
      {
        step: '01',
        title: 'Saneamiento de Saldos',
        detail: 'Depuramos cuentas históricas y homologamos el plan de cuentas corporativo.',
      },
      {
        step: '02',
        title: 'Automatización de Flujos',
        detail: 'Conectamos facturación, tesorería y nómina con controles cruzados.',
      },
      {
        step: '03',
        title: 'Cierre Mensual Puntual',
        detail: 'Entrega sistemática de balance general, resultados y flujo de efectivo.',
      },
      {
        step: '04',
        title: 'Sesión Directiva',
        detail: 'Presentación ejecutiva de KPIs financieros cada mes con socios y gerentes.',
      },
    ],
    metrics: [
      { value: '5 días', label: 'Cierre contable mensual promedio' },
      { value: '100%', label: 'Trazabilidad bimoneda auditable' },
      { value: '0', label: 'Atrasos en libros legales obligatorios' },
    ],
    faqs: [
      {
        question: '¿Pueden trabajar con nuestro ERP actual?',
        answer:
          'Sí, nos adaptamos a los principales sistemas administrativos y contables del mercado (SAP, Profit Plus, Saint, Odoo, Galac y soluciones en la nube).',
      },
      {
        question: '¿Entregan reportes financieros en divisas y bolívares?',
        answer:
          'Sí, preparamos estados financieros oficiales en moneda funcional y reportes gerenciales comparativos en divisas para lectura directiva inmediata.',
      },
    ],
  },
  {
    id: 'ingenieria-costos',
    title: 'Ingeniería y Análisis de Costos',
    shortLabel: 'Ingeniería de Costos',
    tagline: 'Precisión quirúrgica en presupuestos, estructuras de precios y márgenes.',
    overview:
      'Nuestra especialidad insignia. Diseñamos modelos analíticos de costos por unidad de negocio, línea de producto u obra civil, permitiendo fijar precios competitivos, detectar desviaciones en tiempo real y proteger la rentabilidad frente a entornos inflacionarios.',
    deliverables: [
      'Levantamiento y modelado de estructuras de costos directos e indirectos (ABC).',
      'Cálculo exacto de punto de equilibrio y márgenes por SKU o proyecto.',
      'Presupuestos maestros, análisis de precios unitarios (APU) y control de obra.',
      'Evaluación de rentabilidad por cliente, canal y línea de producción.',
      'Tableros dinámicos de alertas tempranas sobre desviaciones de costos.',
    ],
    methodology: [
      {
        step: '01',
        title: 'Mapeo Operativo',
        detail: 'Levantamos en campo cada proceso, insumo, merma y hora-hombre real.',
      },
      {
        step: '02',
        title: 'Modelado Matemático',
        detail: 'Construimos la matriz de asignación de costos fijos, variables y overheads.',
      },
      {
        step: '03',
        title: 'Estrategia de Precios',
        detail: 'Simulamos escenarios de volumen, inflación y reposición de inventario.',
      },
      {
        step: '04',
        title: 'Control de Desviaciones',
        detail: 'Seguimiento mensual de costo estándar vs. costo real ejecutado.',
      },
    ],
    metrics: [
      { value: '+18%', label: 'Mejora promedio en margen bruto' },
      { value: '99.2%', label: 'Precisión en presupuestos de obra' },
      { value: '30 días', label: 'Implementación del modelo base' },
    ],
    faqs: [
      {
        question: '¿Aplica tanto para industria como para empresas de servicios?',
        answer:
          'Sí. Adaptamos metodologías de costeo por órdenes, procesos o actividades (ABC) para manufactura, construcción, salud, logística y retail.',
      },
      {
        question: '¿Incluye cumplimiento de normativa de precios justos?',
        answer:
          'Sí, estructuramos expedientes de determinación de costos plenamente documentados y defendibles conforme a los criterios regulatorios vigentes.',
      },
    ],
  },
  {
    id: 'auditoria-control',
    title: 'Auditoría y Control',
    shortLabel: 'Auditoría y Control',
    tagline: 'Confianza absoluta en cada cifra, inventario y proceso interno.',
    overview:
      'Ejecutamos auditorías independientes, evaluaciones de control interno y revisiones forenses preventivas. Protegemos los activos de tu organización identificando brechas operativas, fugas de inventario y oportunidades de fortalecimiento gubernamental.',
    deliverables: [
      'Auditoría de estados financieros y revisión limitada de cuentas críticas.',
      'Evaluación integral de control interno (tesorería, compras, nómina e inventarios).',
      'Diseño de manuales de normas, procedimientos y segregación de funciones.',
      'Due diligence financiero y fiscal para fusiones, adquisiciones o socios.',
      'Informes ejecutivos de hallazgos con plan de remediación priorizado.',
    ],
    methodology: [
      {
        step: '01',
        title: 'Planeación y Riesgo',
        detail: 'Identificamos áreas críticas y definimos el alcance de pruebas sustantivas.',
      },
      {
        step: '02',
        title: 'Pruebas de Campo',
        detail: 'Verificación física, arqueos, muestreos estadísticos y trazabilidad.',
      },
      {
        step: '03',
        title: 'Dictamen Técnico',
        detail: 'Informe detallado con hallazgos, impacto financiero y recomendaciones.',
      },
      {
        step: '04',
        title: 'Plan de Blindaje',
        detail: 'Acompañamiento en el cierre efectivo de brechas y controles clave.',
      },
    ],
    metrics: [
      { value: '100%', label: 'Independencia y confidencialidad' },
      { value: '-65%', label: 'Disminución de mermas operativas' },
      { value: '+140', label: 'Auditorías corporativas completadas' },
    ],
    faqs: [
      {
        question: '¿Realizan auditorías sorpresa de inventarios y caja?',
        answer:
          'Sí, ejecutamos arqueos selectivos e inventarios físicos independientes para validar la integridad real de tus activos circulantes.',
      },
      {
        question: '¿Los dictámenes sirven para instituciones bancarias e inversionistas?',
        answer:
          'Sí, emitimos informes financieros auditados y visados conforme a las normas internacionales de auditoría aplicables en Venezuela.',
      },
    ],
  },
  {
    id: 'consultoria-empresarial',
    title: 'Consultoría Empresarial',
    shortLabel: 'Consultoría',
    tagline: 'Dirección estratégica para escalar operaciones con solidez financiera.',
    overview:
      'Actuamos como tu brazo financiero estratégico (CFO Externo) y comité asesor. Acompañamos a presidentes, fundadores y juntas directivas en expansión comercial, reestructuración de capital, valuación de empresas y planes de crecimiento sostenible.',
    deliverables: [
      'Dirección financiera fraccional (CFO as a Service) y comités directivos.',
      'Modelos financieros a 3 y 5 años, proyecciones de caja y evaluación CAPEX.',
      'Valoración de empresas y estructuración de acuerdos entre accionistas.',
      'Planes de reestructuración operativa y optimización de capital de trabajo.',
      'Diseño de tableros ejecutivos (BI) con indicadores estratégicos clave.',
    ],
    methodology: [
      {
        step: '01',
        title: 'Radiografía Estratégica',
        detail: 'Analizamos modelo de negocio, liquidez, endeudamiento y posicionamiento.',
      },
      {
        step: '02',
        title: 'Hoja de Ruta',
        detail: 'Definimos metas trimestrales, presupuesto maestro y palancas de valor.',
      },
      {
        step: '03',
        title: 'Ejecución Guiada',
        detail: 'Acompañamos directamente a gerentes en la implementación de mejoras.',
      },
      {
        step: '04',
        title: 'Gobierno Corporativo',
        detail: 'Instalamos rituales de seguimiento directivo para sostener los resultados.',
      },
    ],
    metrics: [
      { value: '3.4x', label: 'Retorno promedio sobre inversión consultiva' },
      { value: '+500', label: 'Proyectos estratégicos ejecutados' },
      { value: '94%', label: 'Tasa de renovación anual de clientes' },
    ],
    faqs: [
      {
        question: '¿Cómo funciona el servicio de CFO Externo?',
        answer:
          'Asignamos un socio director que lidera tus comités financieros quincenales o mensuales, supervisa al equipo contable y diseña la estrategia de liquidez y crecimiento.',
      },
      {
        question: '¿Asesoran empresas familiares en procesos de institucionalización?',
        answer:
          'Sí, diseñamos protocolos financieros, separación de patrimonios y estructuras de gobierno corporativo claras para empresas familiares en crecimiento.',
      },
    ],
  },
];

export const ABOUT_TABS = {
  firma: {
    mission:
      'Brindar control financiero absoluto, blindaje tributario y precisión en costos mediante soluciones estratégicas integrales que protejan el patrimonio y maximicen la rentabilidad de cada cliente.',
    vision:
      'Consolidarnos como la firma boutique de referencia en estrategia fiscal, contabilidad corporativa e ingeniería de costos en Venezuela y Latinoamérica, reconocida por su rigor técnico y resultados tangibles.',
    values: [
      {
        title: 'Precisión Quirúrgica',
        description: 'Cada cifra, proyección y estructura de costos se sustenta en verificación técnica rigurosa.',
      },
      {
        title: 'Blindaje Ético y Legal',
        description: 'Operamos con estricto apego al marco jurídico para garantizar tranquilidad a la junta directiva.',
      },
      {
        title: 'Visión de Negocio',
        description: 'No nos limitamos a registrar el pasado: traducimos la contabilidad en ventaja competitiva.',
      },
      {
        title: 'Confidencialidad Total',
        description: 'Resguardamos la información estratégica de nuestros clientes bajo protocolos corporativos estrictos.',
      },
    ],
  },
  methodology: [
    {
      phase: 'Fase 01',
      title: 'Inmersión y Diagnóstico 360°',
      duration: 'Semanas 1 – 2',
      summary:
        'Auditamos la salud tributaria, contable y de costos actual para construir un mapa claro de vulnerabilidades y oportunidades de rentabilidad inmediata.',
    },
    {
      phase: 'Fase 02',
      title: 'Diseño de Arquitectura Estratégica',
      duration: 'Semanas 3 – 4',
      summary:
        'Estructuramos el plan tributario, los modelos de costos por línea de negocio y los tableros de control financiero alineados a tus metas directivas.',
    },
    {
      phase: 'Fase 03',
      title: 'Implementación y Blindaje Operativo',
      duration: 'Meses 2 – 3',
      summary:
        'Desplegamos procedimientos, capacitamos a tu equipo administrativo e integramos controles internos sin frenar el ritmo comercial de tu empresa.',
    },
    {
      phase: 'Fase 04',
      title: 'Dirección y Comité Ejecutivo Continuo',
      duration: 'Acompañamiento Permanente',
      summary:
        'Evaluamos desviaciones mensuales, anticipamos cambios normativos y calibramos precios, caja e impuestos en reuniones directivas periódicas.',
    },
  ],
  team: [
    {
      id: 'socio-fiscal',
      initials: 'GM',
      name: 'Lcdo. Gabriel Morales',
      role: 'Socio Director · Estrategia Tributaria',
      specialty: 'Planificación Fiscal y Blindaje Corporativo',
      experience: '+14 años de trayectoria',
      bio: 'Especialista en Derecho Tributario Corporativo y gestión integral de Contribuyentes Especiales en grupos industriales y comerciales de Venezuela.',
    },
    {
      id: 'directora-contable',
      initials: 'AV',
      name: 'Lcda. Andrea Valenzuela',
      role: 'Socia · Contabilidad Corporativa y VEN-NIF',
      specialty: 'Cierres Ejecutivos y Reportes Bimoneda',
      experience: '+12 años de trayectoria',
      bio: 'Contadora Pública Colegiada con maestría en Finanzas Corporativas. Lidera transformaciones contables e implementaciones ERP de alto rigor.',
    },
    {
      id: 'director-costos',
      initials: 'RC',
      name: 'Ing. Ricardo Castellanos',
      role: 'Director · Ingeniería y Análisis de Costos',
      specialty: 'Costeo ABC, APU y Rentabilidad Industrial',
      experience: '+11 años de trayectoria',
      bio: 'Ingeniero Industrial especialista en modelos de costos, estructuras de precios en entornos complejos y optimización de márgenes operativos.',
    },
    {
      id: 'socia-auditoria',
      initials: 'MS',
      name: 'Lcda. Mariana Salazar',
      role: 'Directora · Auditoría y Control Interno',
      specialty: 'Gobierno Corporativo y Due Diligence',
      experience: '+10 años de trayectoria',
      bio: 'Experta en auditoría financiera, control preventivo de inventarios y diseño de sistemas de control interno para grupos multiempresa.',
    },
  ] as TeamMember[],
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'caso-manufactura',
    sector: 'Manufactura e Industria',
    clientProfile: 'Planta procesadora de alimentos · 220 colaboradores',
    title: 'Reestructuración integral de costos y precios por SKU',
    challenge:
      'Desconocimiento del margen real por línea de producto y erosión silenciosa del flujo de caja por mermas no asignadas.',
    solution:
      'Implementación de costeo basado en actividades (ABC), tablero semanal de costos de reposición y revisión tributaria preventiva.',
    impactValue: '+19.4%',
    impactLabel: 'Incremento en margen bruto operativo',
    timeframe: 'Resultados en 4 meses',
  },
  {
    id: 'caso-retail',
    sector: 'Comercio y Retail',
    clientProfile: 'Cadena comercial multitienda · 14 sucursales',
    title: 'Blindaje tributario y automatización de cierre contable',
    challenge:
      'Atrasos de 35 días en cierres financieros, inconsistencias entre inventarios físicos y libros fiscales, y exposición a multas.',
    solution:
      'Saneamiento contable integral, protocolo de control interno por sucursal y calendario automatizado de deberes formales.',
    impactValue: '5 días',
    impactLabel: 'Cierre mensual bimoneda con 0 reparos',
    timeframe: 'Resultados en 90 días',
  },
  {
    id: 'caso-construccion',
    sector: 'Construcción e Ingeniería',
    clientProfile: 'Constructora de infraestructura privada · Caracas',
    title: 'Ingeniería de costos y control presupuestario de obra',
    challenge:
      'Desviaciones superiores al 22% entre presupuestos licitados y costos reales ejecutados en proyectos de mediana escala.',
    solution:
      'Estandarización de análisis de precios unitarios (APU), control quincenal de certificaciones y flujo de caja por proyecto.',
    impactValue: '-21%',
    impactLabel: 'Reducción de sobrecostos operativos',
    timeframe: 'Resultados en 6 meses',
  },
  {
    id: 'caso-servicios',
    sector: 'Servicios Corporativos',
    clientProfile: 'Grupo empresarial de logística y salud · 3 razones sociales',
    title: 'Consolidación financiera y dirección estratégica (CFO Externo)',
    challenge:
      'Falta de visibilidad consolidada entre empresas relacionadas y toma de decisiones sin proyecciones de liquidez a mediano plazo.',
    solution:
      'Consolidación financiera bimoneda, optimización fiscal intercompañía y comité directivo mensual de KPIs.',
    impactValue: '+34%',
    impactLabel: 'Optimización de liquidez disponible',
    timeframe: 'Resultados en 5 meses',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    quote:
      'Antes de GOTTA Strategy tomábamos decisiones de precios a ciegas. En noventa días nos entregaron una estructura de costos quirúrgica que protegió nuestros márgenes y ordenó toda nuestra operación fiscal.',
    author: 'Alejandro Domínguez',
    role: 'Presidente Ejecutivo',
    company: 'Industrias del Centro C.A.',
    outcome: '+19.4% en margen operativo en 4 meses',
  },
  {
    id: 'test-2',
    quote:
      'Su equipo no funciona como un despacho contable tradicional; se sientan en nuestra junta directiva como verdaderos estrategas. Hoy cerramos cada mes en cinco días con transparencia total.',
    author: 'Valeria Peña',
    role: 'Directora de Administración y Finanzas',
    company: 'Grupo Comercial Altamira',
    outcome: 'Cierre mensual reducido de 30 a 5 días hábiles',
  },
];

export const CONTACT_DETAILS = {
  address: 'Av. Principal de Las Mercedes, Torre Financiera, Piso 8, Caracas 1060, Venezuela.',
  schedule: [
    { day: 'Lunes a Viernes', hours: '8:00 a.m. – 5:30 p.m.' },
    { day: 'Reuniones Ejecutivas', hours: 'Presencial en Caracas o Videoconferencia' },
    { day: 'Atención Prioritaria', hours: 'Respuesta garantizada en menos de 24 horas hábiles' },
  ],
  faqs: [
    {
      question: '¿Cómo iniciamos un proceso de asesoría con GOTTA Strategy?',
      answer:
        'El primer paso es agendar una sesión diagnóstica confidencial de 30 minutos donde evaluamos la situación fiscal, contable o de costos de tu empresa y te presentamos una propuesta técnica con alcances y cronograma claros.',
    },
    {
      question: '¿Atienden empresas fuera de Caracas?',
      answer:
        'Sí. Nuestra sede principal está en Caracas, pero acompañamos clientes industriales, comerciales y de servicios en toda Venezuela (Valencia, Maracay, Barquisimeto, Maracaibo y Oriente) mediante gestión híbrida y visitas técnicas.',
    },
    {
      question: '¿Trabajan bajo acuerdos estrictos de confidencialidad?',
      answer:
        'Absolutamente. Antes de revisar cualquier estado financiero o estructura de costos suscribimos un Acuerdo de Confidencialidad (NDA) corporativo.',
    },
    {
      question: '¿Puedo contratar un proyecto puntual o un acompañamiento mensual?',
      answer:
        'Ofrecemos ambas modalidades: intervenciones puntuales (diagnóstico fiscal, modelo de costos, auditoría) y esquemas de acompañamiento mensual continuo o CFO Externo.',
    },
  ],
};
