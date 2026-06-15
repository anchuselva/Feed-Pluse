import { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

export function PointerGlow() {
  const x = useMotionValue(-300);
  const y = useMotionValue(-300);
  const smoothX = useSpring(x, { stiffness: 90, damping: 24, mass: 0.8 });
  const smoothY = useSpring(y, { stiffness: 90, damping: 24, mass: 0.8 });

  useEffect(() => {
    const move = (event: PointerEvent) => {
      x.set(event.clientX - 220);
      y.set(event.clientY - 220);
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, [x, y]);

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[2] hidden h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(103,232,249,.085),rgba(139,92,246,.035)_42%,transparent_72%)] blur-2xl lg:block"
      style={{ x: smoothX, y: smoothY }}
    />
  );
}
