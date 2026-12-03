'use client';

import { useEffect, useRef, type ReactNode } from 'react';

interface DrawerProps { open: boolean; onClose: () => void; label: string; side?: 'right' | 'left' | 'full'; children: ReactNode }

/** Modal panel on the native <dialog>: focus trap, Esc and inert background come from the platform. */
export function Drawer({ open, onClose, label, side = 'right', children }: DrawerProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open) {
      if (!d.open) d.showModal();
      const raf = requestAnimationFrame(() => requestAnimationFrame(() => { d.dataset.state = 'open'; }));
      return () => cancelAnimationFrame(raf);
    }
    if (d.open) {
      d.dataset.state = 'closing';
      const t = setTimeout(() => d.close(), 520);
      return () => clearTimeout(t);
    }
  }, [open]);

  return (
    <dialog
      ref={ref}
      className="drawer"
      data-side={side}
      data-lenis-prevent
      aria-label={label}
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onClick={(e) => { if (e.target === ref.current) onClose(); }}
    >
      {children}
    </dialog>
  );
}
