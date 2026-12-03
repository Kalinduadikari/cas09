import 'server-only';
import { getShopifyConfig } from '@/config/env';

export class ShopifyError extends Error {
  constructor(message: string, readonly details?: unknown) {
    super(message);
    this.name = 'ShopifyError';
  }
}

interface FetchOptions<V> {
  query: string;
  variables?: V;
  /** Seconds for ISR-style caching; false disables caching (mutations, carts). */
  revalidate?: number | false;
  tags?: string[];
}

/** Server-only Storefront API client. The token never reaches the browser. */
export async function shopifyFetch<T, V extends object = Record<string, unknown>>({
  query,
  variables,
  revalidate = 300,
  tags,
}: FetchOptions<V>): Promise<T> {
  const config = getShopifyConfig();
  if (!config) throw new ShopifyError('Shopify is not configured.');

  const res = await fetch(`https://${config.domain}/api/${config.apiVersion}/graphql.json`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Shopify-Storefront-Private-Token': config.token,
    },
    body: JSON.stringify({ query, variables }),
    ...(revalidate === false ? { cache: 'no-store' as const } : { next: { revalidate, tags } }),
  });

  if (!res.ok) throw new ShopifyError(`Shopify request failed (${res.status}).`);
  const json = (await res.json()) as { data?: T; errors?: { message: string }[] };
  if (json.errors?.length) throw new ShopifyError(json.errors.map((e) => e.message).join('; '), json.errors);
  if (!json.data) throw new ShopifyError('Shopify returned no data.');
  return json.data;
}
