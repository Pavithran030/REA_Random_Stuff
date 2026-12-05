import React, { Component, Suspense, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import { ENGINE_DATA } from '../data/homeContent';
import { buildEmblemGroup } from '../utils/emblemGeometry';

class CanvasErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(err, info) {
    console.error('Engine 3D ErrorBoundary:', err, info?.componentStack);
  }

  render() {
    return this.state.failed ? this.props.fallback ?? null : this.props.children;
  }
}

function smoothstep(x) {
  const t = THREE.MathUtils.clamp(x, 0, 1);
  return t * t * (3 - 2 * t);
}

function EngineModel({ scrollProgress }) {
  const groupRef = useRef(null);
  const orbitLightRef = useRef(null);
  const [emblemGroup, setEmblemGroup] = useState(null);

  useEffect(() => {
    const { group, dispose } = buildEmblemGroup(
      '#E7E8E1',
      {
        metalness: 0.85,
        roughness: 0.18,
        envMapIntensity: 1.55,
        side: THREE.DoubleSide,
      },
      { castShadow: true, receiveShadow: true }
    );
    setEmblemGroup(group);

    return () => {
      dispose();
    };
  }, []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = scrollProgress.current;
    const elapsed = state.clock.elapsedTime;
    const floatY = (Math.sin(0.9 * elapsed) + 1) * 0.012;

    let rotX = -0.02;
    let rotY = 0.12 * Math.PI;
    let posX = 0;
    let posY = 0.055 + floatY;
    let posZ = 0;
    let scl = 1;

    if (t < 0.18) {
      rotY = Math.PI * (0.1 + 0.12 * smoothstep(t / 0.18));
      posY = 0.055 + floatY;
      posX = -0.15;
    } else if (t < 0.36) {
      const k = smoothstep((t - 0.18) / 0.18);
      rotY = Math.PI * (0.22 + 0.24 * k);
      posX = -0.15 + 0.55 * k;
      posY = 0.067 + 0.014 * Math.sin(1.4 * elapsed);
      posZ = 0.28 * k;
      scl = 1 + 0.06 * k;
    } else if (t < 0.56) {
      const k = smoothstep((t - 0.36) / 0.2);
      rotY = Math.PI * (0.46 + 0.78 * k);
      posX = 0.4 - 0.65 * k;
      posY = 0.095 + 0.07 * k;
      scl = 1.06 + 0.04 * k;
    } else if (t < 0.74) {
      const k = smoothstep((t - 0.56) / 0.18);
      rotY = Math.PI * (1.24 + 0.22 * k);
      rotX = -0.02 + 0.03 * k;
      posX = -0.25;
      posY = 0.135;
      posZ = 0.18;
      scl = 1.1 + 0.02 * k;
    } else if (t < 0.88) {
      const k = smoothstep((t - 0.74) / 0.14);
      rotY = Math.PI * (1.46 + 0.3 * k);
      rotX = 0.01 + 0.05 * k;
      posX = -0.2 + 0.22 * k;
      posY = 0.145 - 0.08 * k;
      posZ = 0.14 + 0.12 * k;
      scl = 1.12;
    } else {
      const k = smoothstep((t - 0.88) / 0.12);
      rotY = Math.PI * (1.76 + 0.18 * k);
      rotX = 0.06 - 0.04 * k;
      posX = 0.02 - 0.02 * k;
      posY = 0.065 + 0.09 * k;
      posZ = 0.26 - 0.3 * k;
      scl = 1.12 - 0.1 * k;
    }

    groupRef.current.rotation.x = THREE.MathUtils.damp(groupRef.current.rotation.x, rotX, 4, delta);
    groupRef.current.rotation.y = THREE.MathUtils.damp(groupRef.current.rotation.y, rotY, 4, delta);
    groupRef.current.rotation.z = THREE.MathUtils.damp(groupRef.current.rotation.z, 0, 4, delta);
    groupRef.current.position.x = THREE.MathUtils.damp(groupRef.current.position.x, posX, 4.5, delta);
    groupRef.current.position.y = THREE.MathUtils.damp(groupRef.current.position.y, posY, 4.5, delta);
    groupRef.current.position.z = THREE.MathUtils.damp(groupRef.current.position.z, posZ, 4.5, delta);
    groupRef.current.scale.setScalar(THREE.MathUtils.damp(groupRef.current.scale.x, scl, 4, delta));

    if (orbitLightRef.current) {
      const targetInt = t > 0.3 && t < 0.62 ? 55 : 0;
      orbitLightRef.current.intensity = THREE.MathUtils.damp(
        orbitLightRef.current.intensity,
        targetInt,
        5,
        delta
      );
      orbitLightRef.current.position.x = 4.8 * Math.sin(1.5 * elapsed);
      orbitLightRef.current.position.z = 4.8 * Math.cos(1.5 * elapsed);
    }
  });

  return (
    <group ref={groupRef}>
      {emblemGroup && <primitive object={emblemGroup} />}
      <spotLight
        ref={orbitLightRef}
        position={[4.5, 3.6, 4.5]}
        angle={0.35}
        penumbra={1}
        intensity={0}
        color="#CEF79F"
        distance={14}
      />
    </group>
  );
}

