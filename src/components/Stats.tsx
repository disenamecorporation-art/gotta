import React, { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { BarChart3, Briefcase, ShieldCheck, Trophy } from 'lucide-react';
import { STATS_ITEMS, type StatItem } from '../data/content';
import { Reveal } from './Reveal';

const StatIcon: React.FC<{ icon: StatItem['icon'] }> = ({ icon }) => {
  const props = {
    className: 'w-8 h-8 text-[#C99A3B] shrink-0',
    strokeWidth: 1.6,
    'aria-hidden': true as const,
  };

  switch (icon) {
    case 'chart':
      return <BarChart3 {...props} />;
    case 'briefcase':
      return <Briefcase {...props} />;
    case 'shield':
      return <ShieldCheck {...props} />;
    case 'trophy':
    default:
      return <Trophy {...props} />;
  }
};

interface AnimatedCounterProps {
  target: number;
  prefix?: string;
  suffix?: string;
}

const AnimatedCounter: React.FC<AnimatedCounterProps> = ({ target, prefix = '', suffix = '' }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const prefersReduced = useReducedMotion() ?? false;
  const [displayValue, setDisplayValue] = useState(prefersReduced ? target : 0);

  useEffect(() => {
    if (!inView) return;
    if (prefersReduced) {
      setDisplayValue(target);
      return;
    }

    const durationMs = 1400;
    const startTime = performance.now();
    let frameId = 0;

    const step = (now: number) => {
      const progress = Math.min(1, (now - startTime) / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [inView, target, prefersReduced]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {displayValue}
      {suffix}
    </span>
  );
};

export const Stats: React.FC = () => {
  return (
    <section id="experiencia" className="relative z-10 py-8 sm:py-12 bg-white">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        <Reveal variant="scale-in">
          <div className="rounded-2xl bg-[#F5F5F3] border border-black/[0.04] shadow-[0_8px_30px_rgba(0,0,0,0.03)] px-6 py-7 sm:px-8 sm:py-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-7 lg:gap-y-0 lg:divide-x lg:divide-[#3B3B3F]/12">
              {STATS_ITEMS.map((stat, idx) => (
                <div
                  key={stat.id}
                  className={`flex items-center gap-4 ${
                    idx > 0 ? 'lg:pl-7' : ''
                  } ${idx < STATS_ITEMS.length - 1 ? 'lg:pr-5' : ''}`}
                >
                  <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-white/80 shadow-[0_4px_14px_rgba(0,0,0,0.04)] shrink-0">
                    <StatIcon icon={stat.icon} />
                  </div>

                  <div className="min-w-0">
                    <p className="font-display font-semibold text-[22px] xl:text-[24px] leading-tight text-[#3B3B3F]">
                      {stat.value !== undefined ? (
                        <AnimatedCounter
                          target={stat.value}
                          prefix={stat.prefix}
                          suffix={stat.suffix}
                        />
                      ) : (
                        stat.staticTitle
                      )}
                    </p>
                    <p className="text-[13px] text-[#6B6B70] mt-0.5">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
