import 'server-only';
import { siteConfig } from '@/config/site';
import type { Cart, CartLine, CommerceProvider } from '@/types/commerce';
import { mockProducts } from './catalog';

/** In-memory carts: development only, reset on server restart. */
const carts = new Map<string, Cart>();

function findVariant(variantId: string) {
  for (const product of mockProducts) {
    const variant = product.variants.find((v) => v.id === variantId);
    if (variant) return { product, variant };
  }
  throw new Error('Unknown variant.');
}

function recalc(cart: Cart): Cart {
  const total = cart.lines.reduce((sum, l) => sum + Number(l.total.amount), 0);
  const next: Cart = { ...cart, totalQuantity: cart.lines.reduce((n, l) => n + l.quantity, 0), subtotal: { amount: total.toFixed(2), currencyCode: siteConfig.mockCurrency } };
  carts.set(cart.id, next);
  return next;
}

function line(variantId: string, quantity: number): CartLine {
  const { product, variant } = findVariant(variantId);
  if (!variant.availableForSale) throw new Error('This size is sold out.');
  return {
    id: `line:${variantId}`, quantity, variantId, variantTitle: variant.title,
    total: { amount: (Number(variant.price.amount) * quantity).toFixed(2), currencyCode: variant.price.currencyCode },
    product: { handle: product.handle, title: product.title, productType: product.productType, featuredImage: product.featuredImage },
  };
}

const requireCart = (id: string) => {
  const cart = carts.get(id);
  if (!cart) throw new Error('Cart not found.');
  return cart;
};

export const mockProvider: CommerceProvider = {
  async getCollectionProducts(_handle, limit = 12) { return mockProducts.slice(0, limit); },
  async getProducts(limit = 24) { return mockProducts.slice(0, limit); },
  async getProduct(handle) { return mockProducts.find((p) => p.handle === handle) ?? null; },
  async getCollections() { return []; },
  async getCart(id) { return carts.get(id) ?? null; },
  async createCart(variantId, quantity) {
    const id = `mock-cart:${crypto.randomUUID()}`;
    return recalc({ id, checkoutUrl: null, totalQuantity: 0, subtotal: { amount: '0', currencyCode: siteConfig.mockCurrency }, lines: [line(variantId, quantity)] });
  },
  async addLine(cartId, variantId, quantity) {
    const cart = requireCart(cartId);
    const existing = cart.lines.find((l) => l.variantId === variantId);
    const lines = existing ? cart.lines.map((l) => (l === existing ? line(variantId, l.quantity + quantity) : l)) : [...cart.lines, line(variantId, quantity)];
    return recalc({ ...cart, lines });
  },
  async updateLine(cartId, lineId, quantity) {
    const cart = requireCart(cartId);
    const lines = cart.lines.flatMap((l) => (l.id !== lineId ? [l] : quantity > 0 ? [line(l.variantId, quantity)] : []));
    return recalc({ ...cart, lines });
  },
  async removeLine(cartId, lineId) {
    const cart = requireCart(cartId);
    return recalc({ ...cart, lines: cart.lines.filter((l) => l.id !== lineId) });
  },
};
