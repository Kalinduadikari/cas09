import { publicEnv } from '@/config/env';

export const siteConfig = {
  name: 'CAS.09',
  spokenName: 'Cas Nine',
  garmentLabel: 'CAS/09',
  description:
    'CAS.09 (Cas Nine) is a contemporary clothing label. Explore the collection, the campaign and join the early access list.',
  url: publicEnv.siteUrl,
  instagram: { handle: '@madebycas09', url: 'https://www.instagram.com/madebycas09' },
  contactEmail: publicEnv.contactEmail,
  locale: 'en',
  /** Used only by the mock catalogue; Shopify supplies real currency. */
  mockCurrency: 'USD',
} as const;
