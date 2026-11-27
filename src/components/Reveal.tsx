import React from 'react';
import { motion, useReducedMotion, type Variants } from 'framer-motion';

export type RevealVariant = 'fade-up' | 'fade-left' | 'fade-right' | 'scale-in' | 'clip-reveal';

interface RevealProps {
  children: React.ReactNode;
  variant?: RevealVariant;
  delay?: number;
  duration?: number;
  className?: string;
}

const EASE_LUXURY: [number, number, number, number] = [0.22, 1, 0.36, 1];

const getVariants = (variant: RevealVariant, reduced: boolean): Variants => {
  if (reduced) {
    return {
      hidden: { opacity: 0 },
      visible: { opacity: 1 },
    };
  }

  switch (variant) {
    case 'fade-left':
      return {
        hidden: { opacity: 0, x: -34 },
        visible: { opacity: 1, x: 0 },
      };
    case 'fade-right':
      return {
        hidden: { opacity: 0, x: 34 },
        visible: { opacity: 1, x: 0 },
      };
    case 'scale-in':
      return {
        hidden: { opacity: 0, scale: 0.94, y: 18 },
        visible: { opacity: 1, scale: 1, y: 0 },
      };
    case 'clip-reveal':
      return {
        hidden: { opacity: 0, clipPath: 'inset(0 0 100% 0)', y: 20 },
        visible: { opacity: 1, clipPath: 'inset(0 0 0% 0)', y: 0 },
      };
    case 'fade-up':
    default:
      return {
        hidden: { opacity: 0, y: 28 },
        visible: { opacity: 1, y: 0 },
      };
  }
};

export const Reveal: React.FC<RevealProps> = ({
  children,
  variant = 'fade-up',
  delay = 0,
  duration = 0.9,
  className = '',
}) => {
  const prefersReduced = useReducedMotion() ?? false;
  const variants = getVariants(variant, prefersReduced);

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.18 }}
      transition={{
        duration: prefersReduced ? 0.3 : duration,
        delay,
        ease: EASE_LUXURY,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface GoldHighlightProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Illuminates highlighted gold keywords inside section H2 headings on viewport entry.
 */
export const GoldHighlight: React.FC<GoldHighlightProps> = ({ children, className = '' }) => {
  const prefersReduced = useReducedMotion() ?? false;

  return (
    <motion.span
      initial={prefersReduced ? { opacity: 1 } : { backgroundPosition: '0% 50%', opacity: 0.85 }}
      whileInView={{ backgroundPosition: '100% 50%', opacity: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 1.4, ease: EASE_LUXURY }}
      className={`text-gold-gradient text-gold-shimmer inline-block ${className}`}
    >
      {children}
    </motion.span>
  );
};
