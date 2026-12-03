import { siteConfig } from '@/config/site';

/** Intro sequence. Pure CSS (see styles/motion.css); only shown when <html data-intro="play">. */
export function Loader() {
  return (
    <div className="loader grid-rows-[auto_1fr_auto] p-[var(--gutter)]" aria-hidden="true">
      <div className="label flex justify-between"><span>{siteConfig.garmentLabel}</span><span>{siteConfig.spokenName}</span></div>
      <div />
      <div>
        <div className="loader__bar mb-4 h-px bg-current" />
        <div className="flex items-end justify-between">
          <span className="label">Loading</span>
          <span className="loader__count text-display tabular-nums" />
        </div>
      </div>
    </div>
  );
}
