'use client';

import Link from 'next/link';
import { useMotionValueEvent, useScroll } from 'motion/react';
import { useState } from 'react';
import { Drawer } from '@/components/ui/Drawer';
import { Wordmark } from '@/components/ui/Wordmark';
import { primaryNav, utilityNav } from '@/config/navigation';
import { BagButton } from './BagButton';
import { pad } from '@/lib/utils';

const linkCls = 'label relative inline-flex min-h-11 items-center after:absolute after:bottom-2.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-[var(--duration-base)] hover:after:scale-x-100 focus-visible:after:scale-x-100';

export function Header() {
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > 160 && y > prev);
  });

  return (
    <header
      className="sticky top-0 z-50 text-[#faf7f0] mix-blend-difference transition-transform duration-[var(--duration-base)] ease-[var(--ease-out)]"
      style={{ transform: hidden && !menuOpen ? 'translateY(-110%)' : undefined }}
    >
      <div className="mx-auto grid h-[var(--header-h)] max-w-[var(--container)] grid-cols-[1fr_auto_1fr] items-center px-[var(--gutter)]">
        <nav aria-label="Primary" className="flex items-center gap-6">
          <div className="lg:hidden"><button type="button" className={linkCls} aria-haspopup="dialog" onClick={() => setMenuOpen(true)}>Menu</button></div>
          <ul className="hidden items-center gap-6 lg:flex">
            {primaryNav.map((item) => <li key={item.href}><Link href={item.href} className={linkCls}>{item.label}</Link></li>)}
          </ul>
        </nav>

        <Wordmark className="text-xl lg:text-[1.75rem]" />

        <div className="flex items-center justify-end gap-5">
          <div className="hidden items-center gap-5 lg:flex">
            <Link href={utilityNav.search} className={linkCls}>Search</Link>
            <Link href={utilityNav.account} className={linkCls}>Account</Link>
          </div>
          <BagButton className={linkCls} />
        </div>
      </div>

      <Drawer open={menuOpen} onClose={() => setMenuOpen(false)} label="Menu" side="full">
        <nav aria-label="Mobile" className="flex h-full flex-col justify-between px-[var(--gutter)] pb-8 pt-4">
          <div className="flex items-center justify-between">
            <Wordmark className="text-2xl" asLink={false} />
            <button type="button" className="label min-h-11" onClick={() => setMenuOpen(false)}>Close</button>
          </div>
          <ul className="border-t border-line">
            {[...primaryNav, { label: 'Search', href: utilityNav.search }, { label: 'Account', href: utilityNav.account }].map((item, i) => (
              <li key={item.href} className="border-b border-line">
                <Link href={item.href} onClick={() => setMenuOpen(false)} className="flex items-baseline justify-between py-5 text-[clamp(2.5rem,12vw,4.5rem)] leading-none tracking-[-0.05em]">
                  {item.label}<span className="label text-muted">{pad(i + 1)}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="label text-muted">CAS/09</p>
        </nav>
      </Drawer>
    </header>
  );
}
