import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Play, Pause, RotateCcw } from 'lucide-react';
import { ASSETS } from '../data/content';
import { MagneticButton } from './MagneticButton';

interface VideoModalProps {
  open: boolean;
  onClose: () => void;
  onRequestConsultation: () => void;
}

const CHAPTERS = [
  {
    id: 'fiscal',
    label: '01. Estrategia Fiscal',
    headline: 'Blindaje legal y planificación tributaria inteligente',
    caption:
      'Diseñamos estructuras fiscales sólidas y auditables que protegen el patrimonio empresarial en cada ejercicio.',
    image: ASSETS.heroFallback,
  },
  {
    id: 'contabilidad',
    label: '02. Contabilidad Corporativa',
    headline: 'Claridad financiera en tiempo real para la alta dirección',
    caption:
      'Estados financieros transparentes, control interno riguroso y trazabilidad completa en cada operación.',
    image: ASSETS.whyUsImage,
  },
  {
    id: 'costos',
    label: '03. Ingeniería de Costos',
    headline: 'Precisión quirúrgica que maximiza tu rentabilidad',
    caption:
      'Analizamos cada estructura de costos y margen operativo para transformar decisiones en resultados reales.',
    image: ASSETS.ctaBackground,
  },
];

export const VideoModal: React.FC<VideoModalProps> = ({
  open,
  onClose,
  onRequestConsultation,
}) => {
  const [chapterIndex, setChapterIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (open) {
      setChapterIndex(0);
      setProgress(0);
      setPlaying(true);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!open || !playing) return;
    const interval = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setChapterIndex((idx) => (idx + 1) % CHAPTERS.length);
          return 0;
        }
        return prev + 2;
      });
    }, 100);
    return () => window.clearInterval(interval);
  }, [open, playing]);

  const active = CHAPTERS[chapterIndex];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-modal-title"
          data-lenis-prevent
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#18181B]/70 backdrop-blur-sm p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[880px] rounded-3xl overflow-hidden bg-white shadow-[0_32px_90px_rgba(0,0,0,0.35)] border border-[#C99A3B]/25"
          >
            {/* Header Bar */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#C99A3B]/15 bg-white">
              <div>
                <p className="eyebrow-gold">PRESENTACIÓN CORPORATIVA</p>
                <h2
                  id="video-modal-title"
                  className="font-display text-[17px] font-semibold text-[#3B3B3F]"
                >
                  GOTTA Strategy — Enfoque Integral
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar presentación de video"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#3B3B3F]/12 text-[#6B6B70] hover:border-[#C99A3B] hover:text-[#C99A3B] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Interactive 16:9 Corporate Reel Viewport */}
            <div className="relative aspect-video bg-[#1C1D22] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: playing ? 1.09 : 1.04 }}
                  exit={{ opacity: 0 }}
                  transition={{
                    opacity: { duration: 0.6 },
                    scale: { duration: 5.5, ease: 'linear' },
                  }}
                  className="absolute inset-0"
                >
                  <img
                    src={active.image}
                    alt={active.headline}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Measured cinematic dark scrim for crisp WCAG AA contrast */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/20"
              />

              {/* Caption Overlay */}
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-9 text-white z-10">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="max-w-xl"
                  >
                    <p className="font-display text-xs tracking-[0.26em] uppercase text-[#E6BD6A] font-semibold mb-2">
                      {active.label}
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl font-medium leading-tight">
                      {active.headline}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-[15px] text-white/85 leading-relaxed">
                      {active.caption}
                    </p>
                  </motion.div>
                </AnimatePresence>

                {/* Playback Controls & Chapter Timeline */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setPlaying((p) => !p)}
                      aria-label={playing ? 'Pausar presentación' : 'Reproducir presentación'}
                      className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#C99A3B] text-white hover:bg-[#B8882A] transition-colors cursor-pointer"
                    >
                      {playing ? (
                        <Pause className="w-4 h-4 fill-current" />
                      ) : (
                        <Play className="w-4 h-4 fill-current ml-0.5" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setChapterIndex(0);
                        setProgress(0);
                        setPlaying(true);
                      }}
                      aria-label="Reiniciar presentación"
                      className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Chapter Selector Bars */}
                  <div className="flex-1 min-w-[200px] grid grid-cols-3 gap-2">
                    {CHAPTERS.map((chap, idx) => {
                      const fill =
                        idx < chapterIndex ? 100 : idx === chapterIndex ? progress : 0;
                      return (
                        <button
                          key={chap.id}
                          type="button"
                          onClick={() => {
                            setChapterIndex(idx);
                            setProgress(0);
                          }}
                          className="text-left group cursor-pointer"
                        >
                          <div className="h-1.5 rounded-full bg-white/25 overflow-hidden">
                            <div
                              style={{ width: `${fill}%` }}
                              className="h-full bg-gradient-to-r from-[#E0B25A] to-[#C99A3B] transition-all duration-100"
                            />
                          </div>
                          <span
                            className={`block mt-1.5 text-[11px] truncate transition-colors ${
                              idx === chapterIndex
                                ? 'text-[#E6BD6A] font-medium'
                                : 'text-white/65 group-hover:text-white'
                            }`}
                          >
                            {chap.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Action Strip */}
            <div className="px-6 py-4 bg-[#FAFAF8] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <p className="text-[13.5px] text-[#5B5B61]">
                ¿Deseas evaluar cómo optimizar tu estructura financiera y fiscal?
              </p>
              <MagneticButton
                variant="primary"
                size="sm"
                showArrow
                onClick={() => {
                  onClose();
                  onRequestConsultation();
                }}
              >
                Solicita una Asesoría
              </MagneticButton>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
