'use client';

import { motion, useMotionValue, useSpring } from 'motion/react';
import type { ReactNode } from 'react';
import { useMedia } from '@/hooks/use-media';

export function Magnetic({ children, strength = 0.3 }: { children: ReactNode; strength?: number }) {
  const fine = useMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 18, mass: 0.4 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 18, mass: 0.4 });
  if (!fine) return <>{children}</>;
  return (
    <motion.span
      style={{ x, y, display: 'inline-flex' }}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => { x.set(0); y.set(0); }}
    >
      {children}
    </motion.span>
  );
}
