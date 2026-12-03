import { Marquee } from '@/components/ui/Marquee';
import { siteConfig } from '@/config/site';

const items = [`${siteConfig.garmentLabel} — Drop 01`, 'Early access list open', siteConfig.spokenName, siteConfig.instagram.handle];

export function AnnouncementBar() {
  return (
    <div data-surface="dark" className="flex h-[var(--bar-h)] items-center bg-bg text-fg">
      <Marquee items={items} label="Announcements" />
    </div>
  );
}
