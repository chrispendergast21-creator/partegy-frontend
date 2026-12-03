import type { Metadata } from 'next';
import Link from 'next/link';
import { ContentPage, Answer, H2, P, Bullets, Faq, faqLd, RelatedLinks } from '../../../components/ContentPage';
import { CompareTable } from '../../../components/CompareTable';
import { SITE_URL } from '../../../lib/site';

const PATH = '/compare/partegy-vs-spreadsheets';
const TITLE = 'Partegy vs. Spreadsheets for Partnership Management';
const DESCRIPTION =
  'When a spreadsheet is enough to track strategic partnerships, when it stops working, and what a partnership governance platform like Partegy adds.';
const UPDATED = '2026-12-03';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
};

const faqs = [
  {
    q: 'Can I manage strategic partnerships in a spreadsheet?',
    a: 'Yes, especially if you have only a few partnerships and one person maintains the sheet. Our free partnership scorecard template is a good place to start. Spreadsheets get harder to keep consistent and current as the number of partnerships, contributors, and joint initiatives grows.',
  },
  {
    q: 'When should I move from spreadsheets to a partnership governance platform?',
    a: 'Common signals are: several people updating different versions, health scores that are hard to compare across partnerships, joint business plans that are out of date by the time they are reviewed, and leadership asking for a portfolio view that takes days to assemble.',
  },
];

export default function PartegyVsSpreadsheetsPage() {
  return (
    <ContentPage
      crumbs={[{ name: 'Partegy vs. spreadsheets', path: PATH }]}
      eyebrow="Comparison"
      title="Partegy vs. spreadsheets"
      updated={UPDATED}
      jsonLd={[
        {
          '@type': 'Article',
          '@id': `${SITE_URL}${PATH}#article`,
          headline: TITLE,
          description: DESCRIPTION,
          datePublished: UPDATED,
          dateModified: UPDATED,
          mainEntityOfPage: `${SITE_URL}${PATH}`,
          author: { '@id': `${SITE_URL}/#organization` },
          publisher: { '@id': `${SITE_URL}/#organization` },
        },
        faqLd(faqs, PATH),
      ]}
    >
      <Answer>
        <strong>The short answer:</strong> a spreadsheet works for tracking a few strategic partnerships, and it is free
        and flexible. It becomes hard to keep consistent once several people, many partnerships, and joint business plans
        are involved. Partegy is built for that point: it scores partnership health the same way every time, ties joint
        business plans to execution, flags risks, and gives leadership a portfolio view.
      </Answer>

      <H2>Side-by-side comparison</H2>
      <CompareTable
        columns={['', 'Spreadsheet', 'Partegy']}
        rows={[
          ['Cost and setup', 'Free and immediate', 'A dedicated platform to adopt'],
          ['Flexibility', 'Anything you can build in a sheet', 'A structured framework designed for partnership governance'],
          ['Health scoring', 'Manual, and criteria tend to vary by person', 'Consistent scoring across six dimensions for every partnership'],
          ['Joint business plans', 'Usually a separate document, reviewed occasionally', 'Initiatives, milestones, and owners connected to ongoing execution'],
          ['Risk visibility', 'Depends on someone noticing and writing it down', 'AI-driven risk alerts and recommendations'],
          ['Portfolio view', 'Assembled by hand before each review', 'Built in for leadership'],
          ['Access control', 'File sharing', 'Enterprise SSO; SOC 2 compliant'],
        ]}
      />

      <H2>When a spreadsheet is enough</H2>
      <Bullets
        items={[
          'You have a small number of strategic partnerships',
          'One person owns the tracking and updates it regularly',
          'Leadership reviews partnerships informally rather than as a portfolio',
        ]}
      />
      <P>
        If that&rsquo;s you, start with our free{' '}
        <Link href="/templates/partnership-scorecard" className="underline">partnership scorecard template</Link>. It uses
        the same six dimensions Partegy uses, so the work carries over if you outgrow it.
      </P>

      <H2>When spreadsheets stop working</H2>
      <Bullets
        items={[
          'Several people keep their own versions, and nobody is sure which is current',
          'Scores aren’t comparable because each person rates partnerships differently',
          'Joint business plans live in slide decks and drift away from what is actually happening',
          'Risks are noticed only once they show up in revenue',
          'Preparing a portfolio review for leadership takes days',
        ]}
      />

      <H2>What Partegy adds</H2>
      <P>
        Partegy is a partnership governance platform organized around three pillars. <strong>Measure</strong>: health
        scoring across strategic alignment, execution momentum, commercial impact, engagement cadence, enablement
        readiness, and risk exposure. <strong>Govern</strong>: joint business plans, priorities, initiatives, and
        milestones connected to accountability. <strong>Optimize</strong>: AI-driven insights, risk alerts, and
        recommendations, with an executive view of the whole partnership portfolio.
      </P>

      <H2>Frequently asked questions</H2>
      <Faq items={faqs} />

      <H2>Related</H2>
      <RelatedLinks
        links={[
          { href: '/templates/partnership-scorecard', label: 'Free partnership scorecard template' },
          { href: '/compare/partnership-governance-vs-prm', label: 'Partnership governance vs. PRM' },
          { href: '/glossary/partnership-portfolio-management', label: 'What is partnership portfolio management?' },
          { href: '/partnership-governance', label: 'Guide: What is partnership governance?' },
        ]}
      />
    </ContentPage>
  );
}
