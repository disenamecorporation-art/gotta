import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';

interface MagneticButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'glass';
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
  href?: string;
  className?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
  ariaLabel?: string;
  showArrow?: boolean;
  showPlay?: boolean;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  href,
  className = '',
  type = 'button',
  disabled = false,
  ariaLabel,
  showArrow = false,
  showPlay = false,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion() ?? false;

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 260, damping: 20, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 260, damping: 20, mass: 0.4 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    rawX.set(offsetX * 0.16);
    rawY.set(offsetY * 0.18);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const sizeStyles = {
    sm: 'px-5 py-2.5 text-[13.5px]',
    md: 'px-7 py-3.5 text-[14.5px]',
    lg: 'px-8 py-4 text-[15px]',
  };

  const variantStyles =
    variant === 'primary'
      ? 'btn-gold-primary text-white font-medium'
      : variant === 'glass'
      ? 'border border-[#F4D078]/70 bg-[#0B1221]/55 backdrop-blur-xl text-white font-medium hover:border-[#F6D589] hover:bg-[#0B1221]/78 hover:shadow-[0_10px_28px_-6px_rgba(224,178,90,0.42)] transition-all duration-200'
      : 'border border-[#C99A3B]/65 bg-white/80 text-[#3B3B3F] font-medium hover:border-[#C99A3B] hover:bg-[#C99A3B]/[0.05] hover:shadow-[0_8px_24px_-8px_rgba(201,154,59,0.28)] transition-all duration-200';

  const baseClasses = `group inline-flex items-center justify-center gap-2.5 rounded-full whitespace-nowrap shrink-0 cursor-pointer select-none disabled:opacity-60 disabled:cursor-not-allowed ${sizeStyles[size]} ${variantStyles} ${className}`;

  const playCircleStyles =
    variant === 'glass'
      ? 'border-white/85 text-white group-hover:border-[#F5D282] group-hover:text-[#F5D282]'
      : 'border-[#3B3B3F]/80 text-[#3B3B3F] group-hover:border-[#C99A3B] group-hover:text-[#C99A3B]';

  const content = (
    <>
      {showPlay && (
        <span
          className={`inline-flex items-center justify-center w-6 h-6 rounded-full border group-hover:scale-105 transition-all duration-200 ${playCircleStyles}`}
        >
          <Play className="w-2.5 h-2.5 fill-current ml-0.5" />
        </span>
      )}
      <span className="relative z-10">{children}</span>
      {showArrow && (
        <ArrowRight
          className="relative z-10 w-4 h-4 transition-transform duration-200 ease-out group-hover:translate-x-1"
          strokeWidth={2}
        />
      )}
    </>
  );

  return (
    <motion.div
      ref={ref}
      style={prefersReduced ? undefined : { x, y }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block"
    >
      {href ? (
        <a
          href={href}
          onClick={(e) => {
            if (onClick) {
              e.preventDefault();
              onClick();
            }
          }}
          aria-label={ariaLabel}
          className={baseClasses}
          data-interactive="true"
        >
          {content}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          aria-label={ariaLabel}
          className={baseClasses}
          data-interactive="true"
        >
          {content}
        </button>
      )}
    </motion.div>
  );
};
