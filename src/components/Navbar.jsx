import React, { useState, useEffect, useRef } from 'react';
import {
  MapPin,
  Phone,
  Linkedin,
  ChevronDown,
  Menu,
  X,
} from 'lucide-react';
import { useRouter } from '../utils/router';

// Streamlined navigation schema with distinct anchored section routes
const NAV_DROPDOWNS = {
  capabilities: {
    key: 'capabilities',
    label: 'CAPABILITIES',
    items: [
      { name: 'Healthcare Research', href: '/services#healthcare' },
      { name: 'B2B Market Intelligence', href: '/services#b2b' },
      { name: 'Methodologies (Quant & Qual)', href: '/services#methodologies' },
      { name: 'Analytics & Advisory', href: '/services#analytics' },
    ],
  },
  sectors: {
    key: 'sectors',
    label: 'SECTORS',
    items: [
      { name: 'Healthcare & Life Sciences', href: '/industries#healthcare' },
      { name: 'B2B Markets & Enterprise', href: '/industries#b2b' },
    ],
  },
  markets: {
    key: 'markets',
    label: 'MARKETS',
    items: [
      { name: 'GCC & Middle East (8 Markets)', href: '/#geographic-reach?region=gcc' },
      { name: 'Asia-Pacific / APAC (11 Markets)', href: '/#geographic-reach?region=apac' },
    ],
  },
};

