import type { MetadataRoute } from 'next';
import { site } from '../core/site';
import { pages } from '../generated/features';

// Add URLs the manifests can't list, such as one per article of a [slug] page.
const extra: string[] = [];

// Every core and feature page marked `indexable: true` (public pages by default), and `extra`. Empty in private mode.
export default function sitemap(): MetadataRoute.Sitemap {
  if (site.mode === 'private') return [];
  const listed = pages.filter(p => p.indexable && !p.path.includes('[')).map(p => p.path);
  return [...listed, ...extra].map(path => ({ url: new URL(path, site.url).toString() }));
}
