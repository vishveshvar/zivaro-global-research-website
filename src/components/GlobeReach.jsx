import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { MapPin } from 'lucide-react';
import { useRouter } from '../utils/router';

const GlobeCanvas = lazy(() => import('./GlobeCanvas'));

const HUBS = {
  dubai: { name: 'Dubai Hub', short: 'Dubai Hub', lat: 25.2048, lng: 55.2708 },
  india: { name: 'India HQ', short: 'India HQ', lat: 13.0827, lng: 80.2707 },
};

const REGIONS = {
  gcc: {
    key: 'gcc',
    label: 'GCC & Middle East',
    count: 8,
    markets: [
      { name: 'United Arab Emirates', code: 'UAE', lat: 25.2048, lng: 55.2708, hub: 'dubai', isHubSelf: true },
      { name: 'Saudi Arabia', code: 'KSA', lat: 24.7136, lng: 46.6753, hub: 'dubai' },
      { name: 'Qatar', code: 'QAT', lat: 25.2854, lng: 51.5310, hub: 'dubai' },
      { name: 'Kuwait', code: 'KWT', lat: 29.3759, lng: 47.9774, hub: 'dubai' },
      { name: 'Bahrain', code: 'BHR', lat: 26.0667, lng: 50.5577, hub: 'dubai' },
      { name: 'Oman', code: 'OMN', lat: 23.5880, lng: 58.3829, hub: 'dubai' },
      { name: 'Egypt', code: 'EGY', lat: 30.0444, lng: 31.2357, hub: 'dubai' },
      { name: 'Jordan', code: 'JOR', lat: 31.9454, lng: 35.9284, hub: 'dubai' },
    ],
  },
  apac: {
    key: 'apac',
    label: 'APAC',
    count: 11,
    markets: [
      { name: 'India', code: 'IND', lat: 13.0827, lng: 80.2707, hub: 'india', isHubSelf: true },
      { name: 'Singapore', code: 'SGP', lat: 1.3521, lng: 103.8198, hub: 'india' },
      { name: 'Malaysia', code: 'MYS', lat: 3.1390, lng: 101.6869, hub: 'india' },
      { name: 'Indonesia', code: 'IDN', lat: -6.2088, lng: 106.8456, hub: 'india' },
      { name: 'Thailand', code: 'THA', lat: 13.7563, lng: 100.5018, hub: 'india' },
      { name: 'Vietnam', code: 'VNM', lat: 21.0285, lng: 105.8542, hub: 'india' },
      { name: 'Philippines', code: 'PHL', lat: 14.5995, lng: 120.9842, hub: 'india' },
      { name: 'Australia', code: 'AUS', lat: -33.8688, lng: 151.2093, hub: 'india' },
      { name: 'New Zealand', code: 'NZL', lat: -36.8485, lng: 174.7633, hub: 'india' },
      { name: 'South Korea', code: 'KOR', lat: 37.5665, lng: 126.9780, hub: 'india' },
      { name: 'Japan', code: 'JPN', lat: 35.6762, lng: 139.6503, hub: 'india' },
    ],
  },
  mea: {
    key: 'mea',
    label: 'MEA',
    count: 10,
    markets: [
      { name: 'United Arab Emirates', code: 'UAE', lat: 25.2048, lng: 55.2708, hub: 'dubai', isHubSelf: true },
      { name: 'Saudi Arabia', code: 'KSA', lat: 24.7136, lng: 46.6753, hub: 'dubai' },
      { name: 'Qatar', code: 'QAT', lat: 25.2854, lng: 51.5310, hub: 'dubai' },
      { name: 'Kuwait', code: 'KWT', lat: 29.3759, lng: 47.9774, hub: 'dubai' },
      { name: 'Bahrain', code: 'BHR', lat: 26.0667, lng: 50.5577, hub: 'dubai' },
      { name: 'Oman', code: 'OMN', lat: 23.5880, lng: 58.3829, hub: 'dubai' },
      { name: 'Egypt', code: 'EGY', lat: 30.0444, lng: 31.2357, hub: 'dubai' },
      { name: 'Jordan', code: 'JOR', lat: 31.9454, lng: 35.9284, hub: 'dubai' },
      { name: 'South Africa', code: 'ZAF', lat: -26.2041, lng: 28.0473, hub: 'dubai' },
      { name: 'Kenya', code: 'KEN', lat: -1.2921, lng: 36.8219, hub: 'dubai' },
    ],
  },
  europe: {
    key: 'europe',
    label: 'Europe',
    count: 7,
    markets: [
      { name: 'United Kingdom', code: 'GBR', lat: 51.5074, lng: -0.1278, hub: 'dubai' },
      { name: 'Germany', code: 'DEU', lat: 52.5200, lng: 13.4050, hub: 'dubai' },
      { name: 'France', code: 'FRA', lat: 48.8566, lng: 2.3522, hub: 'dubai' },
      { name: 'Italy', code: 'ITA', lat: 41.9028, lng: 12.4964, hub: 'dubai' },
      { name: 'Spain', code: 'ESP', lat: 40.4168, lng: -3.7038, hub: 'dubai' },
      { name: 'Switzerland', code: 'CHE', lat: 47.3769, lng: 8.5417, hub: 'dubai' },
      { name: 'Netherlands', code: 'NLD', lat: 52.3676, lng: 4.9041, hub: 'dubai' },
    ],
  },
  noram: {
    key: 'noram',
    label: 'Noram',
    count: 2,
    markets: [
      { name: 'United States', code: 'USA', lat: 40.7128, lng: -74.0060, hub: 'dubai' },
      { name: 'Canada', code: 'CAN', lat: 43.6532, lng: -79.3832, hub: 'dubai' },
    ],
  },
  latam: {
    key: 'latam',
    label: 'Latam',
    count: 4,
    markets: [
      { name: 'Brazil', code: 'BRA', lat: -23.5505, lng: -46.6333, hub: 'dubai' },
      { name: 'Mexico', code: 'MEX', lat: 19.4326, lng: -99.1332, hub: 'dubai' },
      { name: 'Colombia', code: 'COL', lat: 4.7110, lng: -74.0721, hub: 'dubai' },
      { name: 'Chile', code: 'CHL', lat: -33.4489, lng: -70.6693, hub: 'dubai' },
    ],
  },
};

