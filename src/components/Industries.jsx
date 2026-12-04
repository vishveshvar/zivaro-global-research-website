import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, Stethoscope, Building2 } from 'lucide-react';
import { gsap, isReducedMotion } from '../utils/gsap';

const PRACTICES = [
  {
    key: 'healthcare',
    num: 'Practice 01',
    tabLabel: 'Healthcare & Life Sciences',
    count: '10 Client Types',
    icon: Stethoscope,
    title: 'Healthcare & Life Sciences',
    description:
      'Partnering across the product, patient, and provider lifecycle—from physician engagement and market access to clinical outcomes.',
    image: '/assets/img/who-healthcare-lab.webp',
    imageAlt: 'Healthcare & Life Sciences research specialists in modern laboratory',
    imageCaption: 'Pharmaceutical, MedTech & Provider Intelligence',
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
    key: 'b2b',
    num: 'Practice 02',
    tabLabel: 'B2B Markets & Enterprise',
    count: '10 Sectors',
    icon: Building2,
    title: 'B2B Markets & Enterprise Intelligence',
    description:
      'Actionable B2B intelligence across 10 core sectors to evaluate market opportunities, customer experience, and enterprise growth.',
    image: '/assets/img/who-b2b-boardroom.webp',
    imageAlt: 'Executive B2B strategy boardroom overlooking Dubai skyline',
    imageCaption: 'Enterprise Decision-Makers & Institutional Advisory',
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

const MARQUEE_SECTORS = [
  ...PRACTICES[0].items,
  ...PRACTICES[1].items,
];

export default function Industries() {
  const [activeTab, setActiveTab] = useState('healthcare');
  const sectionRef = useRef(null);
  const marqueeRef = useRef(null);

  const currentPractice = PRACTICES.find((p) => p.key === activeTab) || PRACTICES[0];

  useEffect(() => {
    const reduce = isReducedMotion();
    const section = sectionRef.current;
    const marquee = marqueeRef.current;
    if (!section) return;
    let cleanupMarquee = null;

    const ctx = gsap.context(() => {
      if (!reduce) {
        gsap.fromTo(
          '.section-head > *',
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.08,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '.section-head',
              start: 'top 85%',
              once: true,
            },
          }
        );
      }

      if (marquee && !reduce) {
        const track = marquee.querySelector('.marquee-track');
        if (track) {
          const tween = gsap.fromTo(
            track,
            { xPercent: 0 },
            { xPercent: -50, duration: 46, ease: 'none', repeat: -1 }
          );

          const handleMouseEnter = () => gsap.to(tween, { timeScale: 0.25, duration: 0.5 });
          const handleMouseLeave = () => gsap.to(tween, { timeScale: 1, duration: 0.5 });

          marquee.addEventListener('mouseenter', handleMouseEnter);
          marquee.addEventListener('mouseleave', handleMouseLeave);

          let inView = true;
          const syncPlayback = () => {
            if (!inView || document.hidden) {
              tween.pause();
            } else {
              tween.play();
            }
          };

          const io = new IntersectionObserver(
            ([entry]) => {
              inView = Boolean(entry?.isIntersecting);
              syncPlayback();
            },
            { threshold: 0.01 }
          );
          io.observe(marquee);

          const onVisibility = () => syncPlayback();
          document.addEventListener('visibilitychange', onVisibility);
          syncPlayback();

          cleanupMarquee = () => {
            marquee.removeEventListener('mouseenter', handleMouseEnter);
            marquee.removeEventListener('mouseleave', handleMouseLeave);
            io.disconnect();
            document.removeEventListener('visibilitychange', onVisibility);
          };
        }
      }
    }, section);

    return () => {
      cleanupMarquee?.();
      ctx.revert();
    };
  }, []);

  return (
    <section
      className="section zivaro-grad-mist has-marquee relative z-10 w-full overflow-x-clip scroll-mt-24 pt-10 sm:pt-16 lg:pt-24 pb-0"
      id="expertise"
      ref={sectionRef}
    >
      <div className="wrap">
        {/* Section Header + Practice Toggle Tabs */}
        <div className="section-head">
          <div>
            <span className="eyebrow !bg-white/85 border border-[#C8A24D]/35">Who We Serve</span>
            <h2 className="t1">Healthcare &amp; B2B Sector Intelligence</h2>
          </div>
          <div className="flex flex-col sm:items-end gap-4">
            <p className="lead">
              Dedicated research practices tailored to clinical ecosystems and high-stakes B2B enterprise markets.
            </p>
            <div className="flex flex-wrap sm:inline-flex w-full sm:w-auto p-1 rounded-xl bg-white border border-[#DCE3EC] shadow-sm gap-1">
              {PRACTICES.map((pr) => {
                const IconComp = pr.icon;
                const isActive = activeTab === pr.key;
                return (
                  <button
                    key={pr.key}
                    type="button"
                    onClick={() => setActiveTab(pr.key)}
                    className={`px-3.5 sm:px-4 py-2 rounded-lg text-xs sm:text-[13px] font-semibold transition-colors duration-200 inline-flex items-center gap-2 ${
                      isActive
                        ? 'bg-[#0B1F3A] text-white shadow-sm'
                        : 'text-[#475569] hover:text-[#0B1F3A] hover:bg-[#F6F8FB]'
                    }`}
                  >
                    <IconComp className={`w-3.5 h-3.5 ${isActive ? 'text-[#C8A24D]' : 'text-[#8F6F28]'}`} />
                    <span>{pr.tabLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Clean Interactive Split Practice Showcase (Visual Card + Compact Chips) */}
        <div className="zivaro-hairline-card hover:-translate-y-1 rounded-3xl bg-white p-5 sm:p-8 shadow-[0_18px_45px_-20px_rgba(11,31,58,0.1)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            {/* Editorial Visual with Dark Blue Scrim & Hover Zoom */}
            <div className="lg:col-span-6">
              <div className="relative aspect-[16/9] lg:aspect-auto lg:h-[380px] rounded-xl overflow-hidden group border border-[#DCE3EC]">
                <img
                  src={currentPractice.image}
                  alt={currentPractice.imageAlt}
                  width="800"
                  height="447"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/75 via-[#0B1F3A]/20 to-transparent"
                />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                  <div>
                    <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-[#DFBE6F] mb-1">
                      {currentPractice.num} · {currentPractice.count}
                    </span>
                    <p className="text-white text-sm sm:text-base font-semibold">
                      {currentPractice.imageCaption}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Scannable Practice Copy & Compact Chips */}
            <div className="lg:col-span-6 flex flex-col justify-between space-y-5">
              <div>
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F9F5EB] border border-[#DCE3EC] text-[#8F6F28] text-[11px] font-bold uppercase tracking-widest mb-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C8A24D]" />
                  {currentPractice.num}
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-[#0B1F3A] tracking-tight mb-2.5">
                  {currentPractice.title}
                </h3>
                <p className="text-sm sm:text-base text-[#475569] leading-relaxed max-w-xl">
                  {currentPractice.description}
                </p>
              </div>

              {/* Compact Sector / Client Type Chips */}
              <div className="flex flex-wrap gap-2">
                {currentPractice.items.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#F6F8FB] border border-[#DCE3EC] text-xs sm:text-[13px] font-medium text-[#0B1F3A]"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C8A24D] shrink-0" />
                    <span>{item}</span>
                  </span>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[#DCE3EC]">
                <a
                  href="/industries"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1F3A] hover:text-[#8F6F28] transition-colors"
                >
                  <span>View Full Practice</span>
                  <ArrowRight className="w-4 h-4 text-[#C8A24D]" />
                </a>
                <a
                  href="/contact"
                  className="text-xs font-semibold uppercase tracking-wider text-[#8F6F28] hover:text-[#0B1F3A] transition-colors"
                >
                  Request Sector Credentials →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bounded Horizontal Marquee Ticker */}
      <div ref={marqueeRef} className="marquee w-full overflow-hidden py-4 relative z-10">
        <div className="marquee-track">
          {MARQUEE_SECTORS.map((sector, sIdx) => (
            <span key={sIdx}>{sector}</span>
          ))}
          {MARQUEE_SECTORS.map((sector, sIdx) => (
            <span key={`dup-${sIdx}`} aria-hidden="true">{sector}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
