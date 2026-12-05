import React from 'react';
import { ECOSYSTEM_BADGES } from '../data/homeContent';
import { PixelBlastBg } from './PixelBlastBg';
import { EcosystemBadge } from './ShowcaseIcons';

export function HeroSection({ reducedMotion, onNavigate }) {
  return (
    <section className="hero" id="home">
      <PixelBlastBg id="hero-bg" reducedMotion={reducedMotion} />

      <div className="hero-content">
        <h1 className="hero-title reveal visible">
          Kinetic UI doesn&apos;t stop at a prototype.
          <br />
          It scales to <span className="hero-title-accent">everyone</span>.
        </h1>
        <p className="hero-subtitle reveal visible">
          An open-source showcase of custom GLSL shaders, procedural 3D scenes, and deterministic
          scroll choreography.
        </p>
        <div className="hero-ctas reveal visible">
          <a
            href="/architecture/"
            className="btn btn-hero"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/architecture/');
            }}
          >
            Explore Architecture
          </a>
          <a
            href="/sandbox/"
            className="btn btn-filled-lg hero-cta-solid"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/sandbox/');
            }}
          >
            Open Sandbox
          </a>
        </div>
      </div>

      <div className="hero-footer">
        <section className="cxl" aria-label="Ecosystem stack">
          <p className="cxl__line">Built for teams shipping with vireo</p>
          <div className="cxl__marquee">
            <div className="cxl__track">
              <ul className="cxl__group">
                {[0, 1, 2].flatMap((rep) =>
                  ECOSYSTEM_BADGES.map((logo, idx) => (
                    <li key={`a-${rep}-${idx}`} className="cxl__item">
                      <EcosystemBadge badge={logo} />
                    </li>
                  ))
                )}
              </ul>
              <ul className="cxl__group" aria-hidden="true">
                {[0, 1, 2].flatMap((rep) =>
                  ECOSYSTEM_BADGES.map((logo, idx) => (
                    <li key={`b-${rep}-${idx}`} className="cxl__item">
                      <EcosystemBadge badge={logo} />
                    </li>
                  ))
                )}
              </ul>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}
