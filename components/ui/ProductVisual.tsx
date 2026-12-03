import Image from 'next/image';
import type { Media } from '@/types/commerce';
import { TechFlat } from './TechFlat';

interface Props { image: Media | null; productType: string; title: string; sizes: string; priority?: boolean }

/** Photography when Shopify provides it; otherwise a technical flat on a drafting-paper ground. */
export function ProductVisual({ image, productType, title, sizes, priority }: Props) {
  if (image) {
    return <Image src={image.url} alt={image.altText ?? title} fill sizes={sizes} priority={priority} className="object-cover" />;
  }
  return (
    <div className="absolute inset-0 bg-sunken" style={{ backgroundImage: 'linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px)', backgroundSize: '12.5% 12.5%', backgroundPosition: 'center' }}>
      <TechFlat type={productType} className="absolute inset-0 h-full w-full p-[10%] text-fg" />
    </div>
  );
}
