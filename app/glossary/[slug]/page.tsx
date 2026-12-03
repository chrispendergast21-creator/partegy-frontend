import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ContentPage, Answer, H2, P, Bullets, Faq, faqLd, RelatedLinks } from '../../../components/ContentPage';
import { GLOSSARY, getTerm } from '../../../lib/glossary';
import { SITE_URL } from '../../../lib/site';

const UPDATED = '2026-12-03';

export const dynamicParams = false;

export function generateStaticParams() {
  return GLOSSARY.map((t) => ({ slug: t.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const t = getTerm(params.slug);
  if (!t) return {};
  return {
    title: t.question,
    description: t.definition.length > 160 ? `${t.definition.slice(0, 157).replace(/\s+\S*$/, '')}…` : t.definition,
    alternates: { canonical: `/glossary/${t.slug}` },
  };
}

export default function GlossaryTermPage({ params }: { params: { slug: string } }) {
  const t = getTerm(params.slug);
  if (!t) notFound();
  const path = `/glossary/${t.slug}`;
  const related = t.related.map(getTerm).filter((r): r is NonNullable<typeof r> => Boolean(r));

  return (
    <ContentPage
      crumbs={[
        { name: 'Glossary', path: '/glossary' },
        { name: t.term, path },
      ]}
      eyebrow="Glossary"
      title={t.question}
      updated={UPDATED}
      jsonLd={[
        {
          '@type': 'DefinedTerm',
          '@id': `${SITE_URL}${path}#term`,
          name: t.term,
          description: t.definition,
          url: `${SITE_URL}${path}`,
          inDefinedTermSet: `${SITE_URL}/glossary#terms`,
        },
        faqLd(t.faqs, path),
      ]}
    >
      <Answer>{t.definition}</Answer>

      {t.sections.map((s) => (
        <section key={s.heading}>
          <H2>{s.heading}</H2>
          {s.paragraphs.map((p) => (
            <P key={p}>{p}</P>
          ))}
          {s.bullets && <Bullets items={s.bullets} />}
        </section>
      ))}

      <H2>Frequently asked questions</H2>
      <Faq items={t.faqs} />

      <H2>Related terms</H2>
      <RelatedLinks
        links={[
          ...related.map((r) => ({ href: `/glossary/${r.slug}`, label: r.term })),
          { href: '/partnership-governance', label: 'Guide: What is partnership governance?' },
        ]}
      />
    </ContentPage>
  );
}
