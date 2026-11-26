import React, { useEffect } from 'react';
import PageHeader from '../components/PageHeader';
import { useRouter } from '../utils/router';
import {
  Compass,
  BarChart3,
  Smile,
  Layers,
  ShieldAlert,
  DollarSign,
  PieChart,
  Users,
  CheckCircle2,
  ArrowRight,
  Cpu,
  LineChart,
} from 'lucide-react';

const HEALTHCARE_SERVICES = [
  {
    num: '01',
    title: 'Pharmaceutical Market Intelligence',
    desc: 'Decode therapy evolution, prescribing drivers, brand performance, and launch readiness across regional pharma markets.',
    icon: Compass,
    points: [
      'Market dynamics & demand sizing',
      'Physician prescribing behavior',
      'Patient treatment pathways',
      'Launch readiness & competition',
    ],
  },
  {
    num: '02',
    title: 'Healthcare Professional Research',
    desc: 'Engage physicians, specialists, pharmacists, and hospital leaders on clinical choices and adoption.',
    icon: Users,
    points: [
      'GPs, specialists & surgeons',
      'Nurses & clinical pharmacists',
      'Hospital & health system leaders',
    ],
  },
  {
    num: '03',
    title: 'Patient Insights & Experience Research',
    desc: 'Map diagnostic journeys, adherence drivers, and unmet care needs to elevate health outcomes.',
    icon: Smile,
    points: [
      'Disease awareness & diagnosis',
      'Treatment adherence & outcomes',
      'Healthcare accessibility barriers',
    ],
  },
  {
    num: '04',
    title: 'Medical Device & Diagnostics Research',
    desc: 'Evaluate clinical acceptance, hospital procurement, and usability to accelerate medtech commercial adoption.',
    icon: Layers,
    points: [
      'Adoption & access barriers',
      'Clinical & usability testing',
      'Hospital procurement dynamics',
    ],
  },
];

const B2B_SERVICES = [
  {
    num: '05',
    title: 'Market Opportunity Assessment',
    desc: 'Quantify market size, growth potential, and regulatory barriers before committing expansion capital.',
    icon: BarChart3,
    points: [
      'Market sizing & growth',
      'Competitive intensity mapping',
      'Entry & regulatory factors',
    ],
  },
  {
    num: '06',
    title: 'Market Entry & Expansion Strategy',
    desc: 'Design go-to-market pathways, partner ecosystems, and segment priorities across GCC and APAC.',
    icon: DollarSign,
    points: [
      'Target segment prioritization',
      'Route-to-market models',
      'Local readiness & partnerships',
    ],
  },
  {
    num: '07',
    title: 'Customer Experience & Satisfaction Research',
    desc: 'Measure enterprise loyalty, service effort, and relationship strength to drive measurable retention.',
    icon: PieChart,
    points: [
      'Account loyalty & advocacy',
      'Service quality & effort',
      'Executive driver dashboards',
    ],
  },
  {
    num: '08',
    title: 'Competitive Intelligence',
    desc: 'Track competitor strategies, product differentiation, and emerging disruptions across fast-moving markets.',
    icon: ShieldAlert,
    points: [
      'Competitor strategy tracking',
      'Strengths & positioning gaps',
      'Emerging market disruptions',
    ],
  },
];

const METHODOLOGY_BLOCKS = [
  {
    tag: 'Quantitative Fieldwork',
    title: 'Quantitative Research',
    desc: 'Statistically representative surveys and tracking studies engineered across multi-country enterprise and clinical samples.',
    icon: BarChart3,
    points: [
      'CATI & CAWI Multi-Country Surveys',
      'CAPI & Mobile Field Research',
      'Longitudinal Brand Tracking',
      'Centralized Multi-Market Governance',
    ],
  },
  {
    tag: 'Qualitative Depth',
    title: 'Qualitative Research',
    desc: 'Uncover clinical motivations, stakeholder beliefs, and decision context behind complex market behaviors.',
    icon: Cpu,
    points: [
      'In-Depth Interviews (IDIs)',
      'Focus Group Discussions (FGDs)',
      'Key Opinion Leader (KOL) Consultations',
      'Ethnography & Online Communities',
    ],
  },
];

