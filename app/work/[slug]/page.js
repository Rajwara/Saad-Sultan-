import Image from 'next/image';
import SubShell, { pageMetadata, breadcrumb } from '@/components/SubShell';
import { SITE, FULL_NAME, PROJECTS } from '@/lib/content';
import { SERVICE_PAGES } from '@/lib/services';
import { CASES } from '@/lib/cases';

export const dynamicParams = false;
export const generateStaticParams = () => CASES.map(c => ({ slug: c.slug }));

const find = async params => { const { slug } = await params; return CASES.find(c => c.slug === slug); };

export async function generateMetadata({ params }) {
  const c = await find(params);
  return pageMetadata(c, `/work/${c.slug}`);
}

export default async function CasePage({ params }) {
  const c = await find(params);
  const p = PROJECTS.find(x => x.name === c.project);
  const service = SERVICE_PAGES.find(s => s.slug === c.service);
  const url = `${SITE.url}/work/${c.slug}`;
  const graph = [
    { '@type': 'CreativeWork', '@id': `${url}#case-study`, name: c.h1, description: c.description, url, image: `${SITE.url}/images/portfolio/${p.image}`, author: { '@id': `${SITE.url}/#person` }, keywords: p.tags.join(', '), about: { '@type': 'WebSite', name: p.name, url: p.live } },
    breadcrumb(p.name, url),
  ];

  return (
    <SubShell graph={graph}>
      <section className="sub-hero case-hero">
        <div>
          <span className="tag">Case study · {p.type}</span>
          <h1>{c.h1}</h1>
          <p className="sub-intro">{p.desc}</p>
          <div className="sub-btns"><a href={p.live} className="btn" target="_blank" rel="noopener noreferrer">View live site ↗</a><a href="/#cta" className="btn dark" data-contact>Start a project</a></div>
        </div>
        <div className="media"><Image src={`/images/portfolio/${p.image}`} alt={`${p.name} — ${p.type} by ${FULL_NAME}`} fill preload sizes="(max-width:767px) 100vw, 38vw" /></div>
      </section>

      <section className="sub-sec sub-split">
        <div><h2 className="h2">The project</h2>{p.about.map(t => <p key={t}>{t}</p>)}</div>
        <div><h2 className="h2">Tech stack</h2><div className="pd-tags">{p.tags.map(t => <span key={t}>{t}</span>)}</div>
          <p>Related service: <a href={`/${service.slug}`} className="sub-link">{service.name}</a></p></div>
      </section>

      <section className="sub-sec">
        <h2 className="h2">What I did</h2>
        <div className="glass sub-offers">{c.work.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}</div>
      </section>

      {c.results.length > 0 && (
        <section className="sub-sec"><h2 className="h2">Results</h2><ul className="pd-list">{c.results.map(r => <li key={r}>{r}</li>)}</ul></section>
      )}

      <section className="sub-sec">
        <h2 className="h2">More case studies</h2>
        <div className="sub-btns">{CASES.filter(o => o !== c).map(o => <a href={`/work/${o.slug}`} className="btn dark" key={o.slug}>{o.project} →</a>)}</div>
      </section>
    </SubShell>
  );
}
