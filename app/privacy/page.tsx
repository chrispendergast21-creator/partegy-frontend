import Link from 'next/link';
import { LegalPage } from '../../components/SiteChrome';

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="March 2026"
      sections={[
        {
          heading: 'Information We Collect',
          body: 'We collect information you provide directly to us, such as when you request a demo, contact us, or use our services. This may include your name, email address, phone number, company information, and any other information you choose to provide.',
        },
        {
          heading: 'How We Use Your Information',
          body: 'We use the information we collect to provide, maintain, and improve our services, respond to your requests, send you technical notices and support messages, and communicate with you about products, services, and promotional offers.',
        },
        {
          heading: 'Information Sharing',
          body: 'We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as described in this policy. We may share your information with trusted service providers who assist us in operating our platform.',
        },
        {
          heading: 'Data Security',
          body: 'We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. Our platform is SOC 2 compliant and follows industry-standard security practices.',
        },
        {
          heading: 'Contact Us',
          body: (
            <>
              If you have any questions about this Privacy Policy, please contact us at{' '}
              <a href="mailto:privacy@partegy.co" className="underline">privacy@partegy.co</a> or through our{' '}
              <Link href="/contact" className="underline">contact page</Link>.
            </>
          ),
        },
      ]}
    />
  );
}
