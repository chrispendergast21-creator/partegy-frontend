import type { Metadata } from 'next';
import Link from 'next/link';
import { ContentPage } from '../../components/ContentPage';
import { INK } from '../../components/SiteChrome';
import { GLOSSARY } from '../../lib/glossary';
import { SITE_URL } from '../../lib/site';

const PATH = '/glossary';
const TITLE = 'Partnership Glossary';
const DESCRIPTION =
  'Plain-language definitions of partnership governance terms: partnership health score, joint business plan, alliance management, PRM, executive sponsor, and more.';
const UPDATED = '2026-12-03';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
};

export default function GlossaryPage() {
  const terms = [...GLOSSARY].sort((a, b) => a.term.localeCompare(b.term));

  return (
    <ContentPage
      crumbs={[{ name: 'Glossary', path: PATH }]}
      eyebrow="Glossary"
      title="Partnership glossary"
      updated={UPDATED}
      jsonLd={[
        {
          '@type': 'DefinedTermSet',
          '@id': `${SITE_URL}${PATH}#terms`,
          name: TITLE,
          description: DESCRIPTION,
          url: `${SITE_URL}${PATH}`,
          hasDefinedTerm: terms.map((t) => ({
            '@type': 'DefinedTerm',
            name: t.term,
            description: t.definition,
            url: `${SITE_URL}${PATH}/${t.slug}`,
          })),
        },
      ]}
    >
      <p className="text-lg leading-relaxed text-gray-700 mb-10">
        Short, plain-language definitions of the terms used in partnership governance and alliance management.
      </p>
      <dl className="divide-y divide-gray-200 border-y border-gray-200">
        {terms.map((t) => (
          <div key={t.slug} className="py-6">
            <dt className="text-xl font-bold mb-2">
              <Link href={`${PATH}/${t.slug}`} className="hover:underline" style={{ color: INK }}>
                {t.term}
              </Link>
            </dt>
            <dd className="text-gray-600 leading-relaxed">{t.definition}</dd>
          </div>
        ))}
      </dl>
    </ContentPage>
  );
}
