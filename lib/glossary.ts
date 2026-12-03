// Glossary entries. Each one becomes a page at /glossary/<slug>.
// Keep `definition` short and self-contained: it is the answer search engines and AI tools quote.

export type GlossaryTerm = {
  slug: string;
  term: string;
  question: string; // page heading
  definition: string;
  sections: { heading: string; paragraphs: string[]; bullets?: string[] }[];
  faqs: { q: string; a: string }[];
  related: string[]; // other glossary slugs
};

export const GLOSSARY: GlossaryTerm[] = [
  {
    slug: 'partnership-health-score',
    term: 'Partnership health score',
    question: 'What is a partnership health score?',
    definition:
      'A partnership health score is a structured rating of how well a business partnership is working, built from several dimensions rather than revenue alone. It typically combines strategic alignment, execution of joint plans, commercial results, engagement, readiness, and risk, so partnerships can be compared consistently and problems spotted early.',
    sections: [
      {
        heading: 'Why use a health score?',
        paragraphs: [
          'Revenue and pipeline show what a partnership has produced, but not whether it is likely to keep producing. A relationship can look strong commercially while the two organizations drift apart on priorities or stop following through on commitments.',
          'A health score gives leadership teams a consistent, comparable view of every strategic partnership and makes it harder for a review to come down to whoever gives the most confident update.',
        ],
      },
      {
        heading: 'What goes into a partnership health score',
        paragraphs: ['Partegy’s Partnership Health Framework scores six dimensions:'],
        bullets: [
          'Strategic alignment: are both organizations aligned on objectives and long-term value?',
          'Execution momentum: are joint initiatives and milestones progressing as planned?',
          'Commercial impact: is the partnership producing meaningful business outcomes?',
          'Engagement cadence: are the right stakeholders consistently engaged?',
          'Enablement readiness: do teams have the knowledge and resources to execute?',
          'Risk exposure: what threats or dependencies could undermine the partnership?',
        ],
      },
      {
        heading: 'How to use it',
        paragraphs: [
          'Score every strategic partnership the same way, on a regular cadence, and look at the dimensions as well as the total. A falling engagement or rising risk score is often an early warning that commercial results will follow.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How is a partnership health score calculated?',
        a: 'Each dimension is assessed against consistent criteria, and the results are combined into an overall view of the relationship. The specific criteria and weighting vary by framework; what matters most is applying the same method to every partnership so the scores can be compared.',
      },
      {
        q: 'How often should partnership health be scored?',
        a: 'Most teams score strategic partnerships at least quarterly, ahead of executive reviews. Faster-moving partnerships may be scored monthly.',
      },
    ],
    related: ['partnership-governance', 'joint-business-plan', 'partnership-portfolio-management'],
  },
  {
    slug: 'partnership-governance',
    term: 'Partnership governance',
    question: 'What is partnership governance?',
    definition:
      'Partnership governance is the set of structures and routines an organization uses to steer a strategic partnership: shared objectives, a joint business plan, clear owners on both sides, regular reviews, a consistent way to measure partnership health, and a defined path for escalating risks.',
    sections: [
      {
        heading: 'What partnership governance covers',
        paragraphs: [
          'Governance is about the strategic relationship itself, not day-to-day partner operations. It answers whether both sides are aligned, whether commitments are being delivered, how healthy the relationship is, and where to invest or intervene.',
        ],
        bullets: [
          'Shared objectives',
          'A joint business plan with owners and milestones',
          'Executive sponsors and partnership leads on both sides',
          'A regular review cadence',
          'Consistent health measurement',
          'Risk management and escalation',
          'Portfolio-level review across all strategic partnerships',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is partnership governance the same as alliance management?',
        a: 'They overlap heavily. Alliance management usually describes the function or team that manages strategic alliances; partnership governance describes the structures and routines that team uses to steer each relationship.',
      },
    ],
    related: ['partnership-health-score', 'joint-business-plan', 'alliance-management'],
  },
  {
    slug: 'joint-business-plan',
    term: 'Joint business plan (JBP)',
    question: 'What is a joint business plan (JBP)?',
    definition:
      'A joint business plan (JBP) is a plan two partner organizations agree together that sets out their shared objectives, the initiatives they will run to reach them, milestones, owners on each side, and how progress will be measured. It turns a partnership’s strategy into commitments both sides can be held to.',
    sections: [
      {
        heading: 'What a joint business plan includes',
        paragraphs: [],
        bullets: [
          'Shared objectives and why they matter to each organization',
          'Joint initiatives and the milestones for each',
          'A named owner on each side for every commitment',
          'Targets and how progress will be measured',
          'The review cadence and who attends',
          'Known risks and dependencies',
        ],
      },
      {
        heading: 'Why joint business plans fail',
        paragraphs: [
          'The most common problem is that the plan is written, presented once, and then disconnected from day-to-day execution. A JBP works when it is treated as a living document: reviewed regularly, updated as priorities change, and tied to the health of the relationship.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How often should a joint business plan be reviewed?',
        a: 'Progress against the plan is usually checked in regular operating meetings between partnership leads, with a fuller review, often quarterly, at the executive level. The plan itself is typically refreshed at least annually.',
      },
      {
        q: 'Who owns a joint business plan?',
        a: 'Both partners do. Each side should have an executive sponsor and a day-to-day owner, and each commitment in the plan should have a named owner.',
      },
    ],
    related: ['partnership-governance', 'executive-sponsor', 'partnership-health-score'],
  },
  {
    slug: 'alliance-management',
    term: 'Alliance management',
    question: 'What is alliance management?',
    definition:
      'Alliance management is the discipline of forming, running, and evaluating strategic alliances between organizations so they deliver value for both sides. It covers partner selection, agreeing objectives and joint plans, governance and reviews, relationship health, and deciding when to expand, restructure, or exit an alliance.',
    sections: [
      {
        heading: 'The alliance lifecycle',
        paragraphs: ['Alliance management usually spans the full life of a partnership:'],
        bullets: [
          'Strategy and partner selection',
          'Negotiation and agreement',
          'Launch, including governance and a joint business plan',
          'Ongoing management, reviews, and health measurement',
          'Renewal, restructuring, or exit',
        ],
      },
      {
        heading: 'Alliance management and governance',
        paragraphs: [
          'Governance is the part of alliance management that keeps a live partnership on track: who decides what, how progress is reviewed, and how risks are raised. Without it, alliances tend to be judged only on revenue and only when something has already gone wrong.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What does an alliance manager do?',
        a: 'An alliance manager owns one or more strategic partnerships day to day: coordinating both organizations, running the joint business plan and reviews, tracking relationship health, and escalating issues to executive sponsors.',
      },
    ],
    related: ['partnership-governance', 'executive-sponsor', 'strategic-partnership'],
  },
  {
    slug: 'partner-relationship-management',
    term: 'Partner relationship management (PRM)',
    question: 'What is partner relationship management (PRM)?',
    definition:
      'Partner relationship management (PRM) is software and practice for running a partner program at scale: recruiting and onboarding partners, sharing enablement content, registering deals, and managing channel operations. PRM focuses on program operations across many partners, while partnership governance focuses on the health and direction of individual strategic relationships.',
    sections: [
      {
        heading: 'What PRM software typically does',
        paragraphs: [],
        bullets: [
          'Partner recruitment and onboarding',
          'Partner portals and enablement content',
          'Deal registration and lead sharing',
          'Program tiers, incentives, and channel reporting',
        ],
      },
      {
        heading: 'PRM vs. partnership governance',
        paragraphs: [
          'PRM answers “how do we run our partner program?” Partnership governance answers “is this strategic relationship healthy, are both sides delivering, and where should we invest?” Many organizations need both.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Do I need PRM software if I have a CRM?',
        a: 'A CRM tracks opportunities, pipeline, and revenue. PRM adds partner-facing workflows such as portals, onboarding, and deal registration. Whether you need it depends on how many partners you run through a program.',
      },
    ],
    related: ['partnership-governance', 'strategic-partnership', 'partnership-portfolio-management'],
  },
  {
    slug: 'executive-sponsor',
    term: 'Executive sponsor',
    question: 'What is an executive sponsor?',
    definition:
      'An executive sponsor is the senior leader in each partner organization who is accountable for a strategic partnership’s success. The sponsor champions the partnership internally, secures resources, attends executive reviews, and resolves issues that the day-to-day partnership leads cannot.',
    sections: [
      {
        heading: 'What an executive sponsor does',
        paragraphs: [],
        bullets: [
          'Agrees the partnership’s strategic objectives with their counterpart',
          'Secures budget, people, and internal priority for joint initiatives',
          'Attends periodic executive reviews, often quarterly',
          'Acts as the escalation point for issues and risks',
          'Decides, with the leadership team, whether to invest more, intervene, or step back',
        ],
      },
      {
        heading: 'Signs of an inactive sponsor',
        paragraphs: [
          'Missed executive reviews, decisions that stall waiting for approval, and a partner whose sponsor no longer knows your sponsor are all signals worth tracking. Executive engagement is a common leading indicator of partnership health.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Should both partners have an executive sponsor?',
        a: 'Yes. Governance works best when each organization has its own sponsor and the two sponsors have a direct relationship.',
      },
    ],
    related: ['joint-business-plan', 'partnership-governance', 'alliance-management'],
  },
  {
    slug: 'partnership-portfolio-management',
    term: 'Partnership portfolio management',
    question: 'What is partnership portfolio management?',
    definition:
      'Partnership portfolio management is the practice of reviewing all of an organization’s strategic partnerships together, rather than one at a time, to compare their health and value and decide where to invest more, where to intervene, and where to step back.',
    sections: [
      {
        heading: 'Why look at the portfolio',
        paragraphs: [
          'Individual partnership updates make it hard to compare relationships fairly. A portfolio view, built on consistent health scores and execution data, lets leadership teams treat partnerships like any other set of strategic investments.',
        ],
      },
      {
        heading: 'Questions a portfolio review answers',
        paragraphs: [],
        bullets: [
          'Which partnerships are delivering the most strategic and commercial value?',
          'Which are at risk, and why?',
          'Where is investment out of line with health or potential?',
          'Which relationships should be expanded, restructured, or wound down?',
        ],
      },
    ],
    faqs: [
      {
        q: 'Who runs a partnership portfolio review?',
        a: 'Usually the head of partnerships or alliances, with senior leaders such as the CEO, CRO, or CFO taking the resulting investment decisions.',
      },
    ],
    related: ['partnership-health-score', 'partnership-governance', 'strategic-partnership'],
  },
  {
    slug: 'strategic-partnership',
    term: 'Strategic partnership',
    question: 'What is a strategic partnership?',
    definition:
      'A strategic partnership is a long-term relationship between two organizations that share resources, capabilities, or market access to reach objectives neither could reach as easily alone. Unlike a simple vendor or reseller arrangement, it involves shared goals, joint planning, and senior sponsorship on both sides.',
    sections: [
      {
        heading: 'Common types of strategic partnership',
        paragraphs: [],
        bullets: [
          'Technology and integration partnerships',
          'Co-selling and go-to-market alliances',
          'Joint product or co-development partnerships',
          'Distribution and market-access partnerships',
        ],
      },
      {
        heading: 'Why strategic partnerships need governance',
        paragraphs: [
          'Because they depend on two organizations staying aligned over years, strategic partnerships drift easily: priorities change, sponsors move on, and commitments slip. Governance, a joint business plan, and regular health measurement keep both sides accountable.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What is the difference between a strategic partnership and a joint venture?',
        a: 'A joint venture usually creates a new, jointly owned legal entity. A strategic partnership is typically a contractual relationship where both organizations stay independent.',
      },
    ],
    related: ['partnership-governance', 'alliance-management', 'joint-business-plan'],
  },
];

export function getTerm(slug: string) {
  return GLOSSARY.find((t) => t.slug === slug);
}
