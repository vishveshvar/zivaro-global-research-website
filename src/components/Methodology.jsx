import React, { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger, isReducedMotion } from '../utils/gsap';

export default function Methodology() {
  const containerRef = useRef(null);

  const stages = [
    {
      num: 'Stage 01 · Strategic Scoping',
      title: 'Research Designed Around Business Impact',
      description: 'Aligning on strategic decisions upfront to craft customized methodologies for Healthcare and B2B realities.',
      image: '/assets/img/about-consulting-meeting.webp',
      imgW: 736,
      imgH: 736,
      tags: ['Objective alignment', 'Customized methodology', 'Healthcare & B2B rigor'],
      isDark: false,
    },
    {
      num: 'Stage 02 · Statistical Confidence',
      title: 'Quantitative Research',
      description: 'Representative surveys and multi-country tracking programs engineered for statistical confidence at scale.',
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
      isDark: false,
    },
    {
      num: 'Stage 03 · Deeper Context',
      title: 'Qualitative Research',
      description: 'Uncovering the motivations, clinical perceptions, and decision dynamics behind complex stakeholder behaviors.',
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
      isDark: false,
    },
    {
      num: 'Stage 04 · Intelligence Into Action',
      title: 'Analytics & Strategic Consulting',
      description: 'Translating primary research into predictive forecasting, segmentation, and intuitive executive dashboards.',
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
      isDark: true,
    },
  ];

  useEffect(() => {
    if (isReducedMotion()) return;

    const wrap = containerRef.current;
    if (!wrap) return;

    const stack = wrap.querySelector('.stack');
    const stageEls = Array.from(wrap.querySelectorAll('.stack .stage'));
    if (!stack || stageEls.length < 2) return;

    const ctx = gsap.context(() => {
      const isWide = window.innerWidth >= 768;
      const BASE = isWide ? 92 : 80;
      const STEP = isWide ? 22 : 16;
      const SC = 0.045;
      const DIM = 0.14;
      const n = stageEls.length;
      const last = stageEls[n - 1];

      stack.classList.add('is-deck');
      const topOf = (i) => BASE + i * STEP;

      stageEls.forEach((st, i) => {
        gsap.set(st, { zIndex: i + 1 });
        if (i < n - 1) {
          ScrollTrigger.create({
            trigger: st,
            start: `top ${topOf(i)}px`,
            endTrigger: last,
            end: `top ${topOf(n - 1)}px`,
            pin: true,
            pinSpacing: false,
            refreshPriority: 1,
          });
        }

        gsap.from(st.querySelectorAll('.stage-text > *'), {
          y: 24,
          opacity: 0,
          stagger: 0.07,
          duration: 0.8,
          scrollTrigger: {
            trigger: st,
            start: 'top 80%',
            once: true,
          },
        });

        const img = st.querySelector('.stage-img');
        if (img) {
          gsap.from(img, {
            y: 40,
            scale: 0.96,
            opacity: 0,
            duration: 1,
            scrollTrigger: {
              trigger: st,
              start: 'top 85%',
              once: true,
            },
          });
        }
      });

      // Depth scaling and dimming as next cards arrive
      for (let j = 1; j < n; j++) {
        stageEls.slice(0, j).forEach((st, i) => {
          const d0 = j - 1 - i;
          const d1 = j - i;
          gsap.fromTo(
            st,
            { scale: 1 - d0 * SC, '--dim': Math.min(0.6, d0 * DIM) },
            {
              scale: 1 - d1 * SC,
              '--dim': Math.min(0.6, d1 * DIM),
              ease: 'none',
              immediateRender: false,
              scrollTrigger: {
                trigger: stageEls[j],
                start: 'top bottom',
                end: `top ${topOf(j)}px`,
                scrub: true,
              },
            }
          );
        });
      }
    }, wrap);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="section process zivaro-grad-feature"
      id="process"
      ref={containerRef}
      style={{ overflowX: 'clip' }}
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
        
        {/* Section Header */}
        <div className="section-head">
          <div>
            <span className="eyebrow !bg-white/10 border border-[#C8A24D]/35 !text-[#DFBE6F]">
              Our Methodological Excellence
            </span>
            <h2 className="t1 !text-white">Methodologies Built for Decisions</h2>
            <p className="mt-3 text-sm sm:text-base text-[#DCE3EC] max-w-xl leading-relaxed">
              Multi-modal quantitative rigor, specialist qualitative depth, and predictive analytics engineered for senior decision-makers.
            </p>
          </div>
          <div className="flex lg:justify-end">
            <a
              href="/process"
              className="btn btn-sm !bg-white/10 !text-white border border-white/25 hover:!border-[#C8A24D] hover:!bg-[#C8A24D] hover:!text-[#0B1F3A] backdrop-blur-md transition-colors duration-300"
            >
              <span>Explore Full Methodology</span>
              <span className="arr" aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        {/* Stacking Card Deck */}
        <div className="stack">
          {stages.map((st) => (
            <article 
              key={st.num} 
              className={`stage ${st.isDark ? 'stage-dark' : ''} transition-[border-color,transform] duration-300`}
            >
              <div className="stage-text">
                <span className="num">{st.num}</span>
                <h3>{st.title}</h3>
                <p>{st.description}</p>
                <ul className="j-tags">
                  {st.tags.map((tag, tIdx) => (
                    <li key={tIdx}>{tag}</li>
                  ))}
                </ul>
              </div>

              <div className="stage-img">
                <img 
                  src={st.image} 
                  alt={st.title}
                  width={st.imgW}
                  height={st.imgH}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
