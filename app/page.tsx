import type { Metadata } from 'next';
import LandingPage from '../components/LandingPage';
import { SITE_URL, SITE_NAME, SITE_DESCRIPTION } from '../lib/site';

export const metadata: Metadata = {
  title: { absolute: 'Partegy | Partnership Governance & Intelligence Platform' },
  description: SITE_DESCRIPTION,
  alternates: { canonical: '/' },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/partegy-logo.png`,
      sameAs: ['https://www.linkedin.com/company/111967122'],
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: 'contact@partegy.co',
        url: `${SITE_URL}/contact`,
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
    {
      '@type': 'SoftwareApplication',
      name: SITE_NAME,
      url: SITE_URL,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      description: SITE_DESCRIPTION,
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <LandingPage />
    </>
  );
}
