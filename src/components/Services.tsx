import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';
import { SERVICES_SECTION, type ServiceItem } from '../data/content';
import { GoldHighlight, Reveal } from './Reveal';

interface ServicesProps {
  onSelectService: (serviceId: string) => void;
}

const EASE_LUXURY: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Custom linear gold SVG icons faithfully matching the corporate aesthetic of GOTTA STRATEGY
 * with subtle draw-on stroke animation when entering the viewport.
 */
const ServiceIcon: React.FC<{ icon: ServiceItem['icon']; reduced: boolean }> = ({ icon, reduced }) => {
  const strokeAnim = reduced
    ? {}
    : {
        initial: { pathLength: 0, opacity: 0.25 },
        whileInView: { pathLength: 1, opacity: 1 },
        viewport: { once: true, amount: 0.4 },
        transition: { duration: 1.0, ease: EASE_LUXURY },
      };

  switch (icon) {
    case 'tax':
      return (
        <svg viewBox="0 0 44 44" fill="none" className="w-10 h-10 text-[#C99A3B]" aria-hidden="true">
          <motion.path
            d="M12 6H27L34 13V36C34 37.6569 32.6569 39 31 39H12C10.3431 39 9 37.6569 9 36V9C9 7.34315 10.3431 6 12 6Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            {...strokeAnim}
          />
          <motion.path
            d="M26 6V14H34"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            {...strokeAnim}
          />
          <motion.path
            d="M14.5 21H28.5M14.5 26.5H28.5M14.5 32H22.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            {...strokeAnim}
          />
          <motion.path
            d="M15.5 14.5H20.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            {...strokeAnim}
          />
        </svg>
      );

    case 'accounting':
      return (
        <svg viewBox="0 0 44 44" fill="none" className="w-10 h-10 text-[#C99A3B]" aria-hidden="true">
          <motion.path
            d="M8 36H36"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            {...strokeAnim}
          />
          <motion.rect
            x="11"
            y="25"
            width="5"
            height="11"
            rx="1"
            stroke="currentColor"
            strokeWidth="1.75"
            {...strokeAnim}
          />
          <motion.rect
            x="19.5"
            y="20"
            width="5"
            height="16"
            rx="1"
            stroke="currentColor"
            strokeWidth="1.75"
            {...strokeAnim}
          />
          <motion.rect
            x="28"
            y="14"
            width="5"
            height="22"
            rx="1"
            stroke="currentColor"
            strokeWidth="1.75"
            {...strokeAnim}
          />
          <motion.path
            d="M10 19L19 13L25 15.5L34 8M34 8H28.5M34 8V13.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            {...strokeAnim}
          />
        </svg>
      );

    case 'costs':
      return (
        <svg viewBox="0 0 44 44" fill="none" className="w-10 h-10 text-[#C99A3B]" aria-hidden="true">
          <motion.path
            d="M9 28C9 19.8 14.8 13.5 22 13.5C29.2 13.5 35 19.8 35 28"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            {...strokeAnim}
          />
          <motion.path
            d="M18.5 14V11.5C18.5 10.1 19.6 9 21 9H23C24.4 9 25.5 10.1 25.5 11.5V14"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            {...strokeAnim}
          />
          <motion.path
            d="M17.5 15V22.5M26.5 15V22.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            {...strokeAnim}
          />
          <motion.path
            d="M6.5 28H37.5C38.3 28 39 28.7 39 29.5V31C39 32.1 38.1 33 37 33H7C5.9 33 5 32.1 5 31V29.5C5 28.7 5.7 28 6.5 28Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
            {...strokeAnim}
          />
        </svg>
      );

    case 'audit':
      return (
        <svg viewBox="0 0 44 44" fill="none" className="w-10 h-10 text-[#C99A3B]" aria-hidden="true">
          <motion.circle
            cx="20"
            cy="20"
            r="11"
            stroke="currentColor"
            strokeWidth="1.75"
            {...strokeAnim}
          />
          <motion.path
            d="M28.2 28.2L36.5 36.5"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            {...strokeAnim}
          />
          <motion.path
            d="M15.5 20.5L18.5 23.5L25 16.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            {...strokeAnim}
          />
        </svg>
      );

    case 'consulting':
    default:
      return (
        <svg viewBox="0 0 44 44" fill="none" className="w-10 h-10 text-[#C99A3B]" aria-hidden="true">
          <motion.path
            d="M7 22L13 15.5C14.5 14 16.8 14 18.5 15.2L22 17.8L25.5 15.2C27.2 14 29.5 14 31 15.5L37 22"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            {...strokeAnim}
          />
          <motion.path
            d="M11.5 25L19.2 31.8C20.8 33.2 23.2 33.2 24.8 31.8L33 24.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            {...strokeAnim}
          />
          <motion.path
            d="M17.5 21.5L22 25.5L27 21M19 27.5L23.5 31.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            {...strokeAnim}
          />
        </svg>
      );
  }
};

