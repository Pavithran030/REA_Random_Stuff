import React from 'react';

const SUBPAGE_CONTENT = {
  '/architecture': {
    eyebrow: 'vireo · Architecture',
    title: 'Modular motion systems, built',
    accent: 'for clarity',
    desc: 'Scroll-linked choreography, deterministic geometry builders, and reduced-motion fallbacks unified in a self-contained React showcase.',
    cards: [
      {
        tag: 'CHOREOGRAPHY',
        title: 'Scroll-synced state machines',
        body: 'Lenis smooth scrolling paired with GSAP triggers and passive scroll listeners keeps 3D cameras and SVG curves locked to scroll progress.',
      },
      {
        tag: 'ACCESSIBILITY',
        title: 'Reduced-motion parity',
        body: 'Every kinetic WebGL and canvas band automatically swaps to an accessible static layout when prefers-reduced-motion is enabled.',
      },
    ],
  },
  '/shaders': {
    eyebrow: 'vireo · Shaders',
    title: 'Procedural fields rendered',
    accent: 'at 60fps',
    desc: 'Custom GLSL fragment pipelines, ordered Bayer dithering, and deterministic SVG filter displacement — generated entirely on the client.',
    cards: [
      {
        tag: 'DITHERING',
        title: 'Ordered 8×8 Bayer matrices',
        body: 'Lightweight 2D canvas wave fields quantize animated sine interference into crisp monochrome and lime pixel grids.',
      },
      {
        tag: 'POST-PROCESSING',
        title: 'Procedural turbulence masks',
        body: 'Offscreen canvas tendrils and seeded Mulberry32 grain textures drive layered SVG displacement filters with zero external image assets.',
      },
    ],
  },
  '/3d-engine': {
    eyebrow: 'vireo · 3D Engine',
    title: 'Extruded emblems under',
    accent: 'procedural lighting',
    desc: 'React Three Fiber scenes driven by synchronous SVG-to-mesh geometry builders and calibrated Lightformer cubemaps.',
    cards: [
      {
        tag: 'GEOMETRY',
        title: 'Synchronous mesh extrusion',
        body: 'Deterministic path-to-shape builders extrude crisp beveled emblems with explicit GPU resource disposal on unmount.',
      },
      {
        tag: 'LIGHTING',
        title: 'Self-contained Lightformer rigs',
        body: 'Multi-panel procedural environments replace external HDRI downloads with consistent zenith, key, rim, and bounce reflections.',
      },
    ],
  },
  '/pricing-model': {
    eyebrow: 'vireo · Capacity Model',
    title: 'Transparent sizing via',
    accent: 'open benchmarks',
    desc: 'Reference patterns for modeling runtime complexity, GPU draw-call budgets, and predictable render throughput across target devices.',
    cards: [
      {
        tag: 'BUDGETS',
        title: 'Predictable frame envelopes',
        body: 'Adaptive device pixel ratios and intersection observers pause background canvases whenever sections leave the viewport.',
      },
      {
        tag: 'LICENSING',
        title: 'MIT open-source baseline',
        body: 'Inspect, fork, and benchmark every component, shader, and layout primitive directly in your own repository with zero runtime fees.',
      },
    ],
  },
  '/research': {
    eyebrow: 'vireo labs',
    title: 'Experimental studies in',
    accent: 'kinetic UI',
    desc: 'Where we prototype spatial typography, procedural textures, and interactive canvas primitives for modern web interfaces.',
    cards: [
      {
        tag: '01 · PROCEDURAL',
        title: 'Zero-asset visual systems',
        body: 'Replacing heavy raster downloads with deterministic math-driven textures, procedural SVG filters, and inline vector geometry.',
      },
      {
        tag: '02 · PERFORMANCE',
        title: 'Viewport-aware scheduling',
        body: 'Canvas loops, WebGL contexts, and animation frames throttle cleanly when tabs background or elements scroll out of sight.',
      },
    ],
  },
  '/ecosystem': {
    eyebrow: 'vireo · Ecosystem',
    title: 'Built on proven',
    accent: 'open standards',
    desc: 'A focused stack combining React, Three.js, React Three Fiber, GSAP, Lenis, and modular CSS custom properties.',
    cards: [
      {
        tag: 'WEBGL & MOTION',
        title: 'Three.js, R3F & GSAP',
        body: 'Declarative 3D scenes composed alongside scroll triggers and smooth wheel interpolation for cohesive visual pacing.',
      },
      {
        tag: 'STYLING & BUILD',
        title: 'Vite & CSS Grid architecture',
        body: 'Fluid clamp() typography, CSS grid bento layouts, and modular design tokens bundle cleanly with instant hot reload.',
      },
    ],
  },
  '/security': {
    eyebrow: 'vireo · Security',
    title: 'Privacy and safety',
    accent: 'by design',
    desc: 'A 100% client-side showcase engineered with zero telemetry, zero third-party trackers, and strict input hygiene.',
    cards: [
      {
        tag: 'ZERO TELEMETRY',
        title: 'No tracking or analytics',
        body: 'No cookies, no fingerprinting scripts, and no external API beacons execute anywhere in the showcase bundle.',
      },
      {
        tag: 'CLIENT-ONLY',
        title: 'Local-only sandbox state',
        body: 'Interactive configuration controls evaluate strictly in browser memory with zero network requests or data persistence.',
      },
    ],
  },
};

