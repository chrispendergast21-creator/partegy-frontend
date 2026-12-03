import type { MetadataRoute } from 'next';
import { SITE_URL, INDEXABLE_PATHS } from '../lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return INDEXABLE_PATHS.map((path) => ({
    url: `${SITE_URL}${path === '/' ? '' : path}`,
    changeFrequency: path === '/' ? 'weekly' : 'yearly',
    priority: path === '/' ? 1 : path === '/contact' ? 0.7 : 0.3,
  }));
}