interface ServiceCardProps {
  item: ServiceItem;
  index: number;
  onSelect: (title: string) => void;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ item, index, onSelect }) => {
  const cardRef = useRef<HTMLButtonElement>(null);
  const prefersReduced = useReducedMotion() ?? false;

  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), {
    stiffness: 260,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-7, 7]), {
    stiffness: 260,
    damping: 22,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (prefersReduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      initial={
        prefersReduced
          ? { opacity: 0 }
          : { opacity: 0, y: 32, rotateX: 8, scale: 0.96 }
      }
      whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.85,
        delay: index * 0.12,
        ease: EASE_LUXURY,
      }}
      style={{ perspective: 900 }}
      className="h-full"
    >
      <motion.button
        ref={cardRef}
        type="button"
        onClick={() => onSelect(item.id)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          prefersReduced
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
        }
        whileHover={prefersReduced ? undefined : { y: -6 }}
        transition={{ duration: 0.25, ease: EASE_LUXURY }}
        data-interactive="true"
        className="group gotta-card relative w-full h-full rounded-2xl px-5 py-7 flex flex-col items-center text-center transition-all duration-300 cursor-pointer"
      >
        {/* Subtle illuminated gold rim gradient on hover */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background:
              'radial-gradient(circle at 50% 0%, rgba(224,178,90,0.12) 0%, rgba(255,255,255,0) 68%)',
          }}
        />

        {/* Icon with hover micro-elevation */}
        <div className="relative mb-4 flex items-center justify-center w-12 h-12 transition-transform duration-300 ease-out group-hover:-translate-y-1 group-hover:scale-110">
          <ServiceIcon icon={item.icon} reduced={prefersReduced} />
        </div>

        <h3 className="relative font-display font-semibold text-[16px] leading-[1.3] text-[#3B3B3F] group-hover:text-[#2A2A2D] transition-colors">
          {item.title}
        </h3>

        <p className="relative mt-2.5 text-[13px] leading-[1.55] text-[#6B6B70]">
          {item.description}
        </p>

        {/* Subtle detail link cue & golden underline */}
        <div className="mt-auto pt-4 flex flex-col items-center gap-2">
          <span className="font-display text-[11.5px] font-semibold text-[#C99A3B] opacity-75 group-hover:opacity-100 transition-opacity">
            Ver detalle →
          </span>
          <span
            aria-hidden="true"
            className="block w-8 h-[2px] rounded-full bg-[#C99A3B]/30 group-hover:w-14 group-hover:bg-[#C99A3B] transition-all duration-300"
          />
        </div>
      </motion.button>
    </motion.div>
  );
};

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  return (
    <section
      id="servicios"
      className="relative z-10 py-14 sm:py-20 bg-gradient-to-b from-white via-[#FAFAF8]/60 to-white"
    >
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        {/* Centered Eyebrow with Golden Side Rules */}
        <Reveal variant="fade-up" className="text-center">
          <div className="flex items-center justify-center gap-4 mb-3.5">
            <span className="h-[1px] w-14 sm:w-28 bg-gradient-to-r from-transparent via-[#C99A3B]/45 to-[#C99A3B]/75" />
            <span className="eyebrow-gold whitespace-nowrap">{SERVICES_SECTION.eyebrow}</span>
            <span className="h-[1px] w-14 sm:w-28 bg-gradient-to-l from-transparent via-[#C99A3B]/45 to-[#C99A3B]/75" />
          </div>

          <h2 className="font-display font-medium text-[28px] sm:text-[36px] lg:text-[40px] leading-[1.18] tracking-[-0.015em] text-[#3B3B3F] text-balance max-w-3xl mx-auto">
            {SERVICES_SECTION.titlePrefix}
            <GoldHighlight className="font-semibold">{SERVICES_SECTION.titleHighlight}</GoldHighlight>
          </h2>
        </Reveal>

        {/* Responsive 5 / 3 / 2 / 1 Grid */}
        <div className="mt-11 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {SERVICES_SECTION.items.map((item, idx) => (
            <ServiceCard key={item.id} item={item} index={idx} onSelect={onSelectService} />
          ))}
        </div>
      </div>
    </section>
  );
};
