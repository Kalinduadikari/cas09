export interface NavItem { label: string; href: string }

export const primaryNav: NavItem[] = [
  { label: 'Shop', href: '/shop' },
  { label: 'Collections', href: '/collections' },
  { label: 'About', href: '/about' },
];
/** Single-screen landing menu. */
export const landingNav: NavItem[] = [...primaryNav, { label: 'Contact', href: '/contact' }];
export const utilityNav = { search: '/search', account: '/account', cart: '/cart' } as const;

export const footerNav: { title: string; items: NavItem[] }[] = [
  { title: 'Shop', items: [{ label: 'All', href: '/shop' }, { label: 'Collections', href: '/collections' }, { label: 'Search', href: '/search' }] },
  { title: 'Information', items: [{ label: 'About', href: '/about' }, { label: 'Contact', href: '/contact' }, { label: 'FAQ', href: '/faq' }] },
];
export const legalNav: NavItem[] = [
  { label: 'Privacy', href: '/privacy-policy' },
  { label: 'Terms', href: '/terms-and-conditions' },
  { label: 'Shipping', href: '/shipping-policy' },
  { label: 'Returns', href: '/returns-and-refunds' },
];
