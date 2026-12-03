import Link from 'next/link';
import { SiteHeader, SiteFooter, BRAND, INK } from './SiteChrome';
import { SITE_URL } from '../lib/site';

// Shared layout for the public guide-style pages (about, glossary, comparisons, templates).

export type Crumb = { name: string; path: string };

export const ORGANIZATION_LD = {
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: 'Partegy',
  url: SITE_URL,
  logo: `${SITE_URL}/partegy-logo.png`,
  email: 'contact@partegy.co',
  sameAs: ['https://www.linkedin.com/company/111967122'],
};

export function breadcrumbLd(crumbs: Crumb[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Home', path: '/' }, ...crumbs].map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: `${SITE_URL}${c.path === '/' ? '' : c.path}`,
    })),
  };
}

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export function ContentPage({
  crumbs,
  eyebrow,
  title,
  updated,
  byline = true,
  jsonLd,
  children,
}: {
  crumbs: Crumb[];
  eyebrow: string;
  title: string;
  updated?: string;
  byline?: boolean;
  jsonLd: Record<string, unknown>[];
  children: React.ReactNode;
}) {
  const ld = { '@context': 'https://schema.org', '@graph': [...jsonLd, breadcrumbLd(crumbs), ORGANIZATION_LD] };

  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <SiteHeader />
      <main className="max-w-3xl mx-auto px-6 sm:px-8 py-12 lg:py-16">
        <nav aria-label="Breadcrumb" className="text-sm text-gray-500 mb-8">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link href="/" className="hover:text-gray-800">Home</Link></li>
            {crumbs.map((c, i) => (
              <li key={c.path} className="flex items-center gap-2">
                <span aria-hidden="true">/</span>
                {i === crumbs.length - 1 ? (
                  <span aria-current="page" className="text-gray-700">{c.name}</span>
                ) : (
                  <Link href={c.path} className="hover:text-gray-800">{c.name}</Link>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: BRAND }}>
          {eyebrow}
        </p>
        <h1 className="text-4xl sm:text-5xl font-bold leading-[1.1] tracking-tight mb-5" style={{ color: INK }}>
          {title}
        </h1>
        {byline && updated && (
          <p className="text-sm text-gray-500 mb-10">
            By the Partegy team · Updated <time dateTime={updated}>{formatDate(updated)}</time>
          </p>
        )}
        {!byline && <div className="mb-10" />}

        {children}

        <CtaPanel />
      </main>
      <SiteFooter />
    </div>
  );
}

export function Answer({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-gray-50 p-6 sm:p-8 mb-8">
      <p className="text-lg leading-relaxed text-gray-800">{children}</p>
    </div>
  );
}

export function H2({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="scroll-mt-24 text-2xl sm:text-3xl font-bold mt-12 mb-4 leading-tight" style={{ color: INK }}>
      {children}
    </h2>
  );
}

export function P({ children }: { children: React.ReactNode }) {
  return <p className="text-gray-600 leading-relaxed mb-4">{children}</p>;
}

export function Bullets({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="list-disc pl-6 space-y-2 text-gray-600 leading-relaxed mb-4">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-gray-200 border-y border-gray-200">
      {items.map((f) => (
        <details key={f.q} className="group py-5">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-semibold text-gray-900">
            <h3>{f.q}</h3>
            <span className="text-gray-400 group-open:rotate-45 transition-transform text-xl leading-none" aria-hidden="true">+</span>
          </summary>
          <p className="mt-3 text-gray-600 leading-relaxed">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function faqLd(items: { q: string; a: string }[], path: string) {
  return {
    '@type': 'FAQPage',
    '@id': `${SITE_URL}${path}#faq`,
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function RelatedLinks({ links }: { links: { href: string; label: string; desc?: string }[] }) {
  return (
    <div className="grid sm:grid-cols-2 gap-4">
      {links.map((l) => (
        <Link key={l.href} href={l.href} className="block rounded-xl border border-gray-200 p-5 hover:border-gray-400 transition-colors">
          <span className="font-semibold" style={{ color: INK }}>{l.label} →</span>
          {l.desc && <span className="block text-sm text-gray-600 mt-1">{l.desc}</span>}
        </Link>
      ))}
    </div>
  );
}

function CtaPanel() {
  return (
    <section className="rounded-2xl p-8 mt-16 text-white" style={{ backgroundColor: INK }}>
      <h2 className="text-2xl font-bold mb-3">See partnership health in one place</h2>
      <p className="text-white/80 leading-relaxed mb-5">
        Partegy is a partnership governance platform. It scores partnership health across six dimensions, connects
        joint business plans to execution, and uses AI-driven insights to flag risks and recommend where to act.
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
  );
}
