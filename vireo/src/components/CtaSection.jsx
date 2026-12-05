import React from 'react';
import { LightRaysBg } from './LightRaysBg';

export function CtaSection({ reducedMotion, onNavigate }) {
  return (
    <div className="ui-cta">
      <section className="cta-section" id="sandbox-cta">
        <LightRaysBg id="cta-bg" reducedMotion={reducedMotion} />
        <div className="cta-content">
          <h2 className="cta-headline reveal">
            Interactive motion belongs on the{' '}
            <span className="cta-headline-accent">open web</span>.
          </h2>
          <p className="cta-sub reveal">
            Inspect the shaders, scroll curves, and 3D pipelines inside the live sandbox.
          </p>
          <div className="cta-actions reveal">
            <a
              href="/sandbox/"
              className="btn btn-filled-lg"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/sandbox/');
              }}
            >
              Open sandbox
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
