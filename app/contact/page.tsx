'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Mail,
  Clock,
  Send,
  Shield,
  Zap,
  Globe
} from 'lucide-react';

const BRAND = '#0B3D91';
const INK = '#0B1F4B';

const inputClass =
  'w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#0B3D91] focus:border-transparent';
const labelClass = 'block text-sm font-medium text-gray-700 mb-2';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    company: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'sent' | 'error'>('idle');
  const [website, setWebsite] = useState(''); // hidden spam trap

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus('idle');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, website }),
      });
      if (!response.ok) throw new Error(`Request failed: ${response.status}`);

      setStatus('sent');
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        company: '',
        phone: '',
        subject: '',
        message: ''
      });
    } catch (err) {
      console.error('Contact form error:', err);
      setStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
      {/* NAVIGATION */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 py-4 flex items-center justify-between">
          <Link href="/" aria-label="Partegy home">
            <img src="/partegy-logo.png" alt="Partegy" className="h-10 w-auto" />
          </Link>
          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-gray-600">
            <Link href="/#platform" className="hover:text-gray-900 transition-colors">Platform</Link>
            <Link href="/#why-partegy" className="hover:text-gray-900 transition-colors">Why Partegy</Link>
            <Link href="/#intelligence" className="hover:text-gray-900 transition-colors">Partnership Intelligence</Link>
          </nav>
          <Link
            href="/"
            className="text-sm font-semibold px-5 py-2.5 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Back to home
          </Link>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 sm:px-8 py-16">
        <div className="max-w-3xl mb-14">
          <p className="text-xs font-semibold uppercase tracking-widest mb-5" style={{ color: BRAND }}>
            Contact
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold leading-[1.1] tracking-tight mb-6" style={{ color: INK }}>
            Contact Our Partnership Intelligence Team
          </h1>
          <p className="text-lg text-gray-500 leading-relaxed">
            Ready to transform your partnership portfolio? Get in touch with our experts to discuss how Partegy can provide governance-grade intelligence for your enterprise partnerships.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-12">
          {/* Contact Form */}
          <div className="rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
            <h2 className="text-2xl font-bold mb-6" style={{ color: INK }}>Send us a message</h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="firstName" className={labelClass}>First Name *</label>
                  <input
                    id="firstName"
                    type="text"
                    name="firstName"
                    autoComplete="given-name"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    required
                    className={inputClass}
                    placeholder="John"
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className={labelClass}>Last Name *</label>
                  <input
                    id="lastName"
                    type="text"
                    name="lastName"
                    autoComplete="family-name"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    required
                    className={inputClass}
                    placeholder="Smith"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className={labelClass}>Corporate Email *</label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className={inputClass}
                  placeholder="john.smith@company.com"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="company" className={labelClass}>Company *</label>
                  <input
                    id="company"
                    type="text"
                    name="company"
                    autoComplete="organization"
                    value={formData.company}
                    onChange={handleInputChange}
                    required
                    className={inputClass}
                    placeholder="Acme Corporation"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className={labelClass}>Phone Number</label>
                  <input
                    id="phone"
                    type="tel"
                    name="phone"
                    autoComplete="tel"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className={inputClass}
                    placeholder="+1 (555) 123-4567"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className={labelClass}>Subject *</label>
                <select
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                  className={inputClass}
                >
                  <option value="">Select a subject</option>
                  <option value="demo">Request Partnership Intelligence Demo</option>
                  <option value="audit">Partnership Health Audit Sample</option>
                  <option value="enterprise">Enterprise Implementation</option>
                  <option value="pricing">Pricing and Plans</option>
                  <option value="support">Technical Support</option>
                  <option value="partnership">Partnership Opportunities</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className={labelClass}>Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={6}
                  className={inputClass}
                  placeholder="Tell us about your partnership portfolio and how we can help..."
                />
              </div>

              {/* Spam trap: hidden from people, often filled in by bots */}
              <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              {status === 'sent' && (
                <div role="status" className="px-4 py-3 bg-green-50 border border-green-200 rounded-lg text-green-800 text-sm">
                  Thank you for your message! Our team will respond within 24 hours.
                </div>
              )}
              {status === 'error' && (
                <div role="alert" className="px-4 py-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                  Sorry, your message couldn&rsquo;t be sent. Please try again or email us at{' '}
                  <a href="mailto:contact@partegy.co" className="underline">contact@partegy.co</a>.
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-3.5 px-6 rounded-lg font-semibold text-white transition-opacity hover:opacity-90 flex items-center justify-center space-x-2 ${
                  isSubmitting ? 'opacity-75 cursor-not-allowed' : ''
                }`}
                style={{ backgroundColor: BRAND }}
              >
                <Send className="w-5 h-5" />
                <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-6">
            <div className="rounded-2xl border border-gray-200 p-6 sm:p-8">
              <h2 className="text-2xl font-bold mb-6" style={{ color: INK }}>Get in touch</h2>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 flex-shrink-0 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#EEF3FB' }}>
                    <Mail className="w-6 h-6" style={{ color: BRAND }} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">Email</h3>
                    <a href="mailto:contact@partegy.co" className="hover:underline" style={{ color: BRAND }}>contact@partegy.co</a>
                    <p className="text-gray-500 text-sm">We typically respond within 24 hours</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 flex-shrink-0 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#EEF3FB' }}>
                    <Clock className="w-6 h-6" style={{ color: BRAND }} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">Business Hours</h3>
                    <p className="text-gray-700">Monday - Friday: 9:00 AM - 6:00 PM EST</p>
                    <p className="text-gray-500 text-sm">Enterprise support available 24/7</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Enterprise Features */}
            <div className="rounded-2xl p-6 sm:p-8 text-white" style={{ backgroundColor: INK }}>
              <h3 className="text-xl font-bold mb-6">Enterprise-Grade Partnership Intelligence</h3>

              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Shield className="w-5 h-5 text-white/70" />
                  <span className="text-white/90">SOC 2 Compliant</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Zap className="w-5 h-5 text-white/70" />
                  <span className="text-white/90">15-Minute Setup</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Globe className="w-5 h-5 text-white/70" />
                  <span className="text-white/90">Enterprise SSO</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* FOOTER */}
      <footer className="bg-white border-t border-gray-100 py-12">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <p className="text-xs text-gray-400">© 2026 Partegy, Inc.</p>
          <div className="flex flex-wrap gap-x-8 gap-y-2 text-sm text-gray-400">
            <Link href="/" className="hover:text-gray-600 transition-colors">Home</Link>
            <Link href="/partnership-governance" className="hover:text-gray-600 transition-colors">What is partnership governance?</Link>
            <Link href="/privacy" className="hover:text-gray-600 transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-gray-600 transition-colors">Terms</Link>
            <a href="https://www.linkedin.com/company/111967122" target="_blank" rel="noopener noreferrer" className="hover:text-gray-600 transition-colors">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
