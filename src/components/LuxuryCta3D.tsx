import React, { useMemo, useRef } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { GoldHighlight, Reveal } from './Reveal';
import { MagneticButton } from './MagneticButton';

interface LuxuryCta3DProps {
  onOpenConsultation: () => void;
  onExploreServices: () => void;
}

const HIGHLIGHTS = [
  'Diagnóstico confidencial',
  'Blindaje fiscal a la medida',
  'Respuesta ejecutiva en 24h',
];

export const LuxuryCta3D: React.FC<LuxuryCta3DProps> = ({
  onOpenConsultation,
  onExploreServices,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion() ?? false;

  // Scroll-linked subtle parallax depth for the 3D centerpiece sculpture
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const sculptureScrollY = useTransform(scrollYProgress, [0, 1], [24, -24]);
  const ringScrollRotate = useTransform(scrollYProgress, [0, 1], [-12, 18]);

  // Interactive 3D tilt + golden light reflection following mouse cursor
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const cardRotateY = useSpring(useTransform(rawX, [-0.5, 0.5], [-4.5, 4.5]), {
    stiffness: 150,
    damping: 22,
  });
  const cardRotateX = useSpring(useTransform(rawY, [-0.5, 0.5], [4, -4]), {
    stiffness: 150,
    damping: 22,
  });
  const sculptureRotateY = useSpring(useTransform(rawX, [-0.5, 0.5], [-16, 16]), {
    stiffness: 170,
    damping: 20,
  });
  const sculptureRotateX = useSpring(useTransform(rawY, [-0.5, 0.5], [14, -14]), {
    stiffness: 170,
    damping: 20,
  });

  const sheenX = useSpring(useTransform(rawX, [-0.5, 0.5], ['15%', '85%']), {
    stiffness: 120,
    damping: 24,
  });
  const sheenY = useSpring(useTransform(rawY, [-0.5, 0.5], ['15%', '85%']), {
    stiffness: 120,
    damping: 24,
  });
  const sheenBackground = useTransform(
    [sheenX, sheenY],
    ([x, y]) =>
      `radial-gradient(circle at ${x} ${y}, rgba(242,202,114,0.28) 0%, rgba(201,154,59,0.08) 32%, rgba(255,255,255,0) 68%)`
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    rawX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const goldParticles = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        id: i,
        left: `${8 + ((i * 17) % 84)}%`,
        top: `${10 + ((i * 23) % 78)}%`,
        size: 3 + (i % 3) * 1.5,
        duration: 4.2 + (i % 4) * 1.1,
        delay: (i % 5) * 0.4,
      })),
    []
  );

  return (
    <section
      aria-labelledby="luxury-cta-3d-heading"
      className="relative z-10 py-14 sm:py-20 lg:py-24 bg-gradient-to-b from-white via-[#FCFBF7] to-white"
    >
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8" style={{ perspective: '1600px' }}>
        <Reveal variant="fade-up">
          <motion.div
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={
              prefersReduced
                ? undefined
                : {
                    rotateX: cardRotateX,
                    rotateY: cardRotateY,
                    transformStyle: 'preserve-3d',
                  }
            }
            className="relative overflow-hidden rounded-[32px] sm:rounded-[40px] bg-gradient-to-br from-white via-[#FDFBF4] to-[#F7EEDB] border border-[#C99A3B]/35 shadow-[0_30px_90px_-24px_rgba(201,154,59,0.28),0_12px_32px_rgba(0,0,0,0.04)] px-6 py-11 sm:px-12 sm:py-16 lg:px-16 lg:py-20"
          >
            {/* Top luxury brushed-gold metallic crown hairline */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-transparent via-[#D8A846] to-transparent"
            />

            {/* Subtle architectural champagne marble grid texture */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.35]"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(201,154,59,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(201,154,59,0.08) 1px, transparent 1px)',
                backgroundSize: '48px 48px',
              }}
            />

            {/* Interactive cursor-reactive golden light sheen */}
            {!prefersReduced && (
              <motion.div
                aria-hidden="true"
                style={{ background: sheenBackground }}
                className="pointer-events-none absolute inset-0 z-[1]"
              />
            )}

            {/* Soft luminous gold atmospheric aura behind right 3D sculpture */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 top-1/2 -translate-y-1/2 w-[380px] h-[380px] sm:w-[480px] sm:h-[480px] rounded-full bg-[radial-gradient(circle,rgba(235,193,103,0.34)_0%,rgba(235,193,103,0.08)_48%,rgba(255,255,255,0)_72%)] blur-2xl"
            />

            {/* Floating golden micro-particles */}
            {!prefersReduced && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-[2] overflow-hidden"
              >
                {goldParticles.map((p) => (
                  <motion.span
                    key={p.id}
                    style={{
                      left: p.left,
                      top: p.top,
                      width: p.size,
                      height: p.size,
                    }}
                    animate={{
                      y: [0, -18, 0],
                      opacity: [0.22, 0.8, 0.22],
                      scale: [0.9, 1.25, 0.9],
                    }}
                    transition={{
                      duration: p.duration,
                      delay: p.delay,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="absolute rounded-full bg-gradient-to-br from-[#F3D07E] to-[#C99A3B] shadow-[0_0_8px_rgba(201,154,59,0.55)]"
                  />
                ))}
              </div>
            )}

            {/* Two-Column Executive Content + Interactive 3D Sculptural Centerpiece */}
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
              {/* Left Column: High-Impact Gold & Charcoal Executive Call to Action */}
              <div className="lg:col-span-7 text-center lg:text-left">
                <h2
                  id="luxury-cta-3d-heading"
                  className="font-display font-medium text-[30px] sm:text-[40px] lg:text-[46px] xl:text-[50px] leading-[1.1] tracking-[-0.02em] text-[#2D2D32] text-balance"
                >
                  Convierte tus números en una{' '}
                  <GoldHighlight className="font-semibold">
                    ventaja competitiva imparable
                  </GoldHighlight>
                </h2>

                <p className="mt-5 text-[15px] sm:text-[16.5px] leading-[1.7] text-[#55555B] max-w-[590px] mx-auto lg:mx-0">
                  Agenda una sesión privada con nuestros especialistas en estrategia tributaria,
                  contabilidad corporativa e ingeniería de costos. Diseñamos un plan a la medida para
                  blindar tu patrimonio y potenciar la rentabilidad real de tu operación.
                </p>

                {/* Three Crisp Executive Assurances */}
                <div className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2.5">
                  {HIGHLIGHTS.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[#3B3B3F]"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-[#C99A3B] shrink-0"
                        strokeWidth={2}
                      />
                      <span>{item}</span>
                    </span>
                  ))}
                </div>

                {/* Dual Luxury CTAs */}
                <div className="mt-8 sm:mt-9 flex flex-wrap items-center justify-center lg:justify-start gap-3.5 sm:gap-4">
                  <MagneticButton
                    variant="primary"
                    size="lg"
                    showArrow
                    onClick={onOpenConsultation}
                    className="shadow-[0_16px_38px_-8px_rgba(201,154,59,0.52)]"
                  >
                    Agenda tu Asesoría Privada
                  </MagneticButton>

                  <MagneticButton
                    variant="secondary"
                    size="lg"
                    onClick={onExploreServices}
                    className="!bg-white/95 hover:!bg-white"
                  >
                    Explorar Soluciones
                  </MagneticButton>
                </div>
              </div>

              {/* Right Column: Interactive 3D Sculptural Gold & White Centerpiece */}
              <div
                className="lg:col-span-5 relative flex items-center justify-center py-4 lg:py-0"
                style={{ perspective: '1000px' }}
              >
                {/* Layered 3D Floating Champagne Orbital Rings */}
                <motion.div
                  aria-hidden="true"
                  style={prefersReduced ? undefined : { rotate: ringScrollRotate }}
                  className="pointer-events-none absolute w-[250px] h-[250px] sm:w-[320px] sm:h-[320px] lg:w-[350px] lg:h-[350px] rounded-full border border-[#C99A3B]/30"
                />
                <motion.div
                  aria-hidden="true"
                  animate={prefersReduced ? undefined : { rotate: 360 }}
                  transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
                  className="pointer-events-none absolute w-[290px] h-[290px] sm:w-[365px] sm:h-[365px] lg:w-[400px] lg:h-[400px] rounded-full border border-dashed border-[#C99A3B]/25"
                />

                {/* Interactive 3D Floating Sculpture */}
                <motion.div
                  style={
                    prefersReduced
                      ? undefined
                      : {
                          y: sculptureScrollY,
                          rotateX: sculptureRotateX,
                          rotateY: sculptureRotateY,
                          transformStyle: 'preserve-3d',
                        }
                  }
                  className="relative z-10 w-[260px] h-[260px] sm:w-[330px] sm:h-[330px] lg:w-[370px] lg:h-[370px] flex items-center justify-center"
                >
                  <motion.img
                    src="/src/assets/images/gotta_isotipo_3d_transparent.png"
                    alt="Isotipo 3D oficial de GOTTA Strategy en dorado cepillado y grafito"
                    loading="lazy"
                    decoding="async"
                    animate={
                      prefersReduced
                        ? undefined
                        : { y: [0, -10, 0], rotate: [-1.2, 1.2, -1.2] }
                    }
                    transition={{
                      duration: 6.2,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="w-[86%] h-[86%] object-contain drop-shadow-[0_24px_34px_rgba(120,86,22,0.28)] select-none pointer-events-none"
                  />
                </motion.div>

                {/* Soft Grounded 3D Contact Shadow underneath the floating sculpture */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-1 sm:bottom-2 w-44 sm:w-56 h-5 rounded-full bg-[#C99A3B]/20 blur-xl"
                />
              </div>
            </div>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
};
