import { NextRequest, NextResponse } from 'next/server';

function safeEqual(a: string, b: string) {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  let diff = x.length ^ y.length;
  const n = Math.max(x.length, y.length);
  for (let i = 0; i < n; i++) diff |= (x[i] || 0) ^ (y[i] || 0);
  return diff === 0;
}

export function proxy(request: NextRequest) {
  const username = process.env.ADMIN_USERNAME;
  const password = process.env.ADMIN_PASSWORD;
  if (!username || !password) return new NextResponse('Admin access is not configured.', { status: 503 });
  const header = request.headers.get('authorization') || '';
  const token = header.startsWith('Basic ') ? header.slice(6) : '';
  let supplied = '';
  try {
    supplied = Buffer.from(token, 'base64').toString('utf8');
  } catch {}
  if (!safeEqual(supplied, username + ':' + password)) {
    return new NextResponse('Authentication required', {
      status: 401,
      headers: { 'WWW-Authenticate': 'Basic realm="GTTTC Admin", charset="UTF-8"' },
    });
  }
  return NextResponse.next();
}

export const config = { matcher: ['/admin/:path*', '/api/admin/:path*'] };
