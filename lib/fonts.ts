import localFont from 'next/font/local';

/** Self-hosted: Geist (grotesk), Geist Mono (technical detail), Instrument Serif (editorial accent only). */
export const fontSans = localFont({ src: '../assets/fonts/Geist-Variable.woff2', variable: '--font-geist', display: 'swap', weight: '100 900' });
export const fontMono = localFont({ src: '../assets/fonts/GeistMono-Variable.woff2', variable: '--font-geist-mono', display: 'swap', weight: '100 900' });
export const fontSerif = localFont({
  src: [
    { path: '../assets/fonts/instrument-serif-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: '../assets/fonts/instrument-serif-latin-400-italic.woff2', weight: '400', style: 'italic' },
  ],
  variable: '--font-instrument',
  display: 'swap',
  preload: false,
});
