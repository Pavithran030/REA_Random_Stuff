import React, { useEffect, useRef, useState } from 'react';

const WORKLOAD_PROFILES = [
  'WebGL Shader Scene',
  'Scroll Choreography',
  '3D Geometry Rig',
  'Design System Shell',
];

const TARGET_RUNTIMES = ['Static Edge CDN', 'Node SSR Container', 'Hybrid Worker Pool'];

const ANIMATION_INTENSITIES = [
  'Full Motion + WebGL',
  'Balanced 60fps',
  'Reduced Motion Safe',
];

const RENDER_PRECISIONS = ['Adaptive DPR 1–2x', 'High Density 2x', 'Power Saver 1x'];

const INITIAL_CONFIG = {
  workload: WORKLOAD_PROFILES[0],
  runtime: TARGET_RUNTIMES[0],
  motion: ANIMATION_INTENSITIES[0],
  precision: RENDER_PRECISIONS[0],
  notes: '',
};

export function SandboxPage({ onNavigate }) {
  const [config, setConfig] = useState(INITIAL_CONFIG);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const timerRef = useRef(0);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const updateField = (key) => (e) => {
    const value = e.target.value;
    setConfig((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 350);
  };

  const handleReset = () => {
    setSubmitted(false);
  };

  const trimmedNotes = config.notes.trim();

  return (
    <section className="cu-hero" id="sandbox">
      <div className="cu-hero-bg-grid" aria-hidden="true" />
      <div className="cu-hero-grid">
        <div className="cu-hero-left">
          <p className="overline cu-hero-overline">Interactive Sandbox</p>
          <h1 className="cu-hero-title">Tune the stack.</h1>
          <p className="cu-hero-desc">
            Explore WebGL shader presets, scroll choreography modes, and rendering budgets in a
            self-contained open-source UI playground.
          </p>
          <div className="cu-contact-info">
            <div className="cu-contact-block">
              <p className="cu-contact-label">LICENSE</p>
              <span className="cu-contact-link">MIT Open Source</span>
            </div>
            <div className="cu-contact-block">
              <p className="cu-contact-label">MODE</p>
              <span className="cu-contact-link">100% Client-Side</span>
            </div>
          </div>
        </div>

        <div className="cu-hero-right">
          <div className="cu-form-card">
            {submitted ? (
              <div className="cu-form-success">
                <div className="cu-form-success-icon" aria-hidden="true">
                  <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                    <circle cx="24" cy="24" r="22" stroke="currentColor" strokeWidth="2" />
                    <path
                      d="M14 24L22 32L36 18"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <h2 className="cu-form-success-title">Preview spec ready.</h2>
                <p className="cu-form-success-text">
                  Local configuration snapshot assembled for <strong>{config.workload}</strong> on{' '}
                  <strong>{config.runtime}</strong>.
                </p>
                <dl
                  style={{
                    width: '100%',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
                    gap: '12px 20px',
                    padding: '16px 0',
                    borderTop: '1px solid rgba(34, 47, 48, 0.16)',
                    borderBottom: '1px solid rgba(34, 47, 48, 0.16)',
                    margin: 0,
                  }}
                >
                  <div>
                    <dt className="cu-form-label">Workload Profile</dt>
                    <dd style={{ margin: '4px 0 0', fontSize: 14, fontWeight: 500 }}>
                      {config.workload}
                    </dd>
                  </div>
                  <div>
                    <dt className="cu-form-label">Target Runtime</dt>
                    <dd style={{ margin: '4px 0 0', fontSize: 14, fontWeight: 500 }}>
                      {config.runtime}
                    </dd>
                  </div>
                  <div>
                    <dt className="cu-form-label">Animation Intensity</dt>
                    <dd style={{ margin: '4px 0 0', fontSize: 14, fontWeight: 500 }}>
                      {config.motion}
                    </dd>
                  </div>
                  <div>
                    <dt className="cu-form-label">Render Precision</dt>
                    <dd style={{ margin: '4px 0 0', fontSize: 14, fontWeight: 500 }}>
                      {config.precision}
                    </dd>
                  </div>
                  {trimmedNotes && (
                    <div style={{ gridColumn: '1 / -1' }}>
                      <dt className="cu-form-label">Simulation Notes</dt>
                      <dd style={{ margin: '4px 0 0', fontSize: 14, lineHeight: 1.5 }}>
                        {trimmedNotes}
                      </dd>
                    </div>
                  )}
                </dl>
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 16 }}>
                  <button type="button" className="cu-form-submit" onClick={handleReset}>
                    Configure another
                  </button>
                  {onNavigate && (
                    <a
                      href="/"
                      className="cu-form-fineprint"
                      style={{ textDecoration: 'underline', marginTop: 12 }}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('/');
                      }}
                    >
                      Back to overview
                    </a>
                  )}
                </div>
                <p className="cu-form-fineprint">
                  Client-side UI showcase only — zero data is collected or transmitted.
                </p>
              </div>
            ) : (
              <form className="cu-form" onSubmit={handleSubmit}>
                <p className="cu-form-heading">Architecture &amp; Shader Playground</p>
                <div className="cu-form-row">
                  <div className="cu-form-field">
                    <label htmlFor="sb-workload" className="cu-form-label">
                      Workload Profile
                    </label>
                    <select
                      id="sb-workload"
                      name="workload"
                      className="cu-form-input cu-form-select"
                      value={config.workload}
                      onChange={updateField('workload')}
                    >
                      {WORKLOAD_PROFILES.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="cu-form-field">
                    <label htmlFor="sb-runtime" className="cu-form-label">
                      Target Runtime
                    </label>
                    <select
                      id="sb-runtime"
                      name="runtime"
                      className="cu-form-input cu-form-select"
                      value={config.runtime}
                      onChange={updateField('runtime')}
                    >
                      {TARGET_RUNTIMES.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="cu-form-row">
                  <div className="cu-form-field">
                    <label htmlFor="sb-motion" className="cu-form-label">
                      Animation Intensity
                    </label>
                    <select
                      id="sb-motion"
                      name="motion"
                      className="cu-form-input cu-form-select"
                      value={config.motion}
                      onChange={updateField('motion')}
                    >
                      {ANIMATION_INTENSITIES.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="cu-form-field">
                    <label htmlFor="sb-precision" className="cu-form-label">
                      Render Precision
                    </label>
                    <select
                      id="sb-precision"
                      name="precision"
                      className="cu-form-input cu-form-select"
                      value={config.precision}
                      onChange={updateField('precision')}
                    >
                      {RENDER_PRECISIONS.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="cu-form-field">
                  <label htmlFor="sb-notes" className="cu-form-label">
                    Simulation Notes <span className="cu-form-optional">(optional)</span>
                  </label>
                  <textarea
                    id="sb-notes"
                    name="notes"
                    className="cu-form-textarea"
                    placeholder="Optional non-PII parameter notes (e.g. target FPS, viewport, shader seed)"
                    rows={4}
                    value={config.notes}
                    onChange={updateField('notes')}
                  />
                </div>

                <button
                  type="submit"
                  className="cu-form-submit"
                  disabled={submitting}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}
                >
                  {submitting ? (
                    <>
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                      >
                        <circle
                          cx="12"
                          cy="12"
                          r="9"
                          stroke="currentColor"
                          strokeOpacity="0.28"
                          strokeWidth="2.5"
                        />
                        <path
                          d="M12 3a9 9 0 0 1 9 9"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                        >
                          <animateTransform
                            attributeName="transform"
                            type="rotate"
                            from="0 12 12"
                            to="360 12 12"
                            dur="0.7s"
                            repeatCount="indefinite"
                          />
                        </path>
                      </svg>
                      Generating preview...
                    </>
                  ) : (
                    'Generate preview spec →'
                  )}
                </button>

                <p className="cu-form-fineprint">
                  Client-side UI showcase only — zero data is collected or transmitted.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
