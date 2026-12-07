import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ShieldCheck, TrendingUp, Gem, Handshake, Target } from 'lucide-react';
import { ASSETS, WHY_US_SECTION, type WhyUsBenefit } from '../data/content';
import { GoldHighlight, Reveal } from './Reveal';
import { MagneticButton } from './MagneticButton';

interface WhyUsProps {
  onLearnMore: () => void;
}

const BenefitIcon: React.FC<{ icon: WhyUsBenefit['icon'] }> = ({ icon }) => {
  const iconProps = {
    className: 'w-5 h-5 text-[#C99A3B] shrink-0 transition-transform duration-200 group-hover:scale-110',
    strokeWidth: 1.7,
    'aria-hidden': true as const,
  };

  switch (icon) {
    case 'shield':
      return <ShieldCheck {...iconProps} />;
    case 'chart':
      return <TrendingUp {...iconProps} />;
    case 'diamond':
      return <Gem {...iconProps} />;
    case 'handshake':
      return <Handshake {...iconProps} />;
    case 'target':
    default:
      return <Target {...iconProps} />;
  }
};

export const WhyUs: React.FC<WhyUsProps> = ({ onLearnMore }) => {
  const imageContainerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion() ?? false;
  const [imgError, setImgError] = useState(false);

  const { scrollYProgress } = useScroll({
    target: imageContainerRef,
    offset: ['start end', 'end start'],
  });

  // Internal parallax + subtle zoom on photo inside rounded container
  const imgY = useTransform(scrollYProgress, [0, 1], ['-7%', '7%']);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.15]);

  return (
    <section id="nosotros" className="relative z-10 py-14 sm:py-20 bg-white">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 xl:gap-10 items-center">
          {/* Column 1: Executive Financial Analysis Photograph with Internal Parallax */}
          <Reveal variant="fade-left" className="lg:col-span-5">
            <div
              ref={imageContainerRef}
              className="relative overflow-hidden rounded-2xl shadow-[0_18px_50px_rgba(0,0,0,0.09)] aspect-[4/3] bg-[#F4F4F1]"
            >
              {!imgError ? (
                <motion.img
                  src={ASSETS.whyUsImage}
                  alt="Ejecutivo analizando reportes financieros y estrategia de costos en GOTTA Strategy"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  style={prefersReduced ? undefined : { y: imgY, scale: imgScale }}
                  className="w-full h-full object-cover will-change-transform"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#FAFAF8] to-[#EFECE4] p-6 text-center">
                  <TrendingUp className="w-10 h-10 text-[#C99A3B] mb-2" strokeWidth={1.5} />
                  <p className="font-display text-sm font-medium text-[#3B3B3F]">
                    Estrategia Financiera y Control
                  </p>
                </div>
              )}

              {/* Subtle warm rim sheen */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-black/[0.05]"
              />
            </div>
          </Reveal>

          {/* Column 2: Editorial Copy & CTA */}
          <Reveal variant="fade-up" delay={0.1} className="lg:col-span-4">
            <h2 className="font-display font-medium text-[30px] sm:text-[36px] xl:text-[38px] leading-[1.15] tracking-[-0.015em] text-[#3B3B3F] text-balance">
              <span className="block">{WHY_US_SECTION.titleLine1}</span>
              <span>
                {WHY_US_SECTION.titleLine2Prefix}
                <GoldHighlight className="font-semibold">
                  {WHY_US_SECTION.titleLine2Highlight}
                </GoldHighlight>
              </span>
            </h2>

            <p className="mt-5 text-[15px] leading-[1.7] text-[#5B5B61]">
              {WHY_US_SECTION.description}
            </p>

            <div className="mt-7">
              <MagneticButton variant="primary" size="md" showArrow onClick={onLearnMore}>
                {WHY_US_SECTION.cta}
              </MagneticButton>
            </div>
          </Reveal>

          {/* Column 3: Brand Values List Separated by Thin Vertical Gold Divider */}
          <Reveal variant="fade-right" delay={0.18} className="lg:col-span-3">
            <div className="lg:border-l lg:border-[#C99A3B]/35 lg:pl-7 pt-6 lg:pt-1 border-t lg:border-t-0 border-[#C99A3B]/25">
              <ul className="space-y-4">
                {WHY_US_SECTION.benefits.map((benefit, idx) => (
                  <motion.li
                    key={benefit.id}
                    initial={prefersReduced ? { opacity: 1 } : { opacity: 0, x: 14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{
                      duration: 0.65,
                      delay: 0.12 + idx * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group flex items-start gap-3.5"
                  >
                    <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-[#C99A3B]/[0.07] group-hover:bg-[#C99A3B]/[0.14] transition-colors shrink-0 mt-0.5">
                      <BenefitIcon icon={benefit.icon} />
                    </span>
                    <div className="min-w-0">
                      <span className="block font-display font-semibold text-[14px] leading-[1.3] text-[#3B3B3F] group-hover:text-[#A97A24] transition-colors">
                        {benefit.label}
                      </span>
                      <span className="block text-[12px] leading-[1.45] text-[#6B6B70] mt-0.5">
                        {benefit.detail}
                      </span>
                    </div>
                  </motion.li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
