import React, { useCallback, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { HERO_CONTENT, HERO_FRAMES } from '../data/content';
import { Hero3D } from './Hero3D';
import { MagneticButton } from './MagneticButton';

interface HeroProps {
  ready: boolean;
  onExploreServices: () => void;
  onOpenVideo: () => void;
}

const EASE_LUXURY: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const Hero: React.FC<HeroProps> = ({ ready, onExploreServices, onOpenVideo }) => {
  const trackRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion() ?? false;
  const [activeFrameIndex, setActiveFrameIndex] = useState(0);

  // Drives the photorealistic 5-frame 3D architectural scroll flythrough smoothly across the sticky track
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  // Subtle depth motion on centered typography while scrolling through the 5 architectural frames
  const textY = useTransform(scrollYProgress, [0, 1], [0, -22]);

  const handleScrubToFrame = useCallback((frameIndex: number) => {
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const trackTop = window.scrollY + rect.top;
    const scrollableDistance = Math.max(0, trackRef.current.offsetHeight - window.innerHeight);
    if (scrollableDistance <= 10) return;

    const targetRatio = frameIndex / (HERO_FRAMES.length - 1);
    window.scrollTo({
      top: trackTop + scrollableDistance * targetRatio,
      behavior: 'smooth',
    });
  }, []);

  const handleMousePromptClick = useCallback(() => {
    if (window.innerWidth >= 1024 && activeFrameIndex < HERO_FRAMES.length - 1) {
      handleScrubToFrame(activeFrameIndex + 1);
    } else {
      onExploreServices();
    }
  }, [activeFrameIndex, handleScrubToFrame, onExploreServices]);

  return (
    <section
      id="inicio"
      ref={trackRef}
      className="relative bg-[#080E1C] lg:h-[225vh]"
    >
      {/* Sticky full-viewport edge-to-edge architectural stage on desktop; dramatic full-width stage on mobile */}
      <div className="relative min-h-[560px] sm:min-h-[650px] lg:sticky lg:top-0 lg:h-screen lg:min-h-[760px] flex items-center justify-center overflow-hidden bg-[#080E1C] pt-28 pb-28 sm:pt-32 sm:pb-32 lg:pt-28 lg:pb-28">
        {/* Full-Screen Photorealistic 3D Scroll-Frame Architectural Background */}
        <div className="absolute inset-0 z-0 pointer-events-auto">
          <Hero3D
            scrollProgress={scrollYProgress}
            onActiveFrameChange={setActiveFrameIndex}
          />
        </div>

        {/* Centered Editorial Hero Content floating directly over full-width buildings */}
        <div className="relative z-10 max-w-[920px] w-full mx-auto px-5 sm:px-8 text-center">
          <motion.div
            style={prefersReduced ? undefined : { y: textY }}
            className="flex flex-col items-center"
          >
            {/* 1. Eyebrow with golden architectural hairlines */}
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -14 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: -14 }}
              transition={{ duration: 0.75, delay: 0.08, ease: EASE_LUXURY }}
              className="inline-flex items-center justify-center gap-3 sm:gap-4 mb-4 sm:mb-5"
            >
              <span className="hidden sm:block h-[1px] w-10 bg-gradient-to-r from-transparent to-[#F4D078]" />
              <p className="font-display font-semibold uppercase text-[#F5D282] text-[10px] sm:text-[11.5px] lg:text-[12.5px] tracking-[0.22em] sm:tracking-[0.3em] drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
                {HERO_CONTENT.eyebrow}
              </p>
              <span className="hidden sm:block h-[1px] w-10 bg-gradient-to-l from-transparent to-[#F4D078]" />
            </motion.div>

            {/* 2. Centered H1 line-by-line mask reveal */}
            <h1 className="font-display font-medium text-white text-[34px] sm:text-[48px] md:text-[56px] lg:text-[66px] xl:text-[74px] leading-[1.06] tracking-[-0.02em] text-balance drop-shadow-[0_8px_32px_rgba(5,9,18,0.75)]">
              <span className="block overflow-hidden pb-0.5 lg:pb-1">
                <motion.span
                  className="block"
                  initial={prefersReduced ? { y: 0, opacity: 1 } : { y: '105%', opacity: 0 }}
                  animate={ready ? { y: '0%', opacity: 1 } : { y: '105%', opacity: 0 }}
                  transition={{ duration: 0.85, delay: 0.2, ease: EASE_LUXURY }}
                >
                  {HERO_CONTENT.titleLine1}
                </motion.span>
              </span>

              <span className="block overflow-hidden pb-1 lg:pb-2">
                <motion.span
                  className="block"
                  initial={prefersReduced ? { y: 0, opacity: 1 } : { y: '105%', opacity: 0 }}
                  animate={ready ? { y: '0%', opacity: 1 } : { y: '105%', opacity: 0 }}
                  transition={{ duration: 0.85, delay: 0.34, ease: EASE_LUXURY }}
                >
                  <span>{HERO_CONTENT.titleLine2Prefix}</span>
                  <span className="font-semibold bg-gradient-to-r from-[#FCE6A8] via-[#E5B85B] to-[#F7D788] bg-clip-text text-transparent">
                    {HERO_CONTENT.titleLine2Highlight}
                  </span>
                </motion.span>
              </span>
            </h1>

            {/* 3. Centered Executive Paragraph */}
            <motion.p
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.85, delay: 0.52, ease: EASE_LUXURY }}
              className="mt-4 sm:mt-5 lg:mt-6 text-[13.5px] sm:text-[15.5px] lg:text-[17.5px] leading-[1.65] text-white/90 max-w-[650px] drop-shadow-[0_4px_18px_rgba(5,9,18,0.85)]"
            >
              {HERO_CONTENT.description}
            </motion.p>

            {/* 4. Centered CTA Buttons */}
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18, scale: 0.96 }}
              animate={ready ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 18, scale: 0.96 }}
              transition={{ duration: 0.75, delay: 0.68, ease: EASE_LUXURY }}
              className="mt-6 sm:mt-8 lg:mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4"
            >
              <MagneticButton
                variant="primary"
                size="md"
                showArrow
                onClick={onExploreServices}
                className="shadow-[0_14px_34px_rgba(201,154,59,0.45)]"
              >
                {HERO_CONTENT.primaryCta}
              </MagneticButton>

              <MagneticButton
                variant="glass"
                size="md"
                showPlay
                onClick={onOpenVideo}
              >
                {HERO_CONTENT.secondaryCta}
              </MagneticButton>
            </motion.div>
          </motion.div>
        </div>

        {/* Clean Modern High-Contrast White "Desliza con el ratón" Button at Bottom Center */}
        <motion.button
          type="button"
          onClick={handleMousePromptClick}
          aria-label="Desliza con el ratón"
          initial={{ opacity: 0, y: 16 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ delay: 0.95, duration: 0.8, ease: EASE_LUXURY }}
          data-interactive="true"
          className="group absolute bottom-6 sm:bottom-8 lg:bottom-9 left-1/2 -translate-x-1/2 z-30 inline-flex items-center gap-3 sm:gap-3.5 rounded-full bg-white hover:bg-[#FAF8F3] border border-black/10 px-5 py-2.5 sm:px-6 sm:py-3 shadow-[0_14px_38px_rgba(0,0,0,0.42),0_0_0_1px_rgba(255,255,255,0.65)] hover:shadow-[0_18px_44px_rgba(0,0,0,0.5)] hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
        >
          {/* Crisp Modern Mouse Icon in Black */}
          <span className="relative flex items-start justify-center w-[22px] h-[34px] rounded-full border-2 border-[#111114] bg-white p-1 shrink-0">
            <motion.span
              animate={
                prefersReduced
                  ? undefined
                  : { y: [0, 10, 0], opacity: [1, 0.3, 1] }
              }
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              className="w-1 h-2 rounded-full bg-[#111114]"
            />
          </span>

          {/* Crisp Modern Black Typography */}
          <span className="font-display text-[11.5px] sm:text-[13px] font-semibold tracking-[0.18em] uppercase text-[#111114] whitespace-nowrap">
            Desliza con el ratón
          </span>

          {/* Clean Cascading Downward Chevrons in Black */}
          <span className="flex flex-col -space-y-2 text-[#111114]">
            <motion.span
              animate={prefersReduced ? undefined : { opacity: [0.25, 1, 0.25], y: [0, 2, 0] }}
              transition={{ duration: 1.35, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ChevronDown className="w-3.5 h-3.5" strokeWidth={2.5} />
            </motion.span>
            <motion.span
              animate={prefersReduced ? undefined : { opacity: [0.25, 1, 0.25], y: [0, 2, 0] }}
              transition={{ duration: 1.35, delay: 0.22, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ChevronDown className="w-3.5 h-3.5" strokeWidth={2.5} />
            </motion.span>
          </span>
        </motion.button>
      </div>
    </section>
  );
};
