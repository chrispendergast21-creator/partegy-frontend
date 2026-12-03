import Link from 'next/link';
import { LegalPage } from '../../components/SiteChrome';

export default function TermsOfServicePage() {
  return (
    <LegalPage
      title="Terms of Service"
      updated="March 2026"
      sections={[
        {
          heading: 'Acceptance of Terms',
          body: "By accessing and using Partegy's partnership intelligence platform, you accept and agree to be bound by the terms and provision of this agreement.",
        },
        {
          heading: 'Service Description',
          body: 'Partegy provides enterprise partnership management and intelligence software designed to help organizations manage strategic partnerships as organizational assets.',
        },
        {
          heading: 'User Responsibilities',
          body: 'You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You agree to use our service in compliance with all applicable laws and regulations.',
        },
        {
          heading: 'Intellectual Property',
          body: 'The Partegy platform and all related technology are protected by intellectual property rights. Our partnership intelligence technology is protected by pending patents.',
        },
        {
          heading: 'Limitation of Liability',
          body: 'Partegy shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of the service.',
        },
        {
          heading: 'Contact Information',
          body: (
            <>
              For questions about these Terms of Service, please contact us at{' '}
              <a href="mailto:legal@partegy.co" className="underline">legal@partegy.co</a> or through our{' '}
              <Link href="/contact" className="underline">contact page</Link>.
            </>
          ),
        },
      ]}
    />
  );
}
