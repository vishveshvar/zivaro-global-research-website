import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { ScrollTrigger } from './gsap';

const RouterContext = createContext({
  currentPath: '/',
  currentSearch: '',
  currentHash: '',
  regionParam: null,
  navTick: 0,
  navigate: () => {},
});

const KNOWN_PAGE_ANCHORS = [
  'about',
  'services',
  'industries',
  'expertise',
  'process',
  'work',
  'leadership',
  'join-our-panel',
  'contact',
  'enquire',
];

export function normalizePath(path) {
  if (!path) return '/';
  let clean = path.split('#')[0].split('?')[0].trim();
  if (!clean || clean === '/' || clean === '/index.html') return '/';

  // Normalize trailing slash
  clean = clean.replace(/\/+$/, '');
  if (!clean.startsWith('/')) clean = '/' + clean;

  // Clean html extensions if any
  clean = clean.replace(/\.html$/, '');

  // Canonical route aliases
  if (clean === '/about-us') return '/about';
  if (clean === '/expertise' || clean === '/industries') return '/industries';
  if (clean === '/methodology') return '/process';
  if (clean === '/insights') return '/work';
  if (clean === '/contact-us') return '/contact';
  if (clean === '/enquire-form' || clean === '/join') return '/enquire';
  if (clean === '/join-panel' || clean === '/panel') return '/join-our-panel';

  return clean;
}

export function parseNavigationTarget(inputPath) {
  if (!inputPath) {
    return { path: '/', search: '', hash: '', regionParam: null };
  }

  let raw = inputPath.trim();
  if (raw.startsWith('#/')) {
    raw = raw.substring(1);
  } else if (raw.startsWith('#')) {
    const bare = raw.substring(1).split('?')[0];
    if (KNOWN_PAGE_ANCHORS.includes(bare)) {
      raw = '/' + bare + (raw.includes('?') ? '?' + raw.split('?')[1] : '');
    } else {
      const currentCleanPath = typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/';
      return {
        path: currentCleanPath,
        search: '',
        hash: '#' + bare,
        regionParam: null,
      };
    }
  }

  let search = '';
  let hash = '';

  const hashIdx = raw.indexOf('#');
  let pathPart = hashIdx >= 0 ? raw.slice(0, hashIdx) : raw;
  let hashPart = hashIdx >= 0 ? raw.slice(hashIdx + 1) : '';

  // Support query inside either pathPart or hashPart (e.g., /#geographic-reach?region=gcc)
  const pathQueryIdx = pathPart.indexOf('?');
  if (pathQueryIdx >= 0) {
    search = pathPart.slice(pathQueryIdx);
    pathPart = pathPart.slice(0, pathQueryIdx);
  }

  const hashQueryIdx = hashPart.indexOf('?');
  if (hashQueryIdx >= 0) {
    if (!search) {
      search = hashPart.slice(hashQueryIdx);
    }
    hashPart = hashPart.slice(0, hashQueryIdx);
  }

  if (hashPart) {
    hash = '#' + hashPart;
  }

  const params = new URLSearchParams(search);
  const region = params.get('region');
  const validRegions = ['gcc', 'apac', 'mea', 'europe', 'noram', 'latam'];
  const regionParam = validRegions.includes(region) ? region : null;

  return {
    path: normalizePath(pathPart || '/'),
    search,
    hash,
    regionParam,
  };
}

let activeScrollTimers = [];

function clearPendingScrollTimers() {
  activeScrollTimers.forEach((id) => clearTimeout(id));
  activeScrollTimers = [];
}

function scrollToTargetOrTop(hash) {
  clearPendingScrollTimers();
  if (typeof document !== 'undefined') {
    document.body.style.overflow = '';
  }

  if (hash && hash.length > 1) {
    const id = hash.slice(1);
    const getOffset = () => (window.innerWidth >= 1024 ? 88 : 72);

    const scrollToEl = (behavior) => {
      const el = document.getElementById(id);
      if (!el) return false;
      const navOffset = getOffset();
      const targetTop = Math.max(0, el.getBoundingClientRect().top + window.scrollY - navOffset);
      window.scrollTo({ top: targetTop, behavior });
      return true;
    };

    const runAttempt = (triesLeft) => {
      const el = document.getElementById(id);
      if (el) {
        ScrollTrigger.refresh();
        scrollToEl('smooth');

        const verifyTimer = setTimeout(() => {
          ScrollTrigger.refresh();
          const target = document.getElementById(id);
          if (!target) return;
          const navOffset = getOffset();
          const rect = target.getBoundingClientRect();
          if (Math.abs(rect.top - navOffset) > 16) {
            window.scrollTo({
              top: Math.max(0, rect.top + window.scrollY - navOffset),
              behavior: 'instant',
            });
          }
        }, 700);
        activeScrollTimers.push(verifyTimer);
      } else if (triesLeft > 0) {
        const retryTimer = setTimeout(() => runAttempt(triesLeft - 1), 60);
        activeScrollTimers.push(retryTimer);
      }
    };

    const initTimer = setTimeout(() => runAttempt(10), 40);
    activeScrollTimers.push(initTimer);
  } else {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    const t = setTimeout(() => ScrollTrigger.refresh(), 60);
    activeScrollTimers.push(t);
  }
}

export function RouterProvider({ children }) {
  const getInitialState = () => {
    if (typeof window === 'undefined') {
      return { path: '/', search: '', hash: '', regionParam: null };
    }
    if (window.location.hash.startsWith('#/')) {
      return parseNavigationTarget(window.location.hash.substring(1));
    }
    const combined = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    return parseNavigationTarget(combined);
  };

  const [routeState, setRouteState] = useState(getInitialState);
  const [navTick, setNavTick] = useState(0);

  useEffect(() => {
    const handlePopState = () => {
      const next = getInitialState();
      setRouteState(next);
      setNavTick((t) => t + 1);
      scrollToTargetOrTop(next.hash);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Scroll to initial URL hash if loaded directly
  useEffect(() => {
    if (routeState.hash) {
      scrollToTargetOrTop(routeState.hash);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const navigate = useCallback((to, { replace = false } = {}) => {
    if (!to) return;
    if (to.startsWith('http://') || to.startsWith('https://') || to.startsWith('mailto:') || to.startsWith('tel:')) {
      window.location.href = to;
      return;
    }

    const parsed = parseNavigationTarget(to);
    const nextUrl = `${parsed.path}${parsed.search}${parsed.hash}`;

    if (replace) {
      window.history.replaceState({}, '', nextUrl);
    } else {
      window.history.pushState({}, '', nextUrl);
    }

    setRouteState(parsed);
    setNavTick((t) => t + 1);
    scrollToTargetOrTop(parsed.hash);
  }, []);

  return (
    <RouterContext.Provider
      value={{
        currentPath: routeState.path,
        currentSearch: routeState.search,
        currentHash: routeState.hash,
        regionParam: routeState.regionParam,
        navTick,
        navigate,
      }}
    >
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  return useContext(RouterContext);
}
