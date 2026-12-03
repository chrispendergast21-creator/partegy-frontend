// Product feature pages (/platform/...) and role pages (/solutions/...).
// Claims here must match what the homepage says the product does.

export type ProductPage = {
  path: string;
  kind: 'feature' | 'role';
  nav: string; // short label for links and breadcrumbs
  metaTitle: string;
  description: string;
  eyebrow: string;
  h1: string;
  answer: string;
  image?: { src: string; width: number; height: number; alt: string };
  sections: {
    heading: string;
    paragraphs?: string[];
    cards?: { title: string; desc: string }[];
    bullets?: string[];
  }[];
  faqs: { q: string; a: string }[];
  related: { href: string; label: string }[];
};

const SIX_DIMENSIONS = [
  { title: 'Strategic Alignment', desc: 'Are both organizations aligned on shared objectives, priorities, and long-term strategic value?' },
  { title: 'Execution Momentum', desc: 'Are joint initiatives, commitments, and milestones progressing as planned?' },
  { title: 'Commercial Impact', desc: 'Is the partnership contributing meaningful commercial value and business outcomes?' },
  { title: 'Engagement Cadence', desc: 'Are the right stakeholders consistently engaged and maintaining productive relationships?' },
  { title: 'Enablement Readiness', desc: 'Do teams have the knowledge, resources, and support needed to execute effectively?' },
  { title: 'Risk Exposure', desc: 'What emerging threats, dependencies, or vulnerabilities could undermine partnership success?' },
];

