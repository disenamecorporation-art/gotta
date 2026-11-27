import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  motion,
  type MotionValue,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { HERO_FRAMES, type HeroFrameItem } from '../data/content';

interface Hero3DProps {
  scrollProgress: MotionValue<number>;
  onActiveFrameChange?: (frameIndex: number) => void;
}

interface FrameLayerProps {
  frame: HeroFrameItem;
  index: number;
  total: number;
  progress: MotionValue<number>;
  reduced: boolean;
}

/**
 * Individual photorealistic 8K full-width architectural frame layer with continuous 3D camera dolly,
 * vertical crane ascent, pitch tilt, and overlapping smooth cross-dissolve.
 */
const PhotorealisticFrameLayer: React.FC<FrameLayerProps> = ({
  frame,
  index,
  total,
  progress,
  reduced,
}) => {
  const seg = 1 / (total - 1);
  const center = index * seg;
  const start = Math.max(0, center - seg * 0.92);
  const peakIn = index === 0 ? 0 : Math.max(0, center - seg * 0.16);
  const peakOut = index === total - 1 ? 1 : Math.min(1, center + seg * 0.16);
  const end = Math.min(1, center + seg * 0.92);

  const opacityInput =
    index === 0
      ? [0, peakOut, end]
      : index === total - 1
      ? [start, peakIn, 1]
      : [start, peakIn, peakOut, end];

  const opacityOutput =
    index === 0
      ? [1, 1, 0]
      : index === total - 1
      ? [0, 1, 1]
      : [0, 1, 1, 0];

  const opacity = useTransform(progress, opacityInput, opacityOutput);

  const localSpanStart = Math.max(0, center - seg);
  const localSpanEnd = Math.min(1, center + seg);

  const scale = useTransform(progress, [localSpanStart, localSpanEnd], [1.04, 1.2]);
  const y = useTransform(progress, [localSpanStart, localSpanEnd], ['3.5%', '-4.5%']);
  const rotateX = useTransform(progress, [localSpanStart, localSpanEnd], [2.6, -2.6]);
  const filterBrightness = useTransform(
    progress,
    opacityInput,
    index === 0
      ? [1.02, 1.0, 0.9]
      : index === total - 1
      ? [0.9, 1.02, 1.05]
      : [0.9, 1.02, 1.01, 0.9]
  );
  const brightnessFilter = useTransform(filterBrightness, (v) => `brightness(${v})`);

  return (
    <motion.div
      style={
        reduced
          ? { opacity: index === 0 ? 1 : 0 }
          : {
              opacity,
              scale,
              y,
              rotateX,
              transformStyle: 'preserve-3d',
            }
      }
      className="absolute inset-[-4%] will-change-transform"
    >
      <motion.img
        src={frame.src}
        alt={frame.alt}
        referrerPolicy="no-referrer"
        loading={index === 0 ? 'eager' : 'lazy'}
        decoding="async"
        style={reduced ? undefined : { filter: brightnessFilter }}
        className="w-full h-full object-cover object-center select-none pointer-events-none"
      />
    </motion.div>
  );
};

