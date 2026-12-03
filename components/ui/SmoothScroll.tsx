'use client';

import { ReactLenis } from 'lenis/react';
import { useReducedMotion } from 'motion/react';

export function SmoothScroll() {
  const reduce = useReducedMotion();
  if (reduce) return null;
  return <ReactLenis root options={{ lerp: 0.09, wheelMultiplier: 0.9 }} />;
}
