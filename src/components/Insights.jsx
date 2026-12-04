import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { gsap, Draggable, isReducedMotion } from '../utils/gsap';
import { handleCardMouseEnter, handleCardMouseMove, handleCardMouseLeave } from '../utils/cardHover';
import GlobeReach from './GlobeReach';

export default function Insights() {
  const [selectedInsight, setSelectedInsight] = useState(null);
  const sectionRef = useRef(null);
  const wrapRef = useRef(null);
  const trackRef = useRef(null);

  const cases = [
    {
      id: 1,
      k: 'Healthcare Research',
      title: 'Pharmaceutical Launch Readiness — Saudi Arabia',
      summary: 'Evaluating physician prescribing behavior, therapy evolution, and launch readiness across Saudi healthcare centers.',
      image: '/assets/img/spot-riyadh-pharma.webp',
      imgW: 800,
      imgH: 447,
      num1: 'KSA',
      lbl1: 'Demand & launch readiness',
      num2: 'HCPs',
      lbl2: 'Specialists & clinical leaders',
      date: 'Regional Case Focus',
      readTime: '6 min read',
      fullContent: `Supporting a pharmaceutical launch in Saudi Arabia requires deep visibility into market dynamics, future demand, physician prescribing behavior, and patient treatment pathways.

Our Pharmaceutical Market Intelligence and Healthcare Professional Research framework evaluates:
1. Brand Performance & Positioning: Understanding competitive landscape developments and clinical perception across hospitals and specialty clinics.
2. Prescribing & Adoption Drivers: Engaging General Practitioners, Specialists, Surgeons, Pharmacists, and Clinical Leaders through targeted IDIs, KOL interviews, and CATI/CAWI programs.
3. Launch Readiness Analytics: Combining market sizing, forecasting, and driver analysis to guide commercial deployment and medical education priorities.`,
    },
    {
      id: 2,
      k: 'GCC Healthcare Strategy',
      title: 'Healthcare Market Access — Gulf Region (GCC)',
      summary: 'Mapping reimbursement, regulatory expectations, and hospital procurement across six Gulf markets.',
      image: '/assets/img/spot-gcc-hospital.webp',
      imgW: 800,
      imgH: 447,
      num1: '6 GCC',
      lbl1: 'UAE, KSA, Qatar, Kuwait, Bahrain, Oman',
      num2: '360°',
      lbl2: 'Payer & provider alignment',
      date: 'GCC Market Access',
      readTime: '7 min read',
      fullContent: `Evaluating healthcare market access across the Gulf region demands an integrated view of patients, physicians, hospitals, health insurance providers, and government health authorities.

Key dimensions of our GCC Healthcare Market Access studies:
1. Procurement & Adoption Barriers: Assessing clinical acceptance, hospital formulary criteria, and medical device or therapy procurement dynamics.
2. Payer & Regulatory Mapping: Understanding evolving healthcare delivery systems, regulatory expectations, and value-based clinical outcomes.
3. Patient & Stakeholder Journeys: Identifying unmet medical needs, diagnostic journeys, therapy adherence drivers, and healthcare accessibility challenges.`,
    },
    {
      id: 3,
      k: 'B2B Market Intelligence',
      title: 'B2B Customer Experience Assessment — UAE',
      summary: 'Measuring enterprise loyalty, service quality, customer effort, and relationship drivers across UAE accounts.',
      image: '/assets/img/spot-dubai-difc.webp',
      imgW: 800,
      imgH: 447,
      num1: 'UAE',
      lbl1: 'Dubai & Emirates hubs',
      num2: 'CX/NPS',
      lbl2: 'Loyalty & driver analytics',
      date: 'B2B Advisory Study',
      readTime: '5 min read',
      fullContent: `Exceptional customer experiences are often the strongest source of competitive differentiation in B2B markets across the UAE. Our B2B Customer Experience & Satisfaction programs translate enterprise feedback into measurable business improvements.

Our methodology combines executive interviews (IDIs) with structured quantitative tracking to measure:
1. Relationship Strength & Advocacy: Identifying the key drivers influencing satisfaction, loyalty, and multi-year account retention.
2. Service Quality & Customer Effort: Pinpointing friction across onboarding, account management, logistics, and technical support touchpoints.
3. Actionable Executive Dashboards: Delivering driver analysis and intuitive visualizations for leadership prioritization.`,
    },
    {
      id: 4,
      k: 'APAC Multi-Country',
      title: 'Multi-Country Market Intelligence — APAC Markets',
      summary: 'Centralized market opportunity, route-to-market, and competitive intelligence across 11 APAC economies.',
      image: '/assets/img/spot-apac-corridor.webp',
      imgW: 512,
      imgH: 287,
      num1: '11',
      lbl1: 'APAC markets covered',
      num2: '1 Hub',
      lbl2: 'Centralized project governance',
      date: 'APAC Intelligence',
      readTime: '8 min read',
      fullContent: `Conducting multi-country research across APAC markets requires centralized project governance paired with deep local cultural and commercial understanding.

Our Multi-Country Research Programs across 11 Asia-Pacific markets support:
1. Market Opportunity & Entry Strategy: Evaluating market size, growth potential, route-to-market models, partnership opportunities, and barriers to entry.
2. Harmonized Multi-Modal Fieldwork: Seamless execution across CATI, CAWI, CAPI, Mobile Research, IDIs, and Online Communities.
3. Comparative Analytics: Delivering Market Sizing & Forecasting, Conjoint Analysis, and Executive Dashboards across diverse regional cohorts.`,
    },
  ];

  const whyChoosePillars = [
    {
      title: 'Healthcare-Led Expertise',
      description: 'Deep fluency across pharma, providers, medtech, biotech, and life sciences.',
    },
    {
      title: 'B2B Intelligence Excellence',
      description: 'Commercial research guiding investment and growth across 10 enterprise sectors.',
    },
    {
      title: 'Regional Market Leadership',
      description: 'Local execution across 19 GCC, Middle East, and APAC markets.',
    },
    {
      title: 'Research Rigor',
      description: 'ESOMAR-compliant CATI, CAWI, CAPI, and qualitative methodologies.',
    },
    {
      title: 'Advanced Analytics',
      description: 'Market sizing, conjoint modeling, driver analysis, and executive BI dashboards.',
    },
    {
      title: 'Strategic Partnership Approach',
      description: 'Senior directors embedded on every study from scoping to readout.',
    },
  ];

  useEffect(() => {
    const section = sectionRef.current;
    const carWrap = wrapRef.current;
    const car = trackRef.current;
    if (!section || !car || !carWrap) return;

    const reduce = isReducedMotion();
    let dragInstance = null;

    const ctx = gsap.context(() => {
      if (!reduce) {
        gsap.fromTo(
          '.section-head > *',
          { opacity: 0, y: 22 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.1,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '.section-head',
              start: 'top 85%',
              once: true,
            },
          }
        );

        gsap.fromTo(
          '.case',
          { opacity: 0, y: 32 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.1,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: carWrap,
              start: 'top 85%',
              once: true,
            },
          }
        );
      }

      const cards = Array.from(car.querySelectorAll('.case'));
      const step = () => (cards.length > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : 400);
      const bounds = () => ({
        minX: Math.min(0, carWrap.clientWidth - car.scrollWidth),
        maxX: 0,
      });

      if (Draggable) {
        dragInstance = Draggable.create(car, {
          type: 'x',
          bounds: bounds(),
          edgeResistance: 0.75,
          snap: {
            x: (v) => {
              const s = step();
              return Math.round(v / s) * s;
            },
          },
          cursor: 'grab',
          activeCursor: 'grabbing',
        })[0];
      }

      const go = (dir) => {
        if (!dragInstance) return;
        const b = bounds();
        const x = gsap.getProperty(car, 'x');
        const target = Math.max(b.minX, Math.min(b.maxX, Math.round((x + dir * -step()) / step()) * step()));
        gsap.to(car, {
          x: target,
          duration: 0.7,
          ease: 'power3.out',
          onUpdate: () => dragInstance.update(),
        });
      };

      const prevBtn = carWrap.parentElement.querySelector('.car-prev');
      const nextBtn = carWrap.parentElement.querySelector('.car-next');

      const handlePrev = () => go(-1);
      const handleNext = () => go(1);

      if (prevBtn) {
        prevBtn.addEventListener('click', handlePrev);
      }
      if (nextBtn) {
        nextBtn.addEventListener('click', handleNext);
      }

      const handleResize = () => {
        if (dragInstance) dragInstance.applyBounds(bounds());
      };
      window.addEventListener('resize', handleResize);

      return () => {
        if (prevBtn) prevBtn.removeEventListener('click', handlePrev);
        if (nextBtn) nextBtn.removeEventListener('click', handleNext);
        window.removeEventListener('resize', handleResize);
        if (dragInstance) dragInstance.kill();
      };
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <section className="section work zivaro-grad-mist relative z-10 w-full overflow-x-clip scroll-mt-24" id="work" ref={sectionRef}>
        <div className="wrap">
          {/* Section Header with Navigation Controls */}
          <div className="section-head">
            <div>
              <span className="eyebrow !bg-white/85 border border-[#C8A24D]/35">Regional Perspectives</span>
              <h2 className="t1">Studies Across GCC &amp; APAC</h2>
            </div>

            <div className="car-nav">
              <button className="car-prev bg-white/85" type="button" aria-label="Previous study">
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button className="car-next bg-white/85" type="button" aria-label="Next study">
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Draggable Carousel Track */}
        <div ref={wrapRef} className="carousel" data-cursor="Drag">
          <div ref={trackRef} className="car-track">
            {cases.map((item) => (
              <article
                key={item.id}
                className="case card-glow group"
                onMouseEnter={handleCardMouseEnter}
                onMouseMove={handleCardMouseMove}
                onMouseLeave={handleCardMouseLeave}
                onClick={() => setSelectedInsight(item)}
              >
                <div className="img relative aspect-[4/3] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    width={item.imgW}
                    height={item.imgH}
                    loading="lazy"
                    decoding="async"
                    draggable="false"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/65 via-[#0B1F3A]/15 to-transparent"
                  />
                </div>
                <div className="body">
                  <p className="k">{item.k}</p>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                  <div className="nums">
                    <div>
                      <span className="n">{item.num1}</span>
                      <span className="l">{item.lbl1}</span>
                    </div>
                    <div>
                      <span className="n">{item.num2}</span>
                      <span className="l">{item.lbl2}</span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Interactive 3D Globe Geographic Reach seated on Mist Band */}
        <div className="wrap mt-16">
          <GlobeReach />
        </div>
      </section>

      {/* Why Leading Organizations Choose Zivaro (6 Soft-Mist Cards on Crisp White Section) */}
      <section className="section bg-[#FFFFFF]">
        <div className="wrap">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="eyebrow">Why Leading Organizations Choose Zivaro</span>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#0B1F3A] tracking-tight">
                Built for Healthcare &amp; B2B Decision Impact
              </h3>
            </div>
            <a
              href="/about"
              className="text-sm font-semibold text-[#0B1F3A] hover:text-[#8F6F28] transition-colors inline-flex items-center gap-1.5"
            >
              <span>About Zivaro</span>
              <ArrowRight className="w-4 h-4 text-[#C8A24D]" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {whyChoosePillars.map((pillar, idx) => (
              <div
                key={pillar.title}
                className="rounded-2xl bg-gradient-to-br from-[#F8FAFD] to-[#F9F4E8] border border-[#DCE3EC] hover:border-[#C8A24D] hover:-translate-y-1 transition-[transform,border-color,box-shadow] duration-300 p-6 shadow-[0_10px_28px_-14px_rgba(11,31,58,0.08)]"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono font-bold text-[#8F6F28]">
                    0{idx + 1}
                  </span>
                  <span className="w-2 h-2 rounded-full bg-[#C8A24D]" />
                </div>
                <h4 className="text-lg font-bold text-[#0B1F3A] mb-1.5">
                  {pillar.title}
                </h4>
                <p className="text-sm text-[#475569] leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Full Editorial Reader Modal */}
        {selectedInsight && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#08162B]/85 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
          >
            <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#DCE3EC] p-6 sm:p-10 relative animate-fadeIn">
              <button
                onClick={() => setSelectedInsight(null)}
                className="absolute top-6 right-6 p-2 rounded-full bg-[#F6F8FB] hover:bg-[#DCE3EC] text-[#0B1F3A] transition-colors focus:outline-none"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#F9F5EB] text-[#8F6F28] mb-4">
                {selectedInsight.k}
              </span>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F3A] tracking-tight mb-4 leading-tight">
                {selectedInsight.title}
              </h3>

              <div className="flex items-center space-x-4 text-xs text-[#475569] pb-6 mb-6 border-b border-[#DCE3EC] font-medium">
                <span>{selectedInsight.date}</span>
                <span>•</span>
                <span>{selectedInsight.readTime}</span>
                <span>•</span>
                <span className="text-[#8F6F28] font-semibold">Zivaro Intelligence Briefing</span>
              </div>

              <div className="rounded-2xl overflow-hidden mb-6 h-64 aspect-[16/9] bg-[#F6F8FB]">
                <img
                  src={selectedInsight.image}
                  alt={selectedInsight.title}
                  width={selectedInsight.imgW}
                  height={selectedInsight.imgH}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="text-sm sm:text-base text-[#0B1F3A]/90 leading-relaxed space-y-4 font-normal whitespace-pre-line">
                {selectedInsight.fullContent}
              </div>

              <div className="mt-8 pt-6 border-t border-[#DCE3EC] flex items-center justify-between">
                <span className="text-xs text-[#475569]">
                  Published by Zivaro Global Research Pvt Ltd
                </span>
                <button
                  onClick={() => setSelectedInsight(null)}
                  className="px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#0B1F3A] text-white hover:bg-[#C8A24D] hover:text-[#0B1F3A] transition-colors"
                >
                  Close Briefing
                </button>
              </div>
            </div>
          </div>
        )}
      </section>
    </>
  );
}
