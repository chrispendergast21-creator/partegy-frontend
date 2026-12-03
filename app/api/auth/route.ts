import { NextRequest, NextResponse } from 'next/server';
import { AUTH_COOKIE_NAME, getSitePassword, hashPassword, safeEqual } from '../../../lib/auth';

export async function POST(request: NextRequest) {
  const { password } = await request.json();
  const sitePassword = getSitePassword();

  if (sitePassword && typeof password === 'string' && safeEqual(password, sitePassword)) {
    const response = NextResponse.json({ success: true });
    response.cookies.set(AUTH_COOKIE_NAME, await hashPassword(sitePassword), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 30, // 30 days
      path: '/',
    });
    return response;
  }

  return NextResponse.json({ error: 'Invalid password' }, { status: 401 });
}

export async function DELETE() {
  const response = NextResponse.json({ success: true });
  response.cookies.delete(AUTH_COOKIE_NAME);
  return response;
}
