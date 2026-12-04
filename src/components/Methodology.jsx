import React, { useEffect, useRef } from 'react';
import { gsap, isReducedMotion } from '../utils/gsap';

export default function Methodology() {
  const containerRef = useRef(null);

  const stages = [
    {
      num: 'Stage 01 · Strategic Scoping',
      title: 'Research Designed Around Business Impact',
      description:
        'Aligning on strategic decisions upfront to craft customized methodologies for Healthcare and B2B realities.',
      image: '/assets/img/about-consulting-meeting.webp',
      imgW: 736,
      imgH: 736,
      tags: ['Objective alignment', 'Customized methodology', 'Healthcare & B2B rigor'],
    },
    {
      num: 'Stage 02 · Statistical Confidence',
      title: 'Quantitative Research',
      description:
        'Representative surveys and multi-country tracking programs engineered for statistical confidence at scale.',
      image: '/assets/img/hero-abstract-network.webp',
      imgW: 626,
      imgH: 469,
      tags: [
        'CATI',
        'CAWI',
        'CAPI',
        'Mobile Research',
        'Longitudinal Tracking',
        'Multi-Country Programs',
      ],
    },
    {
      num: 'Stage 03 · Deeper Context',
      title: 'Qualitative Research',
      description:
        'Uncovering the motivations, clinical perceptions, and decision dynamics behind complex stakeholder behaviors.',
      image: '/assets/img/consumer-satisfaction.webp',
      imgW: 800,
      imgH: 1200,
      tags: [
        'In-Depth Interviews (IDIs)',
        'Focus Group Discussions',
        'KOL Interviews',
        'Ethnographic Research',
        'Online Communities',
      ],
    },
    {
      num: 'Stage 04 · Intelligence Into Action',
      title: 'Analytics & Strategic Consulting',
      description:
        'Translating primary research into predictive forecasting, segmentation, and intuitive executive dashboards.',
      image: '/assets/img/technology-telecommunications.webp',
      imgW: 735,
      imgH: 490,
      tags: [
        'Market Sizing & Forecasting',
        'Segmentation',
        'Conjoint Analysis',
        'Driver Analysis',
        'Predictive Analytics',
        'Executive Dashboards',
      ],
    },
  ];

  useEffect(() => {
    if (isReducedMotion()) return;
    const wrap = containerRef.current;
    if (!wrap) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.methodology-card');
      if (cards.length > 0) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.08,
            duration: 0.65,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: '.methodology-grid',
              start: 'top 86%',
              once: true,
            },
          }
        );
      }
    }, wrap);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="section process zivaro-grad-feature relative z-10 w-full py-10 sm:py-16 lg:py-24 overflow-x-clip scroll-mt-24"
      id="process"
      ref={containerRef}
    >
      {/* Navy Diagonal Beam & Bottom-Right Radial Gold Ambient Glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 overflow-hidden pointer-events-none z-0"
      >
        <div
          className="zivaro-feature-beam absolute -top-[18%] left-[12%] h-[140%] w-[38%] -skew-x-[24deg] bg-gradient-to-b from-white/[0.08] via-white/[0.03] to-transparent"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 90% 90%, rgba(200,162,77,0.18), transparent 45%)',
          }}
        />
      </div>

      <div className="wrap relative z-10">
        {/* Clean Flex Header (Zero Empty Vertical Void Below) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-6 sm:mb-10 lg:mb-14">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 font-head font-semibold text-xs uppercase tracking-[0.08em] px-3.5 py-1.5 rounded-full bg-white/10 border border-[#C8A24D]/35 text-[#F3D78B] mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C8A24D]" aria-hidden="true" />
              <span>Our Methodological Excellence</span>
            </span>
            <h2 className="t1 !text-white !mb-0">Methodologies Built for Decisions</h2>
            <p className="mt-3 text-sm sm:text-base text-[#DCE6F4] max-w-xl leading-relaxed">
              Multi-modal quantitative rigor, specialist qualitative depth, and predictive analytics engineered for senior decision-makers.
            </p>
          </div>

          <div className="shrink-0">
            <a
              href="/process"
              className="btn btn-sm w-full sm:w-auto justify-center !bg-white/10 !text-white border border-white/25 hover:!border-[#C8A24D] hover:!bg-[#C8A24D] hover:!text-[#0B1F3A] backdrop-blur-md transition-colors duration-300"
            >
              <span>Explore Full Methodology</span>
              <span className="arr" aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        {/* Balanced Non-Overlapping Responsive Grid */}
        <div className="methodology-grid mt-0 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {stages.map((st) => (
            <article
              key={st.num}
              className="methodology-card flex flex-col justify-between bg-[#0B1F3A]/90 border border-white/15 hover:border-[#C8A24D]/60 rounded-2xl overflow-hidden shadow-xl transition-colors duration-300"
            >
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#C8A24D]/15 border border-[#C8A24D]/45 text-[#F3D78B] text-xs font-semibold tracking-wider uppercase mb-4">
                    {st.num}
                  </span>
                  <h3 className="text-white text-2xl sm:text-3xl font-bold tracking-tight leading-tight mb-3">
                    {st.title}
                  </h3>
                  <p className="text-[#DCE6F4] text-sm sm:text-base leading-relaxed mb-5">
                    {st.description}
                  </p>
                </div>

                <ul className="flex flex-wrap gap-2">
                  {st.tags.map((tag, tIdx) => (
                    <li
                      key={tIdx}
                      className="bg-white/10 border border-white/20 text-white text-xs sm:text-sm px-3.5 py-1.5 rounded-full font-medium"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="w-full aspect-[16/10] overflow-hidden border-t border-white/10 bg-[#08162B]">
                <img
                  src={st.image}
                  alt={st.title}
                  width={st.imgW}
                  height={st.imgH}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover rounded-b-2xl block"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
