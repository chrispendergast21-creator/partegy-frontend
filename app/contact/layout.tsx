import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us | Book a Partnership Governance Demo',
  description:
    'Talk to the Partegy team about partnership health scoring, joint business plan tracking, and a partnership health audit for your portfolio.',
  alternates: { canonical: '/contact' },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
