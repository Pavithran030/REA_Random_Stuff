import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

function getDevicePixelRatioCap() {
  const isCoarse = Boolean(window.matchMedia?.('(pointer: coarse)').matches);
  const cores = typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 4;
  const mem = typeof navigator.deviceMemory === 'number' && navigator.deviceMemory <= 4;
  return isCoarse || cores || mem ? 1.5 : 2;
}

export function LightRaysBg({ id = 'cta-bg', reducedMotion = false }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || reducedMotion) return undefined;

    const scene = new THREE.Scene();
    const w = el.clientWidth || 1;
    const h = el.clientHeight || 1;
    const camera = new THREE.PerspectiveCamera(60, w / h, 1, 10000);
    camera.position.set(0, 700, 1220);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: false,
      powerPreference: 'low-power',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, getDevicePixelRatioCap(), 1.5));
    renderer.setSize(w, h);
    renderer.setClearColor(0, 0);
    renderer.domElement.style.cssText =
      'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;';
    el.appendChild(renderer.domElement);

    const positions = [];
    const colors = [];
    const grid = [];
    for (let x = 0; x < 40; x++) {
      for (let z = 0; z < 60; z++) {
        positions.push(150 * x - 3000, 0, 150 * z - 4500);
        colors.push(0.75, 0.8, 0.72);
        grid.push(x, z);
      }
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geometry.setAttribute('aGrid', new THREE.Float32BufferAttribute(grid, 2));

    const uTime = { value: 0 };
    const material = new THREE.PointsMaterial({
      size: 8,
      vertexColors: true,
      transparent: true,
      opacity: 0.55,
      sizeAttenuation: true,
    });
    material.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = uTime;
      shader.vertexShader = `attribute vec2 aGrid;\nuniform float uTime;\n${shader.vertexShader}`;
      shader.vertexShader = shader.vertexShader.replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\n  transformed.y += sin((aGrid.x + uTime) * 0.3) * 50.0 + sin((aGrid.y + uTime) * 0.5) * 50.0;'
      );
    };

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    const onResize = () => {
      const rw = el.clientWidth || 1;
      const rh = el.clientHeight || 1;
      camera.aspect = rw / rh;
      camera.updateProjectionMatrix();
      renderer.setSize(rw, rh);
    };

    const ro = new ResizeObserver(onResize);
    ro.observe(el);
    onResize();

    let rafId = 0;
    let running = true;
    let isVisible = true;

    const tick = () => {
      if (!running) return;
      rafId = requestAnimationFrame(tick);
      uTime.value += 0.03;
      renderer.render(scene, camera);
    };

    const pause = () => {
      running = false;
      cancelAnimationFrame(rafId);
    };
    const resume = () => {
      if (!running) {
        running = true;
        tick();
      }
    };

    const section = el.closest('section') || el;
    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !document.hidden) resume();
        else pause();
      },
      { rootMargin: '200px' }
    );
    io.observe(section);

    const onVisibility = () => {
      if (document.hidden) pause();
      else if (isVisible) resume();
    };
    document.addEventListener('visibilitychange', onVisibility);

    tick();

    return () => {
      pause();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [reducedMotion]);

  return <div id={id} ref={containerRef} />;
}
