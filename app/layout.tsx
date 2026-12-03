import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { SITE_URL, SITE_NAME, SITE_DESCRIPTION } from '../lib/site'

const inter = Inter({ subsets: ['latin'] })

const OG_TITLE = 'Partegy | Partnership Governance & Intelligence Platform'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Partegy | Partnership Governance Platform',
    template: '%s | Partegy',
  },
  description: 'Govern strategic partnerships using proprietary health scoring, behavioral intelligence, and executive-level ecosystem visibility.',
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    title: OG_TITLE,
    description: SITE_DESCRIPTION,
    images: [{ url: '/portfolio-view.png', width: 2560, height: 1800, alt: 'Partegy executive portfolio dashboard' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: OG_TITLE,
    description: SITE_DESCRIPTION,
    images: ['/portfolio-view.png'],
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <script async src="https://plausible.io/js/pa-rpM4rrRPF5JTlXp9OrlJf.js"></script>
        <script dangerouslySetInnerHTML={{ __html: `
          window.plausible=window.plausible||function(){(plausible.q=plausible.q||[]).push(arguments)},plausible.init=plausible.init||function(i){plausible.o=i||{}};
          plausible.init()
        `}} />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  )
}
