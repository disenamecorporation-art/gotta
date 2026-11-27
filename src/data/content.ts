export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: 'tax' | 'accounting' | 'costs' | 'audit' | 'consulting';
}

export interface WhyUsBenefit {
  id: string;
  label: string;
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
  phone: '+58 412 123 4567',
  email: 'info@gottastrategy.com',
  location: 'Caracas, Venezuela',
  mottoLine1: 'ESTRATEGIA QUE',
  mottoLine2: 'IMPULSA TU NEGOCIO',
  copyright: '© 2025 GOTTA Strategy. Todos los derechos reservados.',
} as const;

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
  eyebrow: 'ESTRATEGIA • PRECISIÓN • RENTABILIDAD',
  titleLine1: 'Tu aliado estratégico',
  titleLine2Prefix: 'en ',
  titleLine2Highlight: 'finanzas y costos',
  description:
    'En GOTTA Strategy unimos la estrategia fiscal, la contabilidad corporativa y el análisis de costos para brindarte control absoluto, blindaje legal y máxima rentabilidad.',
  primaryCta: 'Conoce Nuestros Servicios',
  secondaryCta: 'Ver Video',
} as const;

export const SERVICES_SECTION = {
  eyebrow: 'NUESTROS SERVICIOS',
  titlePrefix: 'Soluciones integrales para un ',
  titleHighlight: 'crecimiento seguro',
  items: [
    {
      id: 'planificacion-tributaria',
      title: 'Planificación Tributaria y Fiscal',
      description: 'Optimiza tu carga impositiva con respaldo legal.',
      icon: 'tax',
    },
    {
      id: 'contabilidad-corporativa',
      title: 'Contabilidad Corporativa',
      description: 'Orden y transparencia en tus finanzas.',
      icon: 'accounting',
    },
    {
      id: 'ingenieria-costos',
      title: 'Ingeniería y Análisis de Costos',
      description: 'Precisión quirúrgica en cada proyecto.',
      icon: 'costs',
    },
    {
      id: 'auditoria-control',
      title: 'Auditoría y Control',
      description: 'Confianza en cada número y proceso.',
      icon: 'audit',
    },
    {
      id: 'consultoria-empresarial',
      title: 'Consultoría Empresarial',
      description: 'Decisiones estratégicas para crecer.',
      icon: 'consulting',
    },
  ] as ServiceItem[],
};

export const WHY_US_SECTION = {
  eyebrow: '¿POR QUÉ ELEGIRNOS?',
  titleLine1: 'Más que consultores,',
  titleLine2Prefix: 'somos ',
  titleLine2Highlight: 'estrategas',
  description:
    'En GOTTA Strategy transformamos la complejidad financiera en control absoluto. Aplicamos un enfoque integral que protege tu patrimonio, optimiza tus recursos y potencia tu rentabilidad.',
  cta: 'Conoce Más',
  benefits: [
    {
      id: 'precision-costos',
      label: 'Precisión Quirúrgica en Costos',
      icon: 'shield',
    },
    {
      id: 'vision-fiscal',
      label: 'Visión Fiscal Estratégica',
      icon: 'chart',
    },
    {
      id: 'versatilidad-integral',
      label: 'Versatilidad Integral',
      icon: 'diamond',
    },
    {
      id: 'solidez-operativa',
      label: 'Solidez Operativa',
      icon: 'handshake',
    },
    {
      id: 'enfoque-negocio',
      label: 'Enfoque de Negocio',
      icon: 'target',
    },
  ] as WhyUsBenefit[],
};

export const STATS_ITEMS: StatItem[] = [
  {
    id: 'proyectos',
    value: 500,
    prefix: '+',
    label: 'Proyectos Ejecutados',
    icon: 'chart',
  },
  {
    id: 'experiencia',
    value: 10,
    prefix: '+',
    suffix: ' Años',
    label: 'de Experiencia',
    icon: 'briefcase',
  },
  {
    id: 'compromiso',
    value: 100,
    suffix: '%',
    label: 'Compromiso',
    icon: 'shield',
  },
  {
    id: 'resultados',
    staticTitle: 'Resultados Reales',
    label: 'para tu negocio',
    icon: 'trophy',
  },
];

export const CTA_BANNER_CONTENT = {
  titleLine1: 'Tu estrategia financiera,',
  titleLine2Highlight: 'en manos expertas',
  description:
    'Agenda una asesoría y descubre cómo GOTTA Strategy puede llevar tu negocio al siguiente nivel.',
  cta: 'Solicita una Asesoría',
} as const;

export const FOOTER_NAV = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Contacto', href: '#contacto' },
] as const;

export const LEGAL_DOCUMENTS = {
  privacidad: {
    title: 'Política de Privacidad',
    updated: 'Última actualización: 2025',
    paragraphs: [
      'En GOTTA Strategy valoramos la confidencialidad corporativa y protegemos estrictamente toda la información suministrada por nuestros clientes, prospectos y aliados comerciales.',
      'Los datos recopilados mediante nuestros formularios de solicitud de asesoría (nombre, empresa, correo electrónico, teléfono y detalles del requerimiento) se utilizan exclusivamente para coordinar reuniones diagnósticas y preparar propuestas técnicas a medida.',
      'No comercializamos, cedemos ni transferimos datos a terceros ajenos a la prestación directa de nuestros servicios profesionales de consultoría fiscal, contable y de ingeniería de costos en Caracas, Venezuela.',
      'Puede solicitar la actualización o eliminación de sus datos en cualquier momento escribiendo a info@gottastrategy.com.',
    ],
  },
  terminos: {
    title: 'Términos y Condiciones',
    updated: 'Última actualización: 2025',
    paragraphs: [
      'El contenido publicado en el sitio web de GOTTA Strategy tiene carácter estrictamente informativo y corporativo. Ninguna sección constituye dictamen tributario, auditoría formal ni asesoría legal vinculante sin un acuerdo de servicios suscrito.',
      'Cada intervención en planificación tributaria, contabilidad corporativa, ingeniería de costos o auditoría se rige por el alcance técnico, cronograma y acuerdo de confidencialidad definidos de forma bilateral con cada organización.',
      'Todos los signos distintivos, logotipos, arquitectura visual y textos de esta plataforma son propiedad de GOTTA Strategy. Queda prohibida su reproducción no autorizada.',
    ],
  },
} as const;
