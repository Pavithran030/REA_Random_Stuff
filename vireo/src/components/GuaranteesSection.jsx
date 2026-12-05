import React from 'react';

export function GuaranteesSection({ onNavigate }) {
  return (
    <section className="gtd" aria-label="Performance, by design">
      <div className="gtd__inner">
        <div className="gtd__grid">
          <aside className="gtd__left">
            <p className="gtd__eyebrow">Engineering SLAs</p>
            <h2 className="gtd__headline">Performance, by design.</h2>
            <p className="gtd__lede">
              Frame budgets are specified before a scene mounts. Geometry, shader passes, and scroll
              math. Deterministic. Measured. It holds 60fps or degrades cleanly.
            </p>
            <div className="gtd__rule" />
            <p className="gtd__footnote">
              Core Engine is what makes those budgets predictable. It removes the allocation spikes
              and orphaned GPU contexts that cause scroll-linked interfaces to stutter under load.
            </p>
          </aside>

          <div className="gtd__right">
            <div className="gtd__cards-label">Two commitments sit in every render pass</div>
            <div className="gtd__cards">
              <article className="gtd__card" style={{ '--i': 0 }}>
                <div className="gtd__card-title">The frame ships on budget.</div>
                <p className="gtd__card-body">
                  Or the pipeline scales down gracefully. Not an aspirational benchmark. Not an
                  unguarded animation loop. A deterministic frame contract.
                </p>
                <div className="gtd__states">
                  <div className="gtd__state">
                    <div className="gtd__state-label">State A</div>
                    <div className="gtd__state-value is-accent">16.6ms holds</div>
                  </div>
                  <div className="gtd__state">
                    <div className="gtd__state-label">State B</div>
                    <div className="gtd__state-value">Clean static fallback</div>
                  </div>
                </div>
              </article>

              <article className="gtd__card" style={{ '--i': 1 }}>
                <div className="gtd__card-title">Deterministic frame budgets.</div>
                <p className="gtd__card-body">
                  We model workloads in Render Capacity Units. Scene → complexity band → RCUs ×
                  pass budget. One threshold, calibrated across WebGL shaders and DOM compositing.
                </p>
                <div className="gtd__points">
                  <div className="gtd__point">
                    <span className="gtd__point-num">01</span>
                    <span className="gtd__point-text">
                      As fragment passes streamline, GPU frame time drops. Each scene targets lower
                      draw-call overhead by construction.
                    </span>
                  </div>
                  <div className="gtd__point">
                    <span className="gtd__point-num">02</span>
                    <span className="gtd__point-text">
                      Every RCU enforces explicit resource disposal: geometries, textures, and RAF
                      loops tear down cleanly on unmount.
                    </span>
                  </div>
                  <div className="gtd__point">
                    <span className="gtd__point-num">03</span>
                    <span className="gtd__point-text">
                      Reduced-motion and narrow-viewport paths stay first-class, guaranteeing fluid
                      scroll across every device tier.
                    </span>
                  </div>
                </div>
              </article>
            </div>

            <div className="gtd__outro">
              <div className="gtd__outro-lines">
                <span className="gtd__outro-line gtd__outro-line--muted">
                  No leaked frames. No stalled threads.
                </span>
                <span className="gtd__outro-line">You configure the scene budget.</span>
              </div>
              <a
                href="/pricing-model/"
                className="btn btn-filled gtd__cta"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/pricing-model/');
                }}
              >
                How capacity budgeting works{' '}
                <span aria-hidden="true" className="gtd__cta-arrow">
                  →
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
