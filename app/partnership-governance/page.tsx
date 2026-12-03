import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_URL } from '../../lib/site';

const PATH = '/partnership-governance';
const TITLE = 'What Is Partnership Governance? A Practical Guide';
const DESCRIPTION =
  'What partnership governance is, the elements of a governance framework, how to measure partnership health, and how to put governance in place.';
const PUBLISHED = '2026-12-03';
const UPDATED = '2026-12-03';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    type: 'article',
    url: PATH,
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: '/partnership-dashboard1.png', width: 2880, height: 1800, alt: 'Partnership health scored across six dimensions' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/partnership-dashboard1.png'],
  },
};

const BRAND = '#0B3D91';
const INK = '#0B1F4B';

const toc = [
  { id: 'definition', label: 'What is partnership governance?' },
  { id: 'why-it-matters', label: 'Why it matters' },
  { id: 'vs-partner-management', label: 'Governance vs. partner management' },
  { id: 'framework', label: 'The elements of a governance framework' },
  { id: 'measuring-health', label: 'How to measure partnership health' },
  { id: 'how-to', label: 'How to put governance in place' },
  { id: 'pitfalls', label: 'Common pitfalls' },
  { id: 'faq', label: 'FAQ' },
];

const frameworkElements = [
  {
    name: 'Shared objectives',
    desc: 'A short, written statement of what both organizations want from the partnership and why it matters to each of them. Every other part of governance points back to this.',
  },
  {
    name: 'A joint business plan',
    desc: 'The objectives turned into initiatives, milestones, owners, and dates that both sides have agreed to. It should be a working document, not a one-time deliverable.',
  },
  {
    name: 'Roles and accountability',
    desc: 'Named owners on each side, usually an executive sponsor and a day-to-day partnership lead, with clear responsibility for commitments and decisions.',
  },
  {
    name: 'A review cadence',
    desc: 'Regular operating check-ins plus periodic executive reviews (often quarterly) where progress, health, and priorities are assessed together.',
  },
  {
    name: 'Health measurement',
    desc: 'A consistent way to evaluate how the relationship is doing beyond revenue, so partnerships can be compared and problems are spotted early.',
  },
  {
    name: 'Risk management and escalation',
    desc: 'Agreed signals that indicate trouble, and a defined path for escalating and resolving issues before they affect results.',
  },
  {
    name: 'Portfolio review',
    desc: 'A leadership-level view across all strategic partnerships to decide where to invest more, where to intervene, and where to step back.',
  },
];

const healthDimensions = [
  { name: 'Strategic Alignment', desc: 'Are both organizations aligned on shared objectives, priorities, and long-term strategic value?' },
  { name: 'Execution Momentum', desc: 'Are joint initiatives, commitments, and milestones progressing as planned?' },
  { name: 'Commercial Impact', desc: 'Is the partnership contributing meaningful commercial value and business outcomes?' },
  { name: 'Engagement Cadence', desc: 'Are the right stakeholders consistently engaged and maintaining productive relationships?' },
  { name: 'Enablement Readiness', desc: 'Do teams have the knowledge, resources, and support needed to execute effectively?' },
  { name: 'Risk Exposure', desc: 'What emerging threats, dependencies, or vulnerabilities could undermine partnership success?' },
];

const steps = [
  {
    title: 'Decide which partnerships need governance.',
    desc: 'Not every partner needs the same level of oversight. Start with the strategic relationships where the investment, dependency, or upside is greatest.',
  },
  {
    title: 'Write down shared objectives with your partner.',
    desc: 'Agree on what success looks like for both sides, in plain language. If the two organizations describe the goal differently, resolve that first.',
  },
  {
    title: 'Build a joint business plan with owners and dates.',
    desc: 'Break the objectives into initiatives and milestones, and assign an owner on each side for every commitment.',
  },
  {
    title: 'Choose how you will measure partnership health.',
    desc: 'Pick a small, consistent set of dimensions (for example, the six above) and score every strategic partnership the same way.',
  },
  {
    title: 'Set a review cadence and an escalation path.',
    desc: 'Schedule operating check-ins and executive reviews, and agree in advance how issues get raised and resolved.',
  },
  {
    title: 'Review the portfolio, not just individual partners.',
    desc: 'At least once a quarter, look across all strategic partnerships to compare health and decide where to focus time and resources.',
  },
];

