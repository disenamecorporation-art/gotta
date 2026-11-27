import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ASSETS, CTA_BANNER_CONTENT } from '../data/content';
import { GoldHighlight, Reveal } from './Reveal';
import { MagneticButton } from './MagneticButton';

interface CtaBannerProps {
  onOpenConsultation: () => void;
}

export const CtaBanner: React.FC<CtaBannerProps> = ({ onOpenConsultation }) => {
  const bannerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion() ?? false;
  const [bgError, setBgError] = useState(false);

  const { scrollYProgress } = useScroll({
    target: bannerRef,
    offset: ['start end', 'end start'],
  });

  // Architectural glass facade moves slower than foreground content
  const bgY = useTransform(scrollYProgress, [0, 1], ['-10%', '10%']);

  return (
    <section id="contacto" className="relative z-10 py-10 sm:py-14 bg-white">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        <Reveal variant="fade-up">
          <div
            ref={bannerRef}
            className="relative overflow-hidden rounded-[22px] bg-[#F4F4F2] border border-[#C99A3B]/15 shadow-[0_14px_45px_rgba(0,0,0,0.05)] px-7 py-10 sm:px-12 sm:py-14"
          >
            {/* Right-side diffused architectural glass facade with vertical scroll parallax */}
            {!bgError && (
              <motion.div
                style={prefersReduced ? undefined : { y: bgY }}
                className="pointer-events-none absolute inset-y-[-18%] right-0 w-full md:w-[62%] opacity-65 select-none"
                aria-hidden="true"
              >
                <img
                  src={ASSETS.ctaBackground}
                  alt=""
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setBgError(true)}
                  className="w-full h-full object-cover object-right"
                />
              </motion.div>
            )}

            {/* Smooth editorial gradient scrim guaranteeing crisp contrast on left copy */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(95deg, #F4F4F2 0%, #F4F4F2 42%, rgba(244,244,242,0.82) 64%, rgba(244,244,242,0.28) 100%)',
              }}
            />

            {/* Foreground CTA Content */}
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
              <div className="max-w-[540px]">
                <h2 className="font-display font-medium text-[28px] sm:text-[36px] xl:text-[40px] leading-[1.15] tracking-[-0.015em] text-[#3B3B3F] text-balance">
                  <span className="block">{CTA_BANNER_CONTENT.titleLine1}</span>
                  <GoldHighlight className="font-semibold">
                    {CTA_BANNER_CONTENT.titleLine2Highlight}
                  </GoldHighlight>
                </h2>

                <p className="mt-4 text-[15.5px] leading-[1.65] text-[#55555B]">
                  {CTA_BANNER_CONTENT.description}
                </p>
              </div>

              <div className="shrink-0">
                <MagneticButton
                  variant="primary"
                  size="lg"
                  showArrow
                  onClick={onOpenConsultation}
                >
                  {CTA_BANNER_CONTENT.cta}
                </MagneticButton>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
