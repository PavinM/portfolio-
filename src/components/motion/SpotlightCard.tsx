import { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  tilt?: boolean;
  maxTilt?: number;
  emerald?: boolean;
  shimmer?: boolean;
}

export function SpotlightCard({
  children,
  className = '',
  tilt = false,
  maxTilt = 3.5,
  emerald = false,
  shimmer = false,
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springRx = useSpring(rotateX, { stiffness: 220, damping: 24 });
  const springRy = useSpring(rotateY, { stiffness: 220, damping: 24 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const node = ref.current;
    if (!node || e.pointerType !== 'mouse') return;
    const rect = node.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    node.style.setProperty('--mx', `${px}px`);
    node.style.setProperty('--my', `${py}px`);

    if (tilt && !prefersReduced) {
      const nx = (px / rect.width) * 2 - 1;
      const ny = (py / rect.height) * 2 - 1;
      rotateX.set(-ny * maxTilt);
      rotateY.set(nx * maxTilt);
    }
  };

  const handlePointerLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        tilt && !prefersReduced
          ? {
              rotateX: springRx,
              rotateY: springRy,
              transformPerspective: 1000,
              transformStyle: 'preserve-3d',
            }
          : undefined
      }
      className={`spotlight-card ${
        emerald ? 'spotlight-card-emerald' : ''
      } ${shimmer ? 'shimmer-border' : ''} ${className}`}
    >
      {children}
    </motion.div>
  );
}
