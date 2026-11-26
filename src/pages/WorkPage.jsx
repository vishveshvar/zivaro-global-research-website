import React, { useState, useEffect, useRef } from 'react';
import PageHeader from '../components/PageHeader';
import { useRouter } from '../utils/router';
import { gsap, ScrollTrigger, isReducedMotion } from '../utils/gsap';
import { ArrowRight, X, Clock, Calendar, CheckCircle2, FileText, ChevronRight } from 'lucide-react';
import { handleCardMouseEnter, handleCardMouseMove, handleCardMouseLeave } from '../utils/cardHover';

export default function WorkPage() {
  const { navigate } = useRouter();
  const [selectedCase, setSelectedCase] = useState(null);
  const pageRef = useRef(null);
  const modalRef = useRef(null);

  useEffect(() => {
    document.title = 'Selected Work & Strategic Insights — Zivaro Global Research';

    if (isReducedMotion()) return;

    const ctx = gsap.context(() => {
      // Staggered reveal for case study cards
      const cards = gsap.utils.toArray('.work-card');
      gsap.fromTo(
        cards,
        { opacity: 0, y: 32 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.work-grid',
            start: 'top 85%',
            once: true,
          },
        }
      );

      // CTA Banner reveal
      gsap.fromTo(
        '.work-cta-banner',
        { opacity: 0, y: 30, scale: 0.98 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.work-cta-banner',
            start: 'top 85%',
            once: true,
          },
        }
      );
    }, pageRef);

    return () => ctx.revert();
  }, []);

  // Modal entrance animation
  useEffect(() => {
    if (!selectedCase || !modalRef.current || isReducedMotion()) return;
    const modalBox = modalRef.current.querySelector('.work-modal-box');
    gsap.fromTo(
      modalRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.25, ease: 'power2.out' }
    );
    if (modalBox) {
      gsap.fromTo(
        modalBox,
        { opacity: 0, y: 24, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.35, ease: 'back.out(1.4)' }
      );
    }
  }, [selectedCase]);

  const cases = [
    {
      id: 1,
      k: 'Healthcare Research & Intelligence',
      title: 'Pharmaceutical Launch Readiness — Saudi Arabia',
      summary: 'Evaluating physician prescribing behavior, therapy area evolution, patient treatment pathways, and competitive landscape developments to guide product launch readiness in Saudi Arabia.',
      image: '/assets/img/insight-digital-health.webp',
      imgW: 736,
      imgH: 736,
      num1: 'KSA',
      lbl1: 'Launch readiness & demand mapping',
      num2: 'HCPs',
      lbl2: 'Specialists, GPs & clinical leaders',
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
      summary: 'Assessing reimbursement dynamics, regulatory considerations, procurement pathways, and stakeholder alignment across Gulf Cooperation Council healthcare authorities and hospital networks.',
      image: '/assets/img/Education-E-Learning.webp',
      imgW: 734,
      imgH: 1100,
      num1: '6 GCC',
      lbl1: 'UAE, KSA, Qatar, Kuwait, Bahrain, Oman',
      num2: '360°',
      lbl2: 'Payer, provider & regulator alignment',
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
      summary: 'Measuring enterprise satisfaction, loyalty, advocacy, service quality, customer effort, and relationship strength across high-value B2B sectors in the United Arab Emirates.',
      image: '/assets/img/Energy-Utilities.webp',
      imgW: 735,
      imgH: 487,
      num1: 'UAE',
      lbl1: 'Dubai & Emirates enterprise hubs',
      num2: 'CX/NPS',
      lbl2: 'Loyalty, effort & driver analytics',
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
      k: 'Cross-Border APAC Research',
      title: 'Multi-Country Market Intelligence — APAC Markets',
      summary: 'Executing coordinated multi-country quantitative and qualitative research programs across India, Singapore, Southeast Asia, Australia, New Zealand, South Korea, and Japan.',
      image: '/assets/img/insight-supply-chain.webp',
      imgW: 736,
      imgH: 490,
      num1: '11',
      lbl1: 'APAC markets covered seamlessly',
      num2: '1 Hub',
      lbl2: 'Centralized project management',
      date: 'APAC Intelligence',
      readTime: '8 min read',
      fullContent: `Conducting multi-country research across APAC markets requires centralized project governance paired with deep local cultural and commercial understanding.

Our Multi-Country Research Programs across 11 Asia-Pacific markets support:
1. Market Opportunity & Entry Strategy: Evaluating market size, growth potential, route-to-market models, partnership opportunities, and barriers to entry.
2. Harmonized Multi-Modal Fieldwork: Seamless execution across CATI, CAWI, CAPI, Mobile Research, IDIs, and Online Communities.
3. Comparative Analytics: Delivering Market Sizing & Forecasting, Conjoint Analysis, and Executive Dashboards across diverse regional cohorts.`,
    },
  ];

  return (
    <div ref={pageRef} className="page-work">
      <PageHeader
        eyebrow="Case Studies &amp; Research Briefings"
        title="Selected Work &amp; Strategic Insights"
        lead="Explore our proprietary market briefings, empirical sector studies, and actionable case summaries developed for enterprise decision-makers."
        breadcrumb="Work"
      />

      {/* Case Studies Grid on Mist */}
      <section className="section zivaro-grad-mist">
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="eyebrow !bg-white/85 border border-[#C8A24D]/35">Empirical Perspectives</span>
              <h2 className="t1">Evidence-Based Research Across High-Impact Domains</h2>
            </div>
            <p className="lead">
              Each research briefing represents synthesized primary data, econometric modeling, and executive-level strategic implications.
            </p>
          </div>

          <div 
            className="work-grid"
            style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', 
              gap: '32px',
              marginTop: '40px' 
            }}
          >
            {cases.map((cs) => (
              <article 
                key={cs.id}
                className="work-card card-glow"
                onMouseEnter={handleCardMouseEnter}
                onMouseMove={handleCardMouseMove}
                onMouseLeave={handleCardMouseLeave}
                style={{
                  background: '#FFFFFF',
                  borderRadius: '24px',
                  border: '1px solid var(--line)',
                  overflow: 'hidden',
                  boxShadow: '0 12px 30px -12px rgba(11, 31, 58, 0.08)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  transition: 'box-shadow 0.35s ease, border-color 0.3s ease',
                }}
              >
                <div>
                  <div style={{ position: 'relative', height: '220px', overflow: 'hidden' }}>
                    <img 
                      className="work-card-img"
                      src={cs.image} 
                      alt={cs.title}
                      width={cs.imgW}
                      height={cs.imgH}
                      loading="lazy"
                      decoding="async"
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transformOrigin: 'center center' }}
                    />
                    <div 
                      style={{
                        position: 'absolute',
                        top: '16px',
                        left: '16px',
                        background: 'rgba(11, 31, 58, 0.85)',
                        backdropFilter: 'blur(8px)',
                        color: 'var(--cyan)',
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        padding: '4px 10px',
                        borderRadius: '8px',
                      }}
                    >
                      {cs.k}
                    </div>
                  </div>

                  <div style={{ padding: '28px 24px 20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontSize: '0.82rem', color: 'var(--muted)', marginBottom: '12px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <Calendar style={{ width: '14px', height: '14px' }} />
                        <span>{cs.date}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <Clock style={{ width: '14px', height: '14px' }} />
                        <span>{cs.readTime}</span>
                      </div>
                    </div>

                    <h3 style={{ fontSize: '1.4rem', color: 'var(--navy)', marginBottom: '12px', lineHeight: 1.25 }}>
                      {cs.title}
                    </h3>

                    <p style={{ color: 'var(--text)', fontSize: '0.96rem', lineHeight: '1.65', marginBottom: '24px' }}>
                      {cs.summary}
                    </p>

                    <div 
                      style={{ 
                        display: 'grid', 
                        gridTemplateColumns: '1fr 1fr', 
                        gap: '12px', 
                        padding: '16px', 
                        background: 'var(--soft)', 
                        borderRadius: '16px',
                        border: '1px solid var(--line)',
                        marginBottom: '20px' 
                      }}
                    >
                      <div>
                        <div style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--navy)', fontFamily: 'var(--font-head)' }}>
                          {cs.num1}
                        </div>
                        <div style={{ fontSize: '0.78rem', color: 'var(--muted)', lineHeight: '1.3' }}>
                          {cs.lbl1}
                        </div>
                      </div>
                      <div>
                        <div style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--navy)', fontFamily: 'var(--font-head)' }}>
                          {cs.num2}
                        </div>
                        <div style={{ fontSize: '0.78rem', color: 'var(--muted)', lineHeight: '1.3' }}>
                          {cs.lbl2}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div style={{ padding: '0 24px 24px' }}>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => setSelectedCase(cs)}
                    style={{ width: '100%', justifyContent: 'center' }}
                  >
                    <span>Read Executive Summary</span>
                    <span className="arr">
                      <ChevronRight style={{ width: '16px', height: '16px' }} />
                    </span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Pre-Footer CTA Band (Rich Executive Gold) */}
      <section className="section zivaro-grad-gold border-t border-[#C8A24D]/45">
        <div className="wrap">
          <div className="work-cta-banner text-center flex flex-col items-center max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-2 font-head font-bold text-[0.74rem] uppercase tracking-[0.08em] text-[#0B1F3A] bg-white/80 border border-[#C8A24D]/50 px-3.5 py-1.5 rounded-full mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#8F6F28]" />
              Custom Intelligence Studies
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0B1F3A] tracking-tight mb-4">
              Commission a Custom Case Study or Sector Briefing
            </h2>
            <p className="text-base sm:text-lg text-[#0B1F3A]/85 leading-relaxed mb-8 font-medium">
              We partner directly with corporate strategy directors, product managers, and investment teams to produce bespoke intelligence.
            </p>
            <button
              type="button"
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-[#0B1F3A] text-white hover:bg-[#163A6B] font-semibold text-sm sm:text-base transition-colors shadow-[0_14px_30px_-10px_rgba(11,31,58,0.4)]"
              onClick={() => navigate('/contact')}
            >
              <span>Request Custom Research Proposal</span>
              <ArrowRight className="w-4 h-4 text-[#C8A24D]" />
            </button>
          </div>
        </div>
      </section>

      {/* Modal for Reading Full Insight Brief */}
      {selectedCase && (
        <div 
          ref={modalRef}
          role="dialog"
          aria-modal="true"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 500,
            background: 'rgba(8, 22, 43, 0.8)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
          }}
          onClick={() => setSelectedCase(null)}
        >
          <div 
            className="work-modal-box"
            style={{
              background: '#FFFFFF',
              borderRadius: '24px',
              maxWidth: '680px',
              width: '100%',
              maxHeight: '85vh',
              overflowY: 'auto',
              padding: '36px',
              position: 'relative',
              boxShadow: '0 30px 60px -20px rgba(8, 22, 43, 0.45)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedCase(null)}
              aria-label="Close"
              style={{
                position: 'absolute',
                top: '24px',
                right: '24px',
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                background: 'var(--soft)',
                display: 'grid',
                placeItems: 'center',
                color: 'var(--navy)',
              }}
            >
              <X style={{ width: '18px', height: '18px' }} />
            </button>

            <span className="eyebrow" style={{ marginBottom: '12px' }}>
              {selectedCase.k}
            </span>

            <h3 style={{ fontSize: '1.75rem', color: 'var(--navy)', marginBottom: '16px', lineHeight: 1.25 }}>
              {selectedCase.title}
            </h3>

            <div style={{ display: 'flex', gap: '16px', fontSize: '0.85rem', color: 'var(--muted)', marginBottom: '24px', borderBottom: '1px solid var(--line)', paddingBottom: '16px' }}>
              <span>{selectedCase.date}</span>
              <span>•</span>
              <span>{selectedCase.readTime}</span>
            </div>

            <div style={{ fontSize: '0.98rem', color: 'var(--text)', lineHeight: '1.7', whiteSpace: 'pre-line', marginBottom: '28px' }}>
              {selectedCase.fullContent}
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', borderTop: '1px solid var(--line)', paddingTop: '20px' }}>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setSelectedCase(null)}
              >
                Close
              </button>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => {
                  setSelectedCase(null);
                  navigate('/contact');
                }}
              >
                <span>Discuss This Research</span>
                <span className="arr">
                  <ArrowRight style={{ width: '14px', height: '14px' }} />
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
