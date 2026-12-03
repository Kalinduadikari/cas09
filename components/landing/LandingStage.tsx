'use client';

import Link from 'next/link';
import { useState, type CSSProperties } from 'react';
import type { NavItem } from '@/config/navigation';
import { MarkViewer } from './MarkViewer';

const NUDGES = [-0.35, 0.3, -0.2, 0.4]; // radians
const delay = (s: number) => ({ '--d': `${s}s` }) as CSSProperties;

/** The 3D mark and the menu. Hovering a menu item turns the mark a little. */
export function LandingStage({ items, children }: { items: NavItem[]; children: React.ReactNode }) {
  const [active, setActive] = useState<number | null>(null);
  const nudge = active === null ? 0 : (NUDGES[active % NUDGES.length] ?? 0);

  return (
    <div className="relative flex min-h-0 flex-1 flex-col items-center">
      <div className="relative min-h-0 w-full flex-1">
        <div aria-hidden="true" className="absolute bottom-full left-1/2 h-[100dvh] w-px bg-line" />
        <div className="enter-fade absolute inset-0" style={delay(0.15)}>
          <MarkViewer nudge={nudge} />
        </div>
      </div>

      <nav aria-label="Primary" className="relative z-10 mt-2 sm:mt-3">
        <ul className="flex flex-col items-center" onPointerLeave={() => setActive(null)}>
          {items.map((item, i) => (
            <li key={item.href} className="overflow-hidden">
              <Link
                href={item.href}
                onPointerEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
                data-cursor="Enter"
                className={`block py-[0.2dvh] text-[clamp(1.5rem,4.4dvh,2.75rem)] font-medium leading-[1.1] tracking-[-0.045em] transition-opacity duration-[var(--duration-base)] hover:font-serif hover:font-normal hover:italic hover:tracking-[-0.02em] ${active !== null && active !== i ? 'opacity-30' : ''}`}
              >
                <span className="enter-up inline-block" style={delay(0.7 + i * 0.08)}>{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="enter-fade relative z-10 mt-[2.2dvh] w-full max-w-[26rem]" style={delay(1.1)}>{children}</div>
    </div>
  );
}