export const Hero3D: React.FC<Hero3DProps> = ({ scrollProgress, onActiveFrameChange }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion() ?? false;
  const [isMobileView, setIsMobileView] = useState(false);

  // Silky spring-smoothed scroll progress for desktop sticky scrub inertia
  const smoothScroll = useSpring(scrollProgress, {
    stiffness: 78,
    damping: 24,
    mass: 0.45,
  });

  // Smooth autonomous cinematic flythrough for mobile full-bleed hero
  const mobileAutoRaw = useMotionValue(0);
  const smoothMobile = useSpring(mobileAutoRaw, {
    stiffness: 42,
    damping: 22,
  });

  const effectiveProgress = isMobileView ? smoothMobile : smoothScroll;

  useEffect(() => {
    const checkViewport = () => setIsMobileView(window.innerWidth < 1024);
    checkViewport();
    window.addEventListener('resize', checkViewport);
    return () => window.removeEventListener('resize', checkViewport);
  }, []);

  // Gentle auto-tour across the 5 realistic frames on mobile
  useEffect(() => {
    if (!isMobileView || prefersReduced) return;
    let step = 0;
    const id = window.setInterval(() => {
      step = (step + 1) % HERO_FRAMES.length;
      onActiveFrameChange?.(step);
      mobileAutoRaw.set(step / (HERO_FRAMES.length - 1));
    }, 3600);
    return () => window.clearInterval(id);
  }, [isMobileView, prefersReduced, mobileAutoRaw, onActiveFrameChange]);

  useMotionValueEvent(scrollProgress, 'change', (latest) => {
    if (isMobileView) return;
    const idx = Math.min(
      HERO_FRAMES.length - 1,
      Math.max(0, Math.round(latest * (HERO_FRAMES.length - 1)))
    );
    onActiveFrameChange?.(idx);
  });

  // Real-time interactive 3D cursor perspective tilt
  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const tiltRotateY = useSpring(useTransform(rawMouseX, [-1, 1], [-4.5, 4.5]), {
    stiffness: 110,
    damping: 22,
  });
  const tiltRotateX = useSpring(useTransform(rawMouseY, [-1, 1], [3.5, -3.5]), {
    stiffness: 110,
    damping: 22,
  });
  const glareX = useSpring(useTransform(rawMouseX, [-1, 1], ['20%', '80%']), {
    stiffness: 90,
    damping: 24,
  });
  const glareY = useSpring(useTransform(rawMouseY, [-1, 1], ['18%', '68%']), {
    stiffness: 90,
    damping: 24,
  });
  const glareBackground = useTransform(
    [glareX, glareY],
    ([x, y]) =>
      `radial-gradient(circle at ${x} ${y}, rgba(244,208,120,0.2) 0%, rgba(201,154,59,0.06) 28%, rgba(11,18,33,0) 62%)`
  );

  useEffect(() => {
    HERO_FRAMES.forEach((f) => {
      const img = new Image();
      img.src = f.src;
    });

    const handleMouseMove = (e: MouseEvent) => {
      rawMouseX.set((e.clientX / window.innerWidth) * 2 - 1);
      rawMouseY.set((e.clientY / window.innerHeight) * 2 - 1);
    };

    const handleOrientation = (e: DeviceOrientationEvent) => {
      if (e.gamma !== null && e.beta !== null) {
        rawMouseX.set(Math.max(-1, Math.min(1, e.gamma / 35)));
        rawMouseY.set(Math.max(-1, Math.min(1, (e.beta - 45) / 35)));
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('deviceorientation', handleOrientation, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('deviceorientation', handleOrientation);
    };
  }, [rawMouseX, rawMouseY]);

  const goldenDust = useMemo(
    () =>
      Array.from({ length: 20 }, (_, i) => ({
        id: i,
        left: `${6 + ((i * 19) % 88)}%`,
        top: `${12 + ((i * 23) % 76)}%`,
        size: 2.5 + (i % 3) * 1.5,
        duration: 4.5 + (i % 4) * 1.4,
        delay: (i % 5) * 0.55,
      })),
    []
  );

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full select-none overflow-hidden bg-[#080E1C]"
      style={{ perspective: '1400px' }}
    >
      {/* Full-bleed 3D Perspective Stage hosting the 5 continuous scroll-driven photorealistic architectural frames */}
      <motion.div
        style={
          prefersReduced
            ? undefined
            : {
                rotateX: tiltRotateX,
                rotateY: tiltRotateY,
                transformStyle: 'preserve-3d',
              }
        }
        className="relative w-full h-full scale-[1.04]"
      >
        {HERO_FRAMES.map((frame, idx) => (
          <PhotorealisticFrameLayer
            key={frame.id}
            frame={frame}
            index={idx}
            total={HERO_FRAMES.length}
            progress={effectiveProgress}
            reduced={prefersReduced}
          />
        ))}
      </motion.div>

      {/* Dynamic interactive golden architectural light-glare layer reacting to cursor depth */}
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          style={{ background: glareBackground }}
          className="pointer-events-none absolute inset-0 z-[5] mix-blend-screen"
        />
      )}

      {/* Subtle golden atmospheric light bokeh across full-screen skyline */}
      {!prefersReduced && (
        <div
          className="pointer-events-none absolute inset-0 z-[6] overflow-hidden"
          aria-hidden="true"
        >
          {goldenDust.map((p) => (
            <motion.span
              key={p.id}
              style={{
                left: p.left,
                top: p.top,
                width: p.size,
                height: p.size,
              }}
              animate={{
                y: [0, -24, 0],
                opacity: [0.16, 0.72, 0.16],
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute rounded-full bg-[#F5D282] shadow-[0_0_10px_rgba(245,210,130,0.85)]"
            />
          ))}
        </div>
      )}

      {/* Balanced radial & vertical cinematic scrim so centered typography pops cleanly while skyscrapers stay dramatic edge-to-edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[8]"
        style={{
          background:
            'radial-gradient(ellipse 68% 58% at 50% 48%, rgba(7,12,24,0.68) 0%, rgba(7,12,24,0.42) 55%, rgba(7,12,24,0.22) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 sm:h-48 z-[9]"
        style={{
          background:
            'linear-gradient(0deg, rgba(7,12,24,0.72) 0%, rgba(7,12,24,0.28) 55%, rgba(7,12,24,0) 100%)',
        }}
      />

      {/* Crisp fine metallic gold hairline grounding the bottom of the full-bleed Hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] z-[11] bg-gradient-to-r from-transparent via-[#E0B25A]/75 to-transparent"
      />
    </div>
  );
};
