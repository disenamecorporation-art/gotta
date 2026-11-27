import React, { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { GoldHighlight, Reveal } from './Reveal';

interface CompanyPillars3DProps {
  onSelectPillar: (serviceTitle: string) => void;
}

interface PillarSpec {
  id: 'fiscal' | 'costs' | 'accounting';
  number: string;
  eyebrow: string;
  title: string;
  serviceTarget: string;
  description: string;
  metrics: string;
  iconSrc: string;
  iconAlt: string;
}

const PILLARS: PillarSpec[] = [
  {
    id: 'fiscal',
    number: '01',
    eyebrow: 'BLINDAJE LEGAL',
    title: 'Estrategia Tributaria y Fiscal',
    serviceTarget: 'Planificación Tributaria y Fiscal',
    description:
      'Diseñamos arquitecturas fiscales a la medida que optimizan tu carga impositiva, minimizan contingencias y protegen el patrimonio corporativo en Venezuela.',
    metrics: 'Cumplimiento integral · Respaldo jurídico',
    iconSrc: '/src/assets/images/pillar_fiscal_3d_1795814265523.jpg',
    iconAlt: 'Ícono 3D de escudo de protección tributaria y monedas doradas',
  },
  {
    id: 'costs',
    number: '02',
    eyebrow: 'PRECISIÓN QUIRÚRGICA',
    title: 'Ingeniería y Análisis de Costos',
    serviceTarget: 'Ingeniería y Análisis de Costos',
    description:
      'Desglosamos cada estructura operativa, centro de costos y margen por proyecto para eliminar fugas de capital y multiplicar la rentabilidad neta.',
    metrics: 'Control de márgenes · Proyección financiera',
    iconSrc: '/src/assets/images/pillar_costs_3d_1795814266284.jpg',
    iconAlt: 'Ícono 3D de barras de crecimiento financiero con flecha dorada ascendente',
  },
  {
    id: 'accounting',
    number: '03',
    eyebrow: 'CONTROL ABSOLUTO',
    title: 'Contabilidad Corporativa y Auditoría',
    serviceTarget: 'Contabilidad Corporativa',
    description:
      'Transformamos tus registros en estados financieros auditables y tableros ejecutivos transparentes para que la directiva tome decisiones con certeza.',
    metrics: 'Trazabilidad total · Transparencia gerencial',
    iconSrc: '/src/assets/images/pillar_accounting_3d_1795814267553.jpg',
    iconAlt: 'Ícono 3D de documento contable con gráfica circular y lupa dorada',
  },
];

interface PillarCardProps {
  pillar: PillarSpec;
  index: number;
  onSelect: (serviceTitle: string) => void;
}

const Pillar3DCard: React.FC<PillarCardProps> = ({ pillar, index, onSelect }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion() ?? false;

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rotateY = useSpring(useTransform(rawX, [-0.5, 0.5], [-14, 14]), {
    stiffness: 220,
    damping: 20,
  });
  const rotateX = useSpring(useTransform(rawY, [-0.5, 0.5], [14, -14]), {
    stiffness: 220,
    damping: 20,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    rawX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.article
      ref={cardRef}
      initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.75, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative flex flex-col rounded-[26px] bg-white border border-[#C99A3B]/20 shadow-[0_12px_40px_rgba(0,0,0,0.05)] hover:border-[#C99A3B]/50 hover:shadow-[0_22px_55px_-14px_rgba(201,154,59,0.22)] hover:-translate-y-1 transition-all duration-300 overflow-hidden p-6 sm:p-7"
    >
      {/* Top Row: Compact Friendly 3D Icon + Editorial Chapter Numeral */}
      <div className="flex items-start justify-between gap-4 mb-5">
        <div
          className="relative flex items-center justify-center w-[112px] h-[112px] sm:w-[124px] sm:h-[124px] rounded-[24px] bg-white border border-[#C99A3B]/15 shadow-[0_10px_28px_-10px_rgba(201,154,59,0.22)] group-hover:border-[#C99A3B]/40 group-hover:shadow-[0_16px_36px_-10px_rgba(201,154,59,0.34)] transition-all duration-300"
          style={{ perspective: '700px' }}
        >
          {/* Soft warm champagne halo behind icon on hover */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-2 rounded-full bg-[#F5D282]/0 group-hover:bg-[#F5D282]/20 blur-xl transition-colors duration-300"
          />

          <motion.div
            style={
              prefersReduced
                ? undefined
                : {
                    rotateX,
                    rotateY,
                    transformStyle: 'preserve-3d',
                  }
            }
            animate={prefersReduced ? undefined : { y: [0, -4, 0] }}
            transition={{
              duration: 3.4 + index * 0.45,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="relative z-10 w-[92px] h-[92px] sm:w-[104px] sm:h-[104px] flex items-center justify-center"
          >
            <img
              src={pillar.iconSrc}
              alt={pillar.iconAlt}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-contain mix-blend-multiply select-none pointer-events-none transition-transform duration-300 group-hover:scale-108"
            />
          </motion.div>
        </div>

        <span
          aria-hidden="true"
          className="font-display text-xs font-semibold tracking-[0.22em] text-[#C99A3B]/80 bg-[#FAF6EC] border border-[#C99A3B]/20 rounded-full px-3 py-1"
        >
          {pillar.number}
        </span>
      </div>

      {/* Corporate Value Copy */}
      <div className="flex flex-1 flex-col">
        <p className="eyebrow-gold mb-2">{pillar.eyebrow}</p>

        <h3 className="font-display text-[20px] sm:text-[21px] font-semibold leading-snug text-[#3B3B3F] group-hover:text-[#242428] transition-colors">
          {pillar.title}
        </h3>

        <p className="mt-3 text-[14px] leading-[1.65] text-[#5B5B61] flex-1">
          {pillar.description}
        </p>

        <div className="mt-6 pt-4 border-t border-[#C99A3B]/15 flex items-center justify-between gap-3">
          <span className="text-[12px] text-[#6B6B70]">{pillar.metrics}</span>
          <button
            type="button"
            onClick={() => onSelect(pillar.serviceTarget)}
            data-interactive="true"
            className="inline-flex items-center gap-1.5 font-display text-[13px] font-semibold text-[#C99A3B] hover:text-[#A97A24] whitespace-nowrap shrink-0 cursor-pointer group/btn"
          >
            <span>Consultar</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-1" />
          </button>
        </div>
      </div>
    </motion.article>
  );
};

export const CompanyPillars3D: React.FC<CompanyPillars3DProps> = ({ onSelectPillar }) => {
  return (
    <section
      aria-labelledby="pillars-3d-heading"
      className="relative z-10 py-14 sm:py-20 bg-gradient-to-b from-white via-[#FAFAF8] to-white"
    >
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        <Reveal variant="fade-up" className="text-center max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-4 mb-3.5">
            <span className="h-[1px] w-12 sm:w-24 bg-gradient-to-r from-transparent via-[#C99A3B]/45 to-[#C99A3B]/75" />
            <span className="eyebrow-gold whitespace-nowrap">ARQUITECTURA FINANCIERA</span>
            <span className="h-[1px] w-12 sm:w-24 bg-gradient-to-l from-transparent via-[#C99A3B]/45 to-[#C99A3B]/75" />
          </div>

          <h2
            id="pillars-3d-heading"
            className="font-display font-medium text-[28px] sm:text-[36px] lg:text-[40px] leading-[1.18] tracking-[-0.015em] text-[#3B3B3F] text-balance"
          >
            Los tres pilares que{' '}
            <GoldHighlight className="font-semibold">sostienen tu rentabilidad</GoldHighlight>
          </h2>

          <p className="mt-3.5 text-[15px] sm:text-[16px] leading-relaxed text-[#5B5B61]">
            Explora nuestras áreas medulares en consultoría corporativa y descubre cómo integramos
            blindaje fiscal, análisis de costos y control financiero en tu empresa.
          </p>
        </Reveal>

        {/* 3 Compact Friendly Interactive 3D Pillar Cards */}
        <div className="mt-11 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 xl:gap-7">
          {PILLARS.map((pillar, idx) => (
            <Pillar3DCard
              key={pillar.id}
              pillar={pillar}
              index={idx}
              onSelect={onSelectPillar}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
