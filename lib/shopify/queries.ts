import 'server-only';
import { getShopifyConfig } from '@/config/env';

const inventoryField = () => (getShopifyConfig()?.inventory ? 'quantityAvailable' : '');

const IMAGE = `url altText width height`;

export const productFragment = () => `
  fragment ProductFields on Product {
    id handle title description productType tags availableForSale
    featuredImage { ${IMAGE} }
    images(first: 6) { edges { node { ${IMAGE} } } }
    variants(first: 50) {
      edges { node {
        id title availableForSale ${inventoryField()}
        selectedOptions { name value }
        price { amount currencyCode }
        compareAtPrice { amount currencyCode }
      } }
    }
  }`;

export const cartFragment = () => `
  fragment CartFields on Cart {
    id checkoutUrl totalQuantity
    cost { subtotalAmount { amount currencyCode } }
    lines(first: 100) { edges { node {
      id quantity
      cost { totalAmount { amount currencyCode } }
      merchandise { ... on ProductVariant {
        id title
        product { handle title productType featuredImage { ${IMAGE} } }
      } }
    } } }
  }`;

export const COLLECTION_PRODUCTS = () => `
  query CollectionProducts($handle: String!, $first: Int!) {
    collection(handle: $handle) { products(first: $first) { edges { node { ...ProductFields } } } }
  }
  ${productFragment()}`;

export const PRODUCTS = () => `
  query Products($first: Int!) { products(first: $first, sortKey: BEST_SELLING) { edges { node { ...ProductFields } } } }
  ${productFragment()}`;

export const PRODUCT = () => `
  query Product($handle: String!) { product(handle: $handle) { ...ProductFields } }
  ${productFragment()}`;

export const COLLECTIONS = `
  query Collections { collections(first: 50, sortKey: TITLE) { edges { node { id handle title description image { ${IMAGE} } } } } }`;

export const CART = () => `query Cart($id: ID!) { cart(id: $id) { ...CartFields } } ${cartFragment()}`;
export const CART_CREATE = () => `
  mutation CartCreate($lines: [CartLineInput!]) { cartCreate(input: { lines: $lines }) { cart { ...CartFields } userErrors { message } } }
  ${cartFragment()}`;
export const CART_LINES_ADD = () => `
  mutation CartLinesAdd($cartId: ID!, $lines: [CartLineInput!]!) { cartLinesAdd(cartId: $cartId, lines: $lines) { cart { ...CartFields } userErrors { message } } }
  ${cartFragment()}`;
export const CART_LINES_UPDATE = () => `
  mutation CartLinesUpdate($cartId: ID!, $lines: [CartLineUpdateInput!]!) { cartLinesUpdate(cartId: $cartId, lines: $lines) { cart { ...CartFields } userErrors { message } } }
  ${cartFragment()}`;
export const CART_LINES_REMOVE = () => `
  mutation CartLinesRemove($cartId: ID!, $lineIds: [ID!]!) { cartLinesRemove(cartId: $cartId, lineIds: $lineIds) { cart { ...CartFields } userErrors { message } } }
  ${cartFragment()}`;