const ANALYTICS_PILLARS = [
  {
    title: 'Market Sizing & Forecasting',
    desc: 'Evidence-backed demand projections, addressable revenue modeling, and growth scenario planning.',
  },
  {
    title: 'Segmentation & Profiling',
    desc: 'Actionable physician, patient, and enterprise buyer segments aligned with commercial positioning.',
  },
  {
    title: 'Conjoint & Driver Analysis',
    desc: 'Attribute trade-off modeling and satisfaction drivers guiding pricing, formulation, and CX.',
  },
  {
    title: 'Predictive Analytics & BI Dashboards',
    desc: 'Forward-looking market models and intuitive executive dashboards built for rapid action.',
  },
];

function CapabilityCard({ item, onInquire }) {
  const IconComp = item.icon;
  return (
    <article className="bg-[#FFFFFF] rounded-2xl border border-[#DCE3EC] hover:border-[#C8A24D] transition-colors duration-300 p-7 flex flex-col justify-between shadow-[0_12px_30px_-14px_rgba(11,31,58,0.08)]">
      <div>
        <div className="flex items-center justify-between mb-5">
          <div className="w-12 h-12 rounded-xl bg-[#F9F5EB] border border-[#DCE3EC] flex items-center justify-center text-[#8F6F28]">
            <IconComp className="w-6 h-6" />
          </div>
          <span className="font-head text-xs font-bold tracking-wider text-[#64748B]">
            {item.num}
          </span>
        </div>

        <h3 className="text-xl font-bold text-[#0B1F3A] mb-2.5 leading-snug">
          {item.title}
        </h3>

        <p className="text-sm text-[#475569] leading-relaxed mb-5">
          {item.desc}
        </p>

        <div className="border-t border-[#DCE3EC] pt-4 mb-6">
          <ul className="space-y-2">
            {item.points.map((pt) => (
              <li key={pt} className="flex items-center gap-2.5 text-sm text-[#0B1F3A]">
                <CheckCircle2 className="w-4 h-4 text-[#8F6F28] shrink-0" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <button
        type="button"
        className="btn btn-secondary btn-sm w-full justify-center"
        onClick={onInquire}
      >
        <span>Inquire About This Capability</span>
        <span className="arr">
          <ArrowRight className="w-3.5 h-3.5" />
        </span>
      </button>
    </article>
  );
}

export default function ServicesPage() {
  const { navigate } = useRouter();

  useEffect(() => {
    document.title = 'Research Capabilities — Zivaro Global Research';
  }, []);

  return (
    <div className="page-services">
      <PageHeader
        eyebrow="CAPABILITIES"
        title="Research Capabilities"
        lead="Customized quantitative, qualitative, and analytical programs built for Healthcare and B2B decisions."
        breadcrumb="Capabilities"
      />

      {/* 1. Healthcare Research (#healthcare) on Mist */}
      <section id="healthcare" className="section zivaro-grad-mist scroll-mt-28">
        <div className="wrap">
          <div className="mb-8">
            <span className="eyebrow !bg-white/85 border border-[#C8A24D]/35">Practice 01</span>
            <h2 className="t1">Healthcare Research</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {HEALTHCARE_SERVICES.map((item) => (
              <CapabilityCard key={item.num} item={item} onInquire={() => navigate('/contact')} />
            ))}
          </div>
        </div>
      </section>

      {/* 2. B2B Market Intelligence (#b2b) on Crisp White */}
      <section id="b2b" className="section bg-[#FFFFFF] scroll-mt-28">
        <div className="wrap">
          <div className="mb-8">
            <span className="eyebrow">Practice 02</span>
            <h2 className="t1">B2B Market Intelligence</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {B2B_SERVICES.map((item) => (
              <CapabilityCard key={item.num} item={item} onInquire={() => navigate('/contact')} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Methodologies (#methodologies) on Mist */}
      <section id="methodologies" className="section zivaro-grad-mist scroll-mt-28">
        <div className="wrap">
          <div className="mb-8">
            <span className="eyebrow !bg-white/85 border border-[#C8A24D]/35">Fieldwork &amp; Collection</span>
            <h2 className="t1">Methodologies (Quant &amp; Qual)</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {METHODOLOGY_BLOCKS.map((blk) => {
              const IconComp = blk.icon;
              return (
                <article
                  key={blk.title}
                  className="bg-[#FFFFFF] rounded-2xl border border-[#DCE3EC] hover:border-[#C8A24D] transition-colors duration-300 p-7 sm:p-8 shadow-[0_14px_34px_-16px_rgba(11,31,58,0.1)] flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-11 h-11 rounded-xl bg-[#0B1F3A] flex items-center justify-center text-[#C8A24D]">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-bold uppercase tracking-widest text-[#8F6F28]">
                        {blk.tag}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-[#0B1F3A] mb-2.5">{blk.title}</h3>
                    <p className="text-sm text-[#475569] leading-relaxed mb-6">{blk.desc}</p>
                    <ul className="space-y-2.5 border-t border-[#DCE3EC] pt-5">
                      {blk.points.map((pt) => (
                        <li key={pt} className="flex items-center gap-2.5 text-sm font-medium text-[#0B1F3A]">
                          <CheckCircle2 className="w-4 h-4 text-[#C8A24D] shrink-0" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Analytics & Strategic Advisory (#analytics) on Crisp White */}
      <section id="analytics" className="section bg-[#FFFFFF] scroll-mt-28">
        <div className="wrap">
          <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="eyebrow">Decision Science</span>
              <h2 className="t1">Analytics &amp; Advisory</h2>
            </div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#8F6F28]">
              <LineChart className="w-4 h-4 text-[#C8A24D]" />
              <span>Predictive &amp; Executive BI</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ANALYTICS_PILLARS.map((pillar, idx) => (
              <div
                key={pillar.title}
                className="rounded-2xl bg-gradient-to-br from-[#F8FAFD] to-[#F9F4E8] border border-[#DCE3EC] hover:border-[#C8A24D] transition-colors duration-300 p-6"
              >
                <span className="text-xs font-mono font-bold text-[#8F6F28] block mb-2.5">
                  0{idx + 1}
                </span>
                <h3 className="text-lg font-bold text-[#0B1F3A] mb-2">{pillar.title}</h3>
                <p className="text-sm text-[#475569] leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pre-Footer Custom Scope CTA (.zivaro-grad-gold) */}
      <section className="section zivaro-grad-gold border-t border-[#C8A24D]/45">
        <div className="wrap">
          <div className="text-center flex flex-col items-center max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-2 font-head font-bold text-[0.74rem] uppercase tracking-[0.08em] text-[#0B1F3A] bg-white/80 border border-[#C8A24D]/50 px-3.5 py-1.5 rounded-full mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#8F6F28]" />
              Bespoke Research Design
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0B1F3A] tracking-tight mb-4">
              Have a Custom Research Scope?
            </h2>
            <p className="text-base sm:text-lg text-[#0B1F3A]/85 leading-relaxed mb-8 font-medium">
              Our senior directors will design a methodology tailored to your objectives, markets, and timeline.
            </p>
            <button
              type="button"
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-[#0B1F3A] text-white hover:bg-[#163A6B] font-semibold text-sm sm:text-base transition-colors shadow-[0_14px_30px_-10px_rgba(11,31,58,0.4)]"
              onClick={() => navigate('/contact')}
            >
              <span>Discuss Your Requirements</span>
              <ArrowRight className="w-4 h-4 text-[#C8A24D]" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
