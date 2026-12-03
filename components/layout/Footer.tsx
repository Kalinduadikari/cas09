import Link from 'next/link';
import { Wordmark } from '@/components/ui/Wordmark';
import { footerNav, legalNav } from '@/config/navigation';
import { siteConfig } from '@/config/site';

const col = 'label flex flex-col items-start gap-1';

export function Footer() {
  return (
    <footer data-surface="dark" className="overflow-hidden bg-bg text-fg">
      <div className="mx-auto max-w-[var(--container)] px-[var(--gutter)] pt-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 border-t border-line pt-8 md:grid-cols-12">
          <div className="col-span-2 md:col-span-4">
            <Wordmark className="text-3xl" />
            <p className="label mt-3 text-muted">{siteConfig.garmentLabel} — {siteConfig.spokenName}</p>
          </div>

          {footerNav.map((group) => (
            <nav key={group.title} aria-label={group.title} className="md:col-span-2">
              <h2 className="label mb-3 text-muted">{group.title}</h2>
              <ul className={col}>{group.items.map((i) => <li key={i.href}><Link href={i.href} className="inline-flex min-h-8 items-center hover:underline underline-offset-4">{i.label}</Link></li>)}</ul>
            </nav>
          ))}

          <div className="md:col-span-2">
            <h2 className="label mb-3 text-muted">Contact</h2>
            <ul className={col}>
              {siteConfig.contactEmail ? <li><a href={`mailto:${siteConfig.contactEmail}`} className="inline-flex min-h-8 items-center hover:underline underline-offset-4">{siteConfig.contactEmail}</a></li> : <li><Link href="/contact" className="inline-flex min-h-8 items-center hover:underline underline-offset-4">Get in touch</Link></li>}
              <li><a href={siteConfig.instagram.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-8 items-center hover:underline underline-offset-4">Instagram {siteConfig.instagram.handle}<span className="sr-only"> (opens in a new tab)</span></a></li>
              <li><a href="#early-access" className="inline-flex min-h-8 items-center hover:underline underline-offset-4">Early access</a></li>
            </ul>
          </div>
        </div>

        <div className="label mt-16 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-line py-5 text-muted">
          <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-5">{legalNav.map((i) => <li key={i.href}><Link href={i.href} className="inline-flex min-h-8 items-center hover:text-fg">{i.label}</Link></li>)}</ul>
        </div>
      </div>

      <div aria-hidden="true" className="select-none whitespace-nowrap text-center font-semibold leading-[0.74] tracking-[-0.06em]" style={{ fontSize: '29.6vw', marginBottom: '-0.09em' }}>
        {siteConfig.name}
      </div>
    </footer>
  );
}
