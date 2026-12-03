'use client';

import { motion } from 'motion/react';
import { DURATION, EASE_OUT } from '@/constants/motion';

/** Re-mounts per navigation: a quiet fade-and-rise between routes. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: DURATION.slow, ease: EASE_OUT }}>
      {children}
    </motion.div>
  );
}