function EngineLights({ scrollProgress }) {
  const keyRef = useRef(null);
  const rimRef = useRef(null);
  const fillRef = useRef(null);

  useFrame((state, delta) => {
    const elapsed = state.clock.elapsedTime;
    const t = scrollProgress.current;
    if (keyRef.current) {
      const target = 44 + 4 * Math.sin(0.8 * elapsed) + 12 * (t > 0.18 && t < 0.38 ? 1 : 0);
      keyRef.current.intensity = THREE.MathUtils.damp(keyRef.current.intensity, target, 4, delta);
    }
    if (rimRef.current) {
      const target = 24 + 20 * t + 3 * Math.sin(1.2 * elapsed);
      rimRef.current.intensity = THREE.MathUtils.damp(rimRef.current.intensity, target, 4, delta);
    }
    if (fillRef.current) {
      const target = t > 0.52 && t < 0.75 ? 28 : 8;
      fillRef.current.intensity = THREE.MathUtils.damp(fillRef.current.intensity, target, 5, delta);
    }
  });

  return (
    <>
      <ambientLight intensity={0.18} color="#2d3542" />
      <hemisphereLight intensity={0.25} groundColor="#222F30" color="#E7E8E1" />
      <spotLight
        ref={keyRef}
        position={[7, 8, 7]}
        angle={0.42}
        penumbra={1}
        intensity={46}
        color="#E7E8E1"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-bias={-0.0002}
      />
      <spotLight
        ref={rimRef}
        position={[-8, 4, -6]}
        angle={0.58}
        penumbra={1}
        intensity={28}
        color="#CEF79F"
      />
      <pointLight ref={fillRef} position={[0, -1.1, 0]} intensity={10} color="#CEF79F" distance={9} />
      <rectAreaLight position={[0, 4.8, -6]} width={12} height={6} intensity={3.5} color="#E7E8E1" />
      <rectAreaLight position={[0, 2.8, 6]} width={8} height={3.2} intensity={2.2} color="#CEF79F" />
    </>
  );
}

function EngineCamera({ scrollProgress }) {
  const { camera } = useThree();
  const targetRef = useRef(new THREE.Vector3(0, 0.15, 0));

  useFrame((_, delta) => {
    const t = scrollProgress.current;
    let camX = 2.3;
    let camY = 1.55;
    let camZ = 8.3;
    let lookY = 0.18;

    if (t < 0.18) {
      const k = smoothstep(t / 0.18);
      camX = 2.5 - 0.6 * k;
      camY = 1.65 - 0.18 * k;
      camZ = 8.3 - 1.1 * k;
    } else if (t < 0.36) {
      const k = smoothstep((t - 0.18) / 0.18);
      camX = 1.9 - 2.2 * k;
      camY = 1.47 - 0.26 * k;
      camZ = 7.2 - 2.1 * k;
      lookY = 0.08;
    } else if (t < 0.56) {
      const k = smoothstep((t - 0.36) / 0.2);
      camX = -0.3 - 2.4 * k;
      camY = 1.21 + 1.05 * k;
      camZ = 5.1 + 1.25 * k;
      lookY = 0.12 + 0.18 * k;
    } else if (t < 0.74) {
      const k = smoothstep((t - 0.56) / 0.18);
      camX = -2.7 + 4.2 * k;
      camY = 2.26 - 1.15 * k;
      camZ = 6.35 - 0.55 * k;
      lookY = 0.3 - 0.18 * k;
    } else if (t < 0.88) {
      const k = smoothstep((t - 0.74) / 0.14);
      camX = 1.5 - 0.5 * k;
      camY = 1.11 - 0.64 * k;
      camZ = 5.8 - 1.1 * k;
      lookY = 0.06 - 0.28 * k;
    } else {
      const k = smoothstep((t - 0.88) / 0.12);
      camX = 1 - k;
      camY = 0.47 + 1.75 * k;
      camZ = 4.7 + 4.9 * k;
      lookY = -0.22 + 0.25 * k;
    }

    camera.position.x = THREE.MathUtils.damp(camera.position.x, camX, 3.4, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, camY, 3.4, delta);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, camZ, 3.4, delta);
    targetRef.current.y = THREE.MathUtils.damp(targetRef.current.y, lookY, 3.6, delta);
    camera.lookAt(targetRef.current);
  });

  return null;
}

