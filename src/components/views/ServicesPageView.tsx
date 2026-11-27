import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, ChevronDown, ShieldCheck } from 'lucide-react';
import { SERVICE_DETAILS } from '../../data/detailedContent';
import { GoldHighlight, Reveal } from '../Reveal';
import { MagneticButton } from '../MagneticButton';

interface ServicesPageViewProps {
  activeServiceId: string;
  onSelectServiceTab: (serviceId: string) => void;
  onOpenConsultation: (serviceTitle: string) => void;
  onBackHome: () => void;
}

export const ServicesPageView: React.FC<ServicesPageViewProps> = ({
  activeServiceId,
  onSelectServiceTab,
  onOpenConsultation,
  onBackHome,
}) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const current =
    SERVICE_DETAILS.find((s) => s.id === activeServiceId) || SERVICE_DETAILS[0];

  return (
    <section className="relative z-10 pt-32 sm:pt-36 pb-16 bg-gradient-to-b from-[#FAFAF8] via-white to-white min-h-[82vh]">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        {/* Top breadcrumb / return control */}
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 text-[13px] font-medium text-[#6B6B70] hover:text-[#C99A3B] transition-colors mb-6 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Volver a Inicio</span>
        </button>

        {/* Page Heading */}
        <Reveal variant="fade-up" className="max-w-3xl">
          <p className="eyebrow-gold mb-3">PORTAFOLIO DE SERVICIOS</p>
          <h1 className="font-display font-medium text-[34px] sm:text-[46px] lg:text-[52px] leading-[1.1] tracking-[-0.02em] text-[#3B3B3F] text-balance">
            Especialidades diseñadas para{' '}
            <GoldHighlight className="font-semibold">control y rentabilidad</GoldHighlight>
          </h1>
          <p className="mt-4 text-[15.5px] leading-relaxed text-[#5B5B61]">
            Selecciona cualquiera de nuestras cinco áreas de práctica para explorar el alcance
            técnico, entregables, metodología y preguntas frecuentes.
          </p>
        </Reveal>

        {/* 5 Interactive Service Sub-Tabs */}
        <div
          role="tablist"
          aria-label="Áreas de servicios GOTTA Strategy"
          className="mt-9 flex flex-wrap gap-2 p-2 rounded-2xl bg-[#F5F5F2] border border-[#C99A3B]/15"
        >
          {SERVICE_DETAILS.map((service) => {
            const isSelected = service.id === current.id;
            return (
              <button
                key={service.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  onSelectServiceTab(service.id);
                  setOpenFaqIndex(0);
                }}
                className={`relative px-4 py-2.5 rounded-xl font-display text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'bg-white text-[#3B3B3F] shadow-[0_6px_20px_rgba(0,0,0,0.06)] ring-1 ring-[#C99A3B]/35 font-semibold'
                    : 'text-[#5B5B61] hover:text-[#3B3B3F] hover:bg-white/60'
                }`}
              >
                {service.shortLabel}
              </button>
            );
          })}
        </div>

        {/* Active Service Tab Detail Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            role="tabpanel"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 space-y-8"
          >
            {/* Overview + Impact KPIs */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
              <div className="lg:col-span-8 rounded-3xl bg-white p-7 sm:p-9 border border-[#C99A3B]/20 shadow-[0_14px_45px_rgba(0,0,0,0.05)] flex flex-col justify-between">
                <div>
                  <p className="eyebrow-gold mb-2">ÁREA DE PRÁCTICA</p>
                  <h2 className="font-display text-[26px] sm:text-[32px] font-semibold text-[#3B3B3F] leading-tight">
                    {current.title}
                  </h2>
                  <p className="mt-2 font-display text-[16px] text-[#C99A3B] font-medium">
                    {current.tagline}
                  </p>
                  <p className="mt-4 text-[15px] leading-[1.72] text-[#55555B]">
                    {current.overview}
                  </p>
                </div>

                <div className="mt-7 pt-6 border-t border-[#C99A3B]/15 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5 text-[13px] text-[#5B5B61]">
                    <ShieldCheck className="w-4 h-4 text-[#C99A3B]" />
                    <span>Diagnóstico confidencial bajo acuerdo NDA</span>
                  </div>
                  <MagneticButton
                    variant="primary"
                    size="md"
                    showArrow
                    onClick={() => onOpenConsultation(current.title)}
                  >
                    Solicitar Asesoría en esta Área
                  </MagneticButton>
                </div>
              </div>

              {/* Impact Metrics Column */}
              <div className="lg:col-span-4 rounded-3xl bg-[#181B24] text-white p-7 sm:p-8 flex flex-col justify-between relative overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full bg-[#C99A3B]/20 blur-3xl"
                />
                <div className="relative z-10">
                  <p className="font-display text-[11px] font-semibold tracking-[0.26em] uppercase text-[#E6BD6A]">
                    IMPACTO COMPROBADO
                  </p>
                  <h3 className="font-display text-[20px] font-medium mt-2 text-white">
                    Resultados que respaldan cada proyecto
                  </h3>
                </div>

                <div className="relative z-10 mt-6 space-y-5 divide-y divide-white/10">
                  {current.metrics.map((metric) => (
                    <div key={metric.label} className="pt-4 first:pt-0">
                      <p className="font-display text-[30px] font-semibold text-[#E8C170] tabular-nums leading-none">
                        {metric.value}
                      </p>
                      <p className="mt-1.5 text-[13.5px] text-white/75">{metric.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Deliverables + 4-Phase Methodology */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
              {/* Deliverables */}
              <div className="lg:col-span-5 rounded-3xl bg-[#FAFAF8] p-7 sm:p-8 border border-[#3B3B3F]/6">
                <p className="eyebrow-gold mb-2">ALCANCE TÉCNICO</p>
                <h3 className="font-display text-[22px] font-semibold text-[#3B3B3F] mb-5">
                  Entregables clave
                </h3>
                <ul className="space-y-3.5">
                  {current.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-[14.5px] text-[#4C4C52]">
                      <CheckCircle2
                        className="w-5 h-5 text-[#C99A3B] shrink-0 mt-0.5"
                        strokeWidth={1.8}
                      />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 4-Step Methodology */}
              <div className="lg:col-span-7 rounded-3xl bg-white p-7 sm:p-8 border border-[#C99A3B]/20 shadow-[0_10px_36px_rgba(0,0,0,0.04)]">
                <p className="eyebrow-gold mb-2">PROCESO DE INTERVENCIÓN</p>
                <h3 className="font-display text-[22px] font-semibold text-[#3B3B3F] mb-5">
                  Cómo lo ejecutamos en 4 fases
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {current.methodology.map((phase) => (
                    <div
                      key={phase.step}
                      className="rounded-2xl bg-[#FAFAF8] p-5 border border-[#3B3B3F]/6"
                    >
                      <span className="font-display text-[12px] font-semibold tracking-[0.2em] text-[#C99A3B]">
                        {phase.step}.
                      </span>
                      <h4 className="font-display text-[16px] font-semibold text-[#3B3B3F] mt-1">
                        {phase.title}
                      </h4>
                      <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#6B6B70]">
                        {phase.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Service FAQs Accordion */}
            <div className="rounded-3xl bg-white p-7 sm:p-8 border border-[#3B3B3F]/8 shadow-[0_10px_34px_rgba(0,0,0,0.04)]">
              <p className="eyebrow-gold mb-2">RESOLVEMOS TUS DUDAS</p>
              <h3 className="font-display text-[22px] font-semibold text-[#3B3B3F] mb-5">
                Preguntas frecuentes sobre {current.shortLabel}
              </h3>
              <div className="divide-y divide-[#3B3B3F]/10">
                {current.faqs.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div key={faq.question} className="py-4 first:pt-1 last:pb-1">
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                      >
                        <span className="font-display text-[16px] font-medium text-[#3B3B3F]">
                          {faq.question}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#C99A3B] shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden"
                          >
                            <p className="pt-3 text-[14.5px] leading-relaxed text-[#6B6B70]">
                              {faq.answer}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
