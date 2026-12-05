import * as THREE from 'three';
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js';

/**
 * Original 4-petal interlocking geometric turbine emblem in a 160x160 coordinate space.
 * Each closed non-self-intersecting path extrudes cleanly via SVGLoader + ExtrudeGeometry.
 */
export const ORIGINAL_EMBLEM_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">
  <path fill="#E7E8E1" d="M86 58 C82 48 96 18 120 25 C136 30 148 48 145 68 C143 78 120 78 105 73 C99 70 91 65 86 58 Z" />
  <path fill="#E7E8E1" d="M102 86 C112 82 142 96 135 120 C130 136 112 148 92 145 C82 143 82 120 87 105 C90 99 95 91 102 86 Z" />
  <path fill="#E7E8E1" d="M74 102 C78 112 64 142 40 135 C24 130 12 112 15 92 C17 82 40 82 55 87 C61 90 69 95 74 102 Z" />
  <path fill="#E7E8E1" d="M58 74 C48 78 18 64 25 40 C30 24 48 12 68 15 C78 17 78 40 73 55 C70 61 65 69 58 74 Z" />
</svg>`;

const EXTRUDE_SETTINGS = {
  depth: 30,
  bevelEnabled: true,
  bevelThickness: 1.5,
  bevelSize: 1,
  bevelSegments: 3,
  curveSegments: 24,
};

/**
 * Parses ORIGINAL_EMBLEM_SVG into a normalized, centered Three.js Group of extruded prism petals.
 * Returns `{ group, dispose }` for clean resource lifecycle management.
 */
export function buildEmblemGroup(
  color = '#E7E8E1',
  materialOpts = {},
  { castShadow = false, receiveShadow = false } = {}
) {
  const data = new SVGLoader().parse(ORIGINAL_EMBLEM_SVG);
  const group = new THREE.Group();

  const resolvedColor = color instanceof THREE.Color ? color : new THREE.Color(color);
  const material = new THREE.MeshStandardMaterial({
    side: THREE.DoubleSide,
    ...materialOpts,
    color: resolvedColor,
  });

  for (const path of data.paths) {
    for (const shape of SVGLoader.createShapes(path)) {
      const geometry = new THREE.ExtrudeGeometry(shape, EXTRUDE_SETTINGS);
      const mesh = new THREE.Mesh(geometry, material);
      mesh.castShadow = castShadow;
      mesh.receiveShadow = receiveShadow;
      group.add(mesh);
    }
  }

  group.scale.y *= -1;
  const size = new THREE.Box3().setFromObject(group).getSize(new THREE.Vector3());
  const maxDim = Math.max(size.x, size.y) || 1;
  group.scale.multiplyScalar(1.8 / maxDim);
  const center = new THREE.Box3().setFromObject(group).getCenter(new THREE.Vector3());
  group.position.sub(center);

  const dispose = () => {
    const geometries = new Set();
    const materials = new Set();
    group.traverse((node) => {
      if (node.geometry) geometries.add(node.geometry);
      if (node.material) {
        if (Array.isArray(node.material)) {
          node.material.forEach((m) => materials.add(m));
        } else {
          materials.add(node.material);
        }
      }
    });
    geometries.forEach((geo) => geo.dispose());
    materials.forEach((mat) => mat.dispose());
  };

  return { group, dispose };
}
