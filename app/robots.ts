import type { MetadataRoute } from 'next';
import { site } from '../core/site';

export default function robots(): MetadataRoute.Robots {
  if (site.mode === 'private') return { rules: { userAgent: '*', disallow: '/' } };
  return { rules: { userAgent: '*', allow: '/', disallow: ['/api/'] }, sitemap: new URL('/sitemap.xml', site.url).toString() };
}
