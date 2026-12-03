import type { Metadata } from 'next';
import Link from 'next/link';
import { ContentPage, H2, P, Bullets, RelatedLinks } from '../../components/ContentPage';
import { INK } from '../../components/SiteChrome';
import { SITE_URL, SITE_DESCRIPTION } from '../../lib/site';

const PATH = '/about';
const TITLE = 'About Partegy';
const DESCRIPTION =
  'Partegy builds partnership governance and intelligence software that helps leadership teams measure partnership health, govern joint business plans, and decide where to invest.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
};

const audiences = [
  {
    role: 'CEOs, CROs, and CFOs',
    desc: 'A clearer picture of partnership performance, risk, and strategic value to inform portfolio priorities and resource allocation.',
  },
  {
    role: 'Partnership executives',
    desc: 'Consistent health measurement, structured governance, and actionable insights instead of subjective relationship updates.',
  },
  {
    role: 'Partnership teams',
    desc: 'A shared place to align stakeholders, track commitments, manage joint initiatives, and spot issues that need attention.',
  },
];

export default function AboutPage() {
  return (
    <ContentPage
      crumbs={[{ name: 'About', path: PATH }]}
      eyebrow="About"
      title="About Partegy"
      byline={false}
      jsonLd={[
        {
          '@type': 'AboutPage',
          '@id': `${SITE_URL}${PATH}#page`,
          url: `${SITE_URL}${PATH}`,
          name: TITLE,
          description: DESCRIPTION,
          about: { '@id': `${SITE_URL}/#organization` },
        },
      ]}
    >
      <p className="text-lg leading-relaxed text-gray-800 mb-8">{SITE_DESCRIPTION}</p>

      <H2>What we do</H2>
      <P>
        Organizations invest significant time, resources, and capital in strategic partnerships, yet many leadership
        teams lack a consistent, objective way to understand how those relationships are actually performing. Revenue
        and pipeline show commercial outcomes, but they don&rsquo;t tell the full story.
      </P>
      <P>
        Partegy is a partnership intelligence platform built for that gap. Rather than treating partnerships as
        channels for transactions or collections of activities, it gives organizations a dedicated framework for
        evaluating, governing, and improving the strategic relationship itself. The platform is organized around three
        connected pillars:
      </P>
      <Bullets
        items={[
          <><strong className="text-gray-900">Measure:</strong> evaluate partnership health across six dimensions (strategic alignment, execution momentum, commercial impact, engagement cadence, enablement readiness, and risk exposure).</>,
          <><strong className="text-gray-900">Govern:</strong> connect joint business plans, shared priorities, initiatives, and milestones to ongoing accountability and execution.</>,
          <><strong className="text-gray-900">Optimize:</strong> use AI-driven insights, risk alerts, and recommendations to see which relationships need attention and where to invest.</>,
        ]}
      />

      <H2>What we believe</H2>
      <Bullets
        items={[
          'Partnerships are strategic business assets and deserve the same rigor as any other major investment.',
          'Partnership performance is more than a revenue number.',
          'Joint business plans should be continuously managed, not reviewed once a year and forgotten.',
          'You can’t optimize what you can’t objectively evaluate.',
        ]}
      />

      <H2>Who Partegy is for</H2>
      <div className="grid sm:grid-cols-3 gap-4 mb-4">
        {audiences.map((a) => (
          <div key={a.role} className="rounded-xl border border-gray-200 p-5">
            <h3 className="font-semibold mb-1" style={{ color: INK }}>{a.role}</h3>
            <p className="text-sm text-gray-600 leading-relaxed">{a.desc}</p>
          </div>
        ))}
      </div>

      <H2>Company</H2>
      <P>
        Partegy, Inc. Our partnership intelligence technology is patent pending. Partegy is SOC 2 compliant and supports
        enterprise single sign-on.
      </P>
      <Bullets
        items={[
          <>Email: <a href="mailto:contact@partegy.co" className="underline">contact@partegy.co</a></>,
          <>LinkedIn: <a href="https://www.linkedin.com/company/111967122" target="_blank" rel="noopener noreferrer" className="underline">Partegy on LinkedIn</a></>,
          <>Or send us a message through the <Link href="/contact" className="underline">contact page</Link>.</>,
        ]}
      />

      <H2>Learn more</H2>
      <RelatedLinks
        links={[
          { href: '/partnership-governance', label: 'What is partnership governance?', desc: 'A practical guide to governing strategic partnerships.' },
          { href: '/glossary', label: 'Partnership glossary', desc: 'Plain-language definitions of key partnership terms.' },
          { href: '/compare/partegy-vs-spreadsheets', label: 'Partegy vs. spreadsheets', desc: 'When a spreadsheet is enough, and when it stops working.' },
          { href: '/compare/partnership-governance-vs-prm', label: 'Partnership governance vs. PRM', desc: 'How governance differs from partner relationship management.' },
        ]}
      />
    </ContentPage>
  );
}
