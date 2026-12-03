import type { Metadata } from 'next';
import Image from 'next/image';
import { ContentPage, Answer, H2, P, Bullets, Faq, faqLd, RelatedLinks } from './ContentPage';
import { INK } from './SiteChrome';
import type { ProductPage } from '../lib/platform';
import { SITE_URL } from '../lib/site';

export function productMetadata(page: ProductPage): Metadata {
  return {
    title: page.metaTitle,
    description: page.description,
    alternates: { canonical: page.path },
  };
}

export function ProductPageView({ page }: { page: ProductPage }) {
  const parent =
    page.kind === 'feature'
      ? { name: 'Platform', path: '/platform' }
      : { name: 'Solutions', path: '/platform#solutions' };

  return (
    <ContentPage
      crumbs={[parent, { name: page.nav, path: page.path }]}
      eyebrow={page.eyebrow}
      title={page.h1}
      byline={false}
      jsonLd={[
        {
          '@type': 'WebPage',
          '@id': `${SITE_URL}${page.path}#page`,
          url: `${SITE_URL}${page.path}`,
          name: page.metaTitle,
          description: page.description,
          about: { '@id': `${SITE_URL}/#organization` },
          ...(page.image ? { primaryImageOfPage: `${SITE_URL}${page.image.src}` } : {}),
        },
        faqLd(page.faqs, page.path),
      ]}
    >
      <Answer>{page.answer}</Answer>

      {page.image && (
        <div className="rounded-xl border border-gray-200 shadow-sm overflow-hidden mb-4">
          <Image
            src={page.image.src}
            alt={page.image.alt}
            width={page.image.width}
            height={page.image.height}
            sizes="(min-width: 768px) 720px, 100vw"
            priority
            className="w-full h-auto"
          />
        </div>
      )}

      {page.sections.map((s) => (
        <section key={s.heading}>
          <H2>{s.heading}</H2>
          {s.paragraphs?.map((p) => <P key={p}>{p}</P>)}
          {s.bullets && <Bullets items={s.bullets} />}
          {s.cards && (
            <div className="grid sm:grid-cols-2 gap-4 mb-4">
              {s.cards.map((c) => (
                <div key={c.title} className="rounded-xl border border-gray-200 p-5">
                  <h3 className="font-semibold mb-1" style={{ color: INK }}>{c.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{c.desc}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      ))}

      <H2>Frequently asked questions</H2>
      <Faq items={page.faqs} />

      <H2>Related</H2>
      <RelatedLinks links={page.related} />
    </ContentPage>
  );
}
