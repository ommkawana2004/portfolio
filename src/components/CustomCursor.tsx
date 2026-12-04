import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

export function CustomCursor() {
  const shouldReduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [isPointer, setIsPointer] = useState(false);
  const [visible, setVisible] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const smoothX = useSpring(cursorX, { damping: 28, stiffness: 360 });
  const smoothY = useSpring(cursorY, { damping: 28, stiffness: 360 });

  useEffect(() => {
    if (shouldReduceMotion || typeof window === 'undefined') return;
    const media = window.matchMedia('(pointer: fine)');
    if (!media.matches) return;

    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest(
        'a, button, input, textarea, select, [role="button"]',
      );
      setIsPointer(Boolean(interactive));
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [cursorX, cursorY, shouldReduceMotion, visible]);

  if (!enabled || !visible) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90] hidden lg:block">
      <motion.div
        style={{ x: smoothX, y: smoothY }}
        animate={{
          scale: isPointer ? 1.45 : 1,
          borderColor: isPointer ? 'rgba(168, 85, 247, 0.85)' : 'rgba(34, 211, 238, 0.65)',
        }}
        transition={{ duration: 0.15 }}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 h-8 w-8 rounded-full border-[1.5px] bg-cyan-400/5 backdrop-blur-[1px]"
      />
      <motion.div
        style={{ x: cursorX, y: cursorY }}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]"
      />
    </div>
  );
}
