import React, { Suspense, lazy, useEffect, useRef } from 'react';
import { gsap, ScrollTrigger, isReducedMotion } from '../utils/gsap';

const StickyScroll = lazy(() =>
  import('./ui/sticky-scroll-reveal').then((mod) => ({ default: mod.StickyScroll }))
);

const SERVICES_DATA = [
  {
    category: 'Healthcare Research & Intelligence',
    title: 'Pharmaceutical Market Intelligence',
    description: 'Decode therapy evolution, prescribing behavior, brand positioning, and launch readiness across regional pharma markets.',
    points: [
      'Market dynamics & demand',
      'Brand performance',
      'Physician prescribing',
      'Treatment pathways',
      'Launch readiness',
      'Competitive landscape',
    ],
    image: '/assets/img/svc-pharma-intel.webp',
    alt: 'Pharmaceutical Market Intelligence — Sterile clinical vial development',
    background: '#FFFFFF',
    panelBg: '#F6F8FB',
    accent: '#C8A24D',
  },
  {
    category: 'Healthcare Research & Intelligence',
    title: 'Healthcare Professional Research',
    description: 'Engage GPs, specialists, surgeons, pharmacists, and clinical leaders on treatment decisions and adoption.',
    points: [
      'General Practitioners',
      'Specialists & Surgeons',
      'Nurses & Pharmacists',
      'Hospital Administrators',
      'Clinical Leaders',
    ],
    image: '/assets/img/svc-hcp-research.webp',
    alt: 'Healthcare Professional Research — Specialist physician reviewing clinical analytics',
    background: '#F6F8FB',
    panelBg: '#FFFFFF',
    accent: '#0B1F3A',
  },
  {
    category: 'Healthcare Research & Intelligence',
    title: 'Patient Insights & Experience Research',
    description: 'Map diagnostic journeys, treatment adherence, unmet medical needs, and quality-of-life outcomes to elevate care.',
    points: [
      'Disease awareness',
      'Diagnostic journeys',
      'Therapy adherence',
      'Unmet medical needs',
      'Quality-of-life outcomes',
      'Accessibility barriers',
    ],
    image: '/assets/img/svc-patient-insights.webp',
    alt: 'Patient Insights & Experience Research — Empathetic hospital consultation',
    background: '#F9F5EB',
    panelBg: '#FFFFFF',
    accent: '#C8A24D',
  },
  {
    category: 'Healthcare Research & Intelligence',
    title: 'Medical Device & Diagnostics Research',
    description: 'Evaluate clinical acceptance, procurement dynamics, usability, and adoption barriers for medical technologies.',
    points: [
      'Adoption barriers',
      'Clinical acceptance',
      'Procurement dynamics',
      'Product usability',
      'Competitive positioning',
    ],
    image: '/assets/img/svc-medtech-diagnostics.webp',
    alt: 'Medical Device & Diagnostics Research — Advanced clinical imaging suite',
    background: '#FFFFFF',
    panelBg: '#F6F8FB',
    accent: '#8F6F28',
  },
  {
    category: 'B2B Market Intelligence',
    title: 'Market Opportunity Assessment',
    description: 'Quantify market size, customer demand, regulatory barriers, and growth potential to guide capital allocation.',
    points: [
      'Market size & growth',
      'Competitive intensity',
      'Customer demand',
      'Industry trends',
      'Barriers to entry',
      'Regulatory factors',
    ],
    image: '/assets/img/svc-market-opportunity.webp',
    alt: 'Market Opportunity Assessment — Executive financial and market workspace',
    background: '#F6F8FB',
    panelBg: '#FFFFFF',
    accent: '#0B1F3A',
  },
  {
    category: 'B2B Market Intelligence',
    title: 'Market Entry & Expansion Strategy',
    description: 'Assess target segments, route-to-market models, and local dynamics for expansion across GCC and APAC.',
    points: [
      'Target segments',
      'Competitive environments',
      'Route-to-market models',
      'Partnership opportunities',
      'Market readiness',
    ],
    image: '/assets/img/svc-market-entry.webp',
    alt: 'Market Entry & Expansion Strategy — Commercial skyline across GCC and APAC',
    background: '#F9F5EB',
    panelBg: '#FFFFFF',
    accent: '#C8A24D',
  },
  {
    category: 'B2B Market Intelligence',
    title: 'Customer Experience & Satisfaction Research',
    description: 'Measure enterprise satisfaction, loyalty, advocacy, and customer effort to drive measurable retention gains.',
    points: [
      'Satisfaction & loyalty',
      'Advocacy drivers',
      'Service quality',
      'Customer effort',
      'Relationship strength',
    ],
    image: '/assets/img/svc-customer-experience.webp',
    alt: 'Customer Experience & Satisfaction Research — Executive client advisory workshop',
    background: '#FFFFFF',
    panelBg: '#F6F8FB',
    accent: '#0B1F3A',
  },
  {
    category: 'B2B Market Intelligence',
    title: 'Competitive Intelligence',
    description: 'Track competitor positioning, product strengths, and emerging disruptions to stay ahead in fast-moving markets.',
    points: [
      'Competitor strategies',
      'Market positioning',
      'Product strengths',
      'Customer perceptions',
      'Emerging threats',
      'Industry disruption',
    ],
    image: '/assets/img/svc-competitive-intel.webp',
    alt: 'Competitive Intelligence — Strategic intelligence briefing suite',
    background: '#F6F8FB',
    panelBg: '#FFFFFF',
    accent: '#C8A24D',
  },
];

