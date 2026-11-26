import React, { useEffect, useRef } from 'react';
import { useRouter } from '../utils/router';
import { gsap, isReducedMotion } from '../utils/gsap';

export default function PageHeader({ eyebrow, title, lead, breadcrumb }) {
  const { navigate } = useRouter();
  const headerRef = useRef(null);

  useEffect(() => {
    if (isReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current.querySelectorAll('.wrap > *'),
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, stagger: 0.07, duration: 0.65, ease: 'power3.out' }
      );
    }, headerRef);

    return () => ctx.revert();
  }, [title]);

  return (
    <div
      ref={headerRef}
      className="page-intro zivaro-grad-feature py-16 lg:py-20 relative overflow-hidden text-white"
      style={{
        paddingTop: 'calc(var(--head) + 52px)',
        paddingBottom: 'clamp(48px, 6vw, 76px)',
      }}
    >
      {/* Subtle Architectural Diagonal Beam Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 overflow-hidden pointer-events-none z-0"
      >
        <div
          className="zivaro-feature-beam absolute -top-[20%] left-[22%] h-[145%] w-[30%] -skew-x-[26deg] bg-gradient-to-b from-white/[0.09] via-white/[0.03] to-transparent border-l border-white/15"
        />
        <div
          className="absolute -top-[20%] right-[10%] h-[145%] w-[16%] -skew-x-[26deg] bg-gradient-to-b from-[#DFBE6F]/20 via-[#C8A24D]/[0.05] to-transparent"
        />
      </div>

      <div className="wrap relative z-10">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs sm:text-sm font-head mb-5"
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigate('/');
            }}
            className="text-[#F3D78B] font-semibold hover:text-white transition-colors"
          >
            Home
          </a>
          <span className="text-white/35 select-none">/</span>
          <span className="text-[#DCE6F4] font-medium">
            {breadcrumb || title}
          </span>
        </nav>

        {eyebrow && (
          <span className="eyebrow !bg-white/10 backdrop-blur-md border border-[#C8A24D]/45 !text-[#F3D78B] mb-4">
            {eyebrow}
          </span>
        )}

        <h1 className="t1 !text-white max-w-[24ch] mb-4">
          {title}
        </h1>

        {lead && (
          <p className="lead !text-[#DCE6F4] max-w-[62ch]">
            {lead}
          </p>
        )}
      </div>
    </div>
  );
}
