import React, { useEffect, useRef, useState } from 'react';
import { EVERYONE_DATA } from '../data/homeContent';
import { RichText } from '../utils/richText';

const CHART_WIDTH = 810;
const CHART_HEIGHT = 432;
const BASELINE_Y = 496;
const ACCENT = '#C97A3A';
const MUTED_STROKE = 'rgba(34,47,48,0.35)';

const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
const smoothstep = (e0, e1, x) => {
  const t = clamp((x - e0) / (e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
};
const toY = (ratio) => 64 + (1 - ratio) * CHART_HEIGHT;

function computePoints(orgs, t) {
  const len = orgs.length;
  return orgs.map((org, idx) => {
    const oldRatio = org.oldAccess / 100;
    const ratio = oldRatio + (1 - oldRatio) * t;
    return {
      x: 90 + (len === 1 ? 0 : idx / (len - 1)) * CHART_WIDTH,
      y: toY(ratio),
      oldY: toY(oldRatio),
      ratio,
      pct: Math.round(100 * ratio),
    };
  });
}

function buildCubicPath(points, yKey) {
  return points.reduce((acc, pt, idx) => {
    if (idx === 0) return `M ${pt.x} ${pt[yKey]}`;
    const prev = points[idx - 1];
    const cx = prev.x + (pt.x - prev.x) / 2;
    return `${acc} C ${cx} ${prev[yKey]}, ${cx} ${pt[yKey]}, ${pt.x} ${pt[yKey]}`;
  }, '');
}

function EveryoneInteractive({
  eyebrow,
  headline,
  sub,
  organizations,
  axisX,
  axisY,
  statusStart,
  equalizedHeadline,
}) {
  const trackRef = useRef(null);
  const topLineRef = useRef(null);
  const ghostGroupRef = useRef(null);
  const ghostPathRef = useRef(null);
  const areaPathRef = useRef(null);
  const curvePathRef = useRef(null);
  const liveStatusRef = useRef(null);
  const finalStatusRef = useRef(null);
  const nodeGroupRefs = useRef([]);
  const nodeFillRefs = useRef([]);
  const nodePctRefs = useRef([]);
  const pulseRefs = useRef([]);

  const initialPoints = computePoints(organizations, 0);

  useEffect(() => {
    const trackEl = trackRef.current;
    if (!trackEl || !organizations.length) return undefined;
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const rect = trackEl.getBoundingClientRect();
      const range = rect.height - window.innerHeight;
      const raw = range > 0 ? clamp(-rect.top / range, 0, 1) : 0;
      const t = clamp((raw - 0.1) / 0.75, 0, 1);
      const pts = computePoints(organizations, t);
      const pathD = buildCubicPath(pts, 'y');

      if (curvePathRef.current) {
        curvePathRef.current.setAttribute('d', pathD);
        curvePathRef.current.setAttribute('stroke', t > 0.5 ? ACCENT : MUTED_STROKE);
        curvePathRef.current.setAttribute('stroke-width', (2 + 1.6 * t).toFixed(2));
      }
      if (areaPathRef.current) {
        areaPathRef.current.setAttribute(
          'd',
          `${pathD} L ${pts[pts.length - 1].x} ${BASELINE_Y} L ${pts[0].x} ${BASELINE_Y} Z`
        );
        areaPathRef.current.setAttribute('fill-opacity', t.toFixed(3));
      }
      if (ghostPathRef.current) {
        ghostPathRef.current.setAttribute('d', buildCubicPath(pts, 'oldY'));
      }
      if (ghostGroupRef.current) {
        ghostGroupRef.current.setAttribute('opacity', Math.max(0, 1 - 1.1 * t).toFixed(3));
        ghostGroupRef.current.style.display = t > 0.03 ? 'block' : 'none';
      }
      if (topLineRef.current) {
        topLineRef.current.setAttribute('opacity', (0.28 + 0.72 * t).toFixed(3));
        topLineRef.current.setAttribute('stroke-width', (1.5 + 1.7 * t).toFixed(2));
      }

      const equalized = t >= 0.97;
      pts.forEach((pt, idx) => {
        nodeGroupRefs.current[idx]?.setAttribute('transform', `translate(${pt.x}, ${pt.y})`);
        const isHigh = pt.ratio > 0.85;
        nodeFillRefs.current[idx]?.setAttribute('fill', isHigh ? ACCENT : MUTED_STROKE);
        const pctEl = nodePctRefs.current[idx];
        if (pctEl) {
          pctEl.textContent = `${pt.pct}%`;
          pctEl.setAttribute('fill', pt.pct >= 100 ? ACCENT : 'rgba(34,47,48,0.6)');
        }
        pulseRefs.current[idx]?.classList.toggle('is-on', equalized);
      });

      if (liveStatusRef.current) {
        liveStatusRef.current.textContent =
          t <= 0.04 ? statusStart : `Breaking the correlation (${Math.round(100 * t)}%)`;
        liveStatusRef.current.className =
          t <= 0.04 ? 'eve__statement-live' : 'eve__statement-live is-progress';
        liveStatusRef.current.style.opacity = (1 - smoothstep(0.78, 0.94, t)).toFixed(3);
      }
      if (finalStatusRef.current) {
        finalStatusRef.current.style.opacity = smoothstep(0.8, 0.97, t).toFixed(3);
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', update);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [organizations, statusStart]);

  if (!initialPoints.length) return null;

  return (
    <section className="eve" aria-label={eyebrow || 'Visual fidelity across scale'}>
      <div className="eve__track" ref={trackRef}>
        <div className="eve__sticky">
          <div className="eve__grid" aria-hidden="true" />
          <div className="eve__head">
            <p className="eve__eyebrow">{eyebrow}</p>
            <h2 className="eve__headline">
              <RichText text={headline} accentClassName="eve__em" accentAs="em" />
            </h2>
            <p className="eve__sub">
              <RichText text={sub} />
            </p>
          </div>

          <div className="eve__stage">
            <svg
              className="eve__chart"
              viewBox="0 0 960 600"
              preserveAspectRatio="xMidYMid meet"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="eveAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={ACCENT} stopOpacity="0.28" />
                  <stop offset="100%" stopColor={ACCENT} stopOpacity="0" />
                </linearGradient>
              </defs>

              {[100, 75, 50, 25, 0].map((tick) => {
                const y = toY(tick / 100);
                return (
                  <g key={tick}>
                    <line
                      x1={80}
                      y1={y}
                      x2={910}
                      y2={y}
                      stroke="rgba(34,47,48,0.08)"
                      strokeWidth={1}
                      strokeDasharray="4 6"
                    />
                    <text x={72} y={y + 4} textAnchor="end" className="eve__tick">
                      {tick}%
                    </text>
                  </g>
                );
              })}

              <line
                ref={topLineRef}
                x1={90}
                y1={toY(1)}
                x2={900}
                y2={toY(1)}
                stroke={ACCENT}
                strokeWidth={1.5}
                opacity={0.28}
              />

              <g ref={ghostGroupRef} opacity={1} style={{ display: 'none' }}>
                <path
                  ref={ghostPathRef}
                  d={buildCubicPath(initialPoints, 'oldY')}
                  fill="none"
                  stroke={MUTED_STROKE}
                  strokeWidth={1.5}
                  strokeDasharray="4 6"
                />
                <text x={130} y={toY(0.42)} className="eve__ghost-label">
                  OLD CORRELATION
                </text>
              </g>

              <path
                ref={areaPathRef}
                d={`${buildCubicPath(initialPoints, 'y')} L ${
                  initialPoints[initialPoints.length - 1].x
                } ${BASELINE_Y} L ${initialPoints[0].x} ${BASELINE_Y} Z`}
                fill="url(#eveAreaGrad)"
                fillOpacity={0}
              />

              <path
                ref={curvePathRef}
                d={buildCubicPath(initialPoints, 'y')}
                fill="none"
                stroke={MUTED_STROKE}
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {initialPoints.map((pt, idx) => (
                <line
                  key={`v-${organizations[idx].label}`}
                  x1={pt.x}
                  y1={64}
                  x2={pt.x}
                  y2={BASELINE_Y}
                  stroke="rgba(34,47,48,0.32)"
                  strokeWidth={1.25}
                  strokeDasharray="2 7"
                  strokeLinecap="round"
                />
              ))}

              {initialPoints.map((pt, idx) => (
                <g
                  key={organizations[idx].label}
                  ref={(el) => {
                    nodeGroupRefs.current[idx] = el;
                  }}
                  transform={`translate(${pt.x}, ${pt.y})`}
                >
                  <circle
                    className="eve__pulse"
                    ref={(el) => {
                      pulseRefs.current[idx] = el;
                    }}
                    style={{ '--i': idx }}
                    cx={0}
                    cy={0}
                    r={9}
                    fill="none"
                    stroke={ACCENT}
                    strokeWidth={1.5}
                  />
                  <circle
                    ref={(el) => {
                      nodeFillRefs.current[idx] = el;
                    }}
                    cx={0}
                    cy={0}
                    r={7}
                    fill={MUTED_STROKE}
                    stroke="#FAFAF6"
                    strokeWidth={2}
                  />
                  <circle cx={0} cy={0} r={2.5} fill="#FFFFFF" />
                  <g transform="translate(0, -20)">
                    <rect
                      x={-20}
                      y={-12}
                      width={40}
                      height={16}
                      rx={3}
                      fill="#FFFFFF"
                      stroke="rgba(34,47,48,0.15)"
                      strokeWidth={1}
                    />
                    <text
                      ref={(el) => {
                        nodePctRefs.current[idx] = el;
                      }}
                      x={0}
                      y={-1}
                      textAnchor="middle"
                      className="eve__pct"
                    >
                      {pt.pct}%
                    </text>
                  </g>
                </g>
              ))}

              {initialPoints.map((pt, idx) => (
                <g key={`x-${organizations[idx].label}`} transform={`translate(${pt.x}, ${BASELINE_Y + 24})`}>
                  <text x={0} y={0} textAnchor="middle" className="eve__xlabel">
                    {organizations[idx].label}
                  </text>
                </g>
              ))}

              <g transform={`translate(30, ${64 + CHART_HEIGHT / 2}) rotate(-90)`}>
                <text x={0} y={0} textAnchor="middle" className="eve__axis-title">
                  {axisY}
                </text>
              </g>

              <g transform={`translate(${90 + CHART_WIDTH / 2}, 588)`}>
                <text x={0} y={0} textAnchor="middle" className="eve__axis-title">
                  {axisX}
                </text>
              </g>
            </svg>
          </div>

          <div className="eve__statement">
            <span className="eve__statement-live" ref={liveStatusRef}>
              {statusStart}
            </span>
            <span className="eve__statement-final" ref={finalStatusRef} style={{ opacity: 0 }}>
              <RichText text={equalizedHeadline} accentClassName="eve__em" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function EveryoneStatic({ eyebrow, headline, sub, organizations, payoffLines, payoffKicker }) {
  return (
    <section className="eve eve--static" aria-label={eyebrow || 'Visual fidelity across scale'}>
      <div className="eves">
        <p className="eve__eyebrow reveal visible">{eyebrow}</p>
        <h2 className="eve__headline reveal visible">
          <RichText text={headline} accentClassName="eve__em" accentAs="em" />
        </h2>
        <p className="eve__sub reveal visible">
          <RichText text={sub} />
        </p>

        <div className="eves__block reveal visible">
          <span className="eves__label">The old model</span>
          <ul className="eves__bars">
            {organizations.map((org) => (
              <li key={org.label} className="eves__bar-row">
                <span className="eves__bar-name">{org.label}</span>
                <span className="eves__bar" style={{ '--w': `${org.oldAccess}%` }} />
              </li>
            ))}
          </ul>
        </div>

        <div className="eves__break reveal visible">Break the correlation ↓</div>

        <div className="eves__block reveal visible">
          <span className="eves__label eves__label--accent">The frontier</span>
          <ul className="eves__bars">
            {organizations.map((org) => (
              <li key={org.label} className="eves__bar-row">
                <span className="eves__bar-name">{org.label}</span>
                <span className="eves__bar eves__bar--full" style={{ '--w': '100%' }} />
              </li>
            ))}
          </ul>
        </div>

        <div className="eve__payoff-lines reveal visible">
          {payoffLines.map((line, i) => (
            <span
              key={line}
              className={`eve__payoff-line${i === 0 ? ' eve__payoff-line--muted' : ''}`}
            >
              {line}
            </span>
          ))}
        </div>
        <p className="eve__payoff-kicker reveal visible">
          <RichText text={payoffKicker} accentClassName="eve__em" />
        </p>
      </div>
    </section>
  );
}

export function EveryoneSection({ reducedMotion }) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)');
    const onChange = () => setIsMobile(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  if (reducedMotion || isMobile) {
    return <EveryoneStatic {...EVERYONE_DATA} />;
  }
  return <EveryoneInteractive {...EVERYONE_DATA} />;
}
