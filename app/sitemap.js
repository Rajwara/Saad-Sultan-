import { SITE } from '@/lib/content';
import { SERVICE_PAGES } from '@/lib/services';
import { CASES } from '@/lib/cases';

export default function sitemap() {
  const lastModified = new Date();
  return [
    { url: `${SITE.url}/`, lastModified, changeFrequency: 'monthly', priority: 1 },
    ...SERVICE_PAGES.map(s => ({ url: `${SITE.url}/${s.slug}`, lastModified, changeFrequency: 'monthly', priority: 0.8 })),
    ...CASES.map(c => ({ url: `${SITE.url}/work/${c.slug}`, lastModified, changeFrequency: 'yearly', priority: 0.6 })),
  ];
}
