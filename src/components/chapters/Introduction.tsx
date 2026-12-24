import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Download, Hand } from 'lucide-react';
import type { AvatarAnimPhase } from '../three/AvatarRig3D';

interface IntroductionProps {
  avatarPhase: AvatarAnimPhase;
  showGreeting: boolean;
  onWave: () => void;
  onDownloadResume: () => void;
  checkingResume: boolean;
}

export function Introduction({
  avatarPhase,
  showGreeting,
  onWave,
  onDownloadResume,
  checkingResume,
}: IntroductionProps) {
  return (
    <section
      id="introduction"
      aria-label="Chapter 01 — Introduction"
      className="relative flex min-h-screen items-end px-4 pb-16 pt-[320px] sm:px-6 lg:items-center lg:px-8 lg:pt-24"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-6 lg:grid-cols-12 lg:gap-8">
        {/* Left Editorial Narrative (on mobile sits cleanly BELOW the 3D avatar!) */}
        <div className="chapter-veil pointer-events-auto rounded-3xl p-5 lg:col-span-6 lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mb-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em]"
            style={{ color: 'var(--accent)' }}
          >
            <span className="font-mono" style={{ color: 'var(--ink-muted)' }}>
              01
            </span>
            <span className="h-px w-6" style={{ backgroundColor: 'var(--border-strong)' }} />
            <span>Introduction</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="text-[2.4rem] font-bold leading-[1.06] tracking-[-0.04em] sm:text-5xl lg:text-[3.7rem]"
            style={{ color: 'var(--ink)' }}
          >
            Building{' '}
            <span className="editorial-accent-underline">Intelligent</span>{' '}
            Solutions Through Code.
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-lg space-y-2 text-[15.5px] leading-[1.7] sm:text-[17px]"
            style={{ color: 'var(--ink-secondary)' }}
          >
            <p className="font-semibold" style={{ color: 'var(--ink)' }}>
              Hi, I&apos;m Pavin M.
            </p>
            <p>
              I&apos;m a third-year Artificial Intelligence and Machine Learning student at Kongu Engineering College, interested in building intelligent systems and meaningful software experiences.
            </p>
            <p
              className="pt-1 font-mono text-[12.5px] tracking-wide"
              style={{ color: 'var(--accent-text)' }}
            >
              AI/ML Enthusiast | Full-Stack Developer
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#work"
              className="group inline-flex h-11 items-center gap-2 rounded-full px-6 text-sm font-medium text-white shadow-sm transition-transform hover:scale-[1.02] active:scale-[0.97]"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              <span>Explore My Work</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onDownloadResume}
              disabled={checkingResume}
              className="inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-medium transition-colors hover:opacity-85 disabled:opacity-60"
              style={{
                border: '1px solid var(--border-strong)',
                color: 'var(--ink)',
                backgroundColor: 'var(--bg-elevated)',
              }}
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{checkingResume ? 'Checking...' : 'Download Resume'}</span>
            </button>

            <button
              type="button"
              onClick={onWave}
              className="inline-flex h-11 items-center gap-1.5 rounded-full px-3.5 text-xs font-medium transition-opacity hover:opacity-80"
              style={{ color: 'var(--ink-secondary)' }}
              aria-label="Wave hello to Pavin's 3D avatar"
            >
              <Hand className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} aria-hidden="true" />
              <span>{avatarPhase === 'wave' ? 'Waving!' : 'Say hello'}</span>
            </button>
          </motion.div>
        </div>

        {/* Right column spacer preserving hero grid balance */}
        <div className="hidden lg:col-span-6 lg:block lg:min-h-[500px]" aria-hidden="true" />
      </div>

      {/* Speech Bubble — shifted cleanly LEFT over open orbital arc (zero PY/JS/hair overlap!) */}
      <AnimatePresence>
        {showGreeting && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 6 }}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            className="chapter-veil pointer-events-auto relative mx-auto mt-3 w-fit rounded-2xl px-4 py-2.5 shadow-sm lg:absolute lg:left-[63.5%] lg:top-[14.5%] lg:z-20 lg:mx-0 lg:mt-0 lg:-translate-x-1/2"
          >
            <p className="whitespace-nowrap text-[13.5px] font-semibold" style={{ color: 'var(--ink)' }}>
              Hey! 👋 I&apos;m Pavin.
            </p>
            <p className="mt-0.5 whitespace-nowrap text-[12px]" style={{ color: 'var(--ink-secondary)' }}>
              Welcome to my digital space.
            </p>
            {/* Clean speech bubble tail pointing down-right toward Pavin */}
            <span
              aria-hidden="true"
              className="hidden h-3 w-3 rotate-45 lg:absolute lg:-bottom-1.5 lg:left-[78%] lg:block lg:-translate-x-1/2"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderRight: '1px solid var(--border)',
                borderBottom: '1px solid var(--border)',
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Subtle Scroll Indicator */}
      <a
        href="#about"
        aria-label="Scroll to Chapter 02 — About"
        className="pointer-events-auto absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.2em] transition-opacity hover:opacity-80"
        style={{ color: 'var(--ink-muted)' }}
      >
        <span>Scroll</span>
        <span
          className="h-8 w-px"
          style={{ backgroundColor: 'var(--border)' }}
        >
          <span
            className="animate-scroll-hint block h-full w-full"
            style={{ backgroundColor: 'var(--accent)' }}
          />
        </span>
      </a>
    </section>
  );
}
