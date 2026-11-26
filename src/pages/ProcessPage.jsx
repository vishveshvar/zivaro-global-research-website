import React, { useEffect } from 'react';
import PageHeader from '../components/PageHeader';
import { useRouter } from '../utils/router';
import { 
  Search, 
  Layers, 
  Cpu, 
  Award, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight,
  FileCheck2,
  Lock,
  Workflow
} from 'lucide-react';

export default function ProcessPage() {
  const { navigate } = useRouter();

  useEffect(() => {
    document.title = 'Research Methodology & Process — Zivaro Global Research';
  }, []);

  const stages = [
    {
      num: 'Stage 01 · Strategic Scoping & Design',
      title: 'Research Designed Around Business Impact',
      tagline: "Every engagement begins with a clear understanding of the client's strategic objectives, followed by a customized methodology tailored to Healthcare and B2B realities.",
      icon: Search,
      deliverables: 'Methodology Brief & Sampling Protocol',
      points: [
        'Strategic objective alignment & decision-oriented scoping',
        'Customized methodology design (Quantitative, Qualitative, or Hybrid)',
        'Healthcare & B2B stakeholder feasibility and target quota definition',
        'Centralized multi-country project governance across GCC, Middle East & APAC',
      ],
    },
    {
      num: 'Stage 02 · Statistical Confidence at Scale',
      title: 'Quantitative Research',
      tagline: 'Quantitative research provides the statistical confidence required to make informed decisions across healthcare professionals, business leaders, and multi-country markets.',
      icon: Layers,
      deliverables: 'Verified Quantitative Datasets & Multi-Country Logs',
      points: [
        'Computer-Assisted Telephone Interviewing (CATI) & Computer-Assisted Web Interviewing (CAWI)',
        'Computer-Assisted Personal Interviewing (CAPI) & Mobile Research',
        'Longitudinal Tracking Studies for brand performance and sentiment over time',
        'Multi-Country Research Programs across GCC, Middle East, and APAC',
      ],
    },
    {
      num: 'Stage 03 · Context & Deeper Exploration',
      title: 'Qualitative Research',
      tagline: 'Understanding human behavior requires context, exploration, and deeper engagement—uncovering the motivations, perceptions, attitudes, and emotions influencing decision-making.',
      icon: Cpu,
      deliverables: 'Qualitative Synthesis & Stakeholder Insights',
      points: [
        'In-Depth Interviews (IDIs) with physicians, patients, executives, policymakers, and industry experts',
        'Focus Group Discussions & Online Communities for targeted stakeholder groups',
        'Key Opinion Leader (KOL) Interviews to understand evolving treatment landscapes',
        'Ethnographic Research observing real-world environments and behaviors',
      ],
    },
    {
      num: 'Stage 04 · Turning Intelligence into Action',
      title: 'Analytics & Strategic Consulting',
      tagline: 'Zivaro combines research expertise with advanced analytics and consulting capabilities to help clients maximize the impact of their investments and initiatives.',
      icon: Award,
      deliverables: 'Executive Dashboards & Strategic Advisory Deck',
      points: [
        'Market Sizing & Forecasting and Segmentation & Customer Profiling',
        'Conjoint Analysis & Driver Analysis for product and satisfaction optimization',
        'Predictive Analytics anticipating future market behaviors and opportunities',
        'Executive Dashboards & Business Intelligence for faster decision-making',
      ],
    },
  ];

  return (
    <div className="page-process">
      <PageHeader
        eyebrow="Research Architecture"
        title="Our Research Process &amp; Methodology"
        lead="Every Zivaro engagement follows an exhaustive 4-stage analytical lifecycle, combining primary fieldwork rigor with advanced quantitative validation and board-level strategic advisory."
        breadcrumb="Process"
      />

      {/* 4 Stages Detailed Section on Mist */}
      <section className="section zivaro-grad-mist">
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="eyebrow !bg-white/85 border border-[#C8A24D]/35">Rigorous Governance</span>
              <h2 className="t1">Methodical Governance from Discovery to Executive Action</h2>
            </div>
            <p className="lead">
              Our systematic framework ensures transparency, reproducibility, and uncompromised analytical integrity across every study phase.
            </p>
          </div>

          <div style={{ display: 'grid', gap: '36px', marginTop: '40px' }}>
            {stages.map((stg) => {
              const IconComp = stg.icon;
              return (
                <div 
                  key={stg.num}
                  style={{
                    background: '#FFFFFF',
                    borderRadius: '24px',
                    border: '1px solid var(--line)',
                    padding: 'clamp(28px, 4vw, 44px)',
                    boxShadow: '0 12px 32px -12px rgba(11, 31, 58, 0.08)',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: ' clamp(24px, 4vw, 48px)',
                    alignItems: 'center',
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '16px' }}>
                      <div 
                        style={{ 
                          width: '46px', 
                          height: '46px', 
                          borderRadius: '12px', 
                          background: 'var(--tint)', 
                          display: 'grid', 
                          placeItems: 'center', 
                          color: 'var(--cyan-700)' 
                        }}
                      >
                        <IconComp style={{ width: '22px', height: '22px' }} />
                      </div>
                      <span 
                        style={{ 
                          fontFamily: 'var(--font-head)', 
                          fontSize: '0.86rem', 
                          fontWeight: 700, 
                          color: 'var(--cyan-700)',
                          letterSpacing: '0.08em',
                          textTransform: 'uppercase',
                        }}
                      >
                        {stg.num}
                      </span>
                    </div>

                    <h3 style={{ fontSize: '1.75rem', color: 'var(--navy)', marginBottom: '10px' }}>
                      {stg.title}
                    </h3>

                    <p style={{ color: 'var(--text)', fontSize: '1.02rem', lineHeight: '1.6', marginBottom: '24px', fontWeight: 500 }}>
                      {stg.tagline}
                    </p>

                    <div style={{ marginBottom: '24px' }}>
                      <div style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--muted)', fontWeight: 700, marginBottom: '12px' }}>
                        Core Activities &amp; Validation Protocols
                      </div>
                      <ul style={{ display: 'grid', gap: '10px' }}>
                        {stg.points.map((pt, i) => (
                          <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.94rem', color: 'var(--text)' }}>
                            <CheckCircle2 style={{ width: '16px', height: '16px', color: 'var(--cyan-700)', flexShrink: 0, marginTop: '3px' }} />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div 
                      style={{ 
                        display: 'inline-flex', 
                        alignItems: 'center', 
                        gap: '8px', 
                        padding: '8px 14px', 
                        background: 'var(--soft)', 
                        borderRadius: '10px',
                        border: '1px solid var(--line)',
                        fontSize: '0.86rem',
                        color: 'var(--navy)',
                        fontWeight: 600,
                      }}
                    >
                      <FileCheck2 style={{ width: '16px', height: '16px', color: 'var(--cyan-700)' }} />
                      <span>Deliverable: {stg.deliverables}</span>
                    </div>
                  </div>

                  <div>
                    <div 
                      style={{ 
                        borderRadius: '20px', 
                        background: 'linear-gradient(135deg, #0B1F3A 0%, #122B4D 100%)',
                        border: '1px solid #1E3A5F',
                        padding: '32px 28px',
                        color: '#FFFFFF',
                        boxShadow: '0 16px 36px -12px rgba(11, 31, 58, 0.25)',
                      }}
                    >
                      <div style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#C8A24D', marginBottom: '10px' }}>
                        {stg.num}
                      </div>
                      <h4 style={{ fontSize: '1.25rem', color: '#FFFFFF', marginBottom: '12px' }}>
                        Key Deliverable
                      </h4>
                      <p style={{ fontSize: '0.96rem', color: '#DCE3EC', lineHeight: '1.6', marginBottom: '20px' }}>
                        {stg.deliverables}
                      </p>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                        {stg.points.map((pt, pIdx) => (
                          <span
                            key={pIdx}
                            style={{
                              fontSize: '0.78rem',
                              padding: '5px 10px',
                              borderRadius: '999px',
                              background: 'rgba(200, 162, 77, 0.14)',
                              border: '1px solid rgba(200, 162, 77, 0.35)',
                              color: '#DFBE6F',
                            }}
                          >
                            {pt.split('(')[0].split('with')[0].trim()}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Compliance & Standards Section (Crisp White) */}
      <section className="section bg-[#FFFFFF]">
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="eyebrow">Quality Standards</span>
              <h2 className="t1">Ethical Frameworks &amp; Analytical Governance</h2>
            </div>
            <p className="lead">
              Our research operations observe strict international compliance codes, protecting participant rights and guaranteeing data authenticity.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', marginTop: '36px' }}>
            <div style={{ background: '#FFFFFF', padding: '32px 28px', borderRadius: '20px', border: '1px solid var(--line)' }}>
              <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: 'var(--tint)', display: 'grid', placeItems: 'center', color: 'var(--cyan-700)', marginBottom: '18px' }}>
                <ShieldCheck style={{ width: '22px', height: '22px' }} />
              </div>
              <h3 style={{ fontSize: '1.2rem', color: 'var(--navy)', marginBottom: '10px' }}>ESOMAR Code Compliant</h3>
              <p style={{ color: 'var(--text)', fontSize: '0.94rem', lineHeight: '1.6' }}>
                100% adherence to the ICC/ESOMAR International Code on Market, Opinion and Social Research and Data Analytics.
              </p>
            </div>

            <div style={{ background: '#FFFFFF', padding: '32px 28px', borderRadius: '20px', border: '1px solid var(--line)' }}>
              <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: 'var(--tint)', display: 'grid', placeItems: 'center', color: 'var(--cyan-700)', marginBottom: '18px' }}>
                <Lock style={{ width: '22px', height: '22px' }} />
              </div>
              <h3 style={{ fontSize: '1.2rem', color: 'var(--navy)', marginBottom: '10px' }}>GDPR &amp; CCPA Data Ethics</h3>
              <p style={{ color: 'var(--text)', fontSize: '0.94rem', lineHeight: '1.6' }}>
                Strict participant consent, data encryption, pseudonymization, and secure retention protocols across all studies.
              </p>
            </div>

            <div style={{ background: '#FFFFFF', padding: '32px 28px', borderRadius: '20px', border: '1px solid var(--line)' }}>
              <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: 'var(--tint)', display: 'grid', placeItems: 'center', color: 'var(--cyan-700)', marginBottom: '18px' }}>
                <Workflow style={{ width: '22px', height: '22px' }} />
              </div>
              <h3 style={{ fontSize: '1.2rem', color: 'var(--navy)', marginBottom: '10px' }}>Triple-Check Audit Trail</h3>
              <p style={{ color: 'var(--text)', fontSize: '0.94rem', lineHeight: '1.6' }}>
                Automated logic checks, GPS-verified fieldwork timestamps, and independent back-checks on at least 20% of sample records.
              </p>
            </div>
          </div>

          <div style={{ marginTop: '48px', textAlign: 'center' }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => navigate('/contact')}
            >
              <span>Commission a Verified Study</span>
              <span className="arr">
                <ArrowRight style={{ width: '16px', height: '16px' }} />
              </span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
