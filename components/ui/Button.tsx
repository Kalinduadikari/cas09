'use client';

import Link from 'next/link';
import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Magnetic } from './Magnetic';

type Variant = 'solid' | 'outline' | 'text';

const base = 'label inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap transition-[background-color,color,border-color,opacity] duration-[var(--duration-base)] disabled:opacity-50';
const variants: Record<Variant, string> = {
  solid: 'rounded-full bg-fg px-6 text-bg hover:bg-transparent hover:text-fg border border-fg',
  outline: 'rounded-full border border-line-strong px-6 hover:bg-fg hover:text-bg hover:border-fg',
  text: 'px-0 underline decoration-line-strong underline-offset-[6px] hover:decoration-fg',
};

type Common = { variant?: Variant; magnetic?: boolean; className?: string; children: ReactNode };
type AsLink = Common & { href: string } & Omit<ComponentProps<typeof Link>, 'href' | 'className' | 'children'>;
type AsButton = Common & { href?: undefined } & Omit<ComponentProps<'button'>, 'className' | 'children'>;

export function Button(props: AsLink | AsButton) {
  const { variant = 'outline', magnetic = false, className, children, ...rest } = props;
  const cls = cn(base, variants[variant], className);
  const el =
    'href' in rest && rest.href !== undefined ? (
      <Link {...(rest as Omit<AsLink, keyof Common>)} className={cls}>{children}</Link>
    ) : (
      <button {...(rest as Omit<AsButton, keyof Common>)} className={cls}>{children}</button>
    );
  return magnetic ? <Magnetic>{el}</Magnetic> : el;
}
