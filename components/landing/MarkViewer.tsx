'use client';

import dynamic from 'next/dynamic';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { useMedia } from '@/hooks/use-media';
import { siteConfig } from '@/config/site';

const MarkScene = dynamic(() => import('./MarkScene'), { ssr: false });

/**
 * The logo as a 3D object. The flat image paints first (fast LCP, works without WebGL);
 * the WebGL scene loads when the browser is idle and cross-fades in over it.
 */
export function MarkViewer({ nudge }: { nudge: number }) {
  const [enabled, setEnabled] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [touched, setTouched] = useState(false);
  const touch = useMedia('(hover: none)');

  useEffect(() => {
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saveData) return;
    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(() => setEnabled(true), { timeout: 1500 })
      : window.setTimeout(() => setEnabled(true), 600);
    return () => (window.cancelIdleCallback ? window.cancelIdleCallback(idle) : window.clearTimeout(idle));
  }, []);

  return (
    <div className="absolute inset-0">
      <Image
        src="/images/mark.png" alt={ready ? '' : `${siteConfig.name} mark`} fill priority sizes="(min-width:1024px) 60vw, 92vw"
        className="object-contain transition-opacity duration-700" style={{ opacity: ready ? 0 : 1 }}
      />
      {enabled && !failed && <MarkScene nudge={nudge} onReady={() => setReady(true)} onFail={() => { setFailed(true); setReady(false); }} onInteract={() => setTouched(true)} />}
      <p
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1 left-1/2 -translate-x-1/2 font-mono text-[0.625rem] uppercase tracking-[0.06em] text-muted transition-opacity duration-700"
        style={{ opacity: ready && !touched ? 1 : 0 }}
      >
        {touch ? 'Swipe to spin' : 'Drag to spin'}
      </p>
    </div>
  );
}
