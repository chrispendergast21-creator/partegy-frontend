// Shared helpers for the site password gate (used by middleware.ts and app/api/auth).
//
// The password comes from the SITE_PASSWORD environment variable (set it in Vercel →
// Project → Settings → Environment Variables). If it is not set, every login fails and
// gated pages stay locked.
//
// The cookie holds a SHA-256 hash of the password, never the password itself.

export const AUTH_COOKIE_NAME = 'partegy_auth';

export function getSitePassword(): string | undefined {
  const value = process.env.SITE_PASSWORD;
  return value && value.length > 0 ? value : undefined;
}

export async function hashPassword(password: string): Promise<string> {
  const data = new TextEncoder().encode(`partegy-site-gate:${password}`);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

// Constant-time string comparison to avoid leaking how many characters matched.
export function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
