import type { Metadata } from 'next';
import { ContentPage, Answer, H2, P, Bullets, Faq, faqLd, RelatedLinks } from '../../../components/ContentPage';
import { BRAND } from '../../../components/SiteChrome';
import { SITE_URL } from '../../../lib/site';

const PATH = '/templates/partnership-scorecard';
const CSV = '/partnership-scorecard-template.csv';
const TITLE = 'Partnership Scorecard Template (Free)';
const DESCRIPTION =
  'A free partnership scorecard template for scoring strategic partnership health across six dimensions, with a 1–5 rubric and a downloadable spreadsheet.';
const UPDATED = '2026-12-03';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
};

const rubric = [
  {
    name: 'Strategic alignment',
    question: 'Are both organizations aligned on shared objectives, priorities, and long-term value?',
    low: 'Objectives are unclear or the two sides describe them differently.',
    mid: 'Objectives are agreed but not revisited as priorities change.',
    high: 'Objectives are written, shared, and reaffirmed by both executive sponsors.',
  },
  {
    name: 'Execution momentum',
    question: 'Are joint initiatives, commitments, and milestones progressing as planned?',
    low: 'Most milestones are late or have no owner.',
    mid: 'Some initiatives are on track; others have stalled.',
    high: 'Initiatives are on track with named owners on both sides.',
  },
  {
    name: 'Commercial impact',
    question: 'Is the partnership producing meaningful commercial value and business outcomes?',
    low: 'Little measurable value, or targets were never set.',
    mid: 'Some value, but below the targets in the joint business plan.',
    high: 'Meeting or beating agreed targets.',
  },
  {
    name: 'Engagement cadence',
    question: 'Are the right stakeholders consistently engaged?',
    low: 'Reviews are skipped and sponsors are disengaged.',
    mid: 'Working-level contact is regular; executive contact is not.',
    high: 'Regular operating meetings and executive reviews on both sides.',
  },
  {
    name: 'Enablement readiness',
    question: 'Do teams have the knowledge, resources, and support to execute?',
    low: 'Teams don’t know how to work with the partner.',
    mid: 'Core teams are enabled; wider teams are not.',
    high: 'Teams on both sides are trained, resourced, and supported.',
  },
  {
    name: 'Risk exposure',
    question: 'What threats, dependencies, or vulnerabilities could undermine the partnership? (5 = lowest risk)',
    low: 'Serious unmanaged risks, such as a competing partnership or a key sponsor leaving.',
    mid: 'Known risks with partial mitigation.',
    high: 'Risks are identified, owned, and actively managed.',
  },
];

const faqs = [
  {
    q: 'What is a partnership scorecard?',
    a: 'A partnership scorecard is a simple tool for rating the health of a business partnership against the same set of criteria every time, so partnerships can be compared and tracked over time.',
  },
  {
    q: 'How do you calculate the overall partnership score?',
    a: 'Rate each of the six dimensions from 1 to 5 and take the average. If some dimensions matter more for a particular partnership, give them a higher weight and use a weighted average instead.',
  },
  {
    q: 'Who should fill in the scorecard?',
    a: 'The partnership lead usually drafts it, and the executive sponsor reviews it. Scoring it together with your counterpart at the partner organization is even better, because differences in scores are often the most useful part of the conversation.',
  },
];