function EngineScene({ scrollProgress }) {
  return (
    <>
      <color attach="background" args={['#222F30']} />
      <fog attach="fog" args={['#222F30', 11, 18]} />
      <Environment resolution={256} frames={1}>
        <color attach="background" args={['#141c1d']} />
        <Lightformer
          intensity={1.5}
          position={[0, 8, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[18, 12, 1]}
          color="#9fb4c8"
        />
        <Lightformer
          intensity={2.8}
          position={[6, 3, -7]}
          scale={[10, 6, 1]}
          color="#f2efe6"
        />
        <Lightformer
          intensity={1.8}
          position={[-8, 2.5, 4]}
          scale={[9, 6, 1]}
          color="#cef79f"
        />
        <Lightformer
          intensity={1.1}
          position={[0, -3.5, 4]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={[16, 16, 1]}
          color="#4a3a2d"
        />
      </Environment>
      <EngineLights scrollProgress={scrollProgress} />
      <EngineCamera scrollProgress={scrollProgress} />
      <EngineModel scrollProgress={scrollProgress} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.05, 0]} receiveShadow>
        <planeGeometry args={[60, 60]} />
        <meshStandardMaterial color="#1a2526" roughness={0.42} metalness={0.58} />
      </mesh>
    </>
  );
}

export function EngineSection() {
  const sectionRef = useRef(null);
  const shellRef = useRef(null);
  const scrollProgress = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const lastPanelIndex = Math.max(0, ENGINE_DATA.panels.length - 1);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;

    const update = () => {
      const rect = el.getBoundingClientRect();
      const range = rect.height - window.innerHeight;
      const clamped = THREE.MathUtils.clamp(-rect.top, 0, Math.max(0, range));
      const p = THREE.MathUtils.clamp(range > 0 ? clamped / range : 0, 0, 1);
      scrollProgress.current = p;
      setActiveIndex(Math.min(lastPanelIndex, Math.round(lastPanelIndex * p)));
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [lastPanelIndex]);

  useEffect(() => {
    const el = shellRef.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => document.body.classList.toggle('sb-pinned', entry.isIntersecting),
      { threshold: 0.5 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      document.body.classList.remove('sb-pinned');
    };
  }, []);

  const handleSelect = (idx) => {
    const el = sectionRef.current;
    if (!el) return;
    const top = el.offsetTop + idx * window.innerHeight;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  return (
    <div id="engine">
      <div ref={sectionRef} className="sb-section">
        <div ref={shellRef} className="sb-shell">
          <div className="sb-scene-layer">
            <CanvasErrorBoundary fallback={null}>
              <Canvas
                shadows
                dpr={[1, 1.5]}
                camera={{ position: [2.4, 1.6, 8.3], fov: 34 }}
                gl={{
                  antialias: true,
                  toneMapping: THREE.ACESFilmicToneMapping,
                  toneMappingExposure: 1.15,
                  powerPreference: 'high-performance',
                }}
              >
                <Suspense fallback={null}>
                  <EngineScene scrollProgress={scrollProgress} />
                </Suspense>
              </Canvas>
            </CanvasErrorBoundary>
          </div>

          <div className="sb-grid-overlay" />
          <div className="sb-vignette-layer" />
          <div className="sb-mesh-gradient" />

          <header className="sb-floating-header">
            <h2 className="sb-header-title">{ENGINE_DATA.headerTitle}</h2>
          </header>

          <div className="sb-scroll-rail">
            {ENGINE_DATA.panels.map((panel, idx) => (
              <button
                key={panel.id}
                type="button"
                className={`sb-rail-stop${idx === activeIndex ? ' active' : ''}`}
                onClick={() => handleSelect(idx)}
                aria-label={`Jump to ${panel.id}`}
              />
            ))}
          </div>

          <div className="sb-panel-stack">
            {ENGINE_DATA.panels.map((panel, idx) => {
              const isActive = idx === activeIndex;
              return (
                <section key={panel.id} className={`sb-story-panel ${panel.panelClass}`}>
                  <div className={`sb-panel-shell ${panel.alignClass}${isActive ? ' is-active' : ''}`}>
                    {panel.isHero ? (
                      <div className="sb-hero-content-block">
                        <p className="sb-eyebrow">{panel.eyebrow}</p>
                        <h2 className="sb-display-title sb-display-title-small">
                          <span>{panel.title[0]}</span>
                          <span>{panel.title[1]}</span>
                        </h2>
                        <p className="sb-panel-body sb-panel-body-wide">{panel.body}</p>
                      </div>
                    ) : (
                      <>
                        <p className="sb-eyebrow">{panel.eyebrow}</p>
                        <h2 className="sb-display-title sb-display-title-small">
                          <span>{panel.title[0]}</span>
                          <span>{panel.title[1]}</span>
                        </h2>
                        <p className="sb-panel-body">{panel.body}</p>
                      </>
                    )}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
