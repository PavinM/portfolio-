import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Award, Hand, Sparkles } from 'lucide-react';
import { TechBadgeIcon } from '../motion/TechIcon';
import type { AvatarAnimationState } from './PavinAvatar3D';

const LazyPavinAvatar3D = lazy(() => import('./PavinAvatar3D'));

const HERO_TECHS = [
  'Java',
  'Python',
  'React.js',
  'FastAPI',
  'MongoDB',
  'TensorFlow',
  'GitHub',
];

function FallbackAvatar({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex h-full w-full cursor-pointer flex-col items-center justify-center gap-3 p-4 focus:outline-none"
      aria-label="Loading 3D avatar"
    >
      <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-white/90 shadow-[0_8px_28px_-10px_rgba(37,99,235,0.28)] ring-2 ring-[#BFDBFE]">
        <span className="h-24 w-24 animate-spin rounded-full border-2 border-[#DBEAFE] border-t-[#2563EB]" />
        <span className="absolute text-lg font-bold tracking-tight text-[#0F172A]">
          PM
        </span>
      </div>
      <span className="text-xs font-medium text-[#64748B]">
        Loading 3D avatar…
      </span>
    </button>
  );
}

export function HeroAvatarStage() {
  const prefersReduced = Boolean(useReducedMotion());
  const [waveTrigger, setWaveTrigger] = useState(0);
  const [phase, setPhase] = useState<AvatarAnimationState>('entrance');
  const [showBubble, setShowBubble] = useState(false);
  const [lastWaveAt, setLastWaveAt] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (prefersReduced) {
      setShowBubble(true);
    }
  }, [prefersReduced]);

  const handlePhaseChange = useCallback((next: AvatarAnimationState) => {
    setPhase(next);
    if (next === 'wave') {
      setShowBubble(true);
    }
  }, []);

  const triggerGreeting = useCallback(() => {
    const now = Date.now();
    // Cooldown prevents overlapping/excessive restarts
    if (now - lastWaveAt < 2900 || phase === 'wave') return;
    setLastWaveAt(now);
    setShowBubble(true);
    setWaveTrigger((n) => n + 1);
  }, [lastWaveAt, phase]);

  return (
    <div className="relative flex w-full flex-col items-center">
      {/* Greeting Bubble Row cleanly ABOVE stage — zero overlap with face on any screen */}
      <div className="mb-2.5 flex min-h-[54px] w-full max-w-[440px] items-end justify-between gap-2">
        <AnimatePresence>
          {showBubble ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.88, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 6 }}
              transition={{ type: 'spring', stiffness: 360, damping: 24 }}
              className="relative rounded-2xl rounded-bl-sm border border-[#BFDBFE] bg-white/95 px-3.5 py-2 shadow-[0_10px_24px_-12px_rgba(37,99,235,0.22)] backdrop-blur-sm"
            >
              <p className="text-[13px] font-bold leading-snug text-[#0F172A]">
                Hi!{' '}
                <motion.span
                  className="inline-block origin-[70%_70%]"
                  animate={
                    phase === 'wave' && !prefersReduced
                      ? { rotate: [0, 18, -10, 18, -8, 0] }
                      : { rotate: 0 }
                  }
                  transition={{ duration: 1.2, ease: 'easeInOut' }}
                >
                  👋
                </motion.span>{' '}
                I&apos;m Pavin.
              </p>
              <p className="text-[11px] font-medium text-[#475569]">
                Welcome to my digital space.
              </p>
            </motion.div>
          ) : (
            <span aria-hidden="true" />
          )}
        </AnimatePresence>

        <div className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-white/90 px-2.5 py-1 text-[10.5px] font-semibold text-[#334155] shadow-sm backdrop-blur-sm">
          <Sparkles className="h-3 w-3 text-[#2563EB]" aria-hidden="true" />
          <span>Interactive 3D</span>
        </div>
      </div>

      {/* Main 3D Avatar Showcase Stage */}
      <div
        onMouseEnter={() => {
          if (phase === 'idle') triggerGreeting();
        }}
        onClick={triggerGreeting}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            triggerGreeting();
          }
        }}
        role="button"
        tabIndex={0}
        aria-label="Interactive 3D avatar of Pavin M — click, hover, or tap to wave"
        className="group relative flex h-[320px] w-full max-w-[440px] cursor-pointer items-center justify-center rounded-3xl border border-[#E2E8F0]/90 bg-gradient-to-b from-white via-[#F8FBFF] to-[#EFF6FF]/60 shadow-[0_6px_20px_-8px_rgba(15,23,42,0.06),0_28px_60px_-24px_rgba(37,99,235,0.16)] transition-shadow duration-300 hover:border-[#BFDBFE] hover:shadow-[0_10px_28px_-10px_rgba(15,23,42,0.08),0_32px_70px_-22px_rgba(37,99,235,0.24)] sm:h-[360px] lg:h-[375px]"
      >
        {/* Subtle Blue Ambient Studio Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-10 h-56 rounded-full bg-gradient-to-tr from-[#2563EB]/14 via-[#60A5FA]/12 to-[#059669]/10 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
        />

        {/* Delicate circular halo ring */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[48%] h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#2563EB]/10 bg-white/30 sm:h-64 sm:w-64"
        />

        {/* Real 3D WebGL Canvas (lazy-loaded with graceful static fallback) */}
        <div className="relative z-10 h-full w-full overflow-hidden rounded-3xl">
          {mounted ? (
            <Suspense fallback={<FallbackAvatar onClick={triggerGreeting} />}>
              <LazyPavinAvatar3D
                waveTrigger={waveTrigger}
                onPhaseChange={handlePhaseChange}
                reducedMotion={prefersReduced}
              />
            </Suspense>
          ) : (
            <FallbackAvatar onClick={triggerGreeting} />
          )}
        </div>

        {/* Bottom subtle interactive cue */}
        <div className="pointer-events-none absolute bottom-3 left-1/2 z-20 inline-flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#E2E8F0] bg-white/92 px-3 py-1 text-[11px] font-medium text-[#475569] shadow-sm backdrop-blur-sm transition-colors group-hover:border-[#BFDBFE] group-hover:text-[#1D4ED8]">
          <Hand className="h-3 w-3 text-[#2563EB]" aria-hidden="true" />
          <span>
            {phase === 'wave' ? 'Saying hello!' : 'Tap or hover to wave'}
          </span>
        </div>
      </div>

      {/* Achievement + Core Technology Pills below Stage */}
      <div className="mt-4 flex max-w-[440px] flex-wrap items-center justify-center gap-1.5">
        <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#BFDBFE] bg-[#EFF6FF] px-2.5 py-1 text-[11px] font-semibold text-[#1D4ED8] shadow-[0_1px_2px_rgba(37,99,235,0.08)]">
          <Award className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
          <span>2× Hackathon 1st Prize</span>
        </span>
        {HERO_TECHS.map((name) => (
          <span
            key={name}
            className="group inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white/90 px-2 py-1 text-[11px] font-medium text-[#334155] shadow-[0_1px_2px_rgba(15,23,42,0.03)]"
          >
            <TechBadgeIcon name={name} size="sm" />
            <span>{name.replace('.js', '')}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