const pitfalls = [
  {
    title: 'Treating revenue as the only measure.',
    desc: 'A partnership can generate revenue while drifting away from the priorities that made it strategically important.',
  },
  {
    title: 'Business plans that are written and then forgotten.',
    desc: 'Plans that are reviewed once a year are disconnected from day-to-day execution and lose their value quickly.',
  },
  {
    title: 'Relying on subjective updates.',
    desc: 'Without a consistent framework, partnership health comes down to whoever tells the most convincing story in a review meeting.',
  },
  {
    title: 'Governance that only one side owns.',
    desc: 'If the partner is not involved in setting objectives and reviewing progress, it is reporting, not governance.',
  },
  {
    title: 'Spotting risk too late.',
    desc: 'Disengagement, stalled initiatives, and shifting priorities often go unnoticed until they show up in business results.',
  },
];

const faqs = [
  {
    q: 'What is partnership governance?',
    a: 'Partnership governance is the set of structures and routines an organization uses to steer a strategic partnership: shared objectives, a joint business plan, clear owners, regular reviews, a consistent way to measure partnership health, and a path for escalating risks. Its purpose is to make sure the partnership keeps delivering value for both sides.',
  },
  {
    q: 'What is the difference between partnership governance and partner relationship management (PRM)?',
    a: 'PRM software helps organizations run partner programs and channel operations, such as onboarding, deal registration, and enablement content. Partnership governance is about steering the strategic relationship itself: whether both sides are aligned, whether commitments are being executed, how healthy the relationship is, and where to invest. The two are complementary.',
  },
  {
    q: 'How do you measure the health of a partnership?',
    a: 'Score each partnership consistently across several dimensions rather than relying on revenue alone. Partegy’s Partnership Health Framework uses six: strategic alignment, execution momentum, commercial impact, engagement cadence, enablement readiness, and risk exposure. Looking at the dimensions together shows both how a partnership is performing and what is driving that performance.',
  },
  {
    q: 'What should a partnership governance framework include?',
    a: 'At minimum: shared objectives, a joint business plan with owners and milestones, named executive sponsors and partnership leads, a regular review cadence, a consistent health measurement, a risk and escalation process, and a periodic review across the whole partnership portfolio.',
  },
  {
    q: 'How often should strategic partnerships be reviewed?',
    a: 'Most organizations combine frequent operating check-ins between partnership leads with a more formal executive review, often quarterly. The right cadence depends on how strategic and fast-moving the partnership is; what matters most is that reviews happen consistently and use the same measures each time.',
  },
  {
    q: 'Who is responsible for partnership governance?',
    a: 'Governance is shared. Each partnership typically has an executive sponsor and a day-to-day lead on both sides. Senior leaders such as the CEO, CRO, or CFO use the portfolio view to decide where to invest, while partnership teams own execution against the joint business plan.',
  },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      '@id': `${SITE_URL}${PATH}#article`,
      headline: TITLE,
      description: DESCRIPTION,
      datePublished: PUBLISHED,
      dateModified: UPDATED,
      mainEntityOfPage: `${SITE_URL}${PATH}`,
      image: `${SITE_URL}/partnership-dashboard1.png`,
      author: { '@id': `${SITE_URL}/#organization` },
      publisher: { '@id': `${SITE_URL}/#organization` },
      about: ['Partnership governance', 'Partnership health', 'Strategic partnerships'],
    },
    {
      '@type': 'FAQPage',
      '@id': `${SITE_URL}${PATH}#faq`,
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Partnership Governance', item: `${SITE_URL}${PATH}` },
      ],
    },
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'Partegy',
      url: SITE_URL,
      logo: `${SITE_URL}/partegy-logo.png`,
      sameAs: ['https://www.linkedin.com/company/111967122'],
    },
  ],
};

function H2({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="scroll-mt-24 text-2xl sm:text-3xl font-bold mt-14 mb-4 leading-tight" style={{ color: INK }}>
      {children}
    </h2>
  );
}

