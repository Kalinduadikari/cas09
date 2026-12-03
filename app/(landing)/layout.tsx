import { AnnouncementBar } from '@/components/layout/AnnouncementBar';

/** One screen, no scrolling: the ticker, then a flexible stage that fills the rest of the viewport. */
export default function LandingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="landing flex h-dvh flex-col overflow-hidden bg-bg">
      <AnnouncementBar />
      <main id="main" className="relative flex min-h-0 flex-1 flex-col px-[var(--gutter)] pb-3 pt-3 sm:pb-4">
        {children}
      </main>
    </div>
  );
}
