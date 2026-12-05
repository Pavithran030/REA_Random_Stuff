import React, { useEffect, useState } from 'react';
import { BrandLogo } from './ShowcaseIcons';

export function Navbar({ menuOpen, onOpenMenu, onNavigate }) {
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const navbarEl = document.getElementById('navbar');
    let lastY = window.scrollY;
    let ticking = false;

    const update = () => {
      const y = window.scrollY;
      if (navbarEl) {
        if (y > 20) navbarEl.classList.add('scrolled');
        else navbarEl.classList.remove('scrolled');
      }
      if (y <= 60) setCompact(false);
      else if (y > lastY + 4) setCompact(true);
      else if (y < lastY - 4) setCompact(false);
      lastY = y;
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`navbar${compact && !menuOpen ? ' navbar--compact' : ''}`} id="navbar">
      <div className="nav-pill">
        <button
          type="button"
          className="nav-hamburger"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={onOpenMenu}
        >
          <span className="nav-hamburger-icon">
            <span />
            <span />
          </span>
          <span className="nav-hamburger-label">Menu</span>
        </button>

        <a
          href="/"
          className="nav-logo"
          aria-label="vireo"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
        >
          <span className="nav-logo-clip">
            <BrandLogo className="logo-svg" />
          </span>
        </a>

        <div className="nav-actions" />
      </div>
    </nav>
  );
}
