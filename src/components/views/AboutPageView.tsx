import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Building2, Compass, GraduationCap, HardHat, Landmark, Rocket } from 'lucide-react';
import { ASSETS } from '../../data/content';
import { ABOUT_TABS } from '../../data/detailedContent';
import { GoldHighlight, Reveal } from '../Reveal';
import { MagneticButton } from '../MagneticButton';

interface AboutPageViewProps {
  onOpenConsultation: (serviceTitle?: string) => void;
  onBackHome: () => void;
}

type AboutTabKey = 'firma' | 'ciclo' | 'clientes';

const TABS: { id: AboutTabKey; label: string }[] = [
  { id: 'firma', label: 'Quiénes Somos y Valores' },
  { id: 'ciclo', label: 'El Ciclo de Valor Gotta' },
  { id: 'clientes', label: 'A Quiénes Atendemos' },
];

const SEGMENT_ICONS = [HardHat, Building2, Landmark, Rocket, GraduationCap];

export const AboutPageView: React.FC<AboutPageViewProps> = ({
  onOpenConsultation,
  onBackHome,
}) => {
  const [activeTab, setActiveTab] = useState<AboutTabKey>('firma');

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
          <h1 className="font-display font-medium text-[34px] sm:text-[46px] lg:text-[52px] leading-[1.1] tracking-[-0.02em] text-[#3B3B3F] text-balance">
            No operamos como gestores; somos tu{' '}
            <GoldHighlight className="font-semibold">arquitecto financiero</GoldHighlight>
          </h1>
          <p className="mt-4 text-[15.5px] leading-relaxed text-[#5B5B61]">
            Gotta Strategy integra bajo una misma firma el blindaje fiscal-tributario, la
            contabilidad corporativa, la auditoría (interna, externa y forense) y la ingeniería y
            análisis de costos para organizaciones privadas y públicas.
          </p>
        </Reveal>

        {/* Sub-tabs */}
        <div
          role="tablist"
          aria-label="Secciones de Nosotros"
          className="mt-9 inline-flex flex-wrap gap-2 p-2 rounded-2xl bg-[#F5F5F2] border border-[#C99A3B]/15"
        >
          {TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-2.5 rounded-xl font-display text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer ${
                  active
                    ? 'bg-white text-[#3B3B3F] shadow-[0_6px_20px_rgba(0,0,0,0.06)] ring-1 ring-[#C99A3B]/35 font-semibold'
                    : 'text-[#5B5B61] hover:text-[#3B3B3F] hover:bg-white/60'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'firma' && (
            <motion.div
              key="firma"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
              className="mt-8 space-y-8"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
                <div className="lg:col-span-5 rounded-3xl overflow-hidden shadow-[0_16px_45px_rgba(0,0,0,0.08)] bg-[#F4F4F1] min-h-[280px]">
                  <img
                    src={ASSETS.whyUsImage}
                    alt="Consultoría financiera, auditoría e ingeniería de costos en Gotta Strategy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="lg:col-span-7 rounded-3xl bg-white p-7 sm:p-9 border border-[#C99A3B]/20 shadow-[0_10px_35px_rgba(0,0,0,0.04)] flex flex-col justify-center">
                  <Compass className="w-7 h-7 text-[#C99A3B] mb-4" strokeWidth={1.6} />
                  <h2 className="font-display text-[22px] sm:text-[25px] font-semibold text-[#3B3B3F] mb-4">
                    Propuesta de Valor y Esencia Corporativa
                  </h2>
                  <div className="space-y-3.5 text-[15px] leading-[1.72] text-[#55555B]">
                    {ABOUT_TABS.firma.essenceParagraphs.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <h2 className="font-display text-[24px] sm:text-[28px] font-medium text-[#3B3B3F] mb-5">
                  Valores y{' '}
                  <GoldHighlight className="font-semibold">Personalidad de Marca</GoldHighlight>
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                  {ABOUT_TABS.firma.values.map((val, idx) => (
                    <div
                      key={val.title}
                      className="rounded-2xl bg-white p-6 border border-[#C99A3B]/18 shadow-[0_8px_28px_rgba(0,0,0,0.04)]"
                    >
                      <span className="font-display text-xs font-semibold tracking-[0.2em] text-[#C99A3B]">
                        0{idx + 1}.
                      </span>
                      <h3 className="font-display text-[16.5px] font-semibold text-[#3B3B3F] mt-2 leading-snug">
                        {val.title}
                      </h3>
                      <p className="mt-2 text-[13.5px] leading-relaxed text-[#6B6B70]">
                        {val.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'ciclo' && (
            <motion.div
              key="ciclo"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
              className="mt-8 space-y-7"
            >
              <div className="max-w-3xl">
                <h2 className="font-display text-[25px] sm:text-[30px] font-medium text-[#3B3B3F]">
                  Nuestro Modelo Operativo:{' '}
                  <GoldHighlight className="font-semibold">
                    El Ciclo de Valor Gotta Strategy
                  </GoldHighlight>
                </h2>
                <p className="mt-2.5 text-[15px] leading-relaxed text-[#5B5B61]">
                  Intervenimos en cada etapa crítica de la organización, tanto en el ámbito privado
                  como en el público:
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {ABOUT_TABS.valueCycle.map((item) => (
                  <div
                    key={item.step}
                    className="rounded-3xl bg-white p-7 border border-[#C99A3B]/20 shadow-[0_12px_36px_rgba(0,0,0,0.045)] flex flex-col"
                  >
                    <span className="font-display text-sm font-semibold tracking-[0.2em] text-[#C99A3B]">
                      {item.step}.
                    </span>
                    <h3 className="font-display text-[20px] font-semibold text-[#3B3B3F] mt-2">
                      {item.verb}
                    </h3>
                    <p className="mt-3 text-[14.5px] leading-[1.68] text-[#5B5B61]">
                      {item.summary}
                    </p>
                  </div>
                ))}
              </div>

              <div className="rounded-3xl bg-[#FAFAF8] border border-[#C99A3B]/20 p-7 sm:p-9 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                <div className="max-w-xl">
                  <h3 className="font-display text-[22px] font-semibold text-[#3B3B3F]">
                    ¿En qué etapa del Ciclo de Valor se encuentra tu organización?
                  </h3>
                  <p className="mt-1.5 text-[14.5px] text-[#6B6B70]">
                    Conversemos en Caracas (bajo agenda previa) o en nuestra oficina de San Juan de
                    los Morros.
                  </p>
                </div>
                <MagneticButton
                  variant="primary"
                  size="md"
                  showArrow
                  onClick={() => onOpenConsultation('Diagnóstico Financiero y de Control Integral')}
                >
                  Agendar Diagnóstico
                </MagneticButton>
              </div>
            </motion.div>
          )}

          {activeTab === 'clientes' && (
            <motion.div
              key="clientes"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
              className="mt-8 space-y-8"
            >
              <div className="max-w-3xl">
                <h2 className="font-display text-[25px] sm:text-[30px] font-medium text-[#3B3B3F]">
                  A Quiénes{' '}
                  <GoldHighlight className="font-semibold">Atendemos</GoldHighlight>
                </h2>
                <p className="mt-2.5 text-[15px] leading-relaxed text-[#5B5B61]">
                  Acompañamos a organizaciones del sector privado y la administración pública con
                  soluciones técnicas a la medida de su operación.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {ABOUT_TABS.clientSegments.map((segment, idx) => {
                  const Icon = SEGMENT_ICONS[idx % SEGMENT_ICONS.length];
                  return (
                    <div
                      key={segment.id}
                      className="rounded-3xl bg-white p-7 border border-[#C99A3B]/20 shadow-[0_12px_36px_rgba(0,0,0,0.045)] flex flex-col"
                    >
                      <div className="w-12 h-12 rounded-2xl bg-[#FAF6EC] border border-[#C99A3B]/25 text-[#C99A3B] flex items-center justify-center mb-4">
                        <Icon className="w-6 h-6" strokeWidth={1.7} />
                      </div>
                      <h3 className="font-display text-[19px] font-semibold text-[#3B3B3F] leading-snug">
                        {segment.title}
                      </h3>
                      <p className="mt-2.5 text-[14.5px] leading-[1.68] text-[#55555B]">
                        {segment.description}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="text-center pt-2">
                <MagneticButton
                  variant="primary"
                  size="md"
                  showArrow
                  onClick={() => onOpenConsultation()}
                >
                  Solicitar Propuesta para tu Organización
                </MagneticButton>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
