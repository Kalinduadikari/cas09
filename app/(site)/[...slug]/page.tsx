import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { plannedSlugs, resolvePlannedRoute } from '@/config/routes';

type Props = { params: Promise<{ slug: string[] }> };

export const dynamicParams = true;
export const generateStaticParams = () => plannedSlugs.map((slug) => ({ slug: [slug] }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const route = resolvePlannedRoute((await params).slug);
  return route ? { title: route.title, robots: { index: false, follow: true } } : {};
}

/** Holds planned routes (shop, products, legal…) until each gets its own folder, which then takes precedence. */
export default async function PlannedPage({ params }: Props) {
  const route = resolvePlannedRoute((await params).slug);
  if (!route) notFound();
  return (
    <section className="mx-auto flex min-h-[70svh] max-w-[var(--container)] flex-col justify-between px-[var(--gutter)] py-16">
      <p className="label border-t border-line pt-4">{route.eyebrow}</p>
      <h1 className="text-headline capitalize">{route.title}</h1>
      <div><Button href="/" variant="outline">Back to CAS.09</Button></div>
    </section>
  );
}
