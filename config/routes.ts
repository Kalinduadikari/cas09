/** Routes planned for later phases. Rendered as "in preparation" by app/(site)/[...slug]. */
const planned: Record<string, string> = {
  shop: 'Shop',
  collections: 'Collections',
  about: 'About',
  contact: 'Contact',
  search: 'Search',
  cart: 'Bag',
  account: 'Account',
  faq: 'FAQ',
  'privacy-policy': 'Privacy Policy',
  'terms-and-conditions': 'Terms and Conditions',
  'shipping-policy': 'Shipping Policy',
  'returns-and-refunds': 'Returns and Refunds',
};

export function resolvePlannedRoute(slug: string[]): { title: string; eyebrow: string } | null {
  const [first, second] = slug;
  if (!first) return null;
  if (slug.length === 1 && planned[first]) return { title: planned[first], eyebrow: 'In preparation' };
  if (slug.length === 2 && second && (first === 'collections' || first === 'products')) {
    return { title: second.replace(/-/g, ' '), eyebrow: first === 'products' ? 'Product' : 'Collection' };
  }
  return null;
}
export const plannedSlugs = Object.keys(planned);
