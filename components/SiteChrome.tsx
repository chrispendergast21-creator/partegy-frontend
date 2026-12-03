import Link from 'next/link';

// Shared header and footer for the public marketing pages (contact, legal, guides).
// The homepage (components/LandingPage.tsx) has its own header with the lead-capture modal.

export const BRAND = '#0B3D91';
export const INK = '#0B1F4B';

export function SiteHeader({ cta = 'access' }: { cta?: 'access' | 'home' }) {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 py-4 flex items-center justify-between">
        <Link href="/" aria-label="Partegy home">
          <img src="/partegy-logo.png" alt="Partegy" className="h-10 w-auto" />
        </Link>
        <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-gray-600">
          <Link href="/platform" className="hover:text-gray-900 transition-colors">Platform</Link>
          <Link href="/#why-partegy" className="hover:text-gray-900 transition-colors">Why Partegy</Link>
          <Link href="/#intelligence" className="hover:text-gray-900 transition-colors">Partnership Intelligence</Link>
        </nav>
        {cta === 'home' ? (
          <Link
            href="/"
            className="text-sm font-semibold px-5 py-2.5 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Back to home
          </Link>
        ) : (
          <Link
            href="/contact"
            className="text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-opacity hover:opacity-90"
            style={{ backgroundColor: BRAND }}
          >
            Request Early Access
          </Link>
        )}
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-white border-t border-gray-100 py-12">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <p className="text-xs text-gray-400">© 2026 Partegy, Inc.</p>
        <div className="flex flex-wrap gap-x-8 gap-y-2 text-sm text-gray-400">
          <Link href="/" className="hover:text-gray-600 transition-colors">Home</Link>
          <Link href="/platform" className="hover:text-gray-600 transition-colors">Platform</Link>
          <Link href="/partnership-governance" className="hover:text-gray-600 transition-colors">What is partnership governance?</Link>
          <Link href="/glossary" className="hover:text-gray-600 transition-colors">Glossary</Link>
          <Link href="/templates/partnership-scorecard" className="hover:text-gray-600 transition-colors">Scorecard template</Link>
          <Link href="/about" className="hover:text-gray-600 transition-colors">About</Link>
          <Link href="/contact" className="hover:text-gray-600 transition-colors">Contact</Link>
          <Link href="/privacy" className="hover:text-gray-600 transition-colors">Privacy</Link>
          <Link href="/terms" className="hover:text-gray-600 transition-colors">Terms</Link>
          <a href="https://www.linkedin.com/company/111967122" target="_blank" rel="noopener noreferrer" className="hover:text-gray-600 transition-colors">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}

export function LegalPage({
  title,
  updated,
  sections,
}: {
  title: string;
  updated: string;
  sections: { heading: string; body: React.ReactNode }[];
}) {
  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
      <SiteHeader />
      <main className="max-w-3xl mx-auto px-6 sm:px-8 py-16">
        <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: BRAND }}>
          Legal
        </p>
        <h1 className="text-4xl sm:text-5xl font-bold leading-[1.1] tracking-tight mb-4" style={{ color: INK }}>
          {title}
        </h1>
        <p className="text-sm text-gray-500 mb-12">Last updated: {updated}</p>
        <div className="space-y-10">
          {sections.map((s) => (
            <section key={s.heading}>
              <h2 className="text-2xl font-bold mb-3" style={{ color: INK }}>{s.heading}</h2>
              <p className="text-gray-600 leading-relaxed">{s.body}</p>
            </section>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
