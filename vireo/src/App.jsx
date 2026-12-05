import React, { useCallback, useEffect, useState } from 'react';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useLenisGsap } from './hooks/useLenisGsap';
import { Navbar } from './components/Navbar';
import { MegaMenu } from './components/MegaMenu';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { SandboxPage } from './pages/SandboxPage';
import { SubPageView, NotFoundPage } from './pages/SubPages';

const SUBPAGE_ROUTES = new Set([
  '/architecture',
  '/shaders',
  '/3d-engine',
  '/pricing-model',
  '/research',
  '/ecosystem',
  '/security',
]);

function getPath() {
  if (typeof window === 'undefined') return '/';
  return window.location.pathname || '/';
}

export default function App() {
  const [pathname, setPathname] = useState(getPath);
  const [menuOpen, setMenuOpen] = useState(false);
  const reducedMotion = useReducedMotion();

  useLenisGsap(pathname, reducedMotion);

  useEffect(() => {
    const onPopState = () => {
      setPathname(getPath());
      setMenuOpen(false);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((href) => {
    if (!href) return;
    if (href.startsWith('mailto:') || /^https?:\/\//.test(href)) {
      window.location.href = href;
      return;
    }
    const [targetPath, targetHash] = href.split('#');
    const cleanTarget = targetPath || '/';
    if (cleanTarget !== window.location.pathname) {
      window.history.pushState({}, '', href);
      setPathname(cleanTarget);
    }
    setMenuOpen(false);
    if (targetHash) {
      requestAnimationFrame(() => {
        const el = document.getElementById(targetHash);
        el?.scrollIntoView({ behavior: 'smooth' });
      });
    } else {
      window.scrollTo(0, 0);
    }
  }, []);

  const normalized = pathname.replace(/\/+$/, '') || '/';

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Navbar
        menuOpen={menuOpen}
        onOpenMenu={() => setMenuOpen(true)}
        onNavigate={navigate}
      />

      <MegaMenu
        isOpen={menuOpen}
        pathname={pathname}
        onClose={() => setMenuOpen(false)}
        onNavigate={navigate}
      />

      <main id="main-content">
        {normalized === '/' ? (
          <HomePage reducedMotion={reducedMotion} onNavigate={navigate} />
        ) : normalized === '/sandbox' || normalized === '/contact' ? (
          <SandboxPage onNavigate={navigate} />
        ) : SUBPAGE_ROUTES.has(normalized) ? (
          <SubPageView pathname={pathname} onNavigate={navigate} />
        ) : (
          <NotFoundPage onNavigate={navigate} />
        )}
      </main>

      <Footer reducedMotion={reducedMotion} onNavigate={navigate} />
    </>
  );
}
