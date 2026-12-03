import 'server-only';
import { siteConfig } from '@/config/site';
import type { Product } from '@/types/commerce';

/**
 * DEVELOPMENT FALLBACK ONLY. Used when Shopify env vars are absent.
 * Products have no photography, so the UI renders technical flats instead.
 */
const currencyCode = siteConfig.mockCurrency;
const SIZES = ['S', 'M', 'L', 'XL'];

function make(handle: string, title: string, productType: string, price: number, colour: string, soldOut: string[] = []): Product {
  const variants = SIZES.map((size) => ({
    id: `mock:${handle}:${size}`,
    title: size,
    availableForSale: !soldOut.includes(size),
    quantityAvailable: soldOut.includes(size) ? 0 : null,
    selectedOptions: [{ name: 'Size', value: size }, { name: 'Colour', value: colour }],
    price: { amount: price.toFixed(2), currencyCode },
    compareAtPrice: null,
  }));
  return {
    id: `mock:${handle}`, handle, title, description: '', productType, tags: [], availableForSale: variants.some((v) => v.availableForSale),
    featuredImage: null, images: [], variants, price: { amount: price.toFixed(2), currencyCode }, path: `/products/${handle}`,
  };
}

export const mockProducts: Product[] = [
  make('panel-jacket', 'Panel Jacket', 'jacket', 420, 'Ink', ['XL']),
  make('core-tee-01', 'Core Tee 01', 'tee', 95, 'Ivory'),
  make('pleat-trouser', 'Pleat Trouser', 'trouser', 280, 'Charcoal'),
  make('fleece-crew', 'Fleece Crew', 'crew', 210, 'Stone', ['S', 'M', 'L', 'XL']),
  make('overshirt-02', 'Overshirt 02', 'overshirt', 340, 'Ink'),
  make('short-03', 'Short 03', 'short', 160, 'Ivory'),
];
