import { useEffect, useRef, useState } from 'react';

export const CHAPTER_IDS = [
  'introduction',
  'about',
  'craft',
  'ai-world',
  'work',
  'journey',
  'contact',
] as const;

export type ChapterId = (typeof CHAPTER_IDS)[number];

export interface ScrollState {
  /** Normalized document scroll progress 0..1 */
  progress: number;
  /** Active chapter index 0..6 */
  chapterIndex: number;
  /** Active chapter id */
  chapterId: ChapterId;
  /** Local progress inside active chapter 0..1 */
  chapterProgress: number;
}

/**
 * Provides both a live mutable ref (for zero-overhead Three.js useFrame reads)
 * and throttled React state (for active chapter nav / UI highlights).
 */
export function useScrollProgress() {
  const progressRef = useRef<ScrollState>({
    progress: 0,
    chapterIndex: 0,
    chapterId: 'introduction',
    chapterProgress: 0,
  });

  const [state, setState] = useState<ScrollState>({
    progress: 0,
    chapterIndex: 0,
    chapterId: 'introduction',
    chapterProgress: 0,
  });

  useEffect(() => {
    let rafId = 0;
    let lastChapter = -1;

    const compute = () => {
      const scrollY = window.scrollY;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const progress = Math.min(1, Math.max(0, scrollY / maxScroll));

      const pivotY = scrollY + window.innerHeight * 0.42;
      let activeIdx = 0;
      let localProg = 0;

      for (let i = 0; i < CHAPTER_IDS.length; i++) {
        const el = document.getElementById(CHAPTER_IDS[i]);
        if (!el) continue;
        const top = el.offsetTop;
        const height = Math.max(1, el.offsetHeight);
        if (pivotY >= top) {
          activeIdx = i;
          localProg = Math.min(1, Math.max(0, (pivotY - top) / height));
        }
      }

      if (progress >= 0.985) {
        activeIdx = CHAPTER_IDS.length - 1;
        localProg = 1;
      }

      progressRef.current = {
        progress,
        chapterIndex: activeIdx,
        chapterId: CHAPTER_IDS[activeIdx],
        chapterProgress: localProg,
      };

      if (activeIdx !== lastChapter) {
        lastChapter = activeIdx;
        setState(progressRef.current);
      }
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        compute();
      });
    };

    compute();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return { progressRef, ...state };
}
