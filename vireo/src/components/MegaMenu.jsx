import React, { useEffect, useMemo, useState } from 'react';
import { MEGA_CATEGORIES } from '../data/navigation';
import { BrandLogo, MenuCategoryIcon } from './ShowcaseIcons';

function normalizePath(p) {
  const clean = p.replace(/\/+$/, '');
  return clean === '' ? '/' : clean;
}

export function MegaMenu({ isOpen, pathname, onClose, onNavigate }) {
  const { currentPageCategory, activeItemHref } = useMemo(() => {
    const cur = normalizePath(pathname || '/');
    let catId = null;
    let itemHref = null;
    let bestLen = -1;

    const check = (id, href) => {
      if (!href || href === '#') return;
      const norm = normalizePath(href);
      if ((cur === norm || cur.startsWith(`${norm}/`)) && norm.length > bestLen) {
        bestLen = norm.length;
        catId = id;
        itemHref = href;
      }
    };

    for (const cat of MEGA_CATEGORIES) {
      cat.submenu.forEach((item) => check(cat.id, item.href));
      if (cat.directHref) check(cat.id, cat.directHref);
    }

    return { currentPageCategory: catId, activeItemHref: itemHref };
  }, [pathname]);

  const defaultCatId = useMemo(() => {
    const match = MEGA_CATEGORIES.find((c) => c.id === currentPageCategory);
    return match && match.submenu.length > 0 ? match.id : 'architecture';
  }, [currentPageCategory]);

  const [selectedCatId, setSelectedCatId] = useState(defaultCatId);
  const [hoveredItemLabel, setHoveredItemLabel] = useState(null);
  const [mobileSubOpen, setMobileSubOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.classList.add('menu-open');
      if (window.innerWidth > 768) {
        setSelectedCatId(defaultCatId);
      }
      setMobileSubOpen(false);
    } else {
      document.body.classList.remove('menu-open');
      setHoveredItemLabel(null);
      setMobileSubOpen(false);
    }
  }, [isOpen, defaultCatId]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const currentCategory = MEGA_CATEGORIES.find((c) => c.id === selectedCatId) ?? MEGA_CATEGORIES[0];
  const hoveredSub = hoveredItemLabel
    ? currentCategory.submenu.find((item) => item.label === hoveredItemLabel)
    : undefined;
  const featured = hoveredSub?.featured ?? currentCategory.featured;

  const handleLinkClick = (e, href) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onClose();
    onNavigate(href);
  };

  return (
    <div
      className={`mega-menu${isOpen ? ' is-open' : ''}`}
      id="mega-menu"
      aria-hidden={!isOpen}
    >
      <div className="mega-menu-bar">
        <button
          type="button"
          className="nav-hamburger nav-hamburger--open"
          aria-label="Close menu"
          onClick={onClose}
        >
          <span className="nav-hamburger-icon nav-hamburger-icon--close">
            <span />
            <span />
          </span>
          <span className="nav-hamburger-label">Menu</span>
        </button>

        <a
          href="/"
          className="nav-logo"
          aria-label="vireo"
          onClick={(e) => handleLinkClick(e, '/')}
        >
          <BrandLogo className="logo-svg" />
        </a>
      </div>

      <div className="mega-menu-body">
        <div className="mega-panel-left">
          {MEGA_CATEGORIES.map((cat) =>
            cat.directHref ? (
              <a
                key={cat.id}
                href={cat.directHref}
                className={`mega-category-item${
                  currentPageCategory === cat.id ? ' mega-category-item--active' : ''
                }`}
                aria-current={currentPageCategory === cat.id ? 'page' : undefined}
                onClick={(e) => handleLinkClick(e, cat.directHref)}
              >
                <span className="mega-category-icon">
                  <MenuCategoryIcon id={cat.id} />
                </span>
                <span className="mega-category-label">{cat.label}</span>
                {currentPageCategory !== cat.id && (
                  <span className="mega-category-arrow">→</span>
                )}
              </a>
            ) : (
              <button
                key={cat.id}
                type="button"
                className={`mega-category-item${
                  selectedCatId === cat.id ? ' mega-category-item--active' : ''
                }`}
                onClick={() => {
                  setSelectedCatId(cat.id);
                  setHoveredItemLabel(null);
                  setMobileSubOpen(true);
                }}
              >
                <span className="mega-category-icon">
                  <MenuCategoryIcon id={cat.id} />
                </span>
                <span className="mega-category-label">{cat.label}</span>
                <span className="mega-category-arrow">→</span>
              </button>
            )
          )}
        </div>

        <div className={`mega-mobile-sub${mobileSubOpen ? ' mega-mobile-sub--open' : ''}`}>
          <button
            type="button"
            className="mega-mobile-back"
            onClick={() => setMobileSubOpen(false)}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path
                d="M12 4L6 10L12 16"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Back
          </button>
          <p className="mega-mobile-sub-label">{currentCategory.label}</p>
          <ul className="mega-mobile-sub-list">
            {currentCategory.submenu.map((item) => (
              <li key={item.label}>
                <a href={item.href} onClick={(e) => handleLinkClick(e, item.href)}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mega-panel-right" key={selectedCatId}>
          <div
            className={`mega-submenu${
              currentCategory.columns === 2 ? ' mega-submenu--two-col' : ''
            }`}
          >
            <p className="mega-label">{currentCategory.label}</p>
            <ul className="mega-submenu-list">
              {currentCategory.submenu.map((item) => {
                const isActive = item.href !== '#' && item.href === activeItemHref;
                return (
                  <li
                    key={item.label}
                    className={isActive ? 'mega-submenu-active' : ''}
                    onMouseEnter={() => setHoveredItemLabel(item.label)}
                  >
                    <a href={item.href} onClick={(e) => handleLinkClick(e, item.href)}>
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="mega-featured-card" key={featured.title}>
            <div className="mega-featured-badge">
              <span>{featured.tag}</span>
              <span className="mega-badge-pill">{featured.pill ?? 'GUIDE'}</span>
            </div>
            <h3 className="mega-featured-title">{featured.title}</h3>
            <p className="mega-featured-desc">{featured.desc}</p>
            {featured.href && featured.href !== '#' && (
              <a
                href={featured.href}
                className="mega-featured-btn"
                onClick={(e) => handleLinkClick(e, featured.href)}
              >
                Explore →
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
