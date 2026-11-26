const BASE_URL = 'https://www.zivaroresearch.com';

export const ROUTE_META = {
  '/': {
    title: 'Zivaro Global Research — Healthcare & B2B Market Intelligence',
    description:
      'Evidence-based market intelligence, strategic research, and advanced analytics for Healthcare and B2B leaders across 19 GCC, Middle East, and APAC markets.',
  },
  '/about': {
    title: 'About Zivaro Global Research — India HQ & Dubai, UAE',
    description:
      'Learn about Zivaro Global Research, our India HQ and Dubai hub, our Healthcare and B2B mission, and ESOMAR & GDPR/CCPA research governance.',
  },
  '/services': {
    title: 'Research Capabilities — Healthcare, B2B & Analytics | Zivaro Global Research',
    description:
      'Explore Healthcare market intelligence, B2B research, CATI/CAWI/CAPI quantitative fieldwork, qualitative IDIs/KOL interviews, and executive analytics.',
  },
  '/industries': {
    title: 'Healthcare & B2B Sector Intelligence — Zivaro Global Research',
    description:
      'Dedicated primary intelligence across 10 Healthcare & Life Sciences verticals and 10 B2B enterprise industries across the GCC, Middle East, and APAC.',
  },
  '/work': {
    title: 'Selected Work & Regional Studies — GCC & APAC | Zivaro Global Research',
    description:
      'Explore Zivaro Global Research case focus studies across Saudi Arabia pharma launches, GCC healthcare market access, UAE B2B CX, and APAC multi-country intelligence.',
  },
  '/leadership': {
    title: 'Executive Leadership — Founder-Led Directorship | Zivaro Global Research',
    description:
      'Meet our founding directors across Bengaluru, India and Dubai, UAE delivering senior-led rigor on every market research engagement.',
  },
  '/process': {
    title: 'Research Process & Governance — ESOMAR Compliant | Zivaro Global Research',
    description:
      'Discover Zivaro’s 4-stage analytical workflow built on ESOMAR ethical standards, GDPR/CCPA privacy frameworks, and auditable fieldwork validation.',
  },
  '/join-our-panel': {
    title: 'Join Our Panel — Healthcare & B2B Research | Zivaro Global Research',
    description:
      'Join the Zivaro Expert & Insights Panel as a healthcare professional, B2B decision-maker, or patient advisor across 19 GCC, Middle East, and APAC markets.',
  },
  '/contact': {
    title: 'Start a Research Brief — Contact Zivaro Global Research',
    description:
      'Connect with Zivaro Global Research in India or Dubai to scope Healthcare or B2B market research across the GCC, Middle East, and APAC.',
  },
  '/enquire': {
    title: 'Project Enquiry — Zivaro Global Research',
    description:
      'Submit your project requirements or panel registration details to Zivaro Global Research.',
  },
};

function upsertMeta(selector, attrName, attrValue, content) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function applyRouteMeta(path) {
  if (typeof document === 'undefined') return;
  const meta = ROUTE_META[path] || ROUTE_META['/'];
  const canonicalUrl = path === '/' ? `${BASE_URL}/` : `${BASE_URL}${path}`;

  document.title = meta.title;
  upsertMeta('meta[name="description"]', 'name', 'description', meta.description);
  upsertMeta('meta[property="og:title"]', 'property', 'og:title', meta.title);
  upsertMeta('meta[property="og:description"]', 'property', 'og:description', meta.description);
  upsertMeta('meta[property="og:type"]', 'property', 'og:type', 'website');
  upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);

  let canonical = document.head.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', canonicalUrl);
}
