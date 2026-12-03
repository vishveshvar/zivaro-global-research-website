import React, { useState, useEffect } from 'react';
import PageHeader from '../components/PageHeader';
import { 
  MapPin, 
  Mail, 
  Phone, 
  Clock, 
  CheckCircle2, 
  Send, 
  ArrowRight,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });

  const [submissionStatus, setSubmissionStatus] = useState('idle'); // 'idle' | 'sending' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    document.title = 'Contact Us — Zivaro Global Research';
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submissionStatus === 'error') {
      setErrorMessage('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submissionStatus === 'sending') return;

    setSubmissionStatus('sending');
    setErrorMessage('');

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      const errDetail = 'VITE_WEB3FORMS_ACCESS_KEY is not configured in environment variables.';
      console.error('Web3Forms Configuration Error:', errDetail);
      setErrorMessage('Form configuration error: Web3Forms access key is missing. Please check your setup.');
      setSubmissionStatus('error');
      return;
    }

    try {
      const formPayload = new FormData(e.target);
      formPayload.set('access_key', accessKey);
      formPayload.set('subject', 'New Contact Inquiry – Zivaro Global Research');
      formPayload.set('from_name', 'Zivaro Global Research Website');
      formPayload.set('replyto', formData.email);
      formPayload.set('firstName', formData.firstName);
      formPayload.set('lastName', formData.lastName);
      formPayload.set('email', formData.email);
      formPayload.set('phone', formData.phone);
      formPayload.set('service', formData.service || 'Not specified');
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
        setSubmissionStatus('success');
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          service: '',
          message: '',
        });
      } else {
        console.error('Web3Forms submission failed:', data);
        setErrorMessage(data.message || 'Failed to submit inquiry. Please try again.');
        setSubmissionStatus('error');
      }
    } catch (err) {
      console.error('Web3Forms submission network error:', err);
      setErrorMessage('Network connection error. Please verify your connection and try again.');
      setSubmissionStatus('error');
    }
  };

  return (
    <div className="page-contact">
      <PageHeader
        eyebrow="DIRECT ENGAGEMENT"
        title="Start a Research Brief"
        lead="Share your target audience, markets, and timeline. A senior director responds with feasibility within 24 hours."
        breadcrumb="Contact"
      />

      {/* Main Contact Section on Mist (Zero Redundant Double Header) */}
      <section className="section zivaro-grad-mist">
        <div className="wrap">
          <div 
            style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
              gap: 'clamp(36px, 5vw, 64px)',
              alignItems: 'flex-start',
            }}
          >
            {/* Left Column: Direct Channels & Information */}
            <div>
              {/* Headquarters & Operational Hubs Card */}
              <div 
                style={{ 
                  display: 'flex', 
                  gap: '16px', 
                  marginBottom: '24px',
                  padding: '20px',
                  background: '#FFFFFF',
                  borderRadius: '16px',
                  border: '1px solid var(--line)',
                  boxShadow: '0 10px 28px -14px rgba(11, 31, 58, 0.08)',
                }}
              >
                <div 
                  style={{ 
                    width: '44px', 
                    height: '44px', 
                    borderRadius: '12px', 
                    background: 'var(--tint)', 
                    display: 'grid', 
                    placeItems: 'center', 
                    color: 'var(--cyan-700)',
                    flexShrink: 0,
                  }}
                >
                  <MapPin style={{ width: '22px', height: '22px' }} />
                </div>
                <div>
                  <div style={{ fontSize: '0.82rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--muted)', marginBottom: '4px' }}>
                    Operational Hubs &amp; Registered HQ
                  </div>
                  <div style={{ fontSize: '0.98rem', color: 'var(--navy)', fontWeight: 600, lineHeight: '1.5' }}>
                    UAE &amp; India — Dubai, UAE · Chennai &amp; Bangalore, India<br />
                    <span style={{ fontWeight: 400, color: 'var(--text)', fontSize: '0.9rem' }}>
                      Zivaro Global Research Pvt Ltd, Chennai, Tamil Nadu 600118, India
                    </span>
                  </div>
                </div>
              </div>

              {/* Email Card */}
              <div 
                style={{ 
                  display: 'flex', 
                  gap: '16px', 
                  marginBottom: '28px',
                  padding: '20px',
                  background: '#FFFFFF',
                  borderRadius: '16px',
                  border: '1px solid var(--line)',
                  boxShadow: '0 10px 28px -14px rgba(11, 31, 58, 0.08)',
                }}
              >
                <div 
                  style={{ 
                    width: '44px', 
                    height: '44px', 
                    borderRadius: '12px', 
                    background: 'var(--tint)', 
                    display: 'grid', 
                    placeItems: 'center', 
                    color: 'var(--cyan-700)',
                    flexShrink: 0,
                  }}
                >
                  <Mail style={{ width: '22px', height: '22px' }} />
                </div>
                <div>
                  <div style={{ fontSize: '0.82rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--muted)', marginBottom: '4px' }}>
                    Email Channel
                  </div>
                  <div style={{ display: 'grid', gap: '4px' }}>
                    <a 
                      href="mailto:sales@zivaroresearch.com" 
                      style={{ fontSize: '0.98rem', color: 'var(--cyan-700)', fontWeight: 600, textDecoration: 'underline' }}
                    >
                      sales@zivaroresearch.com
                    </a>
                  </div>
                </div>
              </div>

              {/* Phone Card */}
              <div 
                style={{ 
                  display: 'flex', 
                  gap: '16px', 
                  marginBottom: '32px',
                  padding: '20px',
                  background: '#FFFFFF',
                  borderRadius: '16px',
                  border: '1px solid var(--line)',
                  boxShadow: '0 10px 28px -14px rgba(11, 31, 58, 0.08)',
                }}
              >
                <div 
                  style={{ 
                    width: '44px', 
                    height: '44px', 
                    borderRadius: '12px', 
                    background: 'var(--tint)', 
                    display: 'grid', 
                    placeItems: 'center', 
                    color: 'var(--cyan-700)',
                    flexShrink: 0,
                  }}
                >
                  <Phone style={{ width: '22px', height: '22px' }} />
                </div>
                <div>
                  <div style={{ fontSize: '0.82rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--muted)', marginBottom: '6px' }}>
                    Direct Telephone Lines
                  </div>
                  <div style={{ display: 'grid', gap: '6px' }}>
                    <div style={{ fontSize: '0.98rem', color: 'var(--navy)', fontWeight: 600 }}>
                      <span style={{ color: 'var(--muted)', fontWeight: 700, fontSize: '0.82rem', textTransform: 'uppercase', letterSpacing: '0.04em', marginRight: '8px' }}>
                        UAE:
                      </span>
                      <a href="tel:+971566630809" style={{ color: 'var(--navy)', fontWeight: 600 }}>
                        +971566630809
                      </a>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', fontSize: '0.98rem', color: 'var(--navy)', fontWeight: 600 }}>
                      <span style={{ color: 'var(--muted)', fontWeight: 700, fontSize: '0.82rem', textTransform: 'uppercase', letterSpacing: '0.04em', flexShrink: 0 }}>
                        India:
                      </span>
                      <div style={{ display: 'grid', gap: '4px' }}>
                        <a href="tel:+919962341868" style={{ fontSize: '0.98rem', color: 'var(--navy)', fontWeight: 600 }}>
                          +91 99623 41868
                        </a>
                        <a href="tel:+919663292292" style={{ fontSize: '0.98rem', color: 'var(--navy)', fontWeight: 600 }}>
                          +91 96632 92292
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Swift Response Promise */}
              <div 
                style={{ 
                  padding: '20px', 
                  background: 'var(--tint)', 
                  borderRadius: '16px', 
                  borderLeft: '4px solid var(--cyan-700)',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '12px',
                }}
              >
                <Clock style={{ width: '20px', height: '20px', color: 'var(--cyan-700)', flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <div style={{ fontWeight: 700, color: 'var(--navy)', marginBottom: '4px' }}>
                    Swift Response Promise
                  </div>
                  <div style={{ fontSize: '0.9rem', color: 'var(--text)', lineHeight: '1.5' }}>
                    All project requests and RFPs are acknowledged within 24 business hours by an industry analyst.
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Form */}
            <div>
              <div 
                style={{ 
                  background: '#FFFFFF', 
                  borderRadius: '24px', 
                  padding: 'clamp(28px, 4vw, 40px)', 
                  border: '1px solid var(--line)',
                  boxShadow: 'var(--shadow)',
                }}
              >
                <h3 style={{ fontSize: '1.6rem', color: 'var(--navy)', marginBottom: '8px' }}>
                  Send an Inquiry
                </h3>
                <p style={{ color: 'var(--text)', fontSize: '0.95rem', marginBottom: '28px' }}>
                  Fill in your details below and our sector specialists will connect with you promptly.
                </p>

                {submissionStatus === 'success' ? (
                  <div 
                    style={{ 
                      padding: '36px 24px', 
                      textAlign: 'center', 
                      background: 'var(--soft)', 
                      borderRadius: '16px',
                      border: '1px solid var(--line)' 
                    }}
                  >
                    <CheckCircle2 style={{ width: '48px', height: '48px', color: 'var(--cyan-700)', margin: '0 auto 16px' }} />
                    <h4 style={{ fontSize: '1.3rem', color: 'var(--navy)', marginBottom: '8px' }}>
                      Inquiry Dispatched
                    </h4>
                    <p style={{ color: 'var(--text)', fontSize: '0.94rem', lineHeight: '1.6', marginBottom: '20px' }}>
                      Thank you for contacting Zivaro Global Research. Your inquiry has been delivered successfully. Our research directors will review your parameters and respond within 24 business hours.
                    </p>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => {
                        setSubmissionStatus('idle');
                        setFormData({
                          firstName: '',
                          lastName: '',
                          email: '',
                          phone: '',
                          service: '',
                          message: '',
                        });
                      }}
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '18px' }}>
                    {/* Web3Forms Honeypot Spam Protection */}
                    <input 
                      type="checkbox" 
                      name="botcheck" 
                      className="hidden" 
                      style={{ display: 'none' }} 
                      tabIndex={-1} 
                      autoComplete="off" 
                    />

                    {/* Submission Error Banner */}
                    {submissionStatus === 'error' && (
                      <div 
                        role="alert"
                        style={{ 
                          display: 'flex',
                          alignItems: 'center',
                          gap: '10px',
                          padding: '12px 16px', 
                          borderRadius: '10px', 
                          background: '#FEF2F2', 
                          border: '1px solid #FECACA', 
                          color: '#991B1B', 
                          fontSize: '0.9rem', 
                          lineHeight: '1.5',
                        }}
                      >
                        <AlertCircle style={{ width: '18px', height: '18px', flexShrink: 0 }} />
                        <span>{errorMessage || 'There was an issue sending your inquiry. Please try again.'}</span>
                      </div>
                    )}

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px' }}>
                      <div>
                        <label 
                          htmlFor="firstName" 
                          style={{ display: 'block', fontSize: '0.86rem', fontWeight: 600, color: 'var(--navy)', marginBottom: '6px' }}
                        >
                          First Name <span style={{ color: '#E11D48' }}>*</span>
                        </label>
                        <input
                          id="firstName"
                          name="firstName"
                          type="text"
                          required
                          value={formData.firstName}
                          onChange={handleChange}
                          placeholder="e.g. John"
                          style={{
                            width: '100%',
                            padding: '12px 14px',
                            borderRadius: '10px',
                            border: '1px solid var(--line)',
                            background: 'var(--soft)',
                            fontSize: '0.95rem',
                            color: 'var(--navy)',
                            outline: 'none',
                          }}
                        />
                      </div>

                      <div>
                        <label 
                          htmlFor="lastName" 
                          style={{ display: 'block', fontSize: '0.86rem', fontWeight: 600, color: 'var(--navy)', marginBottom: '6px' }}
                        >
                          Last Name
                        </label>
                        <input
                          id="lastName"
                          name="lastName"
                          type="text"
                          value={formData.lastName}
                          onChange={handleChange}
                          placeholder="e.g. Doe"
                          style={{
                            width: '100%',
                            padding: '12px 14px',
                            borderRadius: '10px',
                            border: '1px solid var(--line)',
                            background: 'var(--soft)',
                            fontSize: '0.95rem',
                            color: 'var(--navy)',
                            outline: 'none',
                          }}
                        />
                      </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px' }}>
                      <div>
                        <label 
                          htmlFor="email" 
                          style={{ display: 'block', fontSize: '0.86rem', fontWeight: 600, color: 'var(--navy)', marginBottom: '6px' }}
                        >
                          Email Address <span style={{ color: '#E11D48' }}>*</span>
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="john@example.com"
                          style={{
                            width: '100%',
                            padding: '12px 14px',
                            borderRadius: '10px',
                            border: '1px solid var(--line)',
                            background: 'var(--soft)',
                            fontSize: '0.95rem',
                            color: 'var(--navy)',
                            outline: 'none',
                          }}
                        />
                      </div>

                      <div>
                        <label 
                          htmlFor="phone" 
                          style={{ display: 'block', fontSize: '0.86rem', fontWeight: 600, color: 'var(--navy)', marginBottom: '6px' }}
                        >
                          Phone Number <span style={{ color: '#E11D48' }}>*</span>
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+91 99999 99999"
                          style={{
                            width: '100%',
                            padding: '12px 14px',
                            borderRadius: '10px',
                            border: '1px solid var(--line)',
                            background: 'var(--soft)',
                            fontSize: '0.95rem',
                            color: 'var(--navy)',
                            outline: 'none',
                          }}
                        />
                      </div>
                    </div>

                    <div>
                      <label 
                        htmlFor="service" 
                        style={{ display: 'block', fontSize: '0.86rem', fontWeight: 600, color: 'var(--navy)', marginBottom: '6px' }}
                      >
                        Service of Interest
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        style={{
                          width: '100%',
                          padding: '12px 14px',
                          borderRadius: '10px',
                          border: '1px solid var(--line)',
                          background: 'var(--soft)',
                          fontSize: '0.95rem',
                          color: 'var(--navy)',
                          outline: 'none',
                        }}
                      >
                        <option value="">Select a research service...</option>
                        <option value="Pharmaceutical Market Intelligence">Pharmaceutical Market Intelligence</option>
                        <option value="Healthcare Professional Research">Healthcare Professional Research</option>
                        <option value="Patient Insights & Experience Research">Patient Insights &amp; Experience Research</option>
                        <option value="Medical Device & Diagnostics Research">Medical Device &amp; Diagnostics Research</option>
                        <option value="Market Opportunity Assessment">Market Opportunity Assessment</option>
                        <option value="Market Entry & Expansion Strategy">Market Entry &amp; Expansion Strategy</option>
                        <option value="Customer Experience & Satisfaction Research">Customer Experience &amp; Satisfaction Research</option>
                        <option value="Competitive Intelligence">Competitive Intelligence</option>
                        <option value="Analytics & Strategic Consulting">Analytics &amp; Strategic Consulting</option>
                        <option value="Other Bespoke Scope">Other Bespoke Scope</option>
                      </select>
                    </div>

                    <div>
                      <label 
                        htmlFor="message" 
                        style={{ display: 'block', fontSize: '0.86rem', fontWeight: 600, color: 'var(--navy)', marginBottom: '6px' }}
                      >
                        Your Message / Brief <span style={{ color: '#E11D48' }}>*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        required
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Briefly describe your objectives, target geography, or sample requirements..."
                        style={{
                          width: '100%',
                          padding: '12px 14px',
                          borderRadius: '10px',
                          border: '1px solid var(--line)',
                          background: 'var(--soft)',
                          fontSize: '0.95rem',
                          color: 'var(--navy)',
                          outline: 'none',
                          resize: 'vertical',
                          fontFamily: 'inherit',
                        }}
                      />
                    </div>

                    <button
                      type="submit"
                      className="btn btn-primary"
                      disabled={submissionStatus === 'sending'}
                      style={{ 
                        width: '100%', 
                        justifyContent: 'center',
                        cursor: submissionStatus === 'sending' ? 'not-allowed' : 'pointer',
                        opacity: submissionStatus === 'sending' ? 0.75 : 1,
                      }}
                    >
                      <span>{submissionStatus === 'sending' ? 'Sending Inquiry...' : 'Submit Inquiry'}</span>
                      <span className="arr">
                        <Send style={{ width: '16px', height: '16px' }} />
                      </span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
