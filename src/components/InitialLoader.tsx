import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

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
    }, 980);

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
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white"
          aria-hidden="true"
        >
          <div className="relative flex flex-col items-center">
            <svg
              viewBox="0 0 80 80"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-20 h-20"
            >
              <defs>
                <linearGradient id="loaderGold" x1="10" y1="8" x2="70" y2="72" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#E0B25A" />
                  <stop offset="50%" stopColor="#C99A3B" />
                  <stop offset="100%" stopColor="#A97A24" />
                </linearGradient>
              </defs>

              {/* Outer hexagon shield stroke draw */}
              <motion.path
                d="M40 8L68 24V56L40 72L12 56V24L40 8Z"
                stroke="url(#loaderGold)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0.4 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
              />

              {/* Inner G-S monogram stroke draw */}
              <motion.path
                d="M52 27L40 20L24 29V51L40 60L56 51V40L40 31L28 38"
                stroke="#3B3B3F"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.78, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              />

              {/* Gold S highlight ribbon */}
              <motion.path
                d="M27 36L52 22M28 45L53 59"
                stroke="url(#loaderGold)"
                strokeWidth="2.4"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.55, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 flex flex-col items-center"
            >
              <span className="font-display text-lg font-bold tracking-[0.26em] text-[#3B3B3F]">
                GOTTA
              </span>
              <span className="font-display text-[10px] font-semibold tracking-[0.48em] text-[#C99A3B] mt-0.5">
                STRATEGY
              </span>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
