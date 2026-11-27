import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown, Menu, X } from 'lucide-react';
import { NAV_LINKS, SERVICES_SECTION } from '../data/content';
import { Logo } from './Logo';
import { MagneticButton } from './MagneticButton';

interface NavbarProps {
  activeSection: string;
  isHomeView: boolean;
  onNavigate: (href: string) => void;
  onSelectServiceId: (serviceId: string) => void;
  onOpenConsultation: (serviceTitle?: string) => void;
  ready: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  isHomeView,
  onNavigate,
  onSelectServiceId,
  onOpenConsultation,
  ready,
}) => {
  const prefersReduced = useReducedMotion() ?? false;
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    setServicesOpen(false);
    onNavigate(href);
  };

  const handleServicePick = (serviceId: string) => {
    setMobileOpen(false);
    setServicesOpen(false);
    onSelectServiceId(serviceId);
  };

  const showSolidBar = scrolled || !isHomeView;

  return (
    <>
      <motion.header
        initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: -22 }}
        animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: -22 }}
        transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 backdrop-blur-2xl backdrop-saturate-[1.8] ${
          showSolidBar
            ? 'bg-white/86 py-2 border-b border-[#C99A3B]/25 shadow-[0_12px_40px_rgba(11,18,33,0.11)]'
            : 'bg-white/74 py-3 sm:py-3.5 border-b border-white/75 shadow-[0_8px_32px_rgba(11,18,33,0.08),inset_0_-1px_0_rgba(201,154,59,0.26)]'
        }`}
      >
        {/* Subtle glass specular sheen along top edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-white/30 via-white/95 to-white/30"
        />

        <div className="max-w-[1240px] mx-auto px-4 sm:px-8 flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Brand Logo */}
          <a
            href="#inicio"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#inicio');
            }}
            aria-label="GOTTA Strategy - Ir al inicio"
            className="focus-visible:outline-offset-4 shrink-0 -my-2 sm:-my-2.5"
          >
            <Logo size={showSolidBar ? 'md' : 'lg'} />
          </a>

          {/* Zone 2: Clean Desktop Navigation Links */}
          <nav
            aria-label="Navegación principal"
            className="hidden lg:flex items-center gap-8 text-[14.5px] font-medium text-[#222226]"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              if ('hasDropdown' in link && link.hasDropdown) {
                return (
                  <div
                    key={link.id}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                  >
                    <button
                      type="button"
                      onClick={() => handleLinkClick('#servicios')}
                      aria-expanded={servicesOpen}
                      aria-haspopup="menu"
                      className={`relative inline-flex items-center gap-1 py-1.5 whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer ${
                        isActive ? 'text-[#1E1E22] font-semibold' : 'text-[#26262A] hover:text-[#B38325]'
                      }`}
                    >
                      <span>{link.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 text-[#55555B] transition-transform duration-200 ${
                          servicesOpen ? 'rotate-180 text-[#C99A3B]' : ''
                        }`}
                      />
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-underline"
                          className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-[#C99A3B]"
                        />
                      )}
                    </button>

                    <AnimatePresence>
                      {servicesOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.98 }}
                          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                          role="menu"
                          className="absolute top-full left-1/2 -translate-x-1/2 pt-3 w-[330px] z-50"
                        >
                          <div className="rounded-2xl bg-white/90 backdrop-blur-2xl backdrop-saturate-150 p-2.5 shadow-[0_20px_55px_rgba(11,18,33,0.14)] border border-white/80 ring-1 ring-[#C99A3B]/20">
                            {SERVICES_SECTION.items.map((service) => (
                              <button
                                key={service.id}
                                type="button"
                                role="menuitem"
                                onClick={() => handleServicePick(service.id)}
                                className="w-full text-left px-3.5 py-2.5 rounded-xl hover:bg-white/90 group transition-colors duration-150 cursor-pointer"
                              >
                                <p className="font-display text-[13.5px] font-semibold text-[#26262A] group-hover:text-[#B38325] transition-colors">
                                  {service.title}
                                </p>
                                <p className="text-[12px] text-[#5B5B61] mt-0.5 line-clamp-1">
                                  {service.description}
                                </p>
                              </button>
                            ))}
                            <div className="mt-1.5 pt-2 border-t border-[#C99A3B]/20 px-2 pb-1">
                              <button
                                type="button"
                                onClick={() => {
                                  setServicesOpen(false);
                                  onOpenConsultation();
                                }}
                                className="w-full text-center text-[12.5px] font-semibold text-[#B88727] hover:text-[#946A1B] py-1 transition-colors cursor-pointer"
                              >
                                Solicitar diagnóstico personalizado →
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className={`relative py-1.5 whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    isActive
                      ? 'text-[#1E1E22] font-semibold'
                      : 'text-[#26262A] hover:text-[#B38325]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-[#C99A3B]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden lg:block">
              <MagneticButton
                variant="primary"
                size="sm"
                showArrow
                onClick={() => onOpenConsultation()}
              >
                Solicita una Asesoría
              </MagneticButton>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#C99A3B]/40 bg-white/85 backdrop-blur-md text-[#222226] hover:border-[#C99A3B] shadow-sm transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Fullscreen Animated Mobile Navigation Panel */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-white/88 backdrop-blur-2xl backdrop-saturate-150 lg:hidden flex flex-col justify-between px-6 pt-28 pb-10 overflow-y-auto"
          >
            <nav aria-label="Menú móvil" className="flex flex-col gap-1">
              {NAV_LINKS.map((link, index) => (
                <div key={link.id} className="border-b border-[#C99A3B]/15">
                  <motion.a
                    href={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + index * 0.06, duration: 0.45 }}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(link.href);
                    }}
                    className={`font-display text-2xl font-medium py-3 flex items-center justify-between ${
                      activeSection === link.id ? 'text-[#C99A3B]' : 'text-[#3B3B3F]'
                    }`}
                  >
                    <span>{link.label}</span>
                    <span className="text-sm text-[#C99A3B]/70">0{index + 1}</span>
                  </motion.a>
                  {'hasDropdown' in link && link.hasDropdown && (
                    <div className="pb-3 pl-3 flex flex-col gap-1.5">
                      {SERVICES_SECTION.items.map((service) => (
                        <button
                          key={service.id}
                          type="button"
                          onClick={() => handleServicePick(service.id)}
                          className="text-left text-[13.5px] text-[#5B5B61] hover:text-[#C99A3B] py-1 transition-colors cursor-pointer"
                        >
                          · {service.title}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.38, duration: 0.45 }}
              className="mt-8 space-y-5"
            >
              <MagneticButton
                variant="primary"
                size="lg"
                showArrow
                className="w-full"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenConsultation();
                }}
              >
                Solicita una Asesoría
              </MagneticButton>
              <p className="text-center text-xs tracking-[0.22em] text-[#6B6B70] uppercase">
                Caracas, Venezuela · info@gottastrategy.com
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
