import React, { useEffect, useId, useRef } from 'react';

const lerpScale = (val, inMin, inMax, outMin, outMax) =>
  inMin === inMax ? outMin : outMin + ((val - inMin) / (inMax - inMin)) * (outMax - outMin);

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function drawTaperedRibbon(
  ctx,
  startX,
  startY,
  endX,
  endY,
  waveAmp,
  waveFreq,
  baseRx,
  baseRy,
  peakAlpha,
  steps = 18
) {
  let prevX = startX;
  let prevY = startY;

  for (let i = 0; i < steps; i++) {
    const u = i / (steps - 1);
    const taper = Math.sin(Math.PI * u);
    const dx = endX - startX;
    const dy = endY - startY;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;
    const wave = Math.sin(u * Math.PI * waveFreq) * waveAmp * taper;
    const x = startX + dx * u + nx * wave;
    const y = startY + dy * u + ny * wave;

    const angle = i === 0 ? Math.atan2(dy, dx) : Math.atan2(y - prevY, x - prevX);
    prevX = x;
    prevY = y;

    const rx = baseRx * (0.4 + 0.65 * taper);
    const ry = baseRy * (0.35 + 0.7 * taper);
    const alpha = peakAlpha * (0.18 + 0.82 * taper);

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(rx, ry);
    const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    grad.addColorStop(0, `rgba(0, 0, 0, ${alpha.toFixed(4)})`);
    grad.addColorStop(0.4, `rgba(0, 0, 0, ${(alpha * 0.58).toFixed(4)})`);
    grad.addColorStop(0.75, `rgba(0, 0, 0, ${(alpha * 0.16).toFixed(4)})`);
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, 1, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

function createProceduralMaskUrl() {
  if (typeof document === 'undefined') return '';
  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 432;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  ctx.globalCompositeOperation = 'source-over';
  const rand = mulberry32(0x6d2b79f5);

  const ribbons = [
    [110, 320, 650, 118, 42, 1.4, 92, 34, 0.24],
    [140, 145, 635, 315, -36, 1.2, 86, 30, 0.22],
    [220, 355, 580, 90, 28, 1.6, 78, 26, 0.2],
    [95, 225, 670, 215, 34, 2.0, 96, 36, 0.2],
    [190, 96, 560, 336, -30, 1.5, 74, 24, 0.18],
  ];

  for (const r of ribbons) {
    drawTaperedRibbon(ctx, r[0], r[1], r[2], r[3], r[4], r[5], r[6], r[7], r[8]);
  }

  for (let i = 0; i < 6; i++) {
    const x0 = 120 + rand() * 160;
    const y0 = 90 + rand() * 250;
    const x1 = 480 + rand() * 170;
    const y1 = 90 + rand() * 250;
    drawTaperedRibbon(
      ctx,
      x0,
      y0,
      x1,
      y1,
      (rand() - 0.5) * 60,
      1.1 + rand() * 0.9,
      62 + rand() * 34,
      18 + rand() * 16,
      0.12 + rand() * 0.08,
      14
    );
  }

  return canvas.toDataURL('image/png');
}

function createProceduralNoiseUrl() {
  if (typeof document === 'undefined') return '';
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const img = ctx.createImageData(size, size);
  const data = img.data;
  const rand = mulberry32(0x9e3779b9);

  for (let i = 0; i < size * size; i++) {
    const p = i * 4;
    data[p] = 76;
    data[p + 1] = 105;
    data[p + 2] = 113;
    data[p + 3] = rand() < 0.35 ? Math.floor(rand() * 90) : 0;
  }

  ctx.putImageData(img, 0, 0);
  return canvas.toDataURL('image/png');
}

const PROCEDURAL_MASK_URL = createProceduralMaskUrl();
const PROCEDURAL_NOISE_URL = createProceduralNoiseUrl();

export function EtherealShadow({
  color = 'rgba(206, 247, 159, 0.22)',
  scale = 100,
  speed: _speed = 90,
  noiseOpacity = 0.3,
  noiseScale = 1.2,
  sizing = 'fill',
  driftStrength = 1,
  driftDuration = 16000,
  reducedMotion = false,
}) {
  const filterId = `ethereal-${useId().replace(/:/g, '')}`;
  const animLayerRef = useRef(null);

  const dispScale = lerpScale(scale, 1, 100, 20, 100);
  const baseFreqX = lerpScale(scale, 0, 100, 0.001, 0.0005);
  const baseFreqY = lerpScale(scale, 0, 100, 0.004, 0.002);
  const maskSize = sizing === 'stretch' ? '100% 100%' : 'cover';
  const maskImage = PROCEDURAL_MASK_URL ? `url("${PROCEDURAL_MASK_URL}")` : 'none';
  const noiseImage = PROCEDURAL_NOISE_URL ? `url("${PROCEDURAL_NOISE_URL}")` : 'none';

  useEffect(() => {
    const el = animLayerRef.current;
    if (!el || reducedMotion || typeof el.animate !== 'function') return undefined;

    const frame = (tx, ty, rot, ds, opLoss) => ({
      transform: `translate3d(${tx * driftStrength}%, ${ty * driftStrength}%, 0) scale(${
        1.08 + ds * driftStrength
      }) rotate(${rot * driftStrength}deg)`,
      opacity: 1 - opLoss * driftStrength,
    });

    const anim = el.animate(
      [
        frame(-7, -5, -4, 0, 0.5),
        frame(7, 4, 4, 0.14, 0),
        frame(-4, 7, -2.5, 0.04, 0.25),
        frame(-7, -5, -4, 0, 0.5),
      ],
      {
        duration: driftDuration,
        iterations: Infinity,
        easing: 'ease-in-out',
      }
    );

    const onVisibility = () => {
      if (document.hidden) anim.pause();
      else anim.play();
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      anim.cancel();
    };
  }, [driftDuration, driftStrength, reducedMotion]);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 0,
        borderRadius: 'inherit',
      }}
      aria-hidden="true"
    >
      <div
        ref={animLayerRef}
        style={{
          position: 'absolute',
          inset: `-${dispScale}px`,
          filter: `url(#${filterId}) blur(4px)`,
          willChange: 'transform, opacity',
          transformOrigin: 'center',
        }}
      >
        <svg style={{ position: 'absolute', width: 0, height: 0 }}>
          <defs>
            <filter id={filterId}>
              <feTurbulence
                result="undulation"
                numOctaves="2"
                baseFrequency={`${baseFreqX},${baseFreqY}`}
                seed="0"
                type="turbulence"
              />
              <feColorMatrix in="undulation" type="hueRotate" values="180" result="hued" />
              <feColorMatrix
                in="hued"
                result="circulation"
                type="matrix"
                values="4 0 0 0 1  4 0 0 0 1  4 0 0 0 1  1 0 0 0 0"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="circulation"
                scale={dispScale}
                result="dist"
              />
              <feDisplacementMap in="dist" in2="undulation" scale={dispScale} result="output" />
            </filter>
          </defs>
        </svg>

        <div
          style={{
            width: '100%',
            height: '100%',
            backgroundColor: color,
            maskImage,
            WebkitMaskImage: maskImage,
            maskSize,
            WebkitMaskSize: maskSize,
            maskRepeat: 'no-repeat',
            WebkitMaskRepeat: 'no-repeat',
            maskPosition: 'center',
            WebkitMaskPosition: 'center',
          }}
        />
      </div>

      {noiseOpacity > 0 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: noiseImage,
            backgroundSize: `${200 * noiseScale}px`,
            backgroundRepeat: 'repeat',
            opacity: noiseOpacity / 2,
          }}
        />
      )}
    </div>
  );
}
