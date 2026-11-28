import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Logo } from './Logo';

interface InitialLoaderProps {
  onComplete: () => void;
}

export const InitialLoader: React.FC<InitialLoaderProps> = ({ onComplete }) => {
  const prefersReduced = useReducedMotion() ?? false;
  const [visible, setVisible] = useState(!prefersReduced);

  useEffect(() => {
    if (prefersReduced) {
      onComplete();
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
      onComplete();
    }, 1050);

    return () => {
      window.clearTimeout(timer);
    };
  }, [prefersReduced, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="gotta-loader"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{
            clipPath: 'inset(0% 0% 100% 0%)',
            transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-gradient-to-b from-white via-[#FCFBF8] to-white px-6"
          aria-hidden="true"
        >
          {/* Subtle warm champagne glow behind the authentic GOTTA logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.75 }}
            animate={{ opacity: 1, scale: 1.08 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute w-72 h-72 rounded-full bg-[radial-gradient(circle,rgba(224,178,90,0.22)_0%,rgba(224,178,90,0)_70%)] blur-2xl"
          />

          <div className="relative flex flex-col items-center">
            {/* Exact GOTTA STRATEGY brand logo with smooth editorial reveal & golden sheen */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden px-4 py-2"
            >
              <Logo size="xl" />

              {/* Soft diagonal metallic gold shimmer sweep across the logo */}
              <motion.span
                initial={{ x: '-120%' }}
                animate={{ x: '160%' }}
                transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/75 to-transparent"
              />
            </motion.div>

            {/* Ultra-fine metallic gold loading progress bar */}
            <div className="mt-5 w-44 sm:w-52 h-[2px] rounded-full bg-[#C99A3B]/18 overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.88, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: '0% 50%' }}
                className="h-full w-full bg-gradient-to-r from-[#E5B85B] via-[#C99A3B] to-[#A97A24]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
