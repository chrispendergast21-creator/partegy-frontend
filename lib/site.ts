export const SITE_URL = 'https://www.partegy.co';
export const SITE_NAME = 'Partegy';
export const SITE_DESCRIPTION =
  'Partegy is a partnership governance platform. Score partnership health across six dimensions, track joint business plan execution, and get AI-driven risk intelligence.';

// Glossary term slugs (content lives in lib/glossary.ts). Listed here so middleware stays small.
export const GLOSSARY_SLUGS = [
  'partnership-health-score',
  'partnership-governance',
  'joint-business-plan',
  'alliance-management',
  'partner-relationship-management',
  'executive-sponsor',
  'partnership-portfolio-management',
  'strategic-partnership',
];

// Product feature and role pages (content lives in lib/platform.ts).
export const PRODUCT_PATHS = [
  '/platform',
  '/platform/partnership-health-scoring',
  '/platform/joint-business-planning',
  '/platform/partnership-risk-intelligence',
  '/platform/partnership-portfolio-management',
  '/solutions/executives',
  '/solutions/alliance-teams',
];

// Guides, glossary, comparisons and templates.
export const RESOURCE_PATHS = [
  '/partnership-governance',
  '/glossary',
  ...GLOSSARY_SLUGS.map((slug) => `/glossary/${slug}`),
  '/compare/partnership-governance-vs-prm',
  '/compare/partegy-vs-spreadsheets',
  '/templates/partnership-scorecard',
];

// Public marketing pages: the only routes that should be indexed and listed in the sitemap.
export const INDEXABLE_PATHS = ['/', ...PRODUCT_PATHS, ...RESOURCE_PATHS, '/about', '/contact', '/privacy', '/terms'];
