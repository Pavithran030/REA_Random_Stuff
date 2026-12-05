import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import { ACCESS_GAP_STAGES } from '../data/homeContent';

const ACCENT_AMBER = '#c97a3a';
const STATIC_STAGES = ['Technology', 'Business Model', 'Operating Structure', 'Growth Flywheel'];

const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
const smoothstep = (edge0, edge1, x) => {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
};
const curveY = (x) => -2.8 + 0.78 * Math.cos(0.52 * x);

const ALL_CURVE_POINTS = [];
for (let x = -17; x <= 17.0001; x += 0.5) {
  ALL_CURVE_POINTS.push(new THREE.Vector3(x, curveY(x), 0));
}
const LEFT_POINTS = ALL_CURVE_POINTS.filter((p) => p.x <= -1);
const RIGHT_POINTS = ALL_CURVE_POINTS.filter((p) => p.x >= 1);

function Rails() {
  const { bumpTex, leftGeo, rightGeo } = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 8;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#7f7f7f';
    ctx.fillRect(0, 0, 256, 8);
    for (let i = 0; i < 256; i += 8) {
      ctx.fillStyle = '#3a3a3a';
      ctx.fillRect(i, 0, 3, 8);
      ctx.fillStyle = '#c8c8c8';
      ctx.fillRect(i + 3, 0, 2, 8);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(60, 1);

    return {
      bumpTex: tex,
      leftGeo: new THREE.TubeGeometry(new THREE.CatmullRomCurve3(LEFT_POINTS), 260, 0.16, 24, false),
      rightGeo: new THREE.TubeGeometry(new THREE.CatmullRomCurve3(RIGHT_POINTS), 340, 0.16, 24, false),
    };
  }, []);

  useEffect(() => {
    return () => {
      bumpTex.dispose();
      leftGeo.dispose();
      rightGeo.dispose();
    };
  }, [bumpTex, leftGeo, rightGeo]);

  return (
    <group>
      <mesh geometry={leftGeo}>
        <meshStandardMaterial
          color="#cef79f"
          metalness={0.55}
          roughness={0.42}
          emissive="#cef79f"
          emissiveIntensity={0.14}
          bumpMap={bumpTex}
          bumpScale={0.02}
        />
      </mesh>
      <mesh geometry={rightGeo}>
        <meshStandardMaterial
          color="#cef79f"
          metalness={0.55}
          roughness={0.42}
          emissive="#cef79f"
          emissiveIntensity={0.14}
          bumpMap={bumpTex}
          bumpScale={0.02}
        />
      </mesh>
    </group>
  );
}

function BridgeCylinders({ scrollRef }) {
  const refs = useRef([]);
  const offsets = [-0.48, -0.16, 0.16, 0.48];

  useFrame(() => {
    const t = scrollRef.current;
    for (let i = 0; i < offsets.length; i++) {
      const mesh = refs.current[i];
      if (!mesh) continue;
      const start = 0.36 + 0.13 * i;
      const k = smoothstep(start, start + 0.08, t);
      const scale = 0.2 + 0.8 * k;
      mesh.scale.set(scale, scale, scale);
      mesh.material.emissiveIntensity = 1.1 * k;
      mesh.material.opacity = 0.2 + 0.8 * k;
    }
  });

  return (
    <group>
      {offsets.map((x, idx) => (
        <mesh
          key={x}
          position={[x, curveY(x), 0]}
          rotation={[0, 0, Math.PI / 2]}
          ref={(el) => {
            if (el) refs.current[idx] = el;
          }}
        >
          <cylinderGeometry args={[0.26, 0.26, 0.28, 28]} />
          <meshStandardMaterial
            color="#33261c"
            metalness={0.7}
            roughness={0.3}
            emissive={ACCENT_AMBER}
            emissiveIntensity={0}
            transparent
            opacity={0.2}
          />
        </mesh>
      ))}
    </group>
  );
}

