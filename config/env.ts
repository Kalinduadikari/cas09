/**
 * Environment access. Public values are safe for the browser; Shopify and
 * newsletter values are read server-side only and validated on first use.
 */
const trim = (v: string | undefined) => (v && v.trim().length > 0 ? v.trim() : undefined);

export const publicEnv = {
  siteUrl: (trim(process.env.NEXT_PUBLIC_SITE_URL) ?? 'http://localhost:3000').replace(/\/$/, ''),
  contactEmail: trim(process.env.NEXT_PUBLIC_CONTACT_EMAIL) ?? null,
} as const;

export interface ShopifyConfig {
  domain: string;
  token: string;
  apiVersion: string;
  inventory: boolean;
  featuredCollection: string;
}

/**
 * Returns null when Shopify is not configured (mock catalogue is used).
 * Throws if configuration is partial, so misconfiguration is never silent.
 */
export function getShopifyConfig(): ShopifyConfig | null {
  const domain = trim(process.env.SHOPIFY_STORE_DOMAIN);
  const token = trim(process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN);
  if (!domain && !token) return null;
  if (!domain || !token) {
    throw new Error('Shopify is partially configured: set both SHOPIFY_STORE_DOMAIN and SHOPIFY_STOREFRONT_ACCESS_TOKEN.');
  }
  if (!/^[a-z0-9-]+\.myshopify\.com$|^[a-z0-9.-]+\.[a-z]{2,}$/i.test(domain) || domain.includes('/')) {
    throw new Error('SHOPIFY_STORE_DOMAIN must be a bare domain such as your-store.myshopify.com.');
  }
  return {
    domain,
    token,
    apiVersion: trim(process.env.SHOPIFY_STOREFRONT_API_VERSION) ?? '2026-07',
    inventory: process.env.SHOPIFY_STOREFRONT_INVENTORY === 'true',
    featuredCollection: trim(process.env.SHOPIFY_FEATURED_COLLECTION_HANDLE) ?? 'drop-01',
  };
}

export function getNewsletterConfig(): { companyId: string; listId: string } | null {
  const companyId = trim(process.env.KLAVIYO_COMPANY_ID);
  const listId = trim(process.env.KLAVIYO_LIST_ID);
  return companyId && listId ? { companyId, listId } : null;
}
