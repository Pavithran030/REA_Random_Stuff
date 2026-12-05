import React, { useEffect, useRef } from 'react';

const DARK_RGB = [122, 130, 126];
const LIGHT_RGB = [250, 250, 246];

const BAYER8 = [
  [0, 32, 8, 40, 2, 34, 10, 42],
  [48, 16, 56, 24, 50, 18, 58, 26],
  [12, 44, 4, 36, 14, 46, 6, 38],
  [60, 28, 52, 20, 62, 30, 54, 22],
  [3, 35, 11, 43, 1, 33, 9, 41],
  [51, 19, 59, 27, 49, 17, 57, 25],
  [15, 47, 7, 39, 13, 45, 5, 37],
  [63, 31, 55, 23, 61, 29, 53, 21],
].map((row) => row.map((v) => (v + 0.5) / 64));

export function DitherField({ seed = 1, className }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let rafId = 0;
    let lastTime = 0;
    let phase = 0;
    let visible = true;

    const draw = () => {
      const cw = canvas.clientWidth;
      const ch = canvas.clientHeight;
      if (cw < 2 || ch < 2) return;

      const w = Math.max(1, Math.floor(cw / 3));
      const h = Math.max(1, Math.floor(ch / 3));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }

      const img = ctx.createImageData(w, h);
      const data = img.data;

      for (let y = 0; y < h; y++) {
        const ny = y / h;
        const bayerRow = BAYER8[y & 7];
        for (let x = 0; x < w; x++) {
          const nx = x / w;
          const field =
            0.26 +
            0.2 *
              (Math.sin((2.3 * nx + 2 * seed + 0.15 * phase) * Math.PI) *
                Math.cos((2.1 * ny - 1.3 * seed - 0.1 * phase) * Math.PI)) +
            (0.5 - ny) * 0.12;
          const clamped = Math.max(0, Math.min(1, field));
          const col = clamped > bayerRow[x & 7] ? DARK_RGB : LIGHT_RGB;
          const p = (y * w + x) * 4;
          data[p] = col[0];
          data[p + 1] = col[1];
          data[p + 2] = col[2];
          data[p + 3] = 255;
        }
      }

      ctx.putImageData(img, 0, 0);
    };

    const loop = (now) => {
      rafId = requestAnimationFrame(loop);
      if (!visible || now - lastTime < 55) return;
      lastTime = now;
      phase += 0.018;
      draw();
    };

    draw();
    rafId = requestAnimationFrame(loop);

    const ro = new ResizeObserver(() => draw());
    ro.observe(canvas);

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0 }
    );
    io.observe(canvas);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
    };
  }, [seed]);

  return (
    <canvas
      ref={canvasRef}
      className={`dither-field${className ? ` ${className}` : ''}`}
      aria-hidden="true"
    />
  );
}
