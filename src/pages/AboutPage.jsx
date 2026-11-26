import React, { useEffect, useRef } from 'react';
import PageHeader from '../components/PageHeader';
import { useRouter } from '../utils/router';
import { gsap, ScrollTrigger, isReducedMotion } from '../utils/gsap';
import { CheckCircle2, ShieldCheck, Globe, Zap, Users2, ArrowRight } from 'lucide-react';
import { handleCardMouseEnter, handleCardMouseMove, handleCardMouseLeave } from '../utils/cardHover';

export default function AboutPage() {
  const { navigate } = useRouter();
  const pageRef = useRef(null);

  useEffect(() => {
    document.title = 'About Us — Zivaro Global Research';

    if (isReducedMotion()) return;

    const ctx = gsap.context(() => {
      // Mission section reveal
      gsap.fromTo(
        '.about-mission-copy > *',
        { opacity: 0, y: 22 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.08,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.about-mission-copy',
            start: 'top 85%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.about-mission-img',
        { opacity: 0, y: 32, scale: 0.97 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.about-mission-img',
            start: 'top 85%',
            once: true,
          },
        }
      );

      // Value pillars staggered reveal
      const pillars = gsap.utils.toArray('.pillar-card');
      gsap.fromTo(
        pillars,
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.08,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.pillars-grid',
            start: 'top 85%',
            once: true,
          },
        }
      );

      // Dynamic Performance Indicator progress bars
      gsap.fromTo(
        '.indicator-bar-fill',
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.1,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.indicators-box',
            start: 'top 85%',
            once: true,
          },
        }
      );
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef} className="page-about">
      <PageHeader
        eyebrow="Company Overview"
        title="About Zivaro Global Research"
        lead="Empowering global enterprises with quality-driven, data-backed intelligence and boundary-free strategic advisory."
        breadcrumb="About Us"
      />

      {/* Mission & Story Section (Mist Band following Full-Bleed Navy Header) */}
      <section className="section zivaro-grad-mist">
        <div className="wrap">
          <div 
            style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
              gap: 'clamp(32px, 5vw, 64px)', 
              alignItems: 'center' 
            }}
          >
            <div className="about-mission-copy">
              <span className="eyebrow !bg-white/85 border border-[#C8A24D]/35">Our Mission</span>
              <h2 className="t1" style={{ fontSize: 'clamp(1.8rem, 3.2vw, 2.6rem)', marginBottom: '24px' }}>
                Transforming Data into Strategic Advantage
              </h2>
              <p style={{ color: 'var(--text)', fontSize: '1.05rem', lineHeight: '1.7', marginBottom: '20px' }}>
                <strong style={{ color: 'var(--navy)' }}>Zivaro Global Research</strong> helps organizations navigate uncertainty with confidence through market intelligence, strategic research, advanced analytics, and advisory solutions tailored to the unique realities of Healthcare and B2B markets.
              </p>
              <p style={{ color: 'var(--text)', fontSize: '1.05rem', lineHeight: '1.7', marginBottom: '20px' }}>
                Headquartered in India and Dubai, serving clients across the GCC, Middle East, and Asia-Pacific regions, we deliver evidence-based insights that empower leadership teams to identify opportunities, reduce risk, strengthen market positioning, and accelerate growth.
              </p>
              <p style={{ color: 'var(--text)', fontSize: '1.05rem', lineHeight: '1.7', marginBottom: '32px' }}>
                We believe methodologies are valuable not because they generate data, but because they generate decisions.
              </p>

              <div style={{ display: 'grid', gap: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                  <CheckCircle2 style={{ width: '20px', height: '20px', color: 'var(--cyan-700)', flexShrink: 0, marginTop: '3px' }} />
                  <div style={{ fontSize: '0.96rem', color: 'var(--text)', lineHeight: '1.5' }}>
                    <strong style={{ color: 'var(--navy)' }}>Healthcare &amp; Life Sciences:</strong> Specialized knowledge across pharmaceuticals, healthcare providers, medical devices, biotechnology, and life sciences.
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                  <CheckCircle2 style={{ width: '20px', height: '20px', color: 'var(--cyan-700)', flexShrink: 0, marginTop: '3px' }} />
                  <div style={{ fontSize: '0.96rem', color: 'var(--text)', lineHeight: '1.5' }}>
                    <strong style={{ color: 'var(--navy)' }}>B2B Market Intelligence:</strong> Supporting strategic decision-making across Technology, Finance, Telecom, Manufacturing, Industrial, Logistics, Energy, and Public Sector.
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                  <CheckCircle2 style={{ width: '20px', height: '20px', color: 'var(--cyan-700)', flexShrink: 0, marginTop: '3px' }} />
                  <div style={{ fontSize: '0.96rem', color: 'var(--text)', lineHeight: '1.5' }}>
                    <strong style={{ color: 'var(--navy)' }}>GCC, Middle East &amp; APAC Coverage:</strong> Seamless execution across 19 markets powered by India &amp; Dubai headquarters.
                  </div>
                </div>
              </div>
            </div>

            <div className="about-mission-img">
              <div 
                style={{ 
                  background: '#FFFFFF', 
                  padding: '16px', 
                  borderRadius: '24px', 
                  border: '1px solid var(--line)', 
                  boxShadow: 'var(--shadow)',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <img 
                  src="/assets/img/B2B-Market-Intelligence.webp" 
                  alt="Research Analytics Team"
                  width="735"
                  height="490"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[3/2] object-cover"
                  style={{ borderRadius: '16px', width: '100%', height: 'auto', display: 'block' }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Leading Organizations Choose Zivaro / Value Pillars (Crisp White) */}
      <section className="section bg-[#FFFFFF]" id="standards">
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="eyebrow">Value Pillars</span>
              <h2 className="t1">Why Leading Organizations Choose Zivaro</h2>
            </div>
            <p className="lead">
              Our combination of healthcare expertise, B2B intelligence, regional market understanding, and analytical excellence enables clients to create lasting value.
            </p>
          </div>

          <div 
            className="pillars-grid"
            style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', 
              gap: '24px',
              marginTop: '36px' 
            }}
          >
            <div 
              className="pillar-card card-glow"
              onMouseEnter={handleCardMouseEnter}
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
              style={{ 
                background: '#FFFFFF', 
                padding: '32px 28px', 
                borderRadius: '20px', 
                border: '1px solid var(--line)', 
                boxShadow: '0 12px 28px -12px rgba(11, 31, 58, 0.08)',
                transition: 'box-shadow 0.35s ease, border-color 0.3s ease',
              }}
            >
              <div 
                className="pillar-icon"
                style={{ 
                  width: '48px', 
                  height: '48px', 
                  borderRadius: '12px', 
                  background: 'var(--tint)', 
                  display: 'grid', 
                  placeItems: 'center', 
                  color: 'var(--cyan-700)',
                  marginBottom: '20px',
                  transformOrigin: 'center center',
                }}
              >
                <ShieldCheck style={{ width: '24px', height: '24px' }} />
              </div>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--navy)', marginBottom: '12px' }}>
                Quality-Driven Insights
              </h3>
              <p style={{ color: 'var(--text)', fontSize: '0.95rem', lineHeight: '1.6' }}>
                Every finding is multi-stage validated, verified, and actionable to ensure outcomes drive tangible ROI.
              </p>
            </div>

            <div 
              className="pillar-card card-glow"
              onMouseEnter={handleCardMouseEnter}
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
              style={{ 
                background: '#FFFFFF', 
                padding: '32px 28px', 
                borderRadius: '20px', 
                border: '1px solid var(--line)',
                boxShadow: '0 12px 28px -12px rgba(11, 31, 58, 0.08)',
                transition: 'box-shadow 0.35s ease, border-color 0.3s ease',
              }}
            >
              <div 
                className="pillar-icon"
                style={{ 
                  width: '48px', 
                  height: '48px', 
                  borderRadius: '12px', 
                  background: 'var(--tint)', 
                  display: 'grid', 
                  placeItems: 'center', 
                  color: 'var(--cyan-700)',
                  marginBottom: '20px',
                  transformOrigin: 'center center',
                }}
              >
                <Globe style={{ width: '24px', height: '24px' }} />
              </div>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--navy)', marginBottom: '12px' }}>
                Boundary-Free Thinking
              </h3>
              <p style={{ color: 'var(--text)', fontSize: '0.95rem', lineHeight: '1.6' }}>
                We bring a global mindset to local challenges, offering fresh perspectives that transcend legacy boundaries.
              </p>
            </div>

            <div 
              className="pillar-card card-glow"
              onMouseEnter={handleCardMouseEnter}
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
              style={{ 
                background: '#FFFFFF', 
                padding: '32px 28px', 
                borderRadius: '20px', 
                border: '1px solid var(--line)',
                boxShadow: '0 12px 28px -12px rgba(11, 31, 58, 0.08)',
                transition: 'box-shadow 0.35s ease, border-color 0.3s ease',
              }}
            >
              <div 
                className="pillar-icon"
                style={{ 
                  width: '48px', 
                  height: '48px', 
                  borderRadius: '12px', 
                  background: 'var(--tint)', 
                  display: 'grid', 
                  placeItems: 'center', 
                  color: 'var(--cyan-700)',
                  marginBottom: '20px',
                  transformOrigin: 'center center',
                }}
              >
                <Zap style={{ width: '24px', height: '24px' }} />
              </div>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--navy)', marginBottom: '12px' }}>
                Technology-Enabled
              </h3>
              <p style={{ color: 'var(--text)', fontSize: '0.95rem', lineHeight: '1.6' }}>
                From AI-assisted semantic data cleaning to real-time mobile respondent collection for superior agility.
              </p>
            </div>

            <div 
              className="pillar-card card-glow"
              onMouseEnter={handleCardMouseEnter}
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
              style={{ 
                background: '#FFFFFF', 
                padding: '32px 28px', 
                borderRadius: '20px', 
                border: '1px solid var(--line)',
                boxShadow: '0 12px 28px -12px rgba(11, 31, 58, 0.08)',
                transition: 'box-shadow 0.35s ease, border-color 0.3s ease',
              }}
            >
              <div 
                className="pillar-icon"
                style={{ 
                  width: '48px', 
                  height: '48px', 
                  borderRadius: '12px', 
                  background: 'var(--tint)', 
                  display: 'grid', 
                  placeItems: 'center', 
                  color: 'var(--cyan-700)',
                  marginBottom: '20px',
                  transformOrigin: 'center center',
                }}
              >
                <Users2 style={{ width: '24px', height: '24px' }} />
              </div>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--navy)', marginBottom: '12px' }}>
                Long-Term Partnerships
              </h3>
              <p style={{ color: 'var(--text)', fontSize: '0.95rem', lineHeight: '1.6' }}>
                We collaborate side-by-side with your leadership team, building strategic relationships well past project delivery.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Performance Indicators Banner (Mist Container framing Feature Navy Box) */}
      <section className="section zivaro-grad-mist">
        <div className="wrap">
          <div 
            className="indicators-box zivaro-grad-feature overflow-hidden"
            style={{ 
              borderRadius: '24px', 
              padding: 'clamp(36px, 5vw, 64px)', 
              color: '#FFFFFF',
              boxShadow: '0 24px 48px -16px rgba(11, 31, 58, 0.35)',
            }}
          >
            <div
              className="relative z-10"
              style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
                gap: 'clamp(32px, 5vw, 56px)', 
                alignItems: 'center' 
              }}
            >
              <div>
                <span 
                  className="eyebrow" 
                  style={{ background: 'rgba(255,255,255,0.1)', color: 'var(--cyan)' }}
                >
                  Verified Footprint
                </span>
                <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', color: '#FFFFFF', marginBottom: '16px' }}>
                  Our Core Operational Scope
                </h2>
                <p style={{ color: 'var(--on-dark)', fontSize: '1.05rem', lineHeight: '1.6', marginBottom: '28px', maxWidth: '44ch' }}>
                  Built around Healthcare and B2B sector fluency, senior partner oversight, and ESOMAR-governed research across 19 markets.
                </p>
                <button
                  type="button"
                  className="btn btn-cyan btn-sm"
                  onClick={() => navigate('/contact')}
                >
                  <span>Start a Research Brief</span>
                  <span className="arr">
                    <ArrowRight style={{ width: '16px', height: '16px' }} />
                  </span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-white/[0.08] border border-white/15 p-5">
                  <div className="font-head font-extrabold text-3xl text-[#C8A24D] leading-none mb-2">19</div>
                  <div className="font-semibold text-white text-sm">Target Markets</div>
                  <div className="text-xs text-[#DCE3EC] mt-1">8 GCC &amp; ME · 11 APAC</div>
                </div>
                <div className="rounded-2xl bg-white/[0.08] border border-white/15 p-5">
                  <div className="font-head font-extrabold text-3xl text-[#C8A24D] leading-none mb-2">20</div>
                  <div className="font-semibold text-white text-sm">Specialized Sectors</div>
                  <div className="text-xs text-[#DCE3EC] mt-1">10 Healthcare · 10 B2B</div>
                </div>
                <div className="rounded-2xl bg-white/[0.08] border border-white/15 p-5">
                  <div className="font-head font-extrabold text-3xl text-[#C8A24D] leading-none mb-2">2</div>
                  <div className="font-semibold text-white text-sm">Strategic Hubs</div>
                  <div className="text-xs text-[#DCE3EC] mt-1">India HQ (Chennai &amp; Bengaluru) · Dubai, UAE</div>
                </div>
                <div className="rounded-2xl bg-white/[0.08] border border-white/15 p-5">
                  <div className="font-head font-extrabold text-2xl text-[#C8A24D] leading-none mb-2">ESOMAR</div>
                  <div className="font-semibold text-white text-sm">Governance &amp; Privacy</div>
                  <div className="text-xs text-[#DCE3EC] mt-1">GDPR &amp; CCPA Compliant</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
