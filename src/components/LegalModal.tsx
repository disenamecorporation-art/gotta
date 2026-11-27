import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { LEGAL_DOCUMENTS } from '../data/content';

interface LegalModalProps {
  docType: 'privacidad' | 'terminos' | null;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ docType, onClose }) => {
  useEffect(() => {
    if (!docType) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [docType, onClose]);

  const doc = docType ? LEGAL_DOCUMENTS[docType] : null;

  return (
    <AnimatePresence>
      {doc && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          data-lenis-prevent
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#1D1D20]/45 backdrop-blur-sm p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[560px] rounded-3xl bg-white p-7 sm:p-9 shadow-[0_28px_70px_rgba(0,0,0,0.16)] border border-[#C99A3B]/20"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar documento legal"
              className="absolute top-5 right-5 inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#3B3B3F]/10 text-[#6B6B70] hover:border-[#C99A3B] hover:text-[#C99A3B] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <p className="eyebrow-gold mb-2">GOTTA STRATEGY</p>
            <h2
              id="legal-modal-title"
              className="font-display text-[24px] font-semibold text-[#3B3B3F]"
            >
              {doc.title}
            </h2>
            <p className="text-[12px] text-[#6B6B70] mt-1 mb-5">{doc.updated}</p>

            <div className="space-y-3.5 text-[14px] leading-relaxed text-[#55555B]">
              {doc.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
