import Link from 'next/link';
import { siteConfig } from '@/config/site';
import { cn } from '@/lib/utils';

export function Wordmark({ className, asLink = true }: { className?: string; asLink?: boolean }) {
  const cls = cn('font-sans font-semibold tracking-[-0.06em] leading-none', className);
  if (!asLink) return <span className={cls}>{siteConfig.name}</span>;
  return <Link href="/" aria-label={`${siteConfig.name} — home`} className={cls}>{siteConfig.name}</Link>;
}
