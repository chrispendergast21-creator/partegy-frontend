import type { Metadata } from 'next';
import { ContentPage, Answer, H2, P, RelatedLinks } from '../../components/ContentPage';
import { PRODUCT_PAGES } from '../../lib/platform';
import { SITE_URL } from '../../lib/site';

const PATH = '/platform';
const TITLE = 'Partnership Management Platform';
const DESCRIPTION =
  'Partegy is a partnership management and governance platform: health scoring, joint business planning, AI risk intelligence, and an executive portfolio view.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
};

const features = PRODUCT_PAGES.filter((p) => p.kind === 'feature');
const roles = PRODUCT_PAGES.filter((p) => p.kind === 'role');

export default function PlatformPage() {
  return (
    <ContentPage
      crumbs={[{ name: 'Platform', path: PATH }]}
      eyebrow="Platform"
      title="The partnership governance and intelligence platform"
      byline={false}
      jsonLd={[
        {
          '@type': 'WebPage',
          '@id': `${SITE_URL}${PATH}#page`,
          url: `${SITE_URL}${PATH}`,
          name: TITLE,
          description: DESCRIPTION,
          about: { '@id': `${SITE_URL}/#organization` },
          hasPart: PRODUCT_PAGES.map((p) => ({ '@type': 'WebPage', name: p.metaTitle, url: `${SITE_URL}${p.path}` })),
        },
      ]}
    >
      <Answer>
        Partegy is a partnership management platform built for strategic partnerships. It combines multidimensional
        partnership health scoring, joint business plan execution tracking, and AI-driven risk intelligence, with an
        executive view of the whole partnership portfolio, so leaders know where to invest, when to intervene, and what
        comes next.
      </Answer>

      <H2>Measure, govern, optimize</H2>
      <P>
        The platform is organized around three connected pillars. <strong>Measure</strong> the health of every strategic
        relationship across six dimensions. <strong>Govern</strong> by connecting joint business plans to ongoing
        accountability and execution. <strong>Optimize</strong> with AI-driven insights, risk alerts, and recommendations.
      </P>

      <H2 id="features">Platform features</H2>
      <RelatedLinks links={features.map((p) => ({ href: p.path, label: p.nav, desc: p.description }))} />

      <H2 id="solutions">Solutions by role</H2>
      <RelatedLinks links={roles.map((p) => ({ href: p.path, label: p.nav, desc: p.description }))} />

      <H2>How Partegy fits with your existing systems</H2>
      <P>
        CRM platforms track opportunities, pipeline, and revenue. PRM platforms manage partner programs, engagement, and
        channel operations. Business intelligence tools analyze the data you already have. Partegy is purpose-built for
        evaluating, governing, and improving the strategic relationship itself, and works alongside those systems.
      </P>
      <RelatedLinks
        links={[
          { href: '/compare/partnership-governance-vs-prm', label: 'Partnership governance vs. PRM' },
          { href: '/compare/partegy-vs-spreadsheets', label: 'Partegy vs. spreadsheets' },
        ]}
      />
    </ContentPage>
  );
}
