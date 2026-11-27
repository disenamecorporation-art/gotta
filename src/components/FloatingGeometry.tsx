import React from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';

/**
 * Ambient layered geometric gold accents and soft blurred orbs moving at distinct parallax depths.
 */
export const FloatingGeometry: React.FC = () => {
  const prefersReduced = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll();

  const ySlow = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const yMed = useTransform(scrollYProgress, [0, 1], [0, -260]);
  const yReverse = useTransform(scrollYProgress, [0, 1], [-40, 160]);
  const rotateSlow = useTransform(scrollYProgress, [0, 1], [0, 28]);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Top-left subtle champagne ambient wash */}
      <motion.div
        style={prefersReduced ? undefined : { y: ySlow }}
        className="absolute -top-32 -left-24 w-[460px] h-[460px] rounded-full bg-[#E0B25A]/[0.055] blur-[110px]"
      />

      {/* Mid-right refined warm gold glow */}
      <motion.div
        style={prefersReduced ? undefined : { y: yMed }}
        className="absolute top-[42%] -right-32 w-[520px] h-[520px] rounded-full bg-[#C99A3B]/[0.045] blur-[120px]"
      />

      {/* Lower-left delicate geometric architectural frame */}
      <motion.div
        style={prefersReduced ? undefined : { y: yReverse, rotate: rotateSlow }}
        className="absolute top-[68%] -left-12 w-56 h-56 rounded-full border border-[#C99A3B]/[0.12] hidden xl:block"
      />

      {/* Subtle architectural hairline diagonal accent */}
      <motion.svg
        style={prefersReduced ? undefined : { y: ySlow }}
        viewBox="0 0 240 240"
        fill="none"
        className="absolute top-[28%] right-[3%] w-40 h-40 opacity-[0.16] hidden 2xl:block"
      >
        <path
          d="M120 12L216 68V172L120 228L24 172V68L120 12Z"
          stroke="#C99A3B"
          strokeWidth="1"
        />
        <line x1="24" y1="68" x2="216" y2="172" stroke="#C99A3B" strokeWidth="0.6" strokeDasharray="4 6" />
      </motion.svg>
    </div>
  );
};
