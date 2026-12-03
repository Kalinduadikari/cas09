import 'server-only';
import { getShopifyConfig } from '@/config/env';
import type { CommerceProvider } from '@/types/commerce';
import { mockProvider } from './mock/provider';
import { shopifyProvider } from './storefront';

/** Public commerce API. Resolves to Shopify when configured, otherwise the mock catalogue. */
export const isShopifyConnected = () => getShopifyConfig() !== null;
export const commerce = (): CommerceProvider => (isShopifyConnected() ? shopifyProvider : mockProvider);
export const featuredCollectionHandle = () => getShopifyConfig()?.featuredCollection ?? 'drop-01';