function normalizeKey(pathname) {
  const clean = (pathname || '/').replace(/\/+$/, '') || '/';
  if (SUBPAGE_CONTENT[clean]) return clean;
  const firstSeg = '/' + clean.split('/').filter(Boolean)[0];
  if (SUBPAGE_CONTENT[firstSeg]) return firstSeg;
  return null;
}

export function SubPageView({ pathname, onNavigate }) {
  const key = normalizeKey(pathname);
  if (!key) {
    return <NotFoundPage onNavigate={onNavigate} />;
  }

  const content = SUBPAGE_CONTENT[key];

  return (
    <>
      <section className="subpage-hero">
        <div className="subpage-grid-bg" aria-hidden="true" />
        <div className="subpage-hero-inner">
          <p className="subpage-eyebrow">{content.eyebrow}</p>
          <h1 className="subpage-title">
            {content.title} <em>{content.accent}</em>.
          </h1>
          <p className="subpage-desc">{content.desc}</p>
          <div className="hero-ctas" style={{ justifyContent: 'flex-start', marginTop: 32 }}>
            <a
              href="/sandbox/"
              className="btn btn-hero"
              style={{ marginTop: 0 }}
              onClick={(e) => {
                e.preventDefault();
                onNavigate?.('/sandbox/');
              }}
            >
              Open sandbox
            </a>
            <a
              href="/"
              className="btn btn-ghost-lg"
              style={{ padding: '14px 32px' }}
              onClick={(e) => {
                e.preventDefault();
                onNavigate?.('/');
              }}
            >
              Back to overview
            </a>
          </div>
        </div>
      </section>

      <section className="subpage-body">
        <div className="subpage-body-inner">
          {content.cards.map((card) => (
            <article key={card.title} className="subpage-card">
              <span className="subpage-card-tag">{card.tag}</span>
              <h2 className="subpage-card-title">{card.title}</h2>
              <p className="subpage-card-text">{card.body}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

export function NotFoundPage({ onNavigate }) {
  return (
    <main className="nf">
      <div className="nf-grid" aria-hidden="true" />
      <div className="nf-glow" aria-hidden="true" />
      <div className="nf-inner">
        <div className="nf-code" role="img" aria-label="404">
          <span className="nf-digit" aria-hidden="true">4</span>
          <div className="nf-ring" aria-hidden="true">
            <span className="nf-ring-fallback" />
          </div>
          <span className="nf-digit" aria-hidden="true">4</span>
        </div>
        <h1 className="nf-title">This route isn&apos;t mapped in vireo.</h1>
        <p className="nf-text">
          We couldn&apos;t resolve a page at this address. It may have moved or isn&apos;t part of
          this showcase. Head back to the overview or test presets in the sandbox.
        </p>
        <div className="nf-actions">
          <a
            href="/"
            className="btn btn-filled nf-cta-primary"
            onClick={(e) => {
              e.preventDefault();
              onNavigate?.('/');
            }}
          >
            Back to overview
          </a>
          <a
            href="/sandbox/"
            className="btn btn-ghost"
            onClick={(e) => {
              e.preventDefault();
              onNavigate?.('/sandbox/');
            }}
          >
            Open sandbox
          </a>
        </div>
      </div>
    </main>
  );
}
