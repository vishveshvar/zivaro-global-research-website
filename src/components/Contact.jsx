import React, { useState, useEffect, useRef } from 'react';
import { Phone, Mail, MapPin, Linkedin, CheckCircle2, Send, ArrowRight } from 'lucide-react';
import { gsap, ScrollTrigger, isReducedMotion } from '../utils/gsap';

export default function Contact() {
  const sectionRef = useRef(null);
  const ctaRef = useRef(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    sector: 'Healthcare & Life Sciences',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (isReducedMotion()) {
      if (ctaRef.current) gsap.set(ctaRef.current, { opacity: 1 });
      return;
    }

    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      if (ctaRef.current) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: ctaRef.current,
            start: 'top 88%',
            once: true,
          },
        });

        tl.fromTo(
          ctaRef.current,
          { y: 32, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.85, ease: 'power3.out' }
        )
          .fromTo(
            '.meta > div',
            { opacity: 0, y: 14 },
            { opacity: 1, y: 0, stagger: 0.07, duration: 0.55, ease: 'power2.out' },
            '-=0.4'
          )
          .fromTo(
            '.form .field',
            { opacity: 0, y: 14 },
            { opacity: 1, y: 0, stagger: 0.07, duration: 0.55, ease: 'power2.out' },
            '-=0.4'
          );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMessage) setErrorMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setErrorMessage('');

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      console.error('Web3Forms Configuration Error: VITE_WEB3FORMS_ACCESS_KEY is not configured in environment variables.');
      setErrorMessage('Form configuration error. Please contact us directly at sales@zivaroresearch.com.');
      setSubmitting(false);
      return;
    }

    try {
      const formPayload = new FormData(e.target);
      formPayload.set('access_key', accessKey);
      formPayload.set('subject', `Research brief from ${formData.name || 'website'} - ${formData.organization || 'General'}`);
      formPayload.set('from_name', 'Zivaro Global Research Website');
      formPayload.set('replyto', formData.email);
      formPayload.set('name', formData.name);
      formPayload.set('email', formData.email);
      formPayload.set('organization', formData.organization);
      formPayload.set('sector', formData.sector);
      formPayload.set('message', formData.message);

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: formPayload,
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSubmitted(true);
        setFormData({
          name: '',
          email: '',
          organization: '',
          sector: 'Healthcare & Life Sciences',
          message: '',
        });
      } else {
        console.error('Web3Forms submission failed:', data);
        setErrorMessage(data.message || 'Unable to submit brief right now. Please try again.');
      }
    } catch (err) {
      console.error('Web3Forms submission network error:', err);
      setErrorMessage('Network error while sending your brief. Please check your connection and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div ref={sectionRef}>
      {/* Full-Bleed Closing Statement Banner (Rich Executive Gold Band) */}
      <section className="w-full zivaro-grad-gold border-y border-[#C8A24D]/45 py-10 sm:py-16 lg:py-20">
        <div className="wrap text-center">
          <span className="inline-flex items-center gap-2 font-head font-bold text-[0.74rem] uppercase tracking-[0.08em] text-[#0B1F3A] bg-white/80 border border-[#C8A24D]/50 px-3.5 py-1.5 rounded-full mb-4 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-[#8F6F28]" />
            Zivaro Global Research
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#0B1F3A] tracking-tight mb-4">
            Insight. Intelligence. Impact.
          </h2>
          <p className="text-sm sm:text-lg text-[#0B1F3A]/85 leading-relaxed max-w-2xl mx-auto mb-4 font-medium">
            Transforming healthcare expertise, B2B intelligence, and regional analytics into lasting strategic advantage across the GCC, Middle East, APAC, MEA, Europe, Noram, and Latam.
          </p>
          <p className="text-xs sm:text-sm font-bold tracking-wide text-[#0B1F3A] mb-7">
            Empowering Healthcare &amp; Business Decisions Through Intelligence. | Dubai · India · GCC · Middle East · APAC · MEA · Europe · Noram · Latam
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="#direct-engagement-form"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#0B1F3A] text-white hover:bg-[#163A6B] font-semibold text-sm transition-colors shadow-[0_14px_30px_-10px_rgba(11,31,58,0.4)]"
            >
              <span>Discuss Your Research Brief</span>
              <ArrowRight className="w-4 h-4 text-[#C8A24D]" />
            </a>
          </div>
        </div>
      </section>

      {/* Full-Bleed Direct Engagement / Contact Band (Mist Band flowing directly into Radial Navy Footer) */}
      <section
        className="w-full zivaro-grad-mist py-10 sm:py-16 lg:py-20 relative z-10 overflow-x-clip scroll-mt-24"
        id="contact"
      >
        <div className="wrap">
          <div
            id="direct-engagement-form"
            className="cta scroll-mt-24"
            ref={ctaRef}
            style={{
              background: 'linear-gradient(135deg, #0B1F3A 0%, #122B4D 100%)',
              border: '1px solid #1E3A5F',
              boxShadow: '0 26px 56px -20px rgba(8, 22, 43, 0.35)',
            }}
          >
            <div>
              <span className="eyebrow" style={{ background: 'rgba(200, 162, 77, 0.14)', color: '#C8A24D' }}>
                Direct Engagement
              </span>
              <h2 className="t1" style={{ color: '#FFFFFF', marginTop: '12px', marginBottom: '14px' }}>
                Let's find the clarity your business needs.
              </h2>
              <p style={{ color: '#DCE3EC', maxWidth: '44ch', fontSize: '1.05rem', lineHeight: '1.6' }}>
                Partner with our healthcare and B2B intelligence directors across Dubai (UAE), India, the GCC, Middle East, APAC, MEA, Europe, Noram, and Latam.
              </p>

              <div className="meta" style={{ marginTop: '28px', display: 'grid', gap: '16px' }}>
                <div>
                  <b>Corporate Inquiries &amp; Briefs</b>
                  <a href="mailto:sales@zivaroresearch.com" style={{ color: '#FFFFFF', borderBottom: '1px solid rgba(255,255,255,0.3)' }}>
                    sales@zivaroresearch.com
                  </a>
                </div>
                <div>
                  <b>Direct Telephone</b>
                  <div style={{ display: 'grid', gap: '6px', marginTop: '4px' }}>
                    <div style={{ fontSize: '0.95rem', color: '#DCE3EC' }}>
                      <span style={{ color: '#C8A24D', fontWeight: 600, marginRight: '8px' }}>UAE:</span>
                      <a href="tel:+971566630809" style={{ color: '#FFFFFF', borderBottom: '1px solid rgba(255,255,255,0.3)' }}>
                        +971566630809
                      </a>
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '6px 12px', fontSize: '0.95rem', color: '#DCE3EC' }}>
                      <span style={{ color: '#C8A24D', fontWeight: 600 }}>India:</span>
                      <a href="tel:+919962341868" style={{ color: '#FFFFFF', borderBottom: '1px solid rgba(255,255,255,0.3)' }}>
                        +91 9962341868
                      </a>
                      <a href="tel:+919663292292" style={{ color: '#FFFFFF', borderBottom: '1px solid rgba(255,255,255,0.3)' }}>
                        +91 9663292292
                      </a>
                    </div>
                  </div>
                </div>
                <div>
                  <b>Operational Hubs &amp; Registered HQ</b>
                  <span style={{ display: 'block', color: '#FFFFFF', fontSize: '0.94rem', fontWeight: 600, marginTop: '4px' }}>
                    UAE (Primary Hub) &amp; India
                  </span>
                  <span style={{ display: 'block', color: '#DCE3EC', fontSize: '0.92rem', marginTop: '2px' }}>
                    Zivaro Global Research - Dubai, Chennai &amp; Bangalore
                  </span>
                </div>
                <div>
                  <b>LinkedIn</b>
                  <a
                    href="https://www.linkedin.com/company/zivaro-global-research/"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: '#C8A24D', borderBottom: '1px solid rgba(200,162,77,0.45)' }}
                  >
                    Zivaro Global Research
                  </a>
                </div>
              </div>
            </div>

            <div>
              {submitted ? (
                <div style={{ background: 'rgba(255,255,255,0.06)', borderRadius: '20px', padding: '36px', textAlign: 'center', border: '1px solid rgba(200,162,77,0.28)' }}>
                  <CheckCircle2 style={{ width: '48px', height: '48px', color: '#C8A24D', margin: '0 auto 16px' }} />
                  <h3 style={{ color: '#FFFFFF', fontSize: '1.4rem', marginBottom: '8px' }}>
                    Brief Received Successfully
                  </h3>
                  <p style={{ color: '#E5E5E0', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '24px' }}>
                    Thank you for submitting your research parameters. Your inquiry has been delivered successfully, and our sector directors will review your timeline and feasibility.
                  </p>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: '',
                        email: '',
                        organization: '',
                        sector: 'Healthcare & Life Sciences',
                        message: '',
                      });
                    }}
                  >
                    Send Another Brief
                  </button>
                </div>
              ) : (
                <form className="form" onSubmit={handleSubmit} noValidate>
                  <input
                    type="checkbox"
                    name="botcheck"
                    className="hidden"
                    style={{ display: 'none' }}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                  {errorMessage && (
                    <div
                      role="alert"
                      style={{
                        padding: '12px 14px',
                        borderRadius: '12px',
                        background: 'rgba(225, 29, 72, 0.14)',
                        border: '1px solid rgba(225, 29, 72, 0.45)',
                        color: '#FFE4E6',
                        fontSize: '0.88rem',
                      }}
                    >
                      {errorMessage}
                    </div>
                  )}
                  <div className="field">
                    <input
                      id="f-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Full Name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                    <label htmlFor="f-name">Full Name</label>
                  </div>

                  <div className="field">
                    <input
                      id="f-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="Corporate Email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                    <label htmlFor="f-email">Corporate Email</label>
                  </div>

                  <div className="field">
                    <input
                      id="f-org"
                      name="organization"
                      type="text"
                      placeholder="Organization / Company"
                      value={formData.organization}
                      onChange={handleChange}
                      required
                    />
                    <label htmlFor="f-org">Organization / Company</label>
                  </div>

                  <div className="field">
                    <select
                      id="f-sector"
                      name="sector"
                      value={formData.sector}
                      onChange={handleChange}
                      style={{
                        width: '100%',
                        background: 'rgba(255,255,255,0.06)',
                        border: '1px solid rgba(255,255,255,0.14)',
                        borderRadius: '14px',
                        padding: '22px 16px 10px',
                        color: '#FFFFFF',
                        fontFamily: 'inherit',
                        fontSize: '1rem',
                        outline: 'none',
                      }}
                    >
                      <optgroup label="Healthcare &amp; Life Sciences" style={{ background: '#0B1F3A', color: '#C8A24D' }}>
                        <option value="Healthcare & Life Sciences" style={{ background: '#0B1F3A', color: '#fff' }}>Healthcare &amp; Life Sciences</option>
                        <option value="Global & Regional Pharmaceuticals" style={{ background: '#0B1F3A', color: '#fff' }}>Global &amp; Regional Pharmaceuticals</option>
                        <option value="Biotechnology Organizations" style={{ background: '#0B1F3A', color: '#fff' }}>Biotechnology Organizations</option>
                        <option value="Medical Device Manufacturers" style={{ background: '#0B1F3A', color: '#fff' }}>Medical Device &amp; Diagnostics Manufacturers</option>
                        <option value="Healthcare Technology Providers" style={{ background: '#0B1F3A', color: '#fff' }}>Healthcare Technology Providers</option>
                        <option value="Hospitals & Healthcare Networks" style={{ background: '#0B1F3A', color: '#fff' }}>Hospitals &amp; Healthcare Networks</option>
                        <option value="Health Insurance Providers" style={{ background: '#0B1F3A', color: '#fff' }}>Health Insurance Providers</option>
                        <option value="Government Health Authorities & Public Health" style={{ background: '#0B1F3A', color: '#fff' }}>Government Health Authorities &amp; Public Health</option>
                        <option value="Healthcare Investors" style={{ background: '#0B1F3A', color: '#fff' }}>Healthcare Investors</option>
                      </optgroup>
                      <optgroup label="B2B Markets &amp; Enterprise" style={{ background: '#0B1F3A', color: '#C8A24D' }}>
                        <option value="Technology & Software" style={{ background: '#0B1F3A', color: '#fff' }}>Technology &amp; Software</option>
                        <option value="Financial Services" style={{ background: '#0B1F3A', color: '#fff' }}>Financial Services</option>
                        <option value="Telecommunications" style={{ background: '#0B1F3A', color: '#fff' }}>Telecommunications</option>
                        <option value="Manufacturing" style={{ background: '#0B1F3A', color: '#fff' }}>Manufacturing</option>
                        <option value="Industrial Markets" style={{ background: '#0B1F3A', color: '#fff' }}>Industrial Markets</option>
                        <option value="Logistics & Supply Chain" style={{ background: '#0B1F3A', color: '#fff' }}>Logistics &amp; Supply Chain</option>
                        <option value="Professional Services" style={{ background: '#0B1F3A', color: '#fff' }}>Professional Services</option>
                        <option value="Government & Public Sector" style={{ background: '#0B1F3A', color: '#fff' }}>Government &amp; Public Sector</option>
                        <option value="Education" style={{ background: '#0B1F3A', color: '#fff' }}>Education</option>
                        <option value="Energy & Infrastructure" style={{ background: '#0B1F3A', color: '#fff' }}>Energy &amp; Infrastructure</option>
                      </optgroup>
                    </select>
                    <label htmlFor="f-sector" style={{ transform: 'translateY(-10px) scale(0.78)', color: 'var(--cyan)' }}>
                      Primary Industry Vertical
                    </label>
                  </div>

                  <div className="field">
                    <textarea
                      id="f-msg"
                      name="message"
                      placeholder="Project Brief"
                      value={formData.message}
                      onChange={handleChange}
                      required
                    />
                    <label htmlFor="f-msg">The brief: audience, target markets, research scope, and timeline</label>
                  </div>

                  <div className="hp sr-only" aria-hidden="true">
                    <label htmlFor="f-website" className="sr-only">Leave this empty</label>
                    <input id="f-website" type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" />
                  </div>

                  <div className="form-foot">
                    <button className="btn btn-cyan w-full sm:w-auto justify-center" type="submit" data-magnetic disabled={submitting}>
                      <span>{submitting ? 'Preparing Brief...' : 'Send Brief'}</span>
                      <span className="arr">
                        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M2 8h11M9 3.5 13.5 8 9 12.5" />
                        </svg>
                      </span>
                    </button>
                    <p className="form-note">
                      Direct handoff to senior partners. Feasibility and quotes dispatched within 24 hours.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
