import React, { useState } from 'react';
import { BRAND } from '../data/content';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  forceSvg?: boolean;
}

/**
 * Geometric hexagon-shield isotipo with intertwined "G" and "S"
 * matching the GOTTA STRATEGY corporate identity in charcoal and gold.
 */
export const LogoMarkSvg: React.FC<{ className?: string }> = ({ className = 'w-14 h-14' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="gottaGoldGrad" x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#E0B25A" />
        <stop offset="50%" stopColor="#C99A3B" />
        <stop offset="100%" stopColor="#A97A24" />
      </linearGradient>
    </defs>

    {/* Left charcoal shield-G contour */}
    <path
      d="M30.5 7.5L12 18.2V45.8L30.5 56.5V48.8L18.6 41.9V22.1L30.5 15.2V7.5Z"
      fill="#3B3B3F"
    />
    {/* Right gold shield-S contour */}
    <path
      d="M33.5 7.5L52 18.2V26.5L45.4 22.7V22.1L33.5 15.2V7.5Z"
      fill="url(#gottaGoldGrad)"
    />
    <path
      d="M52 33.8V45.8L33.5 56.5V48.8L45.4 41.9V37.6L33.5 30.8V23.2L52 33.8Z"
      fill="#3B3B3F"
    />
    {/* Interlocking diagonal golden S-ribbon */}
    <path
      d="M22.5 28.5L41.5 17.6V25.2L29.1 32.3L41.5 39.4V47L22.5 36.1V28.5Z"
      fill="url(#gottaGoldGrad)"
    />
    {/* Precision crossbar inside G */}
    <path d="M22.5 36.1L30.5 40.7V45.8L22.5 41.2V36.1Z" fill="#3B3B3F" />
  </svg>
);

export const Logo: React.FC<LogoProps> = ({ className = '', size = 'lg', forceSvg = false }) => {
  const [imgFailed, setImgFailed] = useState(false);

  const imgHeights = {
    sm: 'h-14 sm:h-16',
    md: 'h-16 sm:h-20 md:h-[84px]',
    lg: 'h-20 sm:h-24 lg:h-[108px]',
    xl: 'h-24 sm:h-28 lg:h-[128px]',
  };

  const markSizes = {
    sm: 'w-12 h-12',
    md: 'w-16 h-16',
    lg: 'w-20 h-20 sm:w-24 sm:h-24',
    xl: 'w-24 h-24 sm:w-28 sm:h-28',
  };

  const titleSizes = {
    sm: 'text-[24px]',
    md: 'text-[30px]',
    lg: 'text-[36px] sm:text-[42px]',
    xl: 'text-[42px] sm:text-[48px]',
  };

  const subSizes = {
    sm: 'text-[10.5px] tracking-[0.38em]',
    md: 'text-[12px] tracking-[0.42em]',
    lg: 'text-[14px] tracking-[0.46em]',
    xl: 'text-[15.5px] tracking-[0.48em]',
  };

  if (!forceSvg && !imgFailed) {
    return (
      <div className={`inline-flex items-center shrink-0 select-none ${className}`}>
        <img
          src={BRAND.logoUrl}
          alt="GOTTA Strategy"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={`${imgHeights[size]} w-auto max-w-[280px] sm:max-w-[380px] lg:max-w-[440px] object-contain transition-all duration-300`}
        />
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-3 shrink-0 select-none ${className}`}>
      <LogoMarkSvg className={markSizes[size]} />
      <div className="flex flex-col leading-none">
        <span
          className={`font-display font-bold tracking-[0.12em] text-[#3B3B3F] ${titleSizes[size]}`}
        >
          {BRAND.shortName}
        </span>
        <span
          className={`font-display font-semibold text-[#C99A3B] mt-1 pl-[2px] ${subSizes[size]}`}
        >
          {BRAND.tagline}
        </span>
      </div>
    </div>
  );
};
