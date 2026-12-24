import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { MotionConfig, useReducedMotion } from 'framer-motion';
import { About } from './components/chapters/About';
import { AIEngineering } from './components/chapters/AIEngineering';
import { Contact } from './components/chapters/Contact';
import { Craft } from './components/chapters/Craft';
import { Introduction } from './components/chapters/Introduction';
import { Journey } from './components/chapters/Journey';
import { SelectedWork } from './components/chapters/SelectedWork';
import { DotCursor } from './components/cursor/DotCursor';
import { IntroOverlay } from './components/intro/IntroOverlay';
import { FloatingNav } from './components/navigation/FloatingNav';
import { NotFound } from './components/NotFound';
import { ResumeNoticeModal } from './components/ResumeNoticeModal';
import type { AvatarAnimPhase } from './components/three/AvatarRig3D';
import { useResumeDownload } from './hooks/useResumeDownload';
import { useScrollProgress } from './hooks/useScrollProgress';
import { useTheme } from './hooks/useTheme';

const LazyPortfolioScene = lazy(
  () => import('./components/three/PortfolioScene')
);

function isKnownPath(pathname: string): boolean {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  return normalized === '/' || normalized === '/index.html';
}

export function App() {
  const { theme, setTheme } = useTheme();
  const { progressRef, chapterIndex } = useScrollProgress();
  const { checking, noticeOpen, handleDownloadResume, closeNotice } =
    useResumeDownload();
  const prefersReduced = Boolean(useReducedMotion());

  const [introReady, setIntroReady] = useState(prefersReduced);
  const [waveTrigger, setWaveTrigger] = useState(0);
  const [avatarPhase, setAvatarPhase] = useState<AvatarAnimPhase>(
    prefersReduced ? 'idle' : 'entrance'
  );
  const [showGreeting, setShowGreeting] = useState(true);
  const [lastWaveAt, setLastWaveAt] = useState(0);

  const handleIntroComplete = useCallback(() => {
    setIntroReady(true);
    setShowGreeting(true);
  }, []);

  const handleAvatarPhase = useCallback((phase: AvatarAnimPhase) => {
    setAvatarPhase(phase);
    if (phase === 'wave') {
      setShowGreeting(true);
    }
  }, []);

  const handleWave = useCallback(() => {
    const now = Date.now();
    if (now - lastWaveAt < 2800 || avatarPhase === 'wave') return;
    setLastWaveAt(now);
    setShowGreeting(true);
    setWaveTrigger((n) => n + 1);
  }, [lastWaveAt, avatarPhase]);

  useEffect(() => {
    if (prefersReduced) {
      setShowGreeting(true);
      setIntroReady(true);
    }
  }, [prefersReduced]);

  if (typeof window !== 'undefined' && !isKnownPath(window.location.pathname)) {
    return <NotFound />;
  }

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="relative min-h-screen transition-colors duration-500"
        style={{ backgroundColor: 'var(--bg)', color: 'var(--ink)' }}
      >
        {/* Branded Refresh Sequence */}
        <IntroOverlay onComplete={handleIntroComplete} />

        {/* Minimal Desktop Point Cursor */}
        <DotCursor />

        {/* Persistent Continuous Full-Viewport 3D World (NEVER remounts across chapters!) */}
        <Suspense fallback={null}>
          <LazyPortfolioScene
            theme={theme}
            scrollRef={progressRef}
            activeChapter={chapterIndex}
            waveTrigger={waveTrigger}
            introReady={introReady}
            reducedMotion={prefersReduced}
            onAvatarPhase={handleAvatarPhase}
          />
        </Suspense>

        {/* Skip Link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-[#2563EB] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>

        {/* Minimal Sticky Floating Chapter Navigation + Day/Dusk/Night Switcher */}
        <FloatingNav
          activeChapter={chapterIndex}
          theme={theme}
          onThemeChange={setTheme}
          onDownloadResume={handleDownloadResume}
          checkingResume={checking}
        />

        {/* Seven Connected Editorial Chapters Layered Above the Persistent 3D World */}
        <main id="main-content" className="pointer-events-none relative z-10">
          <Introduction
            avatarPhase={avatarPhase}
            showGreeting={showGreeting}
            onWave={handleWave}
            onDownloadResume={handleDownloadResume}
            checkingResume={checking}
          />
          <About />
          <Craft />
          <AIEngineering />
          <SelectedWork />
          <Journey />
          <Contact
            onDownloadResume={handleDownloadResume}
            checkingResume={checking}
          />
        </main>

        <ResumeNoticeModal open={noticeOpen} onClose={closeNotice} />
      </div>
    </MotionConfig>
  );
}

export default App;
