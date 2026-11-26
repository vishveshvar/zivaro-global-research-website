import React, { useEffect } from 'react';
import PageHeader from '../components/PageHeader';
import { useRouter } from '../utils/router';
import { ArrowRight, Stethoscope, Building2, CheckCircle2 } from 'lucide-react';

const SECTOR_PRACTICES = [
  {
    id: 'healthcare',
    num: 'Practice 01',
    icon: Stethoscope,
    title: 'Healthcare & Life Sciences',
    summary:
      'Specialized primary research across pharmaceuticals, providers, medical technology, payers, and public health authorities.',
    image: '/assets/img/who-healthcare-lab.webp',
    imageAlt: 'Healthcare & Life Sciences research specialists',
    bgClass: 'zivaro-grad-mist',
    items: [
      'Global Pharmaceutical Companies',
      'Regional Pharmaceutical Manufacturers',
      'Biotechnology Organizations',
      'Medical Device Manufacturers',
      'Healthcare Technology Providers',
      'Hospitals and Healthcare Networks',
      'Health Insurance Providers',
      'Government Health Authorities',
      'Public Health Institutions',
      'Healthcare Investors',
    ],
  },
  {
    id: 'b2b',
    num: 'Practice 02',
    icon: Building2,
    title: 'B2B Markets & Enterprise Intelligence',
    summary:
      'Decision-oriented B2B intelligence across 10 core commercial, industrial, technology, and institutional sectors.',
    image: '/assets/img/who-b2b-boardroom.webp',
    imageAlt: 'B2B enterprise strategy briefing',
    bgClass: 'bg-[#FFFFFF]',
    items: [
      'Technology & Software',
      'Financial Services',
      'Telecommunications',
      'Manufacturing',
      'Industrial Markets',
      'Logistics & Supply Chain',
      'Professional Services',
      'Government & Public Sector',
      'Education',
      'Energy & Infrastructure',
    ],
  },
];

export default function ExpertisePage() {
  const { navigate } = useRouter();

  useEffect(() => {
    document.title = 'Healthcare & B2B Sector Intelligence — Zivaro Global Research';
  }, []);

  return (
    <div className="page-expertise">
      <PageHeader
        eyebrow="SECTORS WE SERVE"
        title="Healthcare & B2B Sector Intelligence"
        lead="Dedicated intelligence across clinical pathways, enterprise procurement cycles, and regulatory environments."
        breadcrumb="Sectors"
      />

      {SECTOR_PRACTICES.map((practice) => {
        const IconComp = practice.icon;
        return (
          <section
            key={practice.id}
            id={practice.id}
            className={`section ${practice.bgClass} scroll-mt-28`}
          >
            <div className="wrap">
              <div className="rounded-3xl bg-[#FFFFFF] border border-[#DCE3EC] p-6 sm:p-10 shadow-[0_18px_45px_-20px_rgba(11,31,58,0.1)]">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  {/* Visual Column */}
                  <div className="lg:col-span-5">
                    <div className="relative aspect-[16/9] sm:aspect-auto sm:h-[340px] rounded-2xl overflow-hidden border border-[#DCE3EC] group">
                      <img
                        src={practice.image}
                        alt={practice.imageAlt}
                        width="800"
                        height="447"
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/75 via-[#0B1F3A]/15 to-transparent"
                      />
                      <div className="absolute bottom-5 left-5 right-5 flex items-center gap-2.5">
                        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0B1F3A]/85 border border-[#C8A24D]/50 text-[#F3D78B] text-xs font-bold uppercase tracking-wider">
                          <IconComp className="w-3.5 h-3.5" />
                          <span>{practice.num}</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Copy & Sector List Column */}
                  <div className="lg:col-span-7 space-y-5">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-widest text-[#8F6F28] block mb-2">
                        {practice.num} · 10 Core Verticals
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1F3A] tracking-tight mb-3">
                        {practice.title}
                      </h2>
                      <p className="text-sm sm:text-base text-[#475569] leading-relaxed max-w-2xl">
                        {practice.summary}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                      {practice.items.map((item) => (
                        <div
                          key={item}
                          className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#F6F8FB] border border-[#DCE3EC] text-xs sm:text-sm font-medium text-[#0B1F3A]"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#C8A24D] shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-3 border-t border-[#DCE3EC] flex flex-wrap items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => navigate('/contact')}
                        className="btn btn-primary btn-sm"
                      >
                        <span>Discuss Sector Research</span>
                        <span className="arr">
                          <ArrowRight className="w-4 h-4" />
                        </span>
                      </button>
                      <a
                        href="/services"
                        className="text-xs font-semibold uppercase tracking-wider text-[#8F6F28] hover:text-[#0B1F3A] transition-colors"
                      >
                        View Capabilities →
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* Pre-Footer CTA Band (Rich Executive Gold) */}
      <section className="section zivaro-grad-gold border-t border-[#C8A24D]/45">
        <div className="wrap">
          <div className="expertise-cta text-center flex flex-col items-center max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-2 font-head font-bold text-[0.74rem] uppercase tracking-[0.08em] text-[#0B1F3A] bg-white/80 border border-[#C8A24D]/50 px-3.5 py-1.5 rounded-full mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#8F6F28]" />
              Industry Practice Groups
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0B1F3A] tracking-tight mb-4">
              Partner With Dedicated Domain Specialists
            </h2>
            <p className="text-base sm:text-lg text-[#0B1F3A]/85 leading-relaxed mb-8 font-medium">
              Our sector-specific research teams bring operational fluency across Healthcare and B2B markets.
            </p>
            <button
              type="button"
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-[#0B1F3A] text-white hover:bg-[#163A6B] font-semibold text-sm sm:text-base transition-colors shadow-[0_14px_30px_-10px_rgba(11,31,58,0.4)]"
              onClick={() => navigate('/contact')}
            >
              <span>Start a Research Brief</span>
              <ArrowRight className="w-4 h-4 text-[#C8A24D]" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
