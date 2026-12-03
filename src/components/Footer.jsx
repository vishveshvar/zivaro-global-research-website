import React, { useState, useEffect } from 'react';
import { ArrowUp, X, ShieldCheck, Mail, Phone, MapPin, Linkedin } from 'lucide-react';

export default function Footer() {
  const [legalModal, setLegalModal] = useState(null);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && legalModal) {
        setLegalModal(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [legalModal]);

  return (
    <footer
      className="footer zivaro-grad-radial-navy relative"
      style={{
        color: '#DCE3EC',
        padding: '64px 0 36px',
      }}
    >
      {/* Crisp 2px Horizontal Gold Gradient Divider */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#C8A24D] to-transparent pointer-events-none z-10"
      />
      <div className="wrap relative z-10">
        {/* Top Editorial Row */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '48px',
            paddingBottom: '48px',
            borderBottom: '1px solid #1E3A5F',
          }}
        >
          {/* Brand Col */}
          <div>
            <a
              href="#top"
              aria-label="Zivaro Global Research"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                background: '#FFFFFF',
                padding: '8px 14px',
                borderRadius: '12px',
                marginBottom: '18px',
              }}
            >
              <img
                src="/assets/img/logo-dark.webp"
                alt="Zivaro Global Research"
                width="600"
                height="242"
                loading="lazy"
                decoding="async"
                style={{ height: '30px', width: 'auto' }}
              />
            </a>
            <p style={{ fontSize: '0.92rem', color: '#DCE3EC', lineHeight: '1.6', maxWidth: '36ch', marginBottom: '20px' }}>
              Healthcare &amp; B2B market intelligence, strategic research, advanced analytics, and advisory solutions across the GCC, Middle East, APAC, MEA, Europe, Noram, and Latam.
            </p>
            <div style={{ fontSize: '0.85rem', color: '#DCE3EC', display: 'grid', gap: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <MapPin style={{ width: '14px', height: '14px', color: '#C8A24D', flexShrink: 0 }} />
                <span>Dubai, UAE (Primary) · Chennai &amp; Bangalore, India</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Mail style={{ width: '14px', height: '14px', color: '#C8A24D', flexShrink: 0 }} />
                <a href="mailto:sales@zivaroresearch.com" style={{ color: '#FFFFFF', fontWeight: '600' }}>
                  sales@zivaroresearch.com
                </a>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                <Phone style={{ width: '14px', height: '14px', color: '#C8A24D', flexShrink: 0, marginTop: '3px' }} />
                <div style={{ display: 'grid', gap: '3px' }}>
                  <div>
                    <span style={{ color: '#C8A24D', fontWeight: '600', marginRight: '6px' }}>UAE:</span>
                    <a href="tel:+971566630809" style={{ color: '#FFFFFF', fontWeight: '600' }}>
                      +971566630809
                    </a>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 10px' }}>
                    <span style={{ color: '#C8A24D', fontWeight: '600' }}>India:</span>
                    <a href="tel:+919962341868" style={{ color: '#FFFFFF', fontWeight: '600' }}>
                      +91 9962341868
                    </a>
                    <a href="tel:+919663292292" style={{ color: '#FFFFFF', fontWeight: '600' }}>
                      +91 9663292292
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Nav */}
          <div>
            <h4 style={{ fontSize: '0.76rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#C8A24D', marginBottom: '16px' }}>
              Navigation
            </h4>
            <ul style={{ display: 'grid', gap: '10px', fontSize: '0.9rem', color: '#DCE3EC' }}>
              <li><a href="/about" className="hover:text-[#C8A24D] transition-colors">About</a></li>
              <li><a href="/services" className="hover:text-[#C8A24D] transition-colors">Capabilities</a></li>
              <li><a href="/industries" className="hover:text-[#C8A24D] transition-colors">Sectors</a></li>
              <li><a href="/#geographic-reach" className="hover:text-[#C8A24D] transition-colors">Markets</a></li>
              <li><a href="/join-our-panel" className="hover:text-[#C8A24D] transition-colors">Join Panel</a></li>
              <li><a href="/contact" className="hover:text-[#C8A24D] transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Core Capabilities */}
          <div>
            <h4 style={{ fontSize: '0.76rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#C8A24D', marginBottom: '16px' }}>
              Research Practice Areas
            </h4>
            <ul style={{ display: 'grid', gap: '10px', fontSize: '0.9rem', color: '#DCE3EC' }}>
              <li>Pharmaceutical Market Intelligence</li>
              <li>Healthcare Professional Research</li>
              <li>Patient Insights &amp; Experience</li>
              <li>Medical Device &amp; Diagnostics</li>
              <li>Market Opportunity &amp; Entry Strategy</li>
              <li>B2B Customer Experience &amp; Analytics</li>
            </ul>
          </div>

          {/* Compliance & Standards */}
          <div>
            <h4 style={{ fontSize: '0.76rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#C8A24D', marginBottom: '16px' }}>
              Governance &amp; Privacy
            </h4>
            <p style={{ fontSize: '0.86rem', color: '#DCE3EC', lineHeight: '1.6', marginBottom: '16px' }}>
              All methodologies comply with strict ESOMAR ethics, GDPR/CCPA standards, and rigorous GPS &amp; digital respondent validation.
            </p>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => setLegalModal('privacy')}
                style={{ fontSize: '0.84rem', color: '#DFBE6F', textDecoration: 'underline' }}
              >
                Privacy Policy
              </button>
              <span style={{ color: '#1E3A5F' }}>•</span>
              <button
                type="button"
                onClick={() => setLegalModal('terms')}
                style={{ fontSize: '0.84rem', color: '#DFBE6F', textDecoration: 'underline' }}
              >
                Terms of Use
              </button>
            </div>
            <div style={{ marginTop: '24px' }}>
              <button
                type="button"
                onClick={scrollToTop}
                className="btn btn-sm"
                data-magnetic
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: '#122B4D',
                  color: '#FFFFFF',
                  border: '1px solid #1E3A5F',
                }}
              >
                <span>Back to top</span>
                <ArrowUp style={{ width: '14px', height: '14px', color: '#C8A24D' }} />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className="row"
          style={{
            paddingTop: '24px',
            borderTop: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
            flexWrap: 'wrap',
          }}
        >
          <div style={{ fontSize: '0.85rem', color: '#DCE3EC' }}>
            © {new Date().getFullYear()} Zivaro Global Research Pvt. Ltd. All rights reserved.
          </div>
          <div style={{ fontSize: '0.85rem', color: '#C8A24D', fontWeight: 500 }}>
            Empowering Healthcare &amp; Business Decisions Through Intelligence. | Dubai · India · GCC · Middle East · APAC · MEA · Europe · Noram · Latam
          </div>
          <div>
            <a
              href="https://www.linkedin.com/company/zivaro-global-research/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Zivaro Global Research on LinkedIn"
              style={{
                fontSize: '0.85rem',
                fontWeight: '600',
                color: '#FFFFFF',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
              }}
              className="hover:text-[#C8A24D] transition-colors"
            >
              <Linkedin style={{ width: '16px', height: '16px', color: '#C8A24D' }} />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </div>

      {/* Accessible Compliance Modal */}
      {legalModal && (
        <div
          role="dialog"
          aria-modal="true"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 500,
            background: 'rgba(8, 22, 43, 0.82)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
          }}
          onClick={() => setLegalModal(null)}
        >
          <div
            style={{
              background: '#FFFFFF',
              borderRadius: '24px',
              maxWidth: '680px',
              width: '100%',
              maxHeight: '85vh',
              overflowY: 'auto',
              padding: '36px',
              position: 'relative',
              boxShadow: '0 30px 60px -20px rgba(8, 22, 43, 0.5)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLegalModal(null)}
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

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--cyan-700)', fontSize: '0.78rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px' }}>
              <ShieldCheck style={{ width: '16px', height: '16px' }} />
              <span>Zivaro Global Research Corporate Compliance</span>
            </div>

            <h3 style={{ fontSize: '1.6rem', color: 'var(--navy)', marginBottom: '16px' }}>
              {legalModal === 'privacy' ? 'Privacy Policy & Data Ethics' : 'Terms of Use & Engagement'}
            </h3>

            <div style={{ fontSize: '0.92rem', color: 'var(--text)', lineHeight: '1.7', display: 'grid', gap: '14px' }}>
              {legalModal === 'privacy' ? (
                <>
                  <p>
                    Zivaro Global Research Pvt Ltd maintains rigorous international compliance frameworks governing the privacy, security, and anonymity of all research participants and corporate clients.
                  </p>
                  <p>
                    <strong>1. Information Collection &amp; Use:</strong> Field data collected through quantitative CATI, CAWI, and CAPI instruments is anonymized, encrypted, and isolated from personally identifiable records.
                  </p>
                  <p>
                    <strong>2. Research Integrity:</strong> All research protocols strictly observe ESOMAR guidelines, the ICC/ESOMAR International Code on Market, Opinion and Social Research, and local jurisdictional data security regulations.
                  </p>
                  <p>
                    <strong>3. Data Retention:</strong> Project datasets and audit verification logs are preserved securely for the contracted duration before systematic scrubbing.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    These Terms of Use govern the engagement standards, intellectual property rights, and analytical representations provided by Zivaro Global Research Pvt Ltd.
                  </p>
                  <p>
                    <strong>1. Intellectual Property:</strong> Custom research briefings, primary datasets, and proprietary dashboards commissioned by clients remain the confidential work product of the contracting entity upon settlement.
                  </p>
                  <p>
                    <strong>2. Independent Advisory:</strong> Analytical forecasts, market projections, and strategic recommendations are developed with professional diligence based on empirical sample verification.
                  </p>
                </>
              )}
            </div>

            <div style={{ marginTop: '28px', paddingTop: '18px', borderTop: '1px solid var(--line)', textAlign: 'right' }}>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => setLegalModal(null)}
              >
                Close Statement
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
