export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: 'tax' | 'accounting' | 'costs' | 'audit' | 'consulting';
}

export interface WhyUsBenefit {
  id: string;
  label: string;
  detail: string;
  icon: 'shield' | 'chart' | 'diamond' | 'handshake' | 'target';
}

export interface StatItem {
  id: string;
  value?: number;
  prefix?: string;
  suffix?: string;
  staticTitle?: string;
  label: string;
  icon: 'chart' | 'briefcase' | 'shield' | 'trophy';
}

export const BRAND = {
  name: 'GOTTA STRATEGY',
  shortName: 'GOTTA',
  tagline: 'STRATEGY',
  logoUrl: 'https://i.postimg.cc/8PNL1V3N/logoweb2.png',
  phone: '+58 412 034 8809',
  phoneRaw: '+584120348809',
  whatsappUrl: 'https://wa.me/584120348809',
  email: 'gottastrategy@gmail.com',
  instagramHandle: '@gotta.strategy1',
  instagramUrl: 'https://instagram.com/gotta.strategy1',
  location: 'Caracas (bajo agenda previa) · San Juan de los Morros',
  locationCaracas: 'Caracas: Bajo agenda previa.',
  locationSanJuan:
    'San Juan de los Morros: Urb. Pariapan, Sector 1, Vereda 14, Qta #10, 2da planta, Oficina Nro. 1.',
  schedule: 'Lunes a Viernes de 8:00 a.m. a 5:00 p.m.',
  mottoLine1: 'CONTROL ABSOLUTO Y',
  mottoLine2: 'RESPALDO TÉCNICO-LEGAL',
  copyright: '© 2025 Gotta Strategy. Todos los derechos reservados. · Hecho por Legaint Corporation',
} as const;

