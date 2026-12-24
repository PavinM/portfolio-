import { useEffect, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';

/**
 * Keeps the native OS cursor completely intact and adds a subtle,
 * glossy translucent bubble gently surrounding a small trailing dot
 * on desktop devices. Disabled on touch devices and with reduced motion.
 */
export function DotCursor() {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [overInput, setOverInput] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  // Tight spring for the center dot
  const dotX = useSpring(rawX, { stiffness: 560, damping: 36, mass: 0.25 });
  const dotY = useSpring(rawY, { stiffness: 560, damping: 36, mass: 0.25 });

  // Slightly softer spring so the bubble floats gracefully around the dot
  const bubbleX = useSpring(rawX, { stiffness: 220, damping: 24, mass: 0.5 });
  const bubbleY = useSpring(rawY, { stiffness: 220, damping: 24, mass: 0.5 });

  useEffect(() => {
    if (prefersReduced || typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine) and (hover: hover)');
    if (!finePointer.matches) return;
    setEnabled(true);

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const inInput = Boolean(target?.closest('input, textarea, select'));
      const interactive = Boolean(
        target?.closest('a, button, [role="tab"], [role="button"]')
      );
      setOverInput(inInput);
      setHovering(!inInput && interactive);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [prefersReduced, rawX, rawY]);

  if (!enabled) return null;

  const isShown = visible && !overInput;

  return (
    <>
      {/* Outer translucent floating bubble */}
      <motion.div
        aria-hidden="true"
        style={{
          x: bubbleX,
          y: bubbleY,
          translateX: '-50%',
          translateY: '-50%',
          background:
            'radial-gradient(circle at 32% 28%, rgba(255,255,255,0.52) 0%, rgba(37,99,235,0.08) 58%, rgba(37,99,235,0.14) 100%)',
          boxShadow:
            'inset 0 1px 4px rgba(255,255,255,0.55), 0 4px 14px -4px rgba(37,99,235,0.22)',
          border: '1px solid var(--cursor-ring)',
        }}
        animate={{
          width: hovering ? 44 : 30,
          height: hovering ? 44 : 30,
          opacity: isShown ? (hovering ? 0.92 : 0.72) : 0,
        }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        className="pointer-events-none fixed left-0 top-0 z-[70] hidden rounded-full backdrop-blur-[1.5px] lg:block"
      >
        {/* Subtle soap-bubble specular highlight */}
        <span
          aria-hidden="true"
          className="absolute left-[22%] top-[18%] h-[20%] w-[26%] -rotate-25 rounded-full bg-white/75"
        />
      </motion.div>

      {/* Crisp center dot inside the bubble */}
      <motion.div
        aria-hidden="true"
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: hovering ? 6 : 7,
          height: hovering ? 6 : 7,
          opacity: isShown ? 1 : 0,
          backgroundColor: hovering ? 'var(--cursor-ring)' : 'var(--cursor-dot)',
        }}
        transition={{ duration: 0.14, ease: 'easeOut' }}
        className="pointer-events-none fixed left-0 top-0 z-[71] hidden rounded-full lg:block"
      />
    </>
  );
}