function EnergyOrb({ scrollRef }) {
  const coreRef = useRef(null);
  const haloRef = useRef(null);
  const lightRef = useRef(null);
  const sphereGeo = useMemo(() => new THREE.SphereGeometry(1, 20, 20), []);

  useEffect(() => () => sphereGeo.dispose(), [sphereGeo]);

  useFrame(() => {
    const t = scrollRef.current;
    const appear = smoothstep(0.72, 0.78, t);
    const travel = clamp((t - 0.76) / 0.19, 0, 1);
    const burst = smoothstep(0.95, 1, t);
    const x = THREE.MathUtils.lerp(0, 12, travel);
    const y = curveY(x);

    if (coreRef.current) {
      coreRef.current.position.set(x, y, 0);
      coreRef.current.scale.setScalar(0.12 * (1 + 2 * burst));
      coreRef.current.material.opacity = appear;
      coreRef.current.material.emissiveIntensity = 5 * appear;
    }
    if (haloRef.current) {
      haloRef.current.position.set(x, y, 0);
      haloRef.current.scale.setScalar(0.12 * (1.9 + 2 * burst));
      haloRef.current.material.opacity = 0.35 * appear;
    }
    if (lightRef.current) {
      lightRef.current.position.set(x, y, 0.6);
      lightRef.current.intensity = appear * (7 + 8 * burst);
    }
  });

  return (
    <group>
      <pointLight ref={lightRef} color={ACCENT_AMBER} distance={5} intensity={0} />
      <mesh ref={haloRef} geometry={sphereGeo} renderOrder={10}>
        <meshBasicMaterial
          color={ACCENT_AMBER}
          transparent
          opacity={0}
          depthTest={false}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      <mesh ref={coreRef} geometry={sphereGeo} renderOrder={11}>
        <meshStandardMaterial
          color="#fff1da"
          emissive="#ffd9a8"
          emissiveIntensity={0}
          transparent
          opacity={0}
          depthTest={false}
        />
      </mesh>
    </group>
  );
}

function CameraRig({ scrollRef }) {
  useFrame((state) => {
    const t = clamp(scrollRef.current, 0, 1);
    const camX =
      t < 0.22
        ? THREE.MathUtils.lerp(-13, -0.5, t / 0.22)
        : t < 0.8
          ? THREE.MathUtils.lerp(-0.5, 1.5, (t - 0.22) / (0.8 - 0.22))
          : THREE.MathUtils.lerp(1.5, 12, (t - 0.8) / (1 - 0.8));

    const focus = clamp(smoothstep(0.12, 0.24, t) - smoothstep(0.8, 0.92, t), 0, 1);
    const follow = THREE.MathUtils.lerp(0.55, 0.95, focus);
    const lift = THREE.MathUtils.lerp(1.8, 1.15, focus);
    const lookDrop = THREE.MathUtils.lerp(0.45, 0.55, focus);
    const pushZ = 0.6 * Math.exp(-((t - 0.32) ** 2) / 0.04);
    const camY = -2.8 + lift + follow * (curveY(camX) - -2.8);

    state.camera.position.set(camX, camY, 4.6 - pushZ);
    state.camera.lookAt(camX, camY - lookDrop, 0);
  });

  return null;
}

function AccessGapScene({ scrollRef }) {
  return (
    <>
      <color attach="background" args={['#222f30']} />
      <fog attach="fog" args={['#222f30', 8, 26]} />
      <Environment resolution={256} frames={1}>
        <Lightformer intensity={2.4} position={[0, 5, -6]} scale={[12, 8, 1]} color="#ffffff" />
        <Lightformer intensity={1.4} position={[-7, 2, 3]} scale={[8, 8, 1]} color="#9fc0ff" />
        <Lightformer intensity={1.6} position={[7, 1, 3]} scale={[8, 8, 1]} color="#e8b47a" />
      </Environment>
      <ambientLight intensity={0.85} />
      <hemisphereLight args={['#f0ebe1', '#2c3a3b', 0.9]} />
      <directionalLight position={[4, 6, 6]} intensity={1.4} />
      <directionalLight position={[-6, 4, -4]} intensity={0.9} color="#eaf5d8" />
      <directionalLight position={[0, -6, 4]} intensity={0.5} color="#f0ebe1" />
      <pointLight position={[0, -2.4, 1.8]} intensity={22} distance={12} color={ACCENT_AMBER} />
      <CameraRig scrollRef={scrollRef} />
      <group>
        <Rails />
        <BridgeCylinders scrollRef={scrollRef} />
        <EnergyOrb scrollRef={scrollRef} />
      </group>
    </>
  );
}