export default function PartnershipGovernancePage() {
  const updatedLabel = new Date(`${UPDATED}T00:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });

  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* NAVIGATION */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 py-4 flex items-center justify-between">
          <Link href="/" aria-label="Partegy home">
            <img src="/partegy-logo.png" alt="Partegy" className="h-10 w-auto" />
          </Link>
          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-gray-600">
            <Link href="/#platform" className="hover:text-gray-900 transition-colors">Platform</Link>
            <Link href="/#why-partegy" className="hover:text-gray-900 transition-colors">Why Partegy</Link>
            <Link href="/#intelligence" className="hover:text-gray-900 transition-colors">Partnership Intelligence</Link>
          </nav>
          <Link
            href="/contact"
            className="text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-opacity hover:opacity-90"
            style={{ backgroundColor: BRAND }}
          >
            Request Early Access
          </Link>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 sm:px-8 py-12 lg:py-16">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-sm text-gray-500 mb-8">
          <ol className="flex items-center gap-2">
            <li><Link href="/" className="hover:text-gray-800">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-gray-700">Partnership Governance</li>
          </ol>
        </nav>

        <div className="lg:grid lg:grid-cols-[1fr_240px] lg:gap-16">
          <article className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: BRAND }}>
              Guide
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold leading-[1.1] tracking-tight mb-5" style={{ color: INK }}>
              What is partnership governance?
            </h1>
            <p className="text-sm text-gray-500 mb-10">
              By the Partegy team · Updated <time dateTime={UPDATED}>{updatedLabel}</time>
            </p>

            {/* Answer-first definition */}
            <section id="definition" className="scroll-mt-24">
              <div className="rounded-2xl border border-gray-200 bg-gray-50 p-6 sm:p-8 mb-8">
                <p className="text-lg leading-relaxed text-gray-800">
                  <strong>Partnership governance</strong> is the set of structures and routines an organization uses to
                  steer a strategic partnership: shared objectives, a joint business plan, clear owners on both sides,
                  regular reviews, a consistent way to measure partnership health, and a defined path for escalating
                  risks. Its purpose is to make sure a partnership keeps delivering value for both organizations, not
                  just at signing but for as long as it lasts.
                </p>
              </div>
              <p className="text-gray-600 leading-relaxed mb-4">
                Most organizations put real time, resources, and capital into their strategic partnerships. Governance
                is what turns that investment into something leaders can see, evaluate, and steer. Without it,
                partnerships tend to be judged on revenue alone and on whoever gives the most confident update in a
                review meeting.
              </p>
            </section>

            <H2 id="why-it-matters">Why partnership governance matters</H2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Revenue and pipeline show the commercial outcome of a partnership, but they don&rsquo;t tell the full story.
              Good governance helps leadership teams answer four questions that revenue alone can&rsquo;t:
            </p>
            <ul className="space-y-3 mb-4">
              {[
                ['Is the partnership still strategically aligned?', 'A relationship can generate revenue while drifting away from the priorities that made it important.'],
                ['Is the joint business plan being executed?', 'Shared goals mean little without accountability, measurable progress, and follow-through.'],
                ['Are risks visible before results decline?', 'Disengagement, stalled initiatives, and shifting priorities often go unnoticed until they affect outcomes.'],
                ['Where should we invest next?', 'Without a complete view of partnership health, resource decisions are made on incomplete information.'],
              ].map(([q, a]) => (
                <li key={q} className="border-l-2 pl-4" style={{ borderColor: BRAND }}>
                  <p className="font-semibold text-gray-900">{q}</p>
                  <p className="text-gray-600">{a}</p>
                </li>
              ))}
            </ul>

            <H2 id="vs-partner-management">Partnership governance vs. partner management tools</H2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Partnership governance is often confused with the systems organizations already use to manage partners.
              Those systems are valuable, but they answer different questions:
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-left text-sm border border-gray-200 rounded-lg">
                <thead className="bg-gray-50 text-gray-900">
                  <tr>
                    <th className="p-3 font-semibold">Approach</th>
                    <th className="p-3 font-semibold">Main question it answers</th>
                  </tr>
                </thead>
                <tbody className="text-gray-600">
                  <tr className="border-t border-gray-200">
                    <td className="p-3 font-medium text-gray-900">CRM</td>
                    <td className="p-3">What opportunities, pipeline, and revenue are tied to this partner?</td>
                  </tr>
                  <tr className="border-t border-gray-200">
                    <td className="p-3 font-medium text-gray-900">PRM (partner relationship management)</td>
                    <td className="p-3">How do we run our partner program, engagement, and channel operations?</td>
                  </tr>
                  <tr className="border-t border-gray-200">
                    <td className="p-3 font-medium text-gray-900">Business intelligence</td>
                    <td className="p-3">What does the data we already have tell us?</td>
                  </tr>
                  <tr className="border-t border-gray-200">
                    <td className="p-3 font-medium text-gray-900">Partnership governance</td>
                    <td className="p-3">Is this strategic relationship healthy, are both sides delivering on commitments, and where should we invest or intervene?</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-gray-600 leading-relaxed">
              Evaluating the strategic health of a partnership means connecting commercial outcomes with alignment,
              execution, engagement, readiness, and risk. That is the job of governance.
            </p>

            <H2 id="framework">The elements of a partnership governance framework</H2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Frameworks differ between organizations, but effective partnership governance usually includes these
              seven elements:
            </p>
            <ol className="space-y-5 mb-4">
              {frameworkElements.map((el, i) => (
                <li key={el.name} className="flex gap-4">
                  <span
                    className="flex-shrink-0 w-8 h-8 rounded-full text-white text-sm font-bold flex items-center justify-center"
                    style={{ backgroundColor: BRAND }}
                  >
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold text-gray-900">{el.name}</h3>
                    <p className="text-gray-600 leading-relaxed">{el.desc}</p>
                  </div>
                </li>
              ))}
            </ol>

            <H2 id="measuring-health">How to measure partnership health</H2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Partnership health is a structured assessment of how well a relationship is working, across more than one
              dimension. Measuring it consistently is what lets you compare partnerships fairly and catch problems
              early. Partegy&rsquo;s Partnership Health Framework evaluates six dimensions:
            </p>
            <div className="grid sm:grid-cols-2 gap-4 mb-6">
              {healthDimensions.map((d) => (
                <div key={d.name} className="rounded-xl border border-gray-200 p-5">
                  <h3 className="font-semibold mb-1" style={{ color: INK }}>{d.name}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{d.desc}</p>
                </div>
              ))}
            </div>
            <p className="text-gray-600 leading-relaxed">
              Looking at the dimensions together shows not only how a partnership is performing, but what is driving
              that performance. A partnership with strong commercial impact but falling engagement and rising risk
              exposure, for example, needs attention before the revenue numbers reflect it.
            </p>

            <H2 id="how-to">How to put partnership governance in place</H2>
            <ol className="space-y-5 mb-4">
              {steps.map((s, i) => (
                <li key={s.title} className="flex gap-4">
                  <span className="flex-shrink-0 font-bold text-lg w-8" style={{ color: BRAND }}>{i + 1}.</span>
                  <div>
                    <h3 className="font-semibold text-gray-900">{s.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{s.desc}</p>
                  </div>
                </li>
              ))}
            </ol>

            <H2 id="pitfalls">Common partnership governance pitfalls</H2>
            <ul className="space-y-4 mb-4">
              {pitfalls.map((p) => (
                <li key={p.title}>
                  <h3 className="font-semibold text-gray-900">{p.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{p.desc}</p>
                </li>
              ))}
            </ul>

            {/* Product tie-in */}
            <section className="rounded-2xl p-8 my-14 text-white" style={{ backgroundColor: INK }}>
              <h2 className="text-2xl font-bold mb-3">How Partegy supports partnership governance</h2>
              <p className="text-white/80 leading-relaxed mb-5">
                Partegy is a partnership governance platform. It scores partnership health across the six dimensions
                above, connects joint business plans to ongoing execution, and uses AI-driven insights to flag risks and
                recommend where to act, with a portfolio view for leadership.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="/contact"
                  className="inline-flex justify-center bg-white font-semibold px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors"
                  style={{ color: INK }}
                >
                  Request early access
                </Link>
                <Link
                  href="/"
                  className="inline-flex justify-center border border-white/30 font-semibold px-6 py-3 rounded-lg hover:bg-white/10 transition-colors"
                >
                  See the platform
                </Link>
              </div>
            </section>

            <H2 id="faq">Frequently asked questions</H2>
            <div className="divide-y divide-gray-200 border-y border-gray-200">
              {faqs.map((f) => (
                <details key={f.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-semibold text-gray-900">
                    <h3>{f.q}</h3>
                    <span className="text-gray-400 group-open:rotate-45 transition-transform text-xl leading-none" aria-hidden="true">+</span>
                  </summary>
                  <p className="mt-3 text-gray-600 leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </article>

          {/* Table of contents */}
          <aside className="hidden lg:block">
            <nav aria-label="On this page" className="sticky top-28">
              <p className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-3">On this page</p>
              <ul className="space-y-2 text-sm">
                {toc.map((t) => (
                  <li key={t.id}>
                    <a href={`#${t.id}`} className="text-gray-600 hover:text-gray-900">{t.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        </div>
      </main>

      {/* FOOTER */}
      <footer className="bg-white border-t border-gray-100 py-12">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <p className="text-xs text-gray-400">© 2026 Partegy, Inc.</p>
          <div className="flex flex-wrap gap-x-8 gap-y-2 text-sm text-gray-400">
            <Link href="/" className="hover:text-gray-600 transition-colors">Home</Link>
            <Link href="/contact" className="hover:text-gray-600 transition-colors">Contact</Link>
            <Link href="/privacy" className="hover:text-gray-600 transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-gray-600 transition-colors">Terms</Link>
            <a href="https://www.linkedin.com/company/111967122" target="_blank" rel="noopener noreferrer" className="hover:text-gray-600 transition-colors">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
