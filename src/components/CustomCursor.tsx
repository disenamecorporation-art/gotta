import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

/**
 * Subtle desktop-only golden dot + lagging outer ring cursor that expands over interactive controls.
 */
export const CustomCursor: React.FC = () => {
  const prefersReduced = useReducedMotion() ?? false;
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 240, damping: 26, mass: 0.35 });
  const ringY = useSpring(mouseY, { stiffness: 240, damping: 26, mass: 0.35 });

  useEffect(() => {
    if (prefersReduced) return;
    const isFinePointer = window.matchMedia('(pointer: fine) and (min-width: 1024px)').matches;
    if (!isFinePointer) return;
    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest('a, button, [data-interactive="true"], select, input, textarea');
      setHovering(Boolean(interactive));
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [prefersReduced, mouseX, mouseY, visible]);

  if (!enabled || !visible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[90] hidden lg:block" aria-hidden="true">
      {/* Center gold pinpoint */}
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: hovering ? 0.5 : 1,
          opacity: 0.9,
        }}
        transition={{ duration: 0.16 }}
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-[#C99A3B]"
      />

      {/* Smooth lagging outer ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: hovering ? 42 : 26,
          height: hovering ? 42 : 26,
          borderColor: hovering ? 'rgba(201, 154, 59, 0.7)' : 'rgba(201, 154, 59, 0.35)',
          backgroundColor: hovering ? 'rgba(201, 154, 59, 0.06)' : 'rgba(201, 154, 59, 0)',
        }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        className="fixed top-0 left-0 rounded-full border"
      />
    </div>
  );
};
