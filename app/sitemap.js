import { SITE } from '@/lib/content';
import { SERVICE_PAGES } from '@/lib/services';

export default function sitemap() {
  const lastModified = new Date();
  return [
    { url: `${SITE.url}/`, lastModified, changeFrequency: 'monthly', priority: 1 },
    ...SERVICE_PAGES.map(s => ({ url: `${SITE.url}/${s.slug}`, lastModified, changeFrequency: 'monthly', priority: 0.8 })),
  ];
}
