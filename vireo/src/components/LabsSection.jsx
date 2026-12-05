import React, { Suspense, useEffect, useRef, useState } from 'react';
import { LABS_DATA } from '../data/homeContent';
import { DitherField } from './DitherField';
import { LabsMark3D } from './LabsMark3D';

function LabsInteractive({
  identityTitle,
  exploreText,
  exploreHref,
  layers,
  doWhatHeadline,
  microLabels,
  permanent,
  onNavigate,
}) {
  const gridRef = useRef(null);
  const [mountMark, setMountMark] = useState(false);
  const [titleVisible, setTitleVisible] = useState(false);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setMountMark(true);
          io.disconnect();
        }
      },
      { rootMargin: '1400px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTitleVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const summaryLine = layers[2]?.doWhat ?? layers[layers.length - 1]?.doWhat ?? '';

  return (
    <section className="labs-band" aria-label="vireo labs">
      <div className="labs-band__grid" ref={gridRef}>
        <div className="labs-band__cell labs-band__identity">
          <h2 className={`labs-band__title${titleVisible ? ' is-in' : ''}`}>{identityTitle}</h2>
          <div className="labs-band__identity-foot">
            <a
              href={exploreHref}
              className="labs-band__explore"
              onClick={(e) => {
                e.preventDefault();
                onNavigate?.(exploreHref);
              }}
            >
              {exploreText}
              <svg
                className="labs-band__explore-arrow"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M5 12h14M13 6l6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </div>

        <div className="labs-band__cell labs-band__field">
          <DitherField seed={0.6} />
        </div>

        <div className="labs-band__cell labs-band__dep">
          <DitherField seed={2.3} />
        </div>

        <div className="labs-band__cell labs-band__dowhat">
          <h3 className="labs-band__dowhat-head">{doWhatHeadline}</h3>
          <p className="labs-band__dowhat-line">{summaryLine}</p>
          <div className="labs-band__marquee" aria-hidden="true">
            <div className="labs-band__marquee-track">
              <div className="labs-band__marquee-inner">
                {microLabels.map((item) => (
                  <span key={`a-${item.num}`} className="labs-band__marquee-item">
                    <span className="labs-band__marquee-label">{item.label}</span> — {item.line}
                  </span>
                ))}
              </div>
              <div className="labs-band__marquee-inner">
                {microLabels.map((item) => (
                  <span key={`b-${item.num}`} className="labs-band__marquee-item">
                    <span className="labs-band__marquee-label">{item.label}</span> — {item.line}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="labs-band__cell labs-band__perm">
          <p className="labs-band__perm-eyebrow">{permanent.eyebrow}</p>
          <p className="labs-band__perm-mid is-on">{permanent.mid}</p>
          <p className="labs-band__perm-punch is-on">{permanent.punch}</p>
          <p className="labs-band__perm-line is-on">{permanent.line}</p>
          <span className="labs-band__perm-wm" aria-hidden="true">
            {identityTitle}
          </span>
        </div>

        <div className="labs-band__mark" aria-hidden="true">
          {mountMark && (
            <Suspense fallback={null}>
              <LabsMark3D />
            </Suspense>
          )}
        </div>
      </div>
    </section>
  );
}

function LabsStatic({
  identityTitle,
  exploreText,
  exploreHref,
  layers,
  dependencyTitle,
  doWhatHeadline,
  microLabels,
  permanent,
  onNavigate,
}) {
  return (
    <section className="labs-band labs-band--static" aria-label="vireo labs">
      <div className="labs-grid">
        <div className="labs-grid__block">
          <h2 className="labs-band__title is-in">{identityTitle}</h2>
          <a
            href={exploreHref}
            className="labs-band__explore"
            onClick={(e) => {
              e.preventDefault();
              onNavigate?.(exploreHref);
            }}
          >
            {exploreText} <span aria-hidden="true">→</span>
          </a>
        </div>

        <ol className="labs-grid__stack" aria-label="Shader to metal">
          {layers.map((layer) => (
            <li key={layer.id} className="labs-grid__stack-item">
              <span className="labs-grid__stack-label">{layer.label}</span>
              <span className="labs-grid__stack-micro">{layer.micro}</span>
            </li>
          ))}
        </ol>

        <div className="labs-grid__block">
          <div className="labs-band__dep-title">
            <span>{dependencyTitle[0]}</span>
            <span>{dependencyTitle[1]}</span>
          </div>
        </div>

        <div className="labs-grid__block">
          <h3 className="labs-band__dowhat-head">{doWhatHeadline}</h3>
          <ul className="labs-grid__micro-list">
            {microLabels.map((item) => (
              <li key={item.num}>
                <span className="labs-band__microlabel-num">{item.num}</span> {item.label} —{' '}
                {item.line}
              </li>
            ))}
          </ul>
        </div>

        <div className="labs-grid__block labs-grid__perm">
          <p className="labs-band__perm-eyebrow">{permanent.eyebrow}</p>
          <p className="labs-band__perm-mid is-on">{permanent.mid}</p>
          <p className="labs-band__perm-punch is-on">{permanent.punch}</p>
          <p className="labs-band__perm-line is-on">{permanent.line}</p>
        </div>
      </div>
    </section>
  );
}

export function LabsSection({ reducedMotion, onNavigate }) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 900px)');
    const onChange = () => setIsMobile(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  if (reducedMotion || isMobile) {
    return <LabsStatic {...LABS_DATA} onNavigate={onNavigate} />;
  }
  return <LabsInteractive {...LABS_DATA} onNavigate={onNavigate} />;
}
