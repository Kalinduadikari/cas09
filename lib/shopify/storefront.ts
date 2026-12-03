import 'server-only';
import type { Cart, CommerceProvider } from '@/types/commerce';
import { shopifyFetch, ShopifyError } from './client';
import * as q from './queries';
import { reshapeCart, reshapeCollection, reshapeProduct, type RawCart, type RawCollection, type RawProduct } from './reshape';

type Edges<T> = { edges: { node: T }[] };
type CartPayload<K extends string> = { [P in K]: { cart: RawCart | null; userErrors: { message: string }[] } };

function unwrapCart<K extends string>(data: CartPayload<K>, key: K): Cart {
  const payload = data[key];
  if (payload.userErrors.length) throw new ShopifyError(payload.userErrors.map((e) => e.message).join('; '));
  if (!payload.cart) throw new ShopifyError('Cart not returned.');
  return reshapeCart(payload.cart);
}

const mutate = { revalidate: false as const };

export const shopifyProvider: CommerceProvider = {
  async getCollectionProducts(handle, limit = 12) {
    const data = await shopifyFetch<{ collection: { products: Edges<RawProduct> } | null }>({
      query: q.COLLECTION_PRODUCTS(), variables: { handle, first: limit }, tags: ['products', `collection:${handle}`],
    });
    return (data.collection?.products.edges ?? []).map((e) => reshapeProduct(e.node));
  },
  async getProducts(limit = 24) {
    const data = await shopifyFetch<{ products: Edges<RawProduct> }>({ query: q.PRODUCTS(), variables: { first: limit }, tags: ['products'] });
    return data.products.edges.map((e) => reshapeProduct(e.node));
  },
  async getProduct(handle) {
    const data = await shopifyFetch<{ product: RawProduct | null }>({ query: q.PRODUCT(), variables: { handle }, tags: ['products', `product:${handle}`] });
    return data.product ? reshapeProduct(data.product) : null;
  },
  async getCollections() {
    const data = await shopifyFetch<{ collections: Edges<RawCollection> }>({ query: q.COLLECTIONS, tags: ['collections'] });
    return data.collections.edges.map((e) => reshapeCollection(e.node));
  },
  async getCart(id) {
    const data = await shopifyFetch<{ cart: RawCart | null }>({ query: q.CART(), variables: { id }, ...mutate });
    return data.cart ? reshapeCart(data.cart) : null;
  },
  async createCart(variantId, quantity) {
    const data = await shopifyFetch<CartPayload<'cartCreate'>>({ query: q.CART_CREATE(), variables: { lines: [{ merchandiseId: variantId, quantity }] }, ...mutate });
    return unwrapCart(data, 'cartCreate');
  },
  async addLine(cartId, variantId, quantity) {
    const data = await shopifyFetch<CartPayload<'cartLinesAdd'>>({ query: q.CART_LINES_ADD(), variables: { cartId, lines: [{ merchandiseId: variantId, quantity }] }, ...mutate });
    return unwrapCart(data, 'cartLinesAdd');
  },
  async updateLine(cartId, lineId, quantity) {
    const data = await shopifyFetch<CartPayload<'cartLinesUpdate'>>({ query: q.CART_LINES_UPDATE(), variables: { cartId, lines: [{ id: lineId, quantity }] }, ...mutate });
    return unwrapCart(data, 'cartLinesUpdate');
  },
  async removeLine(cartId, lineId) {
    const data = await shopifyFetch<CartPayload<'cartLinesRemove'>>({ query: q.CART_LINES_REMOVE(), variables: { cartId, lineIds: [lineId] }, ...mutate });
    return unwrapCart(data, 'cartLinesRemove');
  },
};