const ALL_MARKETS = Array.from(
  new Map(
    Object.values(REGIONS)
      .flatMap((region) => region.markets)
      .map((market) => [market.code, market])
  ).values()
);

function GlobePlaceholder() {
  return (
    <div
      aria-hidden="true"
      className="w-full h-full flex items-center justify-center"
    >
      <div className="w-[74%] h-[74%] rounded-full border border-[#C8A24D]/30 bg-gradient-to-br from-[#122B4D]/80 via-[#0B1F3A]/90 to-[#071426] flex items-center justify-center">
        <div className="w-14 h-14 rounded-full border border-[#C8A24D]/40 bg-[#C8A24D]/10 animate-pulse" />
      </div>
    </div>
  );
}

export default function GlobeReach() {
  const { regionParam, navTick } = useRouter();
  const containerRef = useRef(null);

  const initialRegion = regionParam && REGIONS[regionParam] ? regionParam : 'gcc';

  const [activeRegion, setActiveRegion] = useState(initialRegion);
  const [selectedMarket, setSelectedMarket] = useState(REGIONS[initialRegion].markets[0].name);
  const [shouldLoadGlobe, setShouldLoadGlobe] = useState(false);
  const [isInView, setIsInView] = useState(false);

  // Lazy-mount WebGL globe only within 300px of viewport & pause RAF when scrolled off-screen
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShouldLoadGlobe(true);
      setIsInView(true);
      return undefined;
    }

    const preloadObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoadGlobe(true);
          preloadObserver.disconnect();
        }
      },
      { rootMargin: '300px' }
    );

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        setIsInView(visible);
      },
      { threshold: 0.05 }
    );

    preloadObserver.observe(el);
    visibilityObserver.observe(el);

    return () => {
      preloadObserver.disconnect();
      visibilityObserver.disconnect();
    };
  }, []);

  // Sync globe region tab automatically when navigated via /#geographic-reach?region=gcc|apac|mea|europe|noram|latam
  useEffect(() => {
    if (regionParam && REGIONS[regionParam]) {
      setShouldLoadGlobe(true);
      setActiveRegion(regionParam);
      setSelectedMarket(REGIONS[regionParam].markets[0].name);
    }
  }, [regionParam, navTick]);

  const handleRegionSelect = (regionKey) => {
    setActiveRegion(regionKey);
    const firstMarket = REGIONS[regionKey].markets[0];
    setSelectedMarket(firstMarket.name);
  };

  const handleMarketSelect = (market) => {
    setSelectedMarket(market.name);
  };

  const currentRegion = REGIONS[activeRegion];
  const activeCountryObj =
    ALL_MARKETS.find((m) => m.name === selectedMarket) || currentRegion.markets[0];

  let statusAnchorText = `Anchored via ${HUBS[activeCountryObj.hub].name}`;
  if (activeCountryObj.name === 'United Arab Emirates') {
    statusAnchorText = 'Primary Hub · Connected to India HQ';
  } else if (activeCountryObj.name === 'India') {
    statusAnchorText = 'India HQ · Connected to Dubai Hub';
  }

  const isIndiaHubActive = activeCountryObj.hub === 'india';
  const isDubaiHubActive = activeCountryObj.hub === 'dubai';

  return (
    <div
      id="geographic-reach"
      ref={containerRef}
      className="scroll-mt-24 rounded-2xl sm:rounded-3xl zivaro-grad-radial-navy border border-[#1E3A5F] p-5 sm:p-8 lg:p-10 text-white shadow-[0_24px_56px_-18px_rgba(11,31,58,0.45)] overflow-hidden"
    >
      <div className="relative z-10 flex flex-col lg:grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left/Center: Deferred Programmatic 3D WebGL Globe */}
        <div className="w-full lg:col-span-6 relative flex flex-col items-center justify-center">
          <div className="relative w-full max-w-[300px] sm:max-w-[380px] lg:max-w-[440px] aspect-square mx-auto flex items-center justify-center pointer-events-none select-none cursor-default">
            <div
              aria-hidden="true"
              className="absolute inset-4 rounded-full pointer-events-none"
              style={{
                background:
                  'radial-gradient(circle, rgba(200,162,77,0.14) 0%, rgba(18,43,77,0.24) 55%, transparent 72%)',
              }}
            />
            {shouldLoadGlobe ? (
              <Suspense fallback={<GlobePlaceholder />}>
                <GlobeCanvas
                  activeMarketObj={activeCountryObj}
                  allMarkets={ALL_MARKETS}
                  hubs={HUBS}
                  isVisible={isInView}
                />
              </Suspense>
            ) : (
              <GlobePlaceholder />
            )}
          </div>

          <div className="mt-3 w-full max-w-[300px] sm:max-w-[380px] lg:max-w-[440px] rounded-xl bg-[#0B1F3A] border border-[#1E3A5F] px-3.5 sm:px-4 py-2.5 sm:py-3 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 min-w-0">
              <MapPin className="w-4 h-4 text-[#C8A24D] shrink-0" />
              <span className="font-semibold text-white truncate">
                {activeCountryObj.name}
              </span>
            </div>
            <span className="text-[11px] font-medium text-[#C8A24D] shrink-0 text-right">
              {statusAnchorText}
            </span>
          </div>
        </div>

        {/* Right: Region Toggle & Clickable Country Pills + Synced Hub Cards */}
        <div className="w-full min-w-0 lg:col-span-6 space-y-6">
          <div>
            <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-[#C8A24D] mb-2">
              Geographic Reach
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-3">
              Regional Expertise. Global Perspective.
            </h3>
            <p className="text-sm sm:text-[15px] text-[#DCE3EC] leading-relaxed">
              Centralized execution from Dubai, UAE and India HQ across 30+ high-growth GCC, Middle East, APAC, MEA, Europe, Noram, and Latam markets.
            </p>
          </div>

          <div className="inline-flex flex-nowrap items-center max-w-full overflow-x-auto p-1 rounded-xl bg-[#0B1F3A] border border-[#1E3A5F] gap-0.5 xl:gap-1">
            {Object.values(REGIONS).map((reg) => {
              const isActive = activeRegion === reg.key;
              return (
                <button
                  key={reg.key}
                  type="button"
                  onClick={() => handleRegionSelect(reg.key)}
                  className={`px-2.5 xl:px-3 py-1.5 rounded-lg text-[11.5px] xl:text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-200 flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-[#C8A24D] text-[#0B1F3A] shadow-sm'
                      : 'text-[#DCE3EC] hover:text-white hover:bg-[#122B4D]'
                  }`}
                >
                  <span>{reg.label}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold leading-none ${
                      isActive ? 'bg-[#0B1F3A] text-[#C8A24D]' : 'bg-[#122B4D] text-[#C8A24D]'
                    }`}
                  >
                    {reg.count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-2">
            {currentRegion.markets.map((market) => {
              const isSelected = selectedMarket === market.name;
              return (
                <button
                  key={market.code}
                  type="button"
                  onClick={() => handleMarketSelect(market)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-colors duration-200 flex items-center gap-2 ${
                    isSelected
                      ? 'bg-[#122B4D] border-[#C8A24D] text-white shadow-[0_0_16px_rgba(200,162,77,0.28)]'
                      : 'bg-[#0B1F3A]/80 border-[#1E3A5F] text-[#DCE3EC] hover:border-[#C8A24D]/70 hover:text-white'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      isSelected ? 'bg-[#F5D78E]' : 'bg-[#C8A24D]/70'
                    }`}
                  />
                  <span>{market.name}</span>
                </button>
              );
            })}
          </div>

          <div className="pt-4 border-t border-[#1E3A5F] grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-xs">
            <div
              className={`rounded-xl p-3.5 border transition-colors duration-300 ${
                isDubaiHubActive
                  ? 'bg-[#122B4D] border-[#C8A24D] shadow-[0_0_20px_rgba(200,162,77,0.22)]'
                  : 'bg-[#0B1F3A] border-[#1E3A5F] opacity-85'
              }`}
            >
              <div className="text-[10px] font-bold uppercase tracking-widest text-[#C8A24D] mb-1">
                Primary Hub 01
              </div>
              <div className="font-semibold text-white">Dubai, UAE</div>
              <div className="text-[#DCE3EC]/80 mt-0.5">MEA, Europe &amp; Global Hub</div>
            </div>
            <div
              className={`rounded-xl p-3.5 border transition-colors duration-300 ${
                isIndiaHubActive
                  ? 'bg-[#122B4D] border-[#C8A24D] shadow-[0_0_20px_rgba(200,162,77,0.22)]'
                  : 'bg-[#0B1F3A] border-[#1E3A5F] opacity-85'
              }`}
            >
              <div className="text-[10px] font-bold uppercase tracking-widest text-[#C8A24D] mb-1">
                Strategic Hub 02
              </div>
              <div className="font-semibold text-white">India HQ</div>
              <div className="text-[#DCE3EC]/80 mt-0.5">Chennai &amp; Bengaluru Operations</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
