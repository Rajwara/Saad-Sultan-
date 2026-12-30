/* ======================= CASE STUDIES (edit freely) =======================
   One page per entry: https://www.saadsultan.info/work/<slug>
   project: name from PROJECTS in lib/content.js (image, live link, about text and tags come from there)
   service: slug from lib/services.js
   results: real, confirmed outcomes only, e.g. ['Load time cut from 5s to 2s'] — the section is hidden while empty */
export const CASES = [
  {
    slug: 'partake-foods', project: 'Partake Foods', service: 'shopify-development',
    title: 'Partake Foods Shopify Store: Case Study | Saad Sultan',
    description: 'How I turned a Figma design into a custom-coded Shopify store for Partake Foods, a gluten-free, vegan cookie brand free of the top 14 allergens.',
    h1: 'Partake Foods: a custom Shopify store from Figma',
    work: [
      ['Figma to Shopify conversion', 'I took the Figma design and rebuilt it as a working, responsive Shopify store.'],
      ['Custom Shopify theme coding', 'I wrote custom theme code so the store matches the design.'],
    ],
    results: [],
  },
  {
    slug: 'wowflow', project: 'Wowflow', service: 'wordpress-development',
    title: 'Wowflow Multilingual WordPress Site: Case Study | Saad Sultan',
    description: 'A multilingual WordPress website for Wowflow, a building-maintenance platform in the DACH region, built with Elementor, WPML and a HubSpot integration.',
    h1: 'Wowflow: a multilingual WordPress website',
    work: [
      ['Elementor build with custom code', 'I built the pages in Elementor so they stay easy to edit, with custom code where the design needed more.'],
      ['HubSpot integration', 'I connected the website to HubSpot through a third-party API.'],
      ['Multilingual setup', 'I set up WPML so the site can serve visitors in more than one language.'],
    ],
    results: [],
  },
  {
    slug: 'joa-capital', project: 'JOA Capital', service: 'webflow-development',
    title: 'JOA Capital Localized Webflow Site: Case Study | Saad Sultan',
    description: 'A localized Webflow website for JOA Capital, a private market investor in Saudi Arabia and MENA, built from Figma with CMS collections and animations.',
    h1: 'JOA Capital: a localized Webflow website',
    work: [
      ['Figma to Webflow', 'I built the website in Webflow directly from the Figma design.'],
      ['CMS collections', 'I structured the content into Webflow CMS collections, so it can be updated without touching the layout.'],
      ['Localization', 'I set up Webflow localization for the site’s different audiences.'],
      ['Animations', 'I added animations to bring the design to life.'],
    ],
    results: [],
  },
  {
    slug: 'pharmacrop', project: 'PharmaCrop', service: 'wordpress-development',
    title: 'PharmaCrop Headless WordPress & Next.js: Case Study | Saad Sultan',
    description: 'A headless WordPress and Next.js website for PharmaCrop, an Australian medicinal cannabis producer, with GSAP animations and a user login portal.',
    h1: 'PharmaCrop: headless WordPress with Next.js',
    work: [
      ['Headless WordPress CMS', 'WordPress runs the back end, and blog posts and products are pulled from it into the front end.'],
      ['Next.js front end', 'I built the public website in Next.js, using AI-assisted coding as part of my workflow.'],
      ['Login and registration portal', 'I built a portal where users register and log in, with forms handled by Web3Forms.'],
      ['Animations and popups', 'I added GSAP animations and popups across the site.'],
      ['Hosting', 'The portal runs on a GoDaddy server with Cloudflare.'],
    ],
    results: [],
  },
  {
    slug: 'color-kahar', project: 'Color Kahar', service: 'wordpress-development',
    title: 'Color Kahar Photo Printing Web App: Case Study | Saad Sultan',
    description: 'A custom-coded WordPress web app for Color Kahar, a photo printing service in Pakistan, with SEO, speed optimization and AI search optimization.',
    h1: 'Color Kahar: a photo-printing web app on WordPress',
    work: [
      ['Custom-coded WordPress build', 'I built the photo-printing app on WordPress with custom code.'],
      ['SEO and speed optimization', 'I worked on the site’s search setup and page speed.'],
      ['AI search optimization', 'I optimized the site to show up in AI search engines like ChatGPT and Claude.'],
    ],
    results: [],
  },
];
export const caseFor = project => CASES.find(c => c.project === project);
