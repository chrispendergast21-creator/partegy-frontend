import type { MetadataRoute } from 'next';
import { SITE_URL, INDEXABLE_PATHS, RESOURCE_PATHS, PRODUCT_PATHS } from '../lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return INDEXABLE_PATHS.map((path) => {
    const isResource = RESOURCE_PATHS.includes(path) || PRODUCT_PATHS.includes(path);
    return {
      url: `${SITE_URL}${path === '/' ? '' : path}`,
      changeFrequency: path === '/' || isResource ? 'monthly' : 'yearly',
      priority:
        path === '/' ? 1 : path === '/partnership-governance' || PRODUCT_PATHS.includes(path) ? 0.8 : isResource ? 0.7 : path === '/contact' || path === '/about' ? 0.6 : 0.3,
    };
  });
}
