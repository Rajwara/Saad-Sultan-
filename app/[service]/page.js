import Image from 'next/image';
import SubShell, { pageMetadata, breadcrumb } from '@/components/SubShell';
import { SITE, FULL_NAME, EMAIL, LOCATION, PROJECTS, QUOTES } from '@/lib/content';
import { SERVICE_PAGES } from '@/lib/services';
import { caseFor } from '@/lib/cases';

export const dynamicParams = false;
export const generateStaticParams = () => SERVICE_PAGES.map(s => ({ service: s.slug }));

const find = async params => { const { service } = await params; return SERVICE_PAGES.find(s => s.slug === service); };

export async function generateMetadata({ params }) {
  const s = await find(params);
  return pageMetadata(s, `/${s.slug}`);
}

export default async function ServicePage({ params }) {
  const s = await find(params);
  const url = `${SITE.url}/${s.slug}`;
  const projects = s.projects.map(n => PROJECTS.find(p => p.name === n));
  const quote = QUOTES.find(q => q.name === s.quote);
  const graph = [
    { '@type': 'Service', '@id': `${url}#service`, name: s.name, serviceType: s.name, description: s.description, url, areaServed: 'Worldwide', provider: { '@id': `${SITE.url}/#service` } },
    breadcrumb(s.name, url),
  ];

  return (
    <SubShell graph={graph}>
      <section className="sub-hero">
        <span className="tag">{s.name}</span>
        <h1>{s.h1[0]} <br />{s.h1[1]}</h1>
        <p className="sub-intro">{s.intro}</p>
        <p className="sub-loc">{LOCATION}</p>
        <div className="sub-btns"><a href="/#cta" className="btn" data-contact>Start a project</a><a href="#work" className="btn dark">See {s.platform} work</a></div>
      </section>

      <section className="sub-sec">
        <h2 className="h2">What I can do</h2>
        <div className="glass sub-offers">
          {s.offers.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}
        </div>
      </section>

      <section className="sub-sec" id="work">
        <h2 className="h2">{s.platform} projects</h2>
        <div className="sub-work">
          {projects.map(p => (
            <a {...(caseFor(p.name) ? { href: `/work/${caseFor(p.name).slug}` } : { href: p.live, target: '_blank', rel: 'noopener noreferrer' })} className="w-card" key={p.name}>
              <div className="media"><Image src={`/images/portfolio/${p.image}`} alt={`${p.name} — ${p.type} by ${FULL_NAME}`} fill sizes="(max-width:767px) 100vw, (max-width:1199px) 50vw, 34vw" /></div>
              <div className="w-bot">
                <div><h3>{p.name}</h3><p>{p.desc}</p></div>
                <span className="arrow"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" stroke="#121212" strokeWidth="2.6" fill="none" /></svg></span>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="sub-sec sub-split">
        <div><h2 className="h2">Background</h2><p>{s.background}</p></div>
        <div><h2 className="h2">How it works</h2><p>We start with a brief and a call, then agree the scope and timeline. You get regular previews while I build, then review rounds, launch and a short handover session. Most websites and stores go live in 2–6 weeks.</p></div>
      </section>

      {quote && (
        <section className="sub-sec">
          <figure className="glass sub-quote"><blockquote>{quote.text}</blockquote><figcaption><b>{quote.name}</b>, {quote.role}</figcaption></figure>
        </section>
      )}

      <section className="sub-sec">
        <h2 className="h2">Have a {s.platform} project in mind?</h2>
        <p className="sub-intro">Tell me what you need and I’ll get back to you with a clear quote.</p>
        <div className="sub-btns"><a href="/#cta" className="btn" data-contact>Let’s Talk</a><a href={`mailto:${EMAIL}`} className="btn dark">Email me</a></div>
      </section>
    </SubShell>
  );
}
