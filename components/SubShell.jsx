import Contact from '@/components/Contact';
import { SITE, FULL_NAME, WORD, LOCATION } from '@/lib/content';
import { SERVICE_PAGES } from '@/lib/services';

/* metadata shared by the service and case study pages */
export function pageMetadata({ title, description }, path) {
  const images = [{ url: SITE.ogImage, width: 1200, height: 630, alt: `${FULL_NAME} — Front-End Developer` }];
  return {
    title, description, keywords: null,
    alternates: { canonical: path },
    openGraph: { type: 'website', url: path, siteName: FULL_NAME, locale: 'en_US', title, description, images },
    twitter: { card: 'summary_large_image', title, description, images: [SITE.ogImage] },
  };
}

export const breadcrumb = (name, url) => ({
  '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
    { '@type': 'ListItem', position: 2, name, item: url },
  ],
});

/* header, footer and contact widget around every page except the homepage.
   Plain links on purpose: the homepage animations need a full page load. */
export default function SubShell({ graph, children }) {
  return (
    <div className="sub">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c') }} />
      {/* eslint-disable @next/next/no-html-link-for-pages */}
      <header className="sub-top">
        <a href="/" className="sub-logo wordfont" aria-label={`${FULL_NAME} — home`}>{WORD}</a>
        <nav aria-label="Main">
          <a href="/#projects">Projects</a><a href="/#services">Services</a><a href="/#faq">FAQ</a>
          <a href="/#cta" className="btn" data-contact>Get a quote</a>
        </nav>
      </header>
      <main>{children}</main>
      <footer className="sub-foot">
        <span>© {FULL_NAME}. {LOCATION}</span>
        <nav aria-label="Services">{SERVICE_PAGES.map(o => <a href={`/${o.slug}`} key={o.slug}>{o.name}</a>)}<a href="/">Home</a></nav>
      </footer>
      <Contact />
    </div>
  );
}
