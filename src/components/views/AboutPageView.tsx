import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Award, Compass, ShieldCheck, Users } from 'lucide-react';
import { ASSETS } from '../../data/content';
import { ABOUT_TABS } from '../../data/detailedContent';
import { GoldHighlight, Reveal } from '../Reveal';
import { MagneticButton } from '../MagneticButton';

interface AboutPageViewProps {
  onOpenConsultation: (serviceTitle?: string) => void;
  onBackHome: () => void;
}

type AboutTabKey = 'firma' | 'metodologia' | 'equipo';

const TABS: { id: AboutTabKey; label: string }[] = [
  { id: 'firma', label: 'Nuestra Firma y Valores' },
  { id: 'metodologia', label: 'Metodología GOTTA' },
  { id: 'equipo', label: 'Equipo Directivo' },
];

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
          <p className="eyebrow-gold mb-3">SOBRE GOTTA STRATEGY</p>
          <h1 className="font-display font-medium text-[34px] sm:text-[46px] lg:text-[52px] leading-[1.1] tracking-[-0.02em] text-[#3B3B3F] text-balance">
            Más que consultores, somos{' '}
            <GoldHighlight className="font-semibold">aliados de junta directiva</GoldHighlight>
          </h1>
          <p className="mt-4 text-[15.5px] leading-relaxed text-[#5B5B61]">
            Con más de 10 años asesorando empresas en Caracas y toda Venezuela, combinamos rigor
            contable, estrategia fiscal e ingeniería de costos en una sola firma boutique.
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
                    alt="Consultoría financiera estratégica en GOTTA Strategy Caracas"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="rounded-3xl bg-white p-7 border border-[#C99A3B]/20 shadow-[0_10px_35px_rgba(0,0,0,0.04)] flex flex-col justify-between">
                    <div>
                      <Compass className="w-7 h-7 text-[#C99A3B] mb-4" strokeWidth={1.6} />
                      <p className="eyebrow-gold mb-2">NUESTRA MISIÓN</p>
                      <p className="text-[14.5px] leading-[1.7] text-[#55555B]">
                        {ABOUT_TABS.firma.mission}
                      </p>
                    </div>
                  </div>
                  <div className="rounded-3xl bg-[#181B24] text-white p-7 flex flex-col justify-between">
                    <div>
                      <Award className="w-7 h-7 text-[#E6BD6A] mb-4" strokeWidth={1.6} />
                      <p className="font-display text-[11px] font-semibold tracking-[0.26em] uppercase text-[#E6BD6A] mb-2">
                        NUESTRA VISIÓN
                      </p>
                      <p className="text-[14.5px] leading-[1.7] text-white/80">
                        {ABOUT_TABS.firma.vision}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {ABOUT_TABS.firma.values.map((val, idx) => (
                  <div
                    key={val.title}
                    className="rounded-2xl bg-white p-6 border border-[#3B3B3F]/8 shadow-[0_8px_28px_rgba(0,0,0,0.04)]"
                  >
                    <span className="font-display text-xs font-semibold tracking-[0.2em] text-[#C99A3B]">
                      0{idx + 1}.
                    </span>
                    <h3 className="font-display text-[17px] font-semibold text-[#3B3B3F] mt-2">
                      {val.title}
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-[#6B6B70]">
                      {val.description}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'metodologia' && (
            <motion.div
              key="metodologia"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
              className="mt-8 space-y-7"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {ABOUT_TABS.methodology.map((item) => (
                  <div
                    key={item.phase}
                    className="rounded-3xl bg-white p-7 border border-[#C99A3B]/20 shadow-[0_12px_36px_rgba(0,0,0,0.045)]"
                  >
                    <div className="flex items-center justify-between gap-3 text-xs">
                      <span className="eyebrow-gold">{item.phase}</span>
                      <span className="text-[#6B6B70] font-medium">{item.duration}</span>
                    </div>
                    <h3 className="font-display text-[21px] font-semibold text-[#3B3B3F] mt-3">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#5B5B61]">
                      {item.summary}
                    </p>
                  </div>
                ))}
              </div>

              <div className="rounded-3xl bg-[#FAFAF8] border border-[#C99A3B]/20 p-7 sm:p-9 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                <div className="max-w-xl">
                  <div className="flex items-center gap-2 text-[#C99A3B] mb-2">
                    <ShieldCheck className="w-5 h-5" />
                    <span className="eyebrow-gold">ENFOQUE INTEGRAL</span>
                  </div>
                  <h3 className="font-display text-[22px] font-semibold text-[#3B3B3F]">
                    ¿Quieres aplicar nuestra metodología 360° en tu organización?
                  </h3>
                  <p className="mt-1.5 text-[14.5px] text-[#6B6B70]">
                    Inicia con una sesión diagnóstica con nuestros socios directores en Caracas.
                  </p>
                </div>
                <MagneticButton
                  variant="primary"
                  size="md"
                  showArrow
                  onClick={() => onOpenConsultation('Diagnóstico Financiero Integral')}
                >
                  Agendar Diagnóstico
                </MagneticButton>
              </div>
            </motion.div>
          )}

          {activeTab === 'equipo' && (
            <motion.div
              key="equipo"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
              className="mt-8"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {ABOUT_TABS.team.map((member) => (
                  <div
                    key={member.id}
                    className="rounded-3xl bg-white p-7 border border-[#C99A3B]/20 shadow-[0_12px_36px_rgba(0,0,0,0.045)] flex flex-col sm:flex-row gap-5 items-start"
                  >
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#3B3B3F] to-[#232327] text-[#E6BD6A] font-display font-semibold text-xl flex items-center justify-center shrink-0 ring-1 ring-[#C99A3B]/40">
                      {member.initials}
                    </div>
                    <div>
                      <h3 className="font-display text-[19px] font-semibold text-[#3B3B3F]">
                        {member.name}
                      </h3>
                      <p className="text-[13.5px] font-medium text-[#C99A3B] mt-0.5">
                        {member.role}
                      </p>
                      <p className="mt-2 text-[12.5px] text-[#6B6B70]">
                        {member.specialty} · {member.experience}
                      </p>
                      <p className="mt-3 text-[14px] leading-relaxed text-[#55555B]">
                        {member.bio}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 text-center">
                <div className="inline-flex items-center gap-2 text-[13.5px] text-[#6B6B70] mb-4">
                  <Users className="w-4 h-4 text-[#C99A3B]" />
                  <span>Respaldados por un equipo multidisciplinario de contadores, abogados tributarios e ingenieros.</span>
                </div>
                <div>
                  <MagneticButton
                    variant="primary"
                    size="md"
                    showArrow
                    onClick={() => onOpenConsultation()}
                  >
                    Conversar con un Socio Director
                  </MagneticButton>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