export default function Navbar() {
  const { currentPath, currentHash, navigate } = useRouter();
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [expandedMobileAccordions, setExpandedMobileAccordions] = useState({});

  const headerRef = useRef(null);
  const closeTimeoutRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 8);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveDropdown(null);
        setMobileDrawerOpen(false);
      }
    };

    const handleClickOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setActiveDropdown(null);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('click', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('click', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileDrawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileDrawerOpen]);

  const handleDropdownMouseEnter = (key) => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setActiveDropdown(key);
  };

  const handleDropdownMouseLeave = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 160);
  };

  const toggleDropdownClick = (e, key) => {
    e.stopPropagation();
    setActiveDropdown((prev) => (prev === key ? null : key));
  };

  const toggleMobileAccordion = (key) => {
    setExpandedMobileAccordions((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setActiveDropdown(null);
    setMobileDrawerOpen(false);
    navigate(href);
  };

  const isLinkActive = (item) => {
    if (item === 'about') return currentPath.startsWith('/about') || currentPath === '/leadership';
    if (item === 'capabilities') return currentPath.startsWith('/services') || currentPath === '/process';
    if (item === 'sectors') return currentPath.startsWith('/industries') || currentPath.startsWith('/expertise');
    if (item === 'markets') return currentPath === '/' && currentHash === '#geographic-reach';
    if (item === 'joinPanel') return currentPath === '/join-our-panel';
    if (item === 'contact') return currentPath === '/contact';
    return false;
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 lg:-top-10 z-50 w-full select-none"
    >
      {/* TIER 1: TOP UTILITY BAR (Hidden on Mobile < 1024px) */}
      <div className="w-full bg-[#0B1F3A] border-b border-[#1E3A5F] text-white hidden lg:block h-10 min-h-[40px]">
        <div className="max-w-[1540px] mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between text-[12.5px] font-medium tracking-normal">
          <div className="flex items-center text-white/90">
            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#C8A24D] stroke-[1.75] flex-shrink-0" />
              <span>India HQ &amp; Dubai, UAE | GCC, Middle East &amp; APAC</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-white/75 text-[12.5px]">Connect with us</span>
            <a
              href="https://www.linkedin.com/company/zivaro-global-research/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Zivaro Global Research on LinkedIn"
              className="text-white hover:text-[#C8A24D] transition-colors p-1 rounded inline-flex items-center justify-center focus:outline-none focus:ring-1 focus:ring-[#C8A24D]"
            >
              <Linkedin className="w-3.5 h-3.5 fill-current" />
            </a>
          </div>
        </div>
      </div>

      {/* TIER 2: MAIN STICKY NAVBAR */}
      <nav
        className={`w-full bg-[#FFFFFF] h-[80px] min-h-[80px] border-b border-[#DCE3EC] transition-shadow duration-300 ${
          isScrolled ? 'shadow-[0_4px_24px_rgba(11,31,58,0.08)]' : ''
        }`}
        aria-label="Main Navigation"
      >
        <div className="max-w-[1540px] mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between gap-4">
          {/* Left: Brand Logo -> Homepage (/) */}
          <a
            href="/"
            onClick={(e) => handleNavClick(e, '/')}
            className="flex items-center flex-shrink-0 py-2 focus:outline-none focus:ring-2 focus:ring-[#C8A24D] rounded-md"
            aria-label="Zivaro Global Research — Homepage"
          >
            <img
              src="/assets/img/logo-dark-sm.webp"
              alt="Zivaro Global Research"
              width="600"
              height="242"
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              className="h-[38px] md:h-[42px] w-auto object-contain"
            />
          </a>

          {/* Center Streamlined Navigation Links (Desktop) */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-2.5 h-full">
            {/* 1. ABOUT */}
            <div className="relative h-full flex items-center">
              <a
                href="/about"
                onClick={(e) => handleNavClick(e, '/about')}
                className={`px-3 py-2 text-[13px] font-semibold tracking-wide uppercase whitespace-nowrap transition-colors duration-150 ${
                  isLinkActive('about')
                    ? 'text-[#8F6F28]'
                    : 'text-[#0B1F3A]/85 hover:text-[#0B1F3A]'
                }`}
              >
                ABOUT
              </a>
            </div>

            {/* 2. CAPABILITIES (4-Item Dropdown) */}
            <div
              className="relative h-full flex items-center"
              onMouseEnter={() => handleDropdownMouseEnter('capabilities')}
              onMouseLeave={handleDropdownMouseLeave}
            >
              <button
                type="button"
                onClick={(e) => toggleDropdownClick(e, 'capabilities')}
                aria-haspopup="true"
                aria-expanded={activeDropdown === 'capabilities'}
                className={`group px-3 py-2 text-[13px] font-semibold tracking-wide uppercase whitespace-nowrap transition-colors duration-150 inline-flex items-center gap-1.5 ${
                  isLinkActive('capabilities') || activeDropdown === 'capabilities'
                    ? 'text-[#8F6F28]'
                    : 'text-[#0B1F3A]/85 hover:text-[#0B1F3A]'
                }`}
              >
                <span>CAPABILITIES</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 stroke-[2] ${
                    activeDropdown === 'capabilities'
                      ? 'rotate-180 text-[#C8A24D]'
                      : 'text-[#475569] group-hover:text-[#C8A24D]'
                  }`}
                />
              </button>

              {activeDropdown === 'capabilities' && (
                <div
                  className="absolute top-full left-0 mt-1 min-w-[260px] bg-[#FFFFFF] rounded-xl p-2 shadow-[0_14px_36px_rgba(11,31,58,0.12)] border border-[#DCE3EC] z-50"
                  role="menu"
                >
                  {NAV_DROPDOWNS.capabilities.items.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      role="menuitem"
                      className="w-full text-left px-4 py-2.5 rounded-lg text-[13.5px] text-[#0B1F3A] font-medium transition-colors duration-150 hover:bg-[#F9F5EB] flex items-center justify-between group/row cursor-pointer whitespace-nowrap"
                    >
                      <span className="transition-transform duration-150 group-hover/row:translate-x-1 group-hover/row:text-[#8F6F28]">
                        {item.name}
                      </span>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C8A24D] opacity-0 group-hover/row:opacity-100 transition-opacity ml-3" />
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* 3. SECTORS (2-Item Dropdown) */}
            <div
              className="relative h-full flex items-center"
              onMouseEnter={() => handleDropdownMouseEnter('sectors')}
              onMouseLeave={handleDropdownMouseLeave}
            >
              <button
                type="button"
                onClick={(e) => toggleDropdownClick(e, 'sectors')}
                aria-haspopup="true"
                aria-expanded={activeDropdown === 'sectors'}
                className={`group px-3 py-2 text-[13px] font-semibold tracking-wide uppercase whitespace-nowrap transition-colors duration-150 inline-flex items-center gap-1.5 ${
                  isLinkActive('sectors') || activeDropdown === 'sectors'
                    ? 'text-[#8F6F28]'
                    : 'text-[#0B1F3A]/85 hover:text-[#0B1F3A]'
                }`}
              >
                <span>SECTORS</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 stroke-[2] ${
                    activeDropdown === 'sectors'
                      ? 'rotate-180 text-[#C8A24D]'
                      : 'text-[#475569] group-hover:text-[#C8A24D]'
                  }`}
                />
              </button>

              {activeDropdown === 'sectors' && (
                <div
                  className="absolute top-full left-0 mt-1 min-w-[250px] bg-[#FFFFFF] rounded-xl p-2 shadow-[0_14px_36px_rgba(11,31,58,0.12)] border border-[#DCE3EC] z-50"
                  role="menu"
                >
                  {NAV_DROPDOWNS.sectors.items.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      role="menuitem"
                      className="w-full text-left px-4 py-2.5 rounded-lg text-[13.5px] text-[#0B1F3A] font-medium transition-colors duration-150 hover:bg-[#F9F5EB] flex items-center justify-between group/row cursor-pointer whitespace-nowrap"
                    >
                      <span className="transition-transform duration-150 group-hover/row:translate-x-1 group-hover/row:text-[#8F6F28]">
                        {item.name}
                      </span>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C8A24D] opacity-0 group-hover/row:opacity-100 transition-opacity ml-3" />
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* 4. MARKETS (2-Item Dropdown) */}
            <div
              className="relative h-full flex items-center"
              onMouseEnter={() => handleDropdownMouseEnter('markets')}
              onMouseLeave={handleDropdownMouseLeave}
            >
              <button
                type="button"
                onClick={(e) => toggleDropdownClick(e, 'markets')}
                aria-haspopup="true"
                aria-expanded={activeDropdown === 'markets'}
                className={`group px-3 py-2 text-[13px] font-semibold tracking-wide uppercase whitespace-nowrap transition-colors duration-150 inline-flex items-center gap-1.5 ${
                  isLinkActive('markets') || activeDropdown === 'markets'
                    ? 'text-[#8F6F28]'
                    : 'text-[#0B1F3A]/85 hover:text-[#0B1F3A]'
                }`}
              >
                <span>MARKETS</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 stroke-[2] ${
                    activeDropdown === 'markets'
                      ? 'rotate-180 text-[#C8A24D]'
                      : 'text-[#475569] group-hover:text-[#C8A24D]'
                  }`}
                />
              </button>

              {activeDropdown === 'markets' && (
                <div
                  className="absolute top-full right-0 mt-1 min-w-[270px] bg-[#FFFFFF] rounded-xl p-2 shadow-[0_14px_36px_rgba(11,31,58,0.12)] border border-[#DCE3EC] z-50"
                  role="menu"
                >
                  {NAV_DROPDOWNS.markets.items.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      role="menuitem"
                      className="w-full text-left px-4 py-2.5 rounded-lg text-[13.5px] text-[#0B1F3A] font-medium transition-colors duration-150 hover:bg-[#F9F5EB] flex items-center justify-between group/row cursor-pointer whitespace-nowrap"
                    >
                      <span className="transition-transform duration-150 group-hover/row:translate-x-1 group-hover/row:text-[#8F6F28]">
                        {item.name}
                      </span>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C8A24D] opacity-0 group-hover/row:opacity-100 transition-opacity ml-3" />
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* 5. JOIN PANEL */}
            <div className="relative h-full flex items-center">
              <a
                href="/join-our-panel"
                onClick={(e) => handleNavClick(e, '/join-our-panel')}
                className={`px-3 py-2 text-[13px] font-semibold tracking-wide uppercase whitespace-nowrap transition-colors duration-150 ${
                  isLinkActive('joinPanel')
                    ? 'text-[#8F6F28]'
                    : 'text-[#0B1F3A]/85 hover:text-[#0B1F3A]'
                }`}
              >
                JOIN PANEL
              </a>
            </div>

            {/* 6. CONTACT */}
            <div className="relative h-full flex items-center">
              <a
                href="/contact"
                onClick={(e) => handleNavClick(e, '/contact')}
                className={`px-3 py-2 text-[13px] font-semibold tracking-wide uppercase whitespace-nowrap transition-colors duration-150 ${
                  isLinkActive('contact')
                    ? 'text-[#8F6F28]'
                    : 'text-[#0B1F3A]/85 hover:text-[#0B1F3A]'
                }`}
              >
                CONTACT
              </a>
            </div>
          </div>

          {/* Right Side: CTA Pill & Mobile Hamburger */}
          <div className="flex items-center gap-3">
            <a
              href="tel:+919962341868"
              className="bg-[#0B1F3A] text-white rounded-lg px-4 xl:px-5 py-2.5 font-semibold text-sm whitespace-nowrap border border-transparent hover:border-[#C8A24D] transition-[border-color,box-shadow] duration-200 shadow-sm hover:shadow-[0_4px_16px_rgba(200,162,77,0.2)] flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-[#C8A24D]"
            >
              <Phone className="w-4 h-4 text-[#C8A24D] stroke-[2] flex-shrink-0" />
              <span className="hidden sm:inline font-mono text-[13px] tracking-tight">+91 9962341868</span>
              <span className="sm:hidden text-xs">Call</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileDrawerOpen(true)}
              className="lg:hidden p-2 text-[#0B1F3A] hover:text-[#C8A24D] transition-colors focus:outline-none focus:ring-2 focus:ring-[#C8A24D] rounded-md"
              aria-label="Open mobile navigation menu"
              aria-expanded={mobileDrawerOpen}
            >
              <Menu className="w-6 h-6 stroke-[2]" />
            </button>
          </div>
        </div>
      </nav>

      {/* MOBILE DRAWER BACKDROP */}
      <div
        className={`fixed inset-0 bg-[#0B1F3A]/60 backdrop-blur-sm z-[60] lg:hidden transition-opacity duration-300 ${
          mobileDrawerOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setMobileDrawerOpen(false)}
        aria-hidden="true"
      />

      {/* MOBILE SLIDE-OVER DRAWER */}
      <div
        className={`fixed top-0 right-0 bottom-0 w-full max-w-[330px] bg-[#0B1F3A] text-white z-[70] lg:hidden shadow-2xl overflow-y-auto p-6 flex flex-col justify-between transition-transform duration-300 ease-out ${
          mobileDrawerOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation"
      >
        <div>
          <div className="flex items-center justify-between pb-5 border-b border-[#1E3A5F]">
            <a
              href="/"
              onClick={(e) => handleNavClick(e, '/')}
              className="bg-white px-2.5 py-1.5 rounded-lg inline-flex items-center"
              aria-label="Zivaro Global Research — Homepage"
            >
              <img
                src="/assets/img/logo-dark-sm.webp"
                alt="Zivaro Global Research"
                width="600"
                height="242"
                loading="lazy"
                decoding="async"
                className="h-[28px] w-auto object-contain"
              />
            </a>
            <button
              type="button"
              onClick={() => setMobileDrawerOpen(false)}
              className="text-white hover:text-[#C8A24D] p-1.5 rounded-md transition-colors focus:outline-none focus:ring-1 focus:ring-[#C8A24D]"
              aria-label="Close navigation menu"
            >
              <X className="w-6 h-6 stroke-[2]" />
            </button>
          </div>

          <nav className="mt-4 flex flex-col divide-y divide-[#1E3A5F]">
            <a
              href="/about"
              onClick={(e) => handleNavClick(e, '/about')}
              className={`py-3.5 text-[14px] font-semibold tracking-wide uppercase transition-colors ${
                isLinkActive('about') ? 'text-[#C8A24D]' : 'text-white hover:text-[#C8A24D]'
              }`}
            >
              ABOUT
            </a>

            {Object.values(NAV_DROPDOWNS).map((group) => (
              <div key={group.key} className="py-2">
                <button
                  type="button"
                  onClick={() => toggleMobileAccordion(group.key)}
                  className="w-full flex items-center justify-between py-2 text-[14px] font-semibold tracking-wide uppercase text-white hover:text-[#C8A24D] transition-colors"
                >
                  <span>{group.label}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#C8A24D] transition-transform duration-200 ${
                      expandedMobileAccordions[group.key] ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {expandedMobileAccordions[group.key] && (
                  <div className="pl-3 pb-2 space-y-1.5">
                    {group.items.map((item) => (
                      <a
                        key={item.name}
                        href={item.href}
                        onClick={(e) => handleNavClick(e, item.href)}
                        className="block py-1.5 text-[13px] text-white/80 hover:text-[#C8A24D] transition-colors"
                      >
                        {item.name}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <a
              href="/join-our-panel"
              onClick={(e) => handleNavClick(e, '/join-our-panel')}
              className={`py-3.5 text-[14px] font-semibold tracking-wide uppercase transition-colors ${
                isLinkActive('joinPanel') ? 'text-[#C8A24D]' : 'text-white hover:text-[#C8A24D]'
              }`}
            >
              JOIN PANEL
            </a>

            <a
              href="/contact"
              onClick={(e) => handleNavClick(e, '/contact')}
              className={`py-3.5 text-[14px] font-semibold tracking-wide uppercase transition-colors ${
                isLinkActive('contact') ? 'text-[#C8A24D]' : 'text-white hover:text-[#C8A24D]'
              }`}
            >
              CONTACT
            </a>
          </nav>
        </div>

        <div className="pt-6 border-t border-[#1E3A5F] mt-6">
          <a
            href="tel:+919962341868"
            className="w-full bg-[#122B4D] border border-[#C8A24D]/60 hover:border-[#C8A24D] text-white py-3 px-4 rounded-lg flex items-center justify-center gap-2.5 font-semibold text-sm transition-colors duration-200 shadow-sm"
          >
            <Phone className="w-4 h-4 text-[#C8A24D] stroke-[2]" />
            <span className="font-mono text-[13px]">+91 9962341868</span>
          </a>

          <div className="mt-5 space-y-2.5 text-[12px] text-white/75">
            <div className="flex items-start gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#C8A24D] flex-shrink-0 mt-0.5" />
              <span className="leading-snug">India HQ &amp; Dubai, UAE | GCC, Middle East &amp; APAC</span>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-[#1E3A5F] flex items-center justify-between">
            <span className="text-white/60 text-[12px]">Connect with us</span>
            <a
              href="https://www.linkedin.com/company/zivaro-global-research/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-white hover:text-[#C8A24D] transition-colors p-1.5 rounded inline-flex items-center"
            >
              <Linkedin className="w-4 h-4 fill-current" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