export function buildWhatsAppInquiryUrl(payload: {
  nombre: string;
  empresa: string;
  correo: string;
  telefono: string;
  servicio: string;
  modalidad?: string;
  mensaje: string;
}): string {
  const lines = [
    'Hola equipo de *Gotta Strategy*, solicito una asesoría desde la web:',
    '',
    `*Nombre:* ${payload.nombre.trim()}`,
    `*Empresa / Organización:* ${payload.empresa.trim()}`,
    `*Correo:* ${payload.correo.trim()}`,
    `*Teléfono:* ${payload.telefono.trim()}`,
    `*División de interés:* ${payload.servicio}`,
  ];
  if (payload.modalidad) {
    lines.push(`*Modalidad preferida:* ${payload.modalidad}`);
  }
  lines.push(`*Mensaje:* ${payload.mensaje.trim()}`);
  return `${BRAND.whatsappUrl}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export const ASSETS = {
  whyUsImage: '/src/assets/images/why_us_financial_charts_1795811817987.jpg',
  ctaBackground: '/src/assets/images/cta_glass_architecture_1795811819558.jpg',
  heroFallback: '/src/assets/images/hero_frame_1_wide_1795813146854.jpg',
} as const;

export interface HeroFrameItem {
  id: string;
  step: string;
  label: string;
  src: string;
  alt: string;
}

export const HERO_FRAMES: HeroFrameItem[] = [
  {
    id: 'frame-1',
    step: '01',
    label: 'Distrito',
    src: '/src/assets/images/hero_frame_1_wide_1795813146854.jpg',
    alt: 'Distrito financiero nocturno de rascacielos de cristal modernos',
  },
  {
    id: 'frame-2',
    step: '02',
    label: 'Fachada',
    src: '/src/assets/images/hero_frame_2_approach_1795813148001.jpg',
    alt: 'Acercamiento arquitectónico a fachadas de cristal con luces doradas',
  },
  {
    id: 'frame-3',
    step: '03',
    label: 'Ascenso',
    src: '/src/assets/images/hero_frame_3_ascent_1795813149328.jpg',
    alt: 'Ascenso panorámico sobre rascacielos contemporáneo de cristal y oro',
  },
  {
    id: 'frame-4',
    step: '04',
    label: 'Corona',
    src: '/src/assets/images/hero_frame_4_crown_1795813150416.jpg',
    alt: 'Corona arquitectónica en voladizo iluminada en oro al anochecer',
  },
  {
    id: 'frame-5',
    step: '05',
    label: 'Horizonte',
    src: '/src/assets/images/hero_frame_5_summit_1795813151456.jpg',
    alt: 'Vista aérea ejecutiva sobre las torres iluminadas y el horizonte crepuscular',
  },
];

export const NAV_LINKS = [
  { id: 'inicio', label: 'Inicio', href: '#inicio' },
  { id: 'servicios', label: 'Servicios', href: '#servicios', hasDropdown: true },
  { id: 'nosotros', label: 'Nosotros', href: '#nosotros' },
  { id: 'experiencia', label: 'Experiencia', href: '#experiencia' },
  { id: 'contacto', label: 'Contacto', href: '#contacto' },
] as const;

export const HERO_CONTENT = {
  eyebrow: 'CONTROL • AUDITORÍA • RENTABILIDAD',
  titleLine1: 'Tu arquitecto financiero en',
  titleLine2Prefix: '',
  titleLine2Highlight: 'auditoría, fiscalidad y costos',
  description:
    'Gotta Strategy es una firma de consultoría corporativa, financiera, fiscal, de auditoría y de ingeniería de costos concebida para otorgar control absoluto, rentabilidad y respaldo técnico-legal a organizaciones del sector privado y público.',
  primaryCta: 'Conoce Nuestros Servicios',
  secondaryCta: 'Ver Presentación',
} as const;

export const SERVICES_SECTION = {
  eyebrow: 'ÁREAS DE ESPECIALIDAD',
  titlePrefix: 'Cinco divisiones especializadas para el ',
  titleHighlight: 'sector privado y público',
  items: [
    {
      id: 'auditoria-forense',
      title: 'Auditoría, Aseguramiento y Forense',
      description: 'Auditoría interna, externa y forense con evidencia técnica trazable.',
      icon: 'audit',
    },
    {
      id: 'ingenieria-costos',
      title: 'Ingeniería y Análisis de Costos',
      description: 'APU, presupuestos de obra, flotas, licitaciones y levantamientos de campo.',
      icon: 'costs',
    },
    {
      id: 'blindaje-tributario',
      title: 'División Fiscal y Blindaje Tributario',
      description: 'Planificación fiscal, regularización y defensa técnica ante fiscalizaciones.',
      icon: 'tax',
    },
    {
      id: 'contabilidad-certificaciones',
      title: 'Contabilidad Corporativa y Certificaciones',
      description: 'Saneamiento contable, nómina, certificaciones SEPC-4 y control de gestión.',
      icon: 'accounting',
    },
    {
      id: 'formacion-ejecutiva',
      title: 'Formación Ejecutiva: Cursos y Conferencias',
      description: 'Cursos técnicos, charlas in-company y conferencias de alto impacto.',
      icon: 'consulting',
    },
  ] as ServiceItem[],
};

export const WHY_US_SECTION = {
  eyebrow: 'QUIÉNES SOMOS',
  titleLine1: 'No somos gestores,',
  titleLine2Prefix: 'somos tu ',
  titleLine2Highlight: 'arquitecto financiero',
  description:
    'Actuamos como el arquitecto financiero, auditor y director de operaciones de los números de nuestros clientes. Integramos bajo una misma firma el blindaje fiscal-tributario, la contabilidad corporativa y la auditoría (interna, externa y forense), junto con una división especializada en ingeniería y análisis de costos.',
  cta: 'Conoce Nuestro Ciclo de Valor',
  benefits: [
    {
      id: 'precision-costos',
      label: 'Precisión Quirúrgica en Costos',
      detail: 'Capacidad técnica para desglosar, auditar y blindar cada centavo de la operación.',
      icon: 'target',
    },
    {
      id: 'vision-fiscal',
      label: 'Visión Fiscal Estratégica',
      detail: 'Anticipación tributaria para proteger el patrimonio y evitar sanciones.',
      icon: 'chart',
    },
    {
      id: 'rigor-auditor',
      label: 'Rigor Auditor y Forense',
      detail: 'Mirada crítica, investigativa y objetiva para detectar irregularidades y cerrar brechas.',
      icon: 'shield',
    },
    {
      id: 'versatilidad-integral',
      label: 'Versatilidad Integral',
      detail: 'Dominio simultáneo de la alta gerencia financiera y la realidad de campo en lo público y privado.',
      icon: 'diamond',
    },
    {
      id: 'resultados-formacion',
      label: 'Enfoque en Resultados y Formación',
      detail: 'No solo resolvemos problemas; dejamos sistemas ordenados y equipos capacitados.',
      icon: 'handshake',
    },
  ] as WhyUsBenefit[],
};

export const STATS_ITEMS: StatItem[] = [
  {
    id: 'divisiones',
    value: 5,
    label: 'Divisiones Especializadas',
    icon: 'briefcase',
  },
  {
    id: 'ciclo-valor',
    value: 6,
    label: 'Etapas del Ciclo de Valor',
    icon: 'chart',
  },
  {
    id: 'cobertura',
    staticTitle: 'Privado y Público',
    label: 'Cobertura técnica integral',
    icon: 'shield',
  },
  {
    id: 'estandar',
    staticTitle: 'SEPC-4 · APU',
    label: 'Rigor técnico y legal',
    icon: 'trophy',
  },
];

export const CTA_BANNER_CONTENT = {
  titleLine1: 'Control absoluto y respaldo técnico-legal,',
  titleLine2Highlight: 'en una sola firma',
  description:
    'Agenda tu reunión en Caracas (bajo agenda previa) o en nuestra oficina de San Juan de los Morros, de lunes a viernes de 8:00 a.m. a 5:00 p.m.',
  cta: 'Solicita una Asesoría',
} as const;

export const FOOTER_NAV = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Experiencia', href: '#experiencia' },
  { label: 'Contacto', href: '#contacto' },
] as const;

export const LEGAL_DOCUMENTS = {
  privacidad: {
    title: 'Política de Privacidad',
    updated: 'Última actualización: 2025',
    paragraphs: [
      'En Gotta Strategy valoramos la confidencialidad corporativa e institucional y protegemos estrictamente toda la información suministrada por nuestros clientes, aliados y participantes de programas de formación.',
      'Los datos recopilados mediante nuestros formularios de solicitud de asesoría (nombre, organización, correo electrónico, teléfono y detalles del requerimiento) se utilizan exclusivamente para coordinar diagnósticos, propuestas técnicas y agendas ejecutivas.',
      'No comercializamos, cedemos ni transferimos datos a terceros ajenos a la prestación directa de nuestros servicios de auditoría (interna, externa y forense), ingeniería de costos, blindaje tributario, contabilidad corporativa y formación ejecutiva.',
      'Puede solicitar la actualización o eliminación de sus datos en cualquier momento escribiendo a gottastrategy@gmail.com o vía WhatsApp corporativo al +58 412 034 8809.',
    ],
  },
  terminos: {
    title: 'Términos y Condiciones',
    updated: 'Última actualización: 2025',
    paragraphs: [
      'El contenido publicado en el sitio web de Gotta Strategy tiene carácter informativo y corporativo. Ninguna sección sustituye un dictamen formal de auditoría, certificación profesional (SEPC-4), estructuración de APU o asesoría tributaria vinculante sin un acuerdo de servicios suscrito.',
      'Cada intervención en la administración privada o pública se rige por el alcance técnico, cronograma, entregables y acuerdo de confidencialidad definidos de forma bilateral con cada organización.',
      'Todos los signos distintivos, logotipos, metodologías y textos de esta plataforma son propiedad de Gotta Strategy (@gotta.strategy1). Queda prohibida su reproducción no autorizada.',
    ],
  },
} as const;
