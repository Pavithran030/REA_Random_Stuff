import React from 'react';
import { FOOTER_COLUMNS } from '../data/navigation';
import { EtherealShadow } from './EtherealShadow';
import { BrandLogo } from './ShowcaseIcons';

const WORDMARK = 'Kinetic Frontier';

export function Footer({ reducedMotion, onNavigate }) {
  const handleLink = (e, href) => {
    if (!href.startsWith('/')) return;
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <footer className="footer" id="footer" style={{ position: 'relative' }}>
      <EtherealShadow
        color="rgba(206, 247, 159, 0.22)"
        scale={100}
        speed={90}
        noiseOpacity={0.3}
        noiseScale={1.2}
        sizing="fill"
        reducedMotion={reducedMotion}
      />

      <div className="footer-inner container" style={{ position: 'relative', zIndex: 1 }}>
        <div className="footer-top">
          <div className="footer-brand">
            <BrandLogo className="logo-svg" />
            <p className="footer-tagline">Open-source kinetic WebGL &amp; scroll showcase.</p>
          </div>

          <div className="footer-nav-grid">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title} className="footer-col">
                <div className="footer-col-title">{col.title}</div>
                <ul>
                  {col.links.map((link) => (
                    <li key={`${col.title}-${link.label}`}>
                      <a href={link.href} onClick={(e) => handleLink(e, link.href)}>
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="footer-wordmark" aria-hidden="true">
          {WORDMARK.split('').map((ch, idx) => (
            <span key={idx} className="footer-wordmark-char">
              {ch === ' ' ? '\u00A0' : ch}
            </span>
          ))}
        </div>

        <div className="footer-divider" />

        <div className="footer-bottom">
          <p className="footer-copy">MIT License · Open Source Kinetic Web UI Showcase</p>
          <div className="footer-legal">
            <a href="/sandbox/" onClick={(e) => handleLink(e, '/sandbox/')}>
              Sandbox
            </a>
            <a href="/architecture/" onClick={(e) => handleLink(e, '/architecture/')}>
              Architecture
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