function AccessGapStatic() {
  return (
    <section className="agap agap--static" aria-label="The access gap">
      <div className="agaps">
        <span className="agap-copy__eyebrow">The access gap</span>
        <div className="agaps__row">
          <h2 className="agaps__hl">The frontier is real.</h2>
          <p className="agaps__sub">Capability compounds every quarter.</p>
        </div>
        <div className="agaps__row">
          <h2 className="agaps__hl">Most companies can’t reach it.</h2>
          <p className="agaps__sub">Not because of ambition. Not because of budget.</p>
        </div>
        <div className="agaps__row">
          <h2 className="agaps__hl">
            It’s an <em className="agap__em">execution</em> gap.
          </h2>
          <p className="agaps__sub">The intelligence exists. Execution is missing.</p>
        </div>
        <div className="agaps__flow" aria-hidden="true">
          <span className="agaps__flow-node">Experiment</span>
          <span className="agaps__flow-line" />
          <span className="agaps__flow-brand">vireo</span>
          <ol className="agaps__stages">
            {STATIC_STAGES.map((stage) => (
              <li key={stage}>{stage}</li>
            ))}
          </ol>
          <span className="agaps__flow-line" />
          <span className="agaps__flow-node agaps__flow-node--res">Result → Growth ↻</span>
        </div>
        <div className="agaps__row agaps__row--payoff">
          <p className="agaps__sub">The build is a byproduct.</p>
          <h2 className="agaps__hl agaps__hl--big">
            The <em className="agap__em">transformation</em> is the product.
          </h2>
        </div>
      </div>
    </section>
  );
}

export function AccessGapSection({ reducedMotion }) {
  const trackRef = useRef(null);
  const scrollRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const lastIndex = ACCESS_GAP_STAGES.length - 1;

  useEffect(() => {
    if (reducedMotion) return undefined;
    const el = trackRef.current;
    if (!el) return undefined;
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const rect = el.getBoundingClientRect();
      const range = rect.height - window.innerHeight;
      const progress = range > 0 ? clamp(-rect.top / range, 0, 1) : 0;
      scrollRef.current = progress;
      setActiveIndex(clamp(Math.round(progress * lastIndex), 0, lastIndex));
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
  }, [lastIndex, reducedMotion]);

  if (reducedMotion) {
    return <AccessGapStatic />;
  }

  return (
    <div ref={trackRef} className="agap agap--3d">
      <div className="agap__sticky">
        <div className="agap__canvas">
          <Canvas
            dpr={[1, 1.6]}
            camera={{ position: [-13, -0.62, 4.6], fov: 46 }}
            gl={{
              antialias: true,
              powerPreference: 'high-performance',
              toneMapping: THREE.ACESFilmicToneMapping,
              toneMappingExposure: 1.1,
            }}
          >
            <Suspense fallback={null}>
              <AccessGapScene scrollRef={scrollRef} />
            </Suspense>
          </Canvas>
        </div>
        <div className="agap__sticky-grid" aria-hidden="true" />
        <div className="agap__copywrap">
          {ACCESS_GAP_STAGES.map((stage, idx) => (
            <div key={idx} className={`agap-copy${idx === activeIndex ? ' is-active' : ''}`}>
              <span className="agap-copy__eyebrow">{stage.eyebrow}</span>
              <h2 className={`agap-copy__hl${idx === lastIndex ? ' agap-copy__hl--big' : ''}`}>
                {stage.headline.map((part, pIdx) =>
                  pIdx === 1 ? (
                    <em key={pIdx} className="agap__em">
                      {part}
                    </em>
                  ) : (
                    <span key={pIdx}>{part}</span>
                  )
                )}
              </h2>
              <p className="agap-copy__sub">{stage.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
