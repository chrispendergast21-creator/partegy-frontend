import { NextResponse } from 'next/server';
import { Resend } from 'resend';

// Sends contact-page messages to the team via Resend (same setup as /api/send-lead).
const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

const TO = 'chris@partegy.co';

const SUBJECTS: Record<string, string> = {
  demo: 'Request Partnership Intelligence Demo',
  audit: 'Partnership Health Audit Sample',
  enterprise: 'Enterprise Implementation',
  pricing: 'Pricing and Plans',
  support: 'Technical Support',
  partnership: 'Partnership Opportunities',
  other: 'Other',
};

function clean(value: unknown, max: number): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }

  // Hidden "website" field: real visitors leave it empty, simple bots fill it in.
  if (clean(body.website, 200)) {
    return NextResponse.json({ success: true });
  }

  const firstName = clean(body.firstName, 100);
  const lastName = clean(body.lastName, 100);
  const email = clean(body.email, 200);
  const company = clean(body.company, 200);
  const phone = clean(body.phone, 50);
  const subjectKey = clean(body.subject, 50);
  const message = clean(body.message, 5000);
  const subject = SUBJECTS[subjectKey] ?? 'Other';

  if (!firstName || !lastName || !company || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: 'Please fill in all required fields.' }, { status: 400 });
  }

  if (!resend) {
    console.error('Contact form: RESEND_API_KEY is not configured');
    return NextResponse.json({ error: 'Email service not configured' }, { status: 500 });
  }

  const rows: [string, string][] = [
    ['Subject', subject],
    ['Name', `${firstName} ${lastName}`],
    ['Email', email],
    ['Company', company],
    ['Phone', phone || '—'],
  ];

  try {
    const { error } = await resend.emails.send({
      from: 'Partegy Contact <onboarding@resend.dev>',
      to: TO,
      replyTo: email,
      subject: `Contact form: ${subject} — ${firstName} ${lastName} (${company})`,
      html: `
        <h2>New contact form message</h2>
        ${rows.map(([k, v]) => `<p><strong>${k}:</strong> ${escapeHtml(v)}</p>`).join('')}
        <p><strong>Message:</strong></p>
        <p style="white-space:pre-wrap">${escapeHtml(message)}</p>
      `,
    });
    if (error) throw error;
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Contact form email error:', error);
    return NextResponse.json({ error: 'Failed to send message' }, { status: 500 });
  }
}