export default function ScorecardTemplatePage() {
  return (
    <ContentPage
      crumbs={[{ name: 'Partnership scorecard template', path: PATH }]}
      eyebrow="Free template"
      title="Partnership scorecard template"
      updated={UPDATED}
      jsonLd={[
        {
          '@type': 'HowTo',
          '@id': `${SITE_URL}${PATH}#howto`,
          name: 'How to score partnership health with a scorecard',
          description: DESCRIPTION,
          tool: [{ '@type': 'HowToTool', name: 'Partnership scorecard template (CSV)' }],
          step: [
            { '@type': 'HowToStep', name: 'Download the template', text: 'Download the CSV and open it in Excel or Google Sheets.' },
            { '@type': 'HowToStep', name: 'Score each dimension', text: 'Rate each of the six dimensions from 1 to 5 using the rubric, and note the evidence.' },
            { '@type': 'HowToStep', name: 'Calculate the overall score', text: 'Average the six scores, or use weights if some dimensions matter more.' },
            { '@type': 'HowToStep', name: 'Agree actions', text: 'For any dimension scored 1 or 2, agree an action and an owner, then re-score at the next review.' },
          ],
        },
        faqLd(faqs, PATH),
      ]}
    >
      <Answer>
        <strong>This free partnership scorecard</strong> rates the health of a strategic partnership across six
        dimensions (strategic alignment, execution momentum, commercial impact, engagement cadence, enablement readiness,
        and risk exposure) on a 1–5 scale. Average the six scores for an overall health score, and use the dimensions
        that score lowest to decide what to fix first.
      </Answer>

      <a
        href={CSV}
        download
        className="inline-flex items-center gap-2 text-white font-semibold px-6 py-3 rounded-lg hover:opacity-90 transition-opacity mb-4"
        style={{ backgroundColor: BRAND }}
      >
        Download the template (CSV)
      </a>
      <p className="text-sm text-gray-500 mb-4">Opens in Excel, Google Sheets, or Numbers.</p>

      <H2>The scoring rubric</H2>
      <P>Rate each dimension from 1 (poor) to 5 (excellent). Use these descriptions as anchors for 1, 3, and 5:</P>
      <div className="overflow-x-auto mb-6">
        <table className="w-full text-left text-sm border border-gray-200 rounded-lg">
          <thead className="bg-gray-50 text-gray-900">
            <tr>
              <th scope="col" className="p-3 font-semibold">Dimension</th>
              <th scope="col" className="p-3 font-semibold">1 – Poor</th>
              <th scope="col" className="p-3 font-semibold">3 – Mixed</th>
              <th scope="col" className="p-3 font-semibold">5 – Strong</th>
            </tr>
          </thead>
          <tbody className="text-gray-600">
            {rubric.map((r) => (
              <tr key={r.name} className="border-t border-gray-200 align-top">
                <th scope="row" className="p-3 font-medium text-gray-900">
                  {r.name}
                  <span className="block font-normal text-gray-500 mt-1">{r.question}</span>
                </th>
                <td className="p-3">{r.low}</td>
                <td className="p-3">{r.mid}</td>
                <td className="p-3">{r.high}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <H2>How to use the scorecard</H2>
      <ol className="list-decimal pl-6 space-y-2 text-gray-600 leading-relaxed mb-4">
        <li>Score each strategic partnership on all six dimensions, and write down the evidence for each score.</li>
        <li>Average the six scores for an overall health score (or weight dimensions that matter more).</li>
        <li>For any dimension scored 1 or 2, agree one action and one owner before the next review.</li>
        <li>Re-score on a regular cadence, such as quarterly, and watch the trend, not just the number.</li>
        <li>Compare scores across partnerships to decide where to invest, intervene, or step back.</li>
      </ol>

      <H2>Reading the overall score</H2>
      <Bullets
        items={[
          <><strong className="text-gray-900">4.0–5.0, healthy:</strong> keep investing and look for ways to expand.</>,
          <><strong className="text-gray-900">3.0–3.9, needs attention:</strong> fix the lowest-scoring dimensions before they drag the rest down.</>,
          <><strong className="text-gray-900">Below 3.0, at risk:</strong> escalate to executive sponsors and agree a recovery plan, or decide whether to restructure.</>,
        ]}
      />
      <P>
        These bands are a starting point. Adjust them to your own portfolio once you have a few quarters of scores.
      </P>

      <H2>Frequently asked questions</H2>
      <Faq items={faqs} />

      <H2>Related</H2>
      <RelatedLinks
        links={[
          { href: '/glossary/partnership-health-score', label: 'What is a partnership health score?' },
          { href: '/glossary/joint-business-plan', label: 'What is a joint business plan?' },
          { href: '/compare/partegy-vs-spreadsheets', label: 'Partegy vs. spreadsheets' },
          { href: '/partnership-governance', label: 'Guide: What is partnership governance?' },
        ]}
      />
    </ContentPage>
  );
}
