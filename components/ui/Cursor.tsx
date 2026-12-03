'use client';

import { motion, useMotionValue, useSpring } from 'motion/react';
import { useEffect, useState } from 'react';
import { useMedia } from '@/hooks/use-media';

/** Follower ring; grows and shows a label over any element with data-cursor="LABEL". Native cursor stays visible. */
export function Cursor() {
  const enabled = useMedia('(hover: hover) and (pointer: fine)');
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.3 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.3 });
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled) return;
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const target = (e.target as Element | null)?.closest('[data-cursor]');
      setLabel(target?.getAttribute('data-cursor') ?? null);
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, [enabled, x, y]);

  if (!enabled) return null;
  return (
    <motion.div aria-hidden="true" style={{ x: sx, y: sy }} className="pointer-events-none fixed left-0 top-0 z-[100] mix-blend-difference">
      <motion.div
        animate={{ width: label ? 76 : 14, height: label ? 76 : 14 }}
        transition={{ type: 'spring', stiffness: 300, damping: 26 }}
        className="-translate-x-1/2 -translate-y-1/2 grid place-items-center rounded-full border border-white"
      >
        {label && <span className="label text-[0.625rem] text-white">{label}</span>}
      </motion.div>
    </motion.div>
  );
}