function ServiceVisualPanel({ item }) {
  return (
    <div
      className="relative w-full h-full flex items-center justify-center p-2.5 sm:p-3 rounded-2xl overflow-hidden"
      style={{
        background: item.panelBg || '#FFFFFF',
      }}
    >
      <div className="relative w-full h-full aspect-[4/3] overflow-hidden rounded-xl shadow-sm group">
        <img
          src={item.image}
          alt={item.alt}
          width="800"
          height="597"
          onLoad={() => ScrollTrigger.refresh()}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          loading="lazy"
          decoding="async"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/45 via-[#0B1F3A]/10 to-transparent"
        />
      </div>
    </div>
  );
}

const content = SERVICES_DATA.map((item) => ({
  category: item.category,
  title: item.title,
  description: item.description,
  points: item.points,
  background: item.background,
  content: <ServiceVisualPanel item={item} />,
}));

export default function Services() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || isReducedMotion()) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      gsap.fromTo(
        '.svc-head-anim > *',
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.08,
          duration: 0.65,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: section,
            start: 'top 85%',
            once: true,
          },
        }
      );
      ScrollTrigger.refresh();
    });

    mm.add('(max-width: 1023px)', () => {
      gsap.fromTo(
        '.svc-head-anim > *',
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.06,
          duration: 0.55,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: section,
            start: 'top 88%',
            once: true,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section svc relative z-10 w-full overflow-x-clip scroll-mt-24 py-10 sm:py-16 lg:py-20 bg-[#FFFFFF]"
      id="services"
    >
      <div className="wrap w-full">
        {/* Section Header */}
        <div className="section-head svc-head-anim mb-6 sm:mb-10">
          <div>
            <span className="eyebrow">What We Do</span>
            <h2 className="t1">Our Research Capabilities</h2>
          </div>
          <div className="flex lg:justify-end">
            <a href="/services" className="btn btn-secondary btn-sm w-full sm:w-auto justify-center">
              <span>View All Services</span>
              <span className="arr" aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        {/* Lazy-loaded Interactive Capabilities Card / Sticky Scroll */}
        <div className="w-full min-h-0 lg:min-h-[460px]">
          <Suspense
            fallback={
              <div className="w-full h-[320px] lg:h-[460px] rounded-2xl sm:rounded-3xl bg-[#F6F8FB] border border-[#DCE3EC] animate-pulse" />
            }
          >
            <StickyScroll content={content} />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
