import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

interface IntroOverlayProps {
  onComplete: () => void;
}

interface JourneyStop {
  pos: string;
  delay: number;
  year: string;
  label: string;
  meta: string;
  current?: boolean;
}

const JOURNEY_STOPS: JourneyStop[] = [
  {
    pos: '12%',
    delay: 0.25,
    year: '2021–22',
    label: 'SSLC',
    meta: '77.6%',
  },
  {
    pos: '48%',
    delay: 0.9,
    year: '2023–24',
    label: 'HSC',
    meta: '87%',
  },
  {
    pos: '85%',
    delay: 1.55,
    year: '2024–28',
    label: 'B.Tech AI & ML',
    meta: 'KEC · 7.97',
    current: true,
  },
];

/**
 * Branded page-refresh intro sequence that animates smoothly through Pavin's
 * real academic journey milestones along the traveling keycap timeline.
 * (No fake loading percentages; respects prefers-reduced-motion.)
 */
export function IntroOverlay({ onComplete }: IntroOverlayProps) {
  const prefersReduced = Boolean(useReducedMotion());
  const [visible, setVisible] = useState(!prefersReduced);

  useEffect(() => {
    if (prefersReduced) {
      onComplete();
      return;
    }
    const timer = window.setTimeout(() => {
      setVisible(false);
      onComplete();
    }, 2750);
    return () => window.clearTimeout(timer);
  }, [prefersReduced, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[80] flex flex-col items-center justify-center px-6"
          style={{ backgroundColor: 'var(--bg)' }}
          aria-hidden="true"
        >
          {/* Wordmark */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            <span
              className="text-lg font-bold tracking-[0.26em] sm:text-xl"
              style={{ color: 'var(--ink)' }}
            >
              PAVIN M
            </span>
            <span
              className="mt-1.5 font-mono text-[10.5px] uppercase tracking-[0.2em]"
              style={{ color: 'var(--ink-muted)' }}
            >
              My Journey
            </span>
          </motion.div>

          {/* Animated Horizontal Journey Timeline */}
          <div className="relative mt-10 w-full max-w-[340px] sm:max-w-[440px]">
            {/* Hairline track */}
            <div
              className="relative h-[2px] w-full overflow-visible rounded-full"
              style={{ backgroundColor: 'var(--border)' }}
            >
              {/* Animated progress line sweeping left -> right */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.95, ease: [0.22, 1, 0.36, 1] }}
                className="h-full origin-left rounded-full"
                style={{
                  background: 'linear-gradient(to right, var(--accent), var(--secondary))',
                }}
              />

              {/* Milestone dots popping along the journey */}
              {JOURNEY_STOPS.map((stop) => (
                <motion.div
                  key={stop.year}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{
                    type: 'spring',
                    stiffness: 420,
                    damping: 22,
                    delay: stop.delay,
                  }}
                  className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2"
                  style={{ left: stop.pos }}
                >
                  <span
                    className="block h-2.5 w-2.5 rounded-full"
                    style={{
                      backgroundColor: stop.current ? 'var(--secondary)' : 'var(--accent)',
                      boxShadow: '0 0 0 3px var(--bg)',
                    }}
                  />
                </motion.div>
              ))}

              {/* Traveling keycap indicator gliding left -> right */}
              <motion.span
                initial={{ left: '0%' }}
                animate={{ left: '100%' }}
                transition={{ duration: 1.95, ease: [0.22, 1, 0.36, 1] }}
                className="absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-[3px] shadow-sm"
                style={{
                  backgroundColor: 'var(--accent)',
                  boxShadow: '0 0 0 2.5px var(--bg)',
                }}
              />
            </div>

            {/* Milestone labels revealed sequentially under/above each dot */}
            {JOURNEY_STOPS.map((stop) => (
              <motion.div
                key={`lbl-${stop.year}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.35,
                  delay: stop.delay + 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute -translate-x-1/2 text-center whitespace-nowrap"
                style={{ left: stop.pos, top: '-28px' }}
              >
                <span
                  className="font-mono text-[10px] font-semibold tracking-wide"
                  style={{ color: stop.current ? 'var(--secondary)' : 'var(--accent-text)' }}
                >
                  {stop.year}
                </span>
              </motion.div>
            ))}

            {JOURNEY_STOPS.map((stop) => (
              <motion.div
                key={`meta-${stop.year}`}
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.38,
                  delay: stop.delay + 0.14,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute -translate-x-1/2 text-center whitespace-nowrap"
                style={{ left: stop.pos, top: '16px' }}
              >
                <div
                  className="text-[11px] font-bold sm:text-[11.5px]"
                  style={{ color: 'var(--ink)' }}
                >
                  {stop.label}
                </div>
                <div
                  className="font-mono text-[9.5px] sm:text-[10px]"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  {stop.meta}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
