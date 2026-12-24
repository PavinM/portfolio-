import { useEffect, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';

export function CustomCursor() {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const smoothX = useSpring(cursorX, { stiffness: 360, damping: 28, mass: 0.45 });
  const smoothY = useSpring(cursorY, { stiffness: 360, damping: 28, mass: 0.45 });

  useEffect(() => {
    if (prefersReduced || typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine) and (hover: hover)');
    if (!finePointer.matches) return;
    setEnabled(true);

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(
        target?.closest('a, button, [role="tab"], input, textarea, [data-cursor="interactive"]')
      );
      setHovering(isInteractive);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [prefersReduced, cursorX, cursorY, visible]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: smoothX,
        y: smoothY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={{
        scale: hovering ? 1.85 : 1,
        opacity: visible ? 1 : 0,
        borderColor: hovering
          ? 'rgba(37, 99, 235, 0.55)'
          : 'rgba(15, 23, 42, 0.22)',
        backgroundColor: hovering
          ? 'rgba(37, 99, 235, 0.06)'
          : 'rgba(37, 99, 235, 0)',
      }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      className="pointer-events-none fixed left-0 top-0 z-[60] hidden h-7 w-7 rounded-full border lg:block"
    />
  );
}
