import React, { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import { buildEmblemGroup } from '../utils/emblemGeometry';

function RotatingMark({ color, metalness, roughness }) {
  const ref = useRef(null);
  const [group, setGroup] = useState(null);

  useEffect(() => {
    const { group: builtGroup, dispose } = buildEmblemGroup(color, {
      metalness,
      roughness,
      envMapIntensity: 1,
      side: THREE.DoubleSide,
    });
    setGroup(builtGroup);

    return () => {
      dispose();
    };
  }, [color, metalness, roughness]);

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += 0.28 * delta;
  });

  return (
    <group ref={ref} rotation={[0.12, 0, 0]}>
      {group && <primitive object={group} />}
    </group>
  );
}

export function LabsMark3D({ color = '#c8ccc7', metalness = 0.6, roughness = 0.62 }) {
  return (
    <Canvas
      dpr={[1, 1.6]}
      camera={{ position: [0, 0, 4], fov: 42 }}
      gl={{
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.05,
      }}
      style={{ background: 'transparent' }}
    >
      <Environment resolution={128} frames={1}>
        <Lightformer intensity={2.2} position={[0, 5, -6]} scale={[12, 8, 1]} color="#ffffff" />
        <Lightformer intensity={1.4} position={[-7, 2, 3]} scale={[8, 8, 1]} color="#ffffff" />
        <Lightformer intensity={1.2} position={[7, 1, 3]} scale={[8, 8, 1]} color="#dfe2de" />
      </Environment>
      <ambientLight intensity={0.5} />
      <directionalLight position={[4, 6, 6]} intensity={1.2} />
      <directionalLight position={[-6, 3, -4]} intensity={0.6} color="#eef0ec" />
      <RotatingMark color={color} metalness={metalness} roughness={roughness} />
    </Canvas>
  );
}
