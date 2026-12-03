import type { MetadataRoute } from 'next';
import { SITE_URL } from '../lib/site';

// App routes are kept out of search with an X-Robots-Tag: noindex header (see middleware.ts)
// rather than Disallow rules, so crawlers can still see the noindex.
// AI crawlers (GPTBot, ClaudeBot, PerplexityBot, Google-Extended) are allowed by default;
// add a rule here if you decide to block any of them.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/api/'] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
