import type { Metadata } from 'next';
import { site } from '../../site';

type PageInfo = { title?: string; description: string; path: string; indexable?: boolean };

// Title, description, canonical URL and robots for one public page.
export function pageMetadata({ title, description, path, indexable = true }: PageInfo): Metadata {
  const hidden = site.mode === 'private' || !indexable;
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    robots: hidden ? { index: false, follow: false } : undefined,
  };
}
