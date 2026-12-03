import type { Metadata } from 'next';
import Link from 'next/link';
import { LandingStage } from '@/components/landing/LandingStage';
import { BagButton } from '@/components/layout/BagButton';
import { Wordmark } from '@/components/ui/Wordmark';
import { landingNav, legalNav, utilityNav } from '@/config/navigation';
import { siteConfig } from '@/config/site';
import { NewsletterForm } from '@/features/newsletter/newsletter-form';

export const metadata: Metadata = { alternates: { canonical: '/' } };

const link = 'inline-flex min-h-8 items-center transition-opacity hover:opacity-60';

export default function LandingPage() {
  return (
    <>
      <h1 className="sr-only">{siteConfig.name} — {siteConfig.spokenName}</h1>

      <header className="enter-fade relative z-10 flex items-start justify-between" style={{ '--d': '0.3s' } as React.CSSProperties}>
        <Wordmark className="text-xl" />
        <nav aria-label="Utility" className="label flex items-center gap-4 sm:gap-6">
          <Link href={utilityNav.search} className={link}>Search</Link>
          <Link href={utilityNav.account} className={link}>Account</Link>
          <BagButton className={link} />
        </nav>
      </header>

      <LandingStage items={landingNav}>
        <NewsletterForm />
      </LandingStage>

      <footer className="enter-fade label relative z-10 flex flex-wrap items-end justify-between gap-x-6 gap-y-1 text-muted" style={{ '--d': '1.3s' } as React.CSSProperties}>
        <a href={siteConfig.instagram.url} target="_blank" rel="noopener noreferrer" className={`${link} hover:text-fg`}>
          Instagram {siteConfig.instagram.handle}<span className="sr-only"> (opens in a new tab)</span>
        </a>
        <p className="hidden md:block">© {new Date().getFullYear()} {siteConfig.name}</p>
        <ul className="flex flex-wrap gap-x-4">
          {legalNav.map((i) => <li key={i.href}><Link href={i.href} className={`${link} hover:text-fg`}>{i.label}</Link></li>)}
        </ul>
      </footer>
    </>
  );
}
