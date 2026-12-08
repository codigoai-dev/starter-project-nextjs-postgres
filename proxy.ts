// Wiring that Next.js expects at the project root. Refuses changes sent to the API from another website.
// The sender must match this request's scheme, host and port, or the public SITE_URL (for HTTPS proxies).
import { NextResponse, type NextRequest } from 'next/server';
import { site } from './core/site';

export function proxy(request: NextRequest) {
  const origin = request.headers.get('origin');
  if (!origin || ['GET', 'HEAD', 'OPTIONS'].includes(request.method)) return;
  const from = URL.parse(origin)?.origin;
  const own = `${request.nextUrl.protocol}//${request.headers.get('host')}`;
  const trusted = [own, site.url].map(address => URL.parse(address)?.origin);
  if (!from || !trusted.includes(from)) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
}

export const config = { matcher: '/api/:path*' };
