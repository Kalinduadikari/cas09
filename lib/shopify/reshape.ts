import type { Cart, Collection, Media, Money, Product } from '@/types/commerce';

interface Edges<T> { edges: { node: T }[] }
export interface RawProduct {
  id: string; handle: string; title: string; description: string; productType: string; tags: string[];
  availableForSale: boolean; featuredImage: Media | null; images: Edges<Media>;
  variants: Edges<{
    id: string; title: string; availableForSale: boolean; quantityAvailable?: number | null;
    selectedOptions: { name: string; value: string }[]; price: Money; compareAtPrice: Money | null;
  }>;
}
export interface RawCollection { id: string; handle: string; title: string; description: string; image: Media | null }
export interface RawCart {
  id: string; checkoutUrl: string; totalQuantity: number;
  cost: { subtotalAmount: Money };
  lines: Edges<{
    id: string; quantity: number; cost: { totalAmount: Money };
    merchandise: { id: string; title: string; product: { handle: string; title: string; productType: string; featuredImage: Media | null } };
  }>;
}

const nodes = <T>(c: Edges<T>) => c.edges.map((e) => e.node);

export function reshapeProduct(p: RawProduct): Product {
  const variants = nodes(p.variants).map((v) => ({ ...v, quantityAvailable: v.quantityAvailable ?? null }));
  const prices = variants.map((v) => Number(v.price.amount));
  const cheapest = variants.find((v) => Number(v.price.amount) === Math.min(...prices)) ?? variants[0];
  return {
    id: p.id, handle: p.handle, title: p.title, description: p.description, productType: p.productType,
    tags: p.tags, availableForSale: p.availableForSale, featuredImage: p.featuredImage,
    images: nodes(p.images), variants,
    price: cheapest?.price ?? { amount: '0', currencyCode: 'USD' },
    path: `/products/${p.handle}`,
  };
}

export const reshapeCollection = (c: RawCollection): Collection => ({ ...c, path: `/collections/${c.handle}` });

export function reshapeCart(c: RawCart): Cart {
  return {
    id: c.id, checkoutUrl: c.checkoutUrl, totalQuantity: c.totalQuantity, subtotal: c.cost.subtotalAmount,
    lines: nodes(c.lines).map((l) => ({
      id: l.id, quantity: l.quantity, total: l.cost.totalAmount,
      variantId: l.merchandise.id, variantTitle: l.merchandise.title, product: l.merchandise.product,
    })),
  };
}
