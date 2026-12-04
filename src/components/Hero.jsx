import React, { useEffect, useRef } from 'react';
import { gsap, isReducedMotion } from '../utils/gsap';

export default function Hero() {
  const heroRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const hero = heroRef.current;
    const canvas = canvasRef.current;
    if (!hero || !canvas) return;

    const reduce = isReducedMotion();

    // 1. AMBIENT ARCHITECTURAL DOT MATRIX (NO CURSOR REACTIVITY)
    let ctx = canvas.getContext('2d');
    let W = 0, H = 0, gap = 26, cols = 0, rows = 0;
    let t0 = performance.now();
    let visible = true;
    let raf = 0;

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(W / gap) + 1;
      rows = Math.ceil(H / gap) + 1;
    };

    const draw = (now) => {
      if (!visible) {
        raf = 0;
        return;
      }
      raf = requestAnimationFrame(draw);
      const t = (now - t0) / 1000;
      ctx.clearRect(0, 0, W, H);

      for (let r = 0; r < rows; r++) {
        for (let k = 0; k < cols; k++) {
          const x = k * gap;
          const y = r * gap;
          const wave = reduce ? 0.5 : 0.5 + 0.5 * Math.sin((x * 0.55 + y) / 95 - t * 1.1);
          ctx.fillStyle = `rgba(220,230,244,${(0.08 + 0.12 * wave).toFixed(3)})`;
          ctx.fillRect(x - 1, y - 1, 2, 2);
        }
      }
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    if (reduce) {
      draw(t0);
      visible = false;
    } else {
      raf = requestAnimationFrame(draw);
    }

    // GSAP SCOPED CONTEXT
    const ctxGSAP = gsap.context(() => {
      // HERO ENTRANCE TIMELINE
      if (!reduce) {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
        tl.fromTo('.hero-eyebrow-container', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 })
          .fromTo('.hero-h1', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, '-=0.35')
          .fromTo('.hero-lead-text', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, '-=0.45')
          .fromTo('.hero-actions > *', { y: 14, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08, duration: 0.7 }, '-=0.5')
          .fromTo('.hero-metrics > li', { y: 12, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.07, duration: 0.7 }, '-=0.4')
          .fromTo('.hl-bar', { scaleX: 0 }, { scaleX: 1, duration: 0.75, ease: 'power3.inOut' }, '-=0.5');
      } else {
        gsap.set('.hl-bar', { scaleX: 1 });
      }
    }, hero);

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(raf);
      ctxGSAP.revert();
    };
  }, []);

  return (
    <section
      className="hero zivaro-grad-hero-bold w-full relative overflow-hidden justify-start pt-8 pb-10 sm:pt-14 sm:pb-16 lg:pt-20 lg:pb-24 scroll-mt-24"
      id="top"
      ref={heroRef}
    >
      {/* Visible Kantar-Style Diagonal Light Beams (-26deg) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 overflow-hidden pointer-events-none z-0"
      >
        {/* Left/Center Translucent White Glass Beam with 1px crisp white left edge */}
        <div
          className="zivaro-hero-beam-primary absolute -top-[18%] left-[36%] h-[145%] w-[28%] -skew-x-[26deg]"
          style={{
            background:
              'linear-gradient(180deg, rgba(255,255,255,0.13) 0%, rgba(255,255,255,0.03) 65%, transparent 100%)',
            borderLeft: '1px solid rgba(255,255,255,0.16)',
          }}
        />
        {/* Right Warm Champagne-Gold Diagonal Streak */}
        <div
          className="zivaro-hero-beam-secondary absolute -top-[18%] right-[8%] h-[145%] w-[18%] -skew-x-[26deg]"
          style={{
            background:
              'linear-gradient(180deg, rgba(223,190,111,0.28) 0%, rgba(200,162,77,0.08) 60%, transparent 100%)',
          }}
        />
      </div>

      {/* Interactive Cursor-Reactive Dot Field & Ambient Gold Glow */}
      <canvas ref={canvasRef} className="hero-dots z-[1]" aria-hidden="true" />
      <div className="hero-glow z-[1]" aria-hidden="true" />

      {/* Centered Single-Column Typography Layout */}
      <div className="wrap relative z-10">
        <div className="max-w-5xl mx-auto text-center flex flex-col items-center justify-start">
          <div className="hero-eyebrow-container flex justify-center max-w-full">
            <span className="inline-flex items-center gap-2 sm:gap-2.5 px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-full bg-white/10 backdrop-blur-md border border-[#C8A24D]/60 text-[#C8A24D] font-head font-semibold text-[10.5px] sm:text-xs tracking-[0.1em] sm:tracking-[0.16em] uppercase max-w-full">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C8A24D] shrink-0" />
              <span>HEALTHCARE &amp; B2B MARKET INTELLIGENCE · GCC · MIDDLE EAST · APAC · MEA · EUROPE · NORAM · LATAM</span>
            </span>
          </div>

          <h1 className="hero-h1 font-head text-3xl sm:text-5xl lg:text-[4.5rem] xl:text-[5rem] font-bold leading-[1.12] lg:leading-[1.08] tracking-tight !text-white mt-4 sm:mt-6 !mb-0">
            Transforming Data into{' '}
            <span className="relative inline-block">
              <span>Strategic Advantage</span>
              <span
                aria-hidden="true"
                className="hl-bar block w-full h-[4px] sm:h-[5px] rounded-full mt-1.5 origin-left"
                style={{
                  background: 'linear-gradient(90deg, #C8A24D, #DFBE6F)',
                }}
              />
            </span>
          </h1>

          <p className="hero-lead-text text-sm sm:text-xl lg:text-[1.3rem] max-w-3xl mx-auto leading-relaxed mt-4 sm:mt-6 text-[#E2EBF6]">
            Evidence-based market intelligence, strategic research, and advanced analytics for Healthcare and B2B leaders across the GCC, Middle East, APAC, MEA, Europe, Noram, and Latam — anchored in Dubai, UAE and India.
          </p>

          <div className="hero-actions flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 mt-6 sm:mt-9 w-full sm:w-auto">
            <a
              className="btn w-full sm:w-auto justify-center !px-7 sm:!px-8 !py-3.5 sm:!py-4 !text-sm sm:!text-base !font-semibold !rounded-xl bg-gradient-to-r from-[#C8A24D] to-[#DFBE6F] !text-[#08162B] hover:brightness-110 transition-[filter,box-shadow] duration-200 shadow-[0_14px_32px_-10px_rgba(200,162,77,0.55)]"
              href="#services"
              data-magnetic
            >
              <span>Explore Expertise</span>
              <span className="arr">
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M2 8h11M9 3.5 13.5 8 9 12.5" />
                </svg>
              </span>
            </a>
            <a
              className="btn w-full sm:w-auto justify-center !px-7 sm:!px-8 !py-3.5 sm:!py-4 !text-sm sm:!text-base !font-semibold !rounded-xl !bg-transparent border border-white/40 !text-white hover:!border-[#C8A24D] hover:!bg-white/10 transition-colors duration-200"
              href="#contact"
              data-magnetic
            >
              Discuss Your Research
            </a>
          </div>

          {/* Centered Single-Line 3-Column Metrics Row */}
          <ul className="hero-metrics grid grid-cols-3 gap-2 sm:gap-8 w-full max-w-3xl divide-x divide-white/15 text-center mt-8 sm:mt-12 pt-5 sm:pt-7 border-t border-white/15">
            <li className="px-1 sm:px-6 text-center min-w-0">
              <b className="block font-head font-bold text-xl sm:text-3xl lg:text-4xl text-white tracking-tight leading-none">
                30+
              </b>
              <span className="block text-[11px] sm:text-sm font-semibold text-white leading-tight mt-1">
                Target Markets
              </span>
              <span className="block text-[9px] sm:text-xs text-[#CBD7E8]/80 leading-snug mt-0.5 px-1">
                GCC · Middle East · APAC · MEA · Europe · Noram · Latam
              </span>
            </li>
            <li className="px-1 sm:px-6 text-center min-w-0">
              <b className="block font-head font-bold text-xl sm:text-3xl lg:text-4xl text-white tracking-tight leading-none">
                2
              </b>
              <span className="block text-[11px] sm:text-sm font-semibold text-white leading-tight mt-1">
                Strategic Hubs
              </span>
              <span className="block text-[9px] sm:text-xs text-[#CBD7E8]/80 leading-snug mt-0.5 px-1">
                Dubai, UAE &amp; India HQ
              </span>
            </li>
            <li className="px-1 sm:px-6 text-center min-w-0">
              <b className="block font-head font-bold text-xl sm:text-3xl lg:text-4xl text-white tracking-tight leading-none">
                35
              </b>
              <span className="block text-[11px] sm:text-sm font-semibold text-white leading-tight mt-1">
                Specialized Sectors
              </span>
              <span className="block text-[9px] sm:text-xs text-[#CBD7E8]/80 leading-snug mt-0.5 px-1">
                15 Healthcare · 20 B2B
              </span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
