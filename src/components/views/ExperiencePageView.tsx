import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Building2, Quote } from 'lucide-react';
import { CASE_STUDIES, TESTIMONIALS } from '../../data/detailedContent';
import { GoldHighlight, Reveal } from '../Reveal';
import { Stats } from '../Stats';
import { MagneticButton } from '../MagneticButton';

interface ExperiencePageViewProps {
  onOpenConsultation: (serviceTitle?: string) => void;
  onBackHome: () => void;
}

const SECTORS = [
  'Todos',
  'Manufactura e Industria',
  'Comercio y Retail',
  'Construcción e Ingeniería',
  'Servicios Corporativos',
] as const;

export const ExperiencePageView: React.FC<ExperiencePageViewProps> = ({
  onOpenConsultation,
  onBackHome,
}) => {
  const [selectedSector, setSelectedSector] = useState<(typeof SECTORS)[number]>('Todos');

  const filteredCases =
    selectedSector === 'Todos'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((c) => c.sector === selectedSector);

  return (
    <section className="relative z-10 pt-32 sm:pt-36 pb-16 bg-gradient-to-b from-[#FAFAF8] via-white to-white min-h-[82vh]">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 text-[13px] font-medium text-[#6B6B70] hover:text-[#C99A3B] transition-colors mb-6 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Volver a Inicio</span>
        </button>

        <Reveal variant="fade-up" className="max-w-3xl">
          <p className="eyebrow-gold mb-3">TRAYECTORIA Y CASOS DE ÉXITO</p>
          <h1 className="font-display font-medium text-[34px] sm:text-[46px] lg:text-[52px] leading-[1.1] tracking-[-0.02em] text-[#3B3B3F] text-balance">
            Resultados medibles en{' '}
            <GoldHighlight className="font-semibold">múltiples industrias</GoldHighlight>
          </h1>
          <p className="mt-4 text-[15.5px] leading-relaxed text-[#5B5B61]">
            Filtra por sector productivo para conocer cómo hemos transformado la estructura de
            costos, el blindaje tributario y el cierre contable de organizaciones en Venezuela.
          </p>
        </Reveal>

        {/* Sector Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filtrar casos de éxito por industria"
          className="mt-9 flex flex-wrap gap-2 p-2 rounded-2xl bg-[#F5F5F2] border border-[#C99A3B]/15"
        >
          {SECTORS.map((sector) => {
            const active = selectedSector === sector;
            return (
              <button
                key={sector}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedSector(sector)}
                className={`px-4 py-2.5 rounded-xl font-display text-[13px] font-medium whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer ${
                  active
                    ? 'bg-white text-[#3B3B3F] shadow-[0_6px_20px_rgba(0,0,0,0.06)] ring-1 ring-[#C99A3B]/35 font-semibold'
                    : 'text-[#5B5B61] hover:text-[#3B3B3F] hover:bg-white/60'
                }`}
              >
                {sector}
              </button>
            );
          })}
        </div>

        {/* Case Studies Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedSector}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6"
          >
            {filteredCases.map((item) => (
              <article
                key={item.id}
                className="rounded-3xl bg-white p-7 sm:p-8 border border-[#C99A3B]/20 shadow-[0_12px_40px_rgba(0,0,0,0.05)] flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#6B6B70]">
                    <span className="inline-flex items-center gap-1.5 font-medium text-[#C99A3B]">
                      <Building2 className="w-3.5 h-3.5" />
                      {item.sector}
                    </span>
                    <span>{item.clientProfile}</span>
                  </div>

                  <h2 className="font-display text-[21px] font-semibold text-[#3B3B3F] mt-3 leading-snug">
                    {item.title}
                  </h2>

                  <div className="mt-4 space-y-3 text-[14px] leading-relaxed text-[#5B5B61]">
                    <p>
                      <strong className="text-[#3B3B3F]">Desafío:</strong> {item.challenge}
                    </p>
                    <p>
                      <strong className="text-[#3B3B3F]">Intervención GOTTA:</strong> {item.solution}
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-[#C99A3B]/15 flex items-end justify-between gap-4">
                  <div>
                    <p className="font-display text-[30px] font-semibold text-gold-gradient tabular-nums leading-none">
                      {item.impactValue}
                    </p>
                    <p className="text-[13px] text-[#3B3B3F] font-medium mt-1">
                      {item.impactLabel}
                    </p>
                  </div>
                  <span className="text-[12px] text-[#6B6B70] whitespace-nowrap">
                    {item.timeframe}
                  </span>
                </div>
              </article>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Track Record Metrics Strip */}
        <div className="mt-10 -mx-5 sm:-mx-8">
          <Stats />
        </div>

        {/* Client Testimonials */}
        <div className="mt-8">
          <p className="eyebrow-gold mb-2">VOCES DE NUESTROS CLIENTES</p>
          <h2 className="font-display text-[26px] sm:text-[32px] font-medium text-[#3B3B3F] mb-6">
            Confianza construida con{' '}
            <GoldHighlight className="font-semibold">resultados verificables</GoldHighlight>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TESTIMONIALS.map((t) => (
              <blockquote
                key={t.id}
                className="rounded-3xl bg-[#FAFAF8] p-7 sm:p-8 border border-[#3B3B3F]/6 flex flex-col justify-between"
              >
                <div>
                  <Quote className="w-7 h-7 text-[#C99A3B]/65 mb-4" strokeWidth={1.6} />
                  <p className="text-[15px] leading-[1.72] text-[#3B3B3F]">“{t.quote}”</p>
                </div>
                <footer className="mt-6 pt-4 border-t border-[#C99A3B]/15 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-display text-[15px] font-semibold text-[#3B3B3F]">
                      {t.author}
                    </p>
                    <p className="text-[12.5px] text-[#6B6B70]">
                      {t.role} · {t.company}
                    </p>
                  </div>
                  <span className="text-[12px] font-medium text-[#C99A3B]">{t.outcome}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>

        <div className="mt-12 text-center">
          <MagneticButton
            variant="primary"
            size="lg"
            showArrow
            onClick={() => onOpenConsultation()}
          >
            Evalúa tu Proyecto con GOTTA Strategy
          </MagneticButton>
        </div>
      </div>
    </section>
  );
};