export const PRODUCT_PAGES: ProductPage[] = [
  {
    path: '/platform/partnership-health-scoring',
    kind: 'feature',
    nav: 'Partnership health scoring',
    metaTitle: 'Partnership Health Scoring Software',
    description:
      'Score the health of every strategic partnership across six dimensions, from strategic alignment to risk exposure, and see what is driving performance.',
    eyebrow: 'Measure',
    h1: 'Partnership health scoring software',
    answer:
      'Partegy scores the health of each strategic partnership across six dimensions: strategic alignment, execution momentum, commercial impact, engagement cadence, enablement readiness, and risk exposure. You see not only how a relationship is performing, but what is driving that performance, measured the same way for every partnership.',
    image: {
      src: '/partnership-dashboard1.png',
      width: 2880,
      height: 1800,
      alt: 'Partegy partnership detail view showing a health score broken down across six dimensions',
    },
    sections: [
      {
        heading: 'Partnership performance is more than a revenue number',
        paragraphs: [
          'Revenue and pipeline show what a partnership has produced. They don’t show whether both sides are still aligned, whether commitments are being delivered, or whether risk is building. Traditional metrics tell you what happened; health scoring helps you understand the factors influencing what happens next.',
        ],
      },
      { heading: 'Six dimensions. One connected view of partnership health.', cards: SIX_DIMENSIONS },
      {
        heading: 'What you get',
        bullets: [
          'A consistent way to evaluate every strategic relationship',
          'A breakdown of the strategic, commercial, operational, and relational factors behind each score',
          'Early visibility into the dimensions that need attention',
          'Health scores that roll up into an executive view of the whole portfolio',
        ],
      },
    ],
    faqs: [
      {
        q: 'What is partnership health scoring?',
        a: 'Partnership health scoring is a structured assessment of how well a business partnership is working across several dimensions, rather than judging it on revenue alone. It lets organizations compare partnerships consistently and spot problems early.',
      },
      {
        q: 'Which dimensions does Partegy score?',
        a: 'Strategic alignment, execution momentum, commercial impact, engagement cadence, enablement readiness, and risk exposure.',
      },
      {
        q: 'How is this different from tracking partner revenue in a CRM?',
        a: 'A CRM shows the commercial outcome. Partegy connects that outcome with alignment, execution, engagement, readiness, and risk, so you can see why a partnership is performing the way it is and where it is heading.',
      },
    ],
    related: [
      { href: '/glossary/partnership-health-score', label: 'What is a partnership health score?' },
      { href: '/templates/partnership-scorecard', label: 'Free partnership scorecard template' },
      { href: '/platform/partnership-risk-intelligence', label: 'Partnership risk intelligence' },
      { href: '/platform/partnership-portfolio-management', label: 'Partnership portfolio management' },
    ],
  },
  {
    path: '/platform/joint-business-planning',
    kind: 'feature',
    nav: 'Joint business planning',
    metaTitle: 'Joint Business Plan Software for Strategic Partnerships',
    description:
      'Turn joint business plans into tracked execution: shared objectives, initiatives, milestones, and commitments connected to partnership health.',
    eyebrow: 'Govern',
    h1: 'Joint business plan software for strategic partnerships',
    answer:
      'Partegy turns joint business plans into managed execution. You set shared objectives with your partner, translate them into initiatives, milestones, and commitments, track progress, and see how delivery against the plan affects the overall health of the relationship.',
    image: {
      src: '/partner-view.png',
      width: 2560,
      height: 1800,
      alt: 'Partegy joint business plan view tracking partnership initiatives and execution progress',
    },
    sections: [
      {
        heading: 'Stop letting partnership strategy live in forgotten business plans',
        paragraphs: [
          'Strategic partnerships begin with shared ambition. But too often, joint business plans are created, reviewed periodically, and disconnected from day-to-day execution. Partnership strategy shouldn’t be an annual exercise; it should be a continuously managed business priority.',
        ],
      },
      {
        heading: 'How Partegy connects strategy and execution',
        cards: [
          { title: 'Align on what matters', desc: 'Establish shared strategic objectives and define the priorities that will drive partnership success.' },
          { title: 'Turn priorities into action', desc: 'Translate business plans into initiatives, milestones, commitments, and measurable outcomes.' },
          { title: 'Maintain accountability', desc: 'Track progress, identify stalled activities, and keep teams focused on shared objectives.' },
          { title: 'Connect execution to partnership health', desc: 'Understand how progress against strategic commitments contributes to the broader health of the relationship.' },
        ],
      },
    ],
    faqs: [
      {
        q: 'What is joint business plan software?',
        a: 'Joint business plan software helps two partner organizations agree shared objectives and turn them into initiatives, milestones, and owners, then track execution over time instead of leaving the plan in a slide deck.',
      },
      {
        q: 'How does Partegy keep a joint business plan from going stale?',
        a: 'Initiatives, milestones, and commitments are tracked continuously, stalled activities are surfaced, and execution feeds into the partnership’s health score, so the plan stays connected to what is actually happening.',
      },
    ],
    related: [
      { href: '/glossary/joint-business-plan', label: 'What is a joint business plan?' },
      { href: '/platform/partnership-health-scoring', label: 'Partnership health scoring' },
      { href: '/solutions/alliance-teams', label: 'Partegy for partnership and alliance teams' },
      { href: '/partnership-governance', label: 'Guide: What is partnership governance?' },
    ],
  },
  {
    path: '/platform/partnership-risk-intelligence',
    kind: 'feature',
    nav: 'Risk intelligence',
    metaTitle: 'Partnership Risk Intelligence and AI Recommendations',
    description:
      'AI-driven insights, risk alerts, and recommendations that show which strategic partnerships need attention before problems reach your results.',
    eyebrow: 'Optimize',
    h1: 'Partnership risk intelligence with AI-driven recommendations',
    answer:
      'Partegy combines health assessments, execution signals, and AI-driven analysis to flag emerging risks in your strategic partnerships, explain what is driving performance, and recommend where to act, so teams can intervene before problems show up in business results.',
    image: {
      src: '/executive-dashboard.png',
      width: 2560,
      height: 1800,
      alt: 'Partegy partnership intelligence panel with AI risk alerts and recommended actions',
    },
    sections: [
      {
        heading: 'Don’t just measure partnership health. Know what to do about it.',
        paragraphs: [
          'A partnership health score is only valuable if it helps your organization make better decisions. Disengagement, stalled initiatives, and shifting priorities can go unnoticed until they affect outcomes. Partegy surfaces those signals early.',
        ],
      },
      {
        heading: 'What risk intelligence does',
        cards: [
          { title: 'Identify emerging risks', desc: 'Detect warning signs across partnership health and execution that may require intervention.' },
          { title: 'Understand what is driving performance', desc: 'Look beyond an overall score to the strategic, commercial, operational, and relational factors influencing a partnership.' },
          { title: 'Prioritize the right actions', desc: 'Use automated recommendations to help teams focus on the issues and opportunities that matter.' },
          { title: 'Make more informed investment decisions', desc: 'Give leadership context when deciding which relationships to develop, where to intervene, and how to prioritize resources.' },
        ],
      },
    ],
    faqs: [
      {
        q: 'What kinds of partnership risk does Partegy look for?',
        a: 'Warning signs across partnership health and execution, such as declining engagement, stalled initiatives, slipping commitments, and rising risk exposure.',
      },
      {
        q: 'Does Partegy replace the judgment of the partnership team?',
        a: 'No. Its insights and recommendations help teams and leaders focus their attention; decisions about the relationship stay with the people who own it.',
      },
    ],
    related: [
      { href: '/platform/partnership-health-scoring', label: 'Partnership health scoring' },
      { href: '/platform/partnership-portfolio-management', label: 'Partnership portfolio management' },
      { href: '/solutions/executives', label: 'Partegy for CEOs, CROs, and CFOs' },
      { href: '/glossary/executive-sponsor', label: 'What is an executive sponsor?' },
    ],
  },
  {
    path: '/platform/partnership-portfolio-management',
    kind: 'feature',
    nav: 'Portfolio management',
    metaTitle: 'Partnership Portfolio Management Software',
    description:
      'An executive view of every strategic partnership: which are performing, which need intervention, and where to focus investment.',
    eyebrow: 'Executive view',
    h1: 'Partnership portfolio management software',
    answer:
      'Partegy gives leadership teams one view of the health and performance of their whole partnership portfolio. It shows which partnerships are performing well, which need intervention, where opportunities are being overlooked, and where to focus resources.',
    image: {
      src: '/portfolio-view.png',
      width: 2560,
      height: 1800,
      alt: 'Partegy executive portfolio dashboard showing health scores, risk flags and investment priorities across a partnership portfolio',
    },
    sections: [
      {
        heading: 'Your partnership portfolio. Finally, a clearer picture.',
        paragraphs: [
          'Every strategic partnership represents an investment of organizational time, resources, and opportunity. Partegy helps leadership teams move beyond individual relationship updates to understand the portfolio as a whole. Better partnership intelligence leads to more intentional partnership investments.',
        ],
      },
      {
        heading: 'Questions the portfolio view answers',
        cards: [
          { title: 'Which partnerships are performing well?', desc: 'Identify relationships demonstrating strong health, execution, and strategic alignment.' },
          { title: 'Which partnerships need intervention?', desc: 'Surface relationships experiencing declining health, execution challenges, or emerging risks.' },
          { title: 'Where are opportunities being overlooked?', desc: 'Recognize partnerships with promising strategic potential that may require additional attention.' },
          { title: 'Where should we focus our resources?', desc: 'Use a more complete understanding of partnership performance to inform portfolio priorities and investment discussions.' },
        ],
      },
    ],
    faqs: [
      {
        q: 'What is partnership portfolio management?',
        a: 'Reviewing all of an organization’s strategic partnerships together, rather than one at a time, to compare their health and value and decide where to invest more, where to intervene, and where to step back.',
      },
      {
        q: 'Who uses the portfolio view?',
        a: 'Typically CEOs, CROs, CFOs, and heads of partnerships or alliances, who use it to inform portfolio priorities and resource allocation.',
      },
    ],
    related: [
      { href: '/glossary/partnership-portfolio-management', label: 'What is partnership portfolio management?' },
      { href: '/solutions/executives', label: 'Partegy for CEOs, CROs, and CFOs' },
      { href: '/platform/partnership-health-scoring', label: 'Partnership health scoring' },
      { href: '/compare/partegy-vs-spreadsheets', label: 'Partegy vs. spreadsheets' },
    ],
  },
  {
    path: '/solutions/executives',
    kind: 'role',
    nav: 'For CEOs, CROs, and CFOs',
    metaTitle: 'Strategic Partnership Oversight for CEOs, CROs, and CFOs',
    description:
      'Partegy gives executives a clear view of partnership performance, risk, and strategic value to guide portfolio priorities and investment decisions.',
    eyebrow: 'For executives',
    h1: 'Strategic partnership oversight for CEOs, CROs, and CFOs',
    answer:
      'Partegy helps CEOs, CROs, and CFOs make better strategic investment decisions about partnerships. It brings partnership health, execution, and AI-driven risk intelligence into one executive view, so leaders can see which partnerships are delivering value, which need intervention, and where to invest next.',
    image: {
      src: '/portfolio-view.png',
      width: 2560,
      height: 1800,
      alt: 'Partegy executive portfolio dashboard showing health scores, risk flags and investment priorities across a partnership portfolio',
    },
    sections: [
      {
        heading: 'Partnerships drive growth. But do you know which ones are delivering value?',
        paragraphs: [
          'Organizations invest significant time, resources, and capital into strategic partnerships, yet many leadership teams lack a consistent, objective way to understand how those relationships are actually performing. Revenue and pipeline reveal commercial outcomes, but they don’t tell the full story.',
        ],
      },
      {
        heading: 'Questions Partegy helps leadership answer',
        cards: [
          { title: 'Are our partnerships strategically aligned?', desc: 'A relationship can generate revenue while drifting away from the priorities that made it strategically important.' },
          { title: 'Are joint business plans translating into execution?', desc: 'Shared goals mean little without accountability, measurable progress, and follow-through.' },
          { title: 'Can we identify risk before performance declines?', desc: 'Disengagement, stalled initiatives, and shifting priorities can go unnoticed until they affect business outcomes.' },
          { title: 'Where should our next investment go?', desc: 'A complete view of partnership health replaces resource decisions made on incomplete information.' },
        ],
      },
    ],
    faqs: [
      {
        q: 'Why should executives care about partnership health, not just partner revenue?',
        a: 'Revenue is a lagging indicator. Alignment, execution, engagement, and risk usually change first, so watching them gives leadership time to act before results decline.',
      },
      {
        q: 'Is Partegy suitable for enterprise organizations?',
        a: 'Yes. Partegy is SOC 2 compliant and supports enterprise single sign-on.',
      },
    ],
    related: [
      { href: '/platform/partnership-portfolio-management', label: 'Partnership portfolio management' },
      { href: '/platform/partnership-risk-intelligence', label: 'Partnership risk intelligence' },
      { href: '/glossary/executive-sponsor', label: 'What is an executive sponsor?' },
      { href: '/partnership-governance', label: 'Guide: What is partnership governance?' },
    ],
  },
  {
    path: '/solutions/alliance-teams',
    kind: 'role',
    nav: 'For partnership and alliance teams',
    metaTitle: 'Alliance Management Software for Partnership Teams',
    description:
      'Partegy helps partnership executives and alliance teams measure partnership health, run joint business plans, and spot issues that need attention.',
    eyebrow: 'For partnership teams',
    h1: 'Alliance management software for partnership teams',
    answer:
      'Partegy helps partnership executives and alliance teams manage strategic partnerships with consistent health measurement, structured governance, and actionable insights. Teams align stakeholders, track commitments, manage joint initiatives, and identify issues that need attention, instead of relying on subjective relationship updates.',
    image: {
      src: '/partner-view.png',
      width: 2560,
      height: 1800,
      alt: 'Partegy joint business plan view tracking partnership initiatives and execution progress',
    },
    sections: [
      {
        heading: 'For partnership executives',
        paragraphs: [
          'Manage your portfolio with greater confidence. Move beyond subjective relationship updates with consistent health measurement, structured governance, and actionable insights you can take into executive reviews.',
        ],
      },
      {
        heading: 'For partnership and alliance managers',
        paragraphs: ['Turn strategic priorities into measurable progress:'],
        bullets: [
          'Align stakeholders on both sides around shared objectives',
          'Track commitments, initiatives, and milestones in the joint business plan',
          'See partnership health across six dimensions',
          'Get alerted to stalled activities and emerging risks',
        ],
      },
      {
        heading: 'Works alongside your CRM and PRM',
        paragraphs: [
          'CRM platforms track opportunities, pipeline, and revenue. PRM platforms manage partner programs and channel operations. Partegy adds a dedicated framework for evaluating, governing, and improving the strategic relationship itself.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What is alliance management software?',
        a: 'Software that helps alliance and partnership teams run strategic partnerships: agreeing objectives and joint plans, tracking execution, measuring relationship health, and reporting to leadership.',
      },
      {
        q: 'Does Partegy replace our PRM?',
        a: 'No. PRM runs partner program operations such as onboarding and deal registration. Partegy focuses on the health and governance of individual strategic relationships, and the two work side by side.',
      },
    ],
    related: [
      { href: '/platform/joint-business-planning', label: 'Joint business planning' },
      { href: '/glossary/alliance-management', label: 'What is alliance management?' },
      { href: '/compare/partnership-governance-vs-prm', label: 'Partnership governance vs. PRM' },
      { href: '/templates/partnership-scorecard', label: 'Free partnership scorecard template' },
    ],
  },
];

export function getProductPage(path: string) {
  return PRODUCT_PAGES.find((p) => p.path === path);
}
