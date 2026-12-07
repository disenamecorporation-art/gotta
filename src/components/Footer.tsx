import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Phone, Mail, MapPin, Instagram } from 'lucide-react';
import { BRAND, FOOTER_NAV } from '../data/content';
import { Logo } from './Logo';

interface FooterProps {
  onNavigate: (href: string) => void;
  onOpenLegal: (doc: 'privacidad' | 'terminos') => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenLegal }) => {
  const prefersReduced = useReducedMotion() ?? false;

  return (
    <footer className="relative z-10 bg-white pt-12 overflow-hidden">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        {/* Main Footer Columns matching screenshot layout with enlarged brand logo */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-9 lg:gap-6 pb-10 items-start">
          {/* Col 1: Extra-Large Brand Logo */}
          <div className="lg:col-span-3 flex items-center lg:pt-1">
            <a
              href="#inicio"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#inicio');
              }}
              aria-label="GOTTA Strategy - Volver arriba"
            >
              <Logo size="xl" />
            </a>
          </div>

          {/* Col 2: Navegación */}
          <div className="lg:col-span-2 lg:border-l lg:border-[#3B3B3F]/10 lg:pl-6">
            <h3 className="font-display text-[14px] font-semibold text-[#3B3B3F] mb-3.5">
              Navegación
            </h3>
            <ul className="space-y-2.5 text-[13.5px] text-[#5B5B61]">
              {FOOTER_NAV.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.href);
                    }}
                    className="hover:text-[#C99A3B] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Contáctanos */}
          <div className="lg:col-span-3 lg:border-l lg:border-[#3B3B3F]/10 lg:pl-6">
            <h3 className="font-display text-[14px] font-semibold text-[#3B3B3F] mb-3.5">
              Contáctanos
            </h3>
            <ul className="space-y-2.5 text-[13px] text-[#5B5B61]">
              <li>
                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-[#C99A3B] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#C99A3B] shrink-0" strokeWidth={1.75} />
                  <span className="tabular-nums">{BRAND.phone} (WhatsApp)</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="inline-flex items-center gap-2.5 hover:text-[#C99A3B] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#C99A3B] shrink-0" strokeWidth={1.75} />
                  <span>{BRAND.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C99A3B] shrink-0 mt-0.5" strokeWidth={1.75} />
                <div className="space-y-1 leading-snug">
                  <p>{BRAND.locationCaracas}</p>
                  <p>{BRAND.locationSanJuan}</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Col 4: Síguenos y Horario */}
          <div className="lg:col-span-2 lg:border-l lg:border-[#3B3B3F]/10 lg:pl-6">
            <h3 className="font-display text-[14px] font-semibold text-[#3B3B3F] mb-3.5">
              Síguenos
            </h3>
            <div className="flex flex-col gap-3">
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Seguir a Gotta Strategy en Instagram @gotta.strategy1"
                className="inline-flex items-center gap-2.5 text-[13px] font-medium text-[#3B3B3F] hover:text-[#C99A3B] transition-colors"
              >
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#3B3B3F]/12 text-[#3B3B3F] hover:border-[#C99A3B] hover:text-[#C99A3B] transition-all duration-200 shrink-0">
                  <Instagram className="w-4 h-4" strokeWidth={1.8} />
                </span>
                <span>{BRAND.instagramHandle}</span>
              </a>
              <p className="text-[12px] leading-relaxed text-[#6B6B70]">
                {BRAND.schedule}
              </p>
            </div>
          </div>

          {/* Col 5: Lema */}
          <div className="lg:col-span-2 lg:border-l lg:border-[#3B3B3F]/10 lg:pl-6 lg:text-right flex flex-col justify-center lg:pt-3">
            <p className="font-display text-[12px] font-semibold tracking-[0.12em] uppercase text-[#3B3B3F]">
              {BRAND.mottoLine1}
            </p>
            <p className="font-display text-[12px] font-semibold tracking-[0.12em] uppercase text-[#C99A3B] mt-1">
              {BRAND.mottoLine2}
            </p>
          </div>
        </div>

        {/* Thin Gold Divider Rule */}
        <div
          aria-hidden="true"
          className="h-[1px] w-full bg-gradient-to-r from-[#C99A3B]/20 via-[#C99A3B]/55 to-[#C99A3B]/20"
        />

        {/* Bottom Copyright & Legal Bar */}
        <div className="pt-6 pb-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12.5px] text-[#6B6B70]">
          <p>{BRAND.copyright}</p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenLegal('privacidad')}
              className="hover:text-[#C99A3B] transition-colors cursor-pointer"
            >
              Política de Privacidad
            </button>
            <span aria-hidden="true" className="text-[#C99A3B]/50">
              |
            </span>
            <button
              type="button"
              onClick={() => onOpenLegal('terminos')}
              className="hover:text-[#C99A3B] transition-colors cursor-pointer"
            >
              Términos y Condiciones
            </button>
          </div>
        </div>
      </div>

      {/* Layered Brand-Colored Architectural Waves (Champagne Gold, Metallic Gold, Corporate Charcoal) */}
      <div className="relative w-full h-[96px] sm:h-[124px] lg:h-[148px] mt-2 select-none pointer-events-none" aria-hidden="true">
        {/* Layer 1: Soft Champagne Gold Back Wave */}
        <motion.svg
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          animate={prefersReduced ? undefined : { x: ['0%', '-2.5%', '0%'] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-0 w-[106%] -left-[3%] h-full"
        >
          <defs>
            <linearGradient id="waveChampagne" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F3E1BA" stopOpacity="0.45" />
              <stop offset="50%" stopColor="#E0B25A" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#F3E1BA" stopOpacity="0.5" />
            </linearGradient>
          </defs>
          <path
            d="M0,74 C240,18 460,124 740,68 C1020,12 1220,104 1440,52 L1440,160 L0,160 Z"
            fill="url(#waveChampagne)"
          />
        </motion.svg>

        {/* Layer 2: Signature Metallic Gold Mid Wave */}
        <motion.svg
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          animate={prefersReduced ? undefined : { x: ['0%', '2.2%', '0%'] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-0 w-[106%] -left-[3%] h-full"
        >
          <defs>
            <linearGradient id="waveGoldGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#E0B25A" />
              <stop offset="48%" stopColor="#C99A3B" />
              <stop offset="100%" stopColor="#A97A24" />
            </linearGradient>
          </defs>
          <path
            d="M0,96 C290,142 540,38 860,90 C1120,132 1300,66 1440,86 L1440,160 L0,160 Z"
            fill="url(#waveGoldGrad)"
            fillOpacity="0.88"
          />
        </motion.svg>

        {/* Layer 3: Deep Corporate Charcoal Foreground Wave with Subtle Gold Crest */}
        <motion.svg
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          animate={prefersReduced ? undefined : { x: ['0%', '-1.5%', '0%'] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-0 w-[104%] -left-[2%] h-full"
        >
          <defs>
            <linearGradient id="waveCharcoalGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3B3B3F" />
              <stop offset="55%" stopColor="#2F2F33" />
              <stop offset="100%" stopColor="#3B3B3F" />
            </linearGradient>
          </defs>
          <path
            d="M0,118 C260,78 520,146 820,108 C1080,75 1290,126 1440,104 L1440,160 L0,160 Z"
            fill="url(#waveCharcoalGrad)"
          />
          <path
            d="M0,118 C260,78 520,146 820,108 C1080,75 1290,126 1440,104"
            fill="none"
            stroke="#E8C272"
            strokeWidth="2"
            strokeOpacity="0.65"
          />
        </motion.svg>
      </div>
    </footer>
  );
};
