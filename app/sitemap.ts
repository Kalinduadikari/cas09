import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';

/** Add real routes (shop, collections, products) here as they ship. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteConfig.url, changeFrequency: 'weekly', priority: 1 }];
}
