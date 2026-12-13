import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Studio, type SceneProps } from './_Studio';

const LONGITUDINAL = 112;
const ACROSS = 10;
const THICKNESS = 0.075;

type RibbonGeometrySet = {
  top: THREE.BufferGeometry;
  reverse: THREE.BufferGeometry;
  edge: THREE.BufferGeometry;
  seam: THREE.BufferGeometry;
};

function ribbonPoint(t: number, v: number, progress: number, side: number) {
  const gather = THREE.MathUtils.smoothstep(progress, 0.02, 0.98);
  const startSweep = 2.72;
  const sweep = THREE.MathUtils.lerp(startSweep, 4.78, gather);
  const angle = -0.82 - sweep * t;
  const radius = THREE.MathUtils.lerp(1.02, 1.28, gather);
  const undulation = (1 - gather) * Math.sin(t * Math.PI * 2) * 0.22;
  const r = radius + undulation;
  const cx = Math.cos(angle) * r;
  const cy = Math.sin(angle) * r;
  const radialX = Math.cos(angle);
  const radialY = Math.sin(angle);
  const width = THREE.MathUtils.lerp(0.53, 0.59, gather);
  const transverse = v * width;

  // A single soft half-turn gives the underside and clay edge their occasional
  // glimpse without making the form read as a collection of orbiting rings.
  const twist = Math.sin(t * Math.PI * 2 - 0.65) * 0.18 * (0.55 + gather * 0.45);
  const fold = Math.sin(t * Math.PI * 2.15 + 0.6) * 0.12 * (0.35 + gather * 0.65);
  const z = twist * v + fold + side * THICKNESS * 0.5;
  return [cx + radialX * transverse, cy + radialY * transverse, z] as const;
}

function makeGrid(segmentsT: number, segmentsV: number, sample: (t: number, v: number) => readonly number[]) {
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array((segmentsT + 1) * (segmentsV + 1) * 3);
  const indices: number[] = [];
  for (let i = 0; i < segmentsT; i++) {
    for (let j = 0; j < segmentsV; j++) {
      const a = i * (segmentsV + 1) + j;
      const b = a + segmentsV + 1;
      indices.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  updateGrid(geometry, segmentsT, segmentsV, sample);
  return geometry;
}

function updateGrid(
  geometry: THREE.BufferGeometry,
  segmentsT: number,
  segmentsV: number,
  sample: (t: number, v: number) => readonly number[],
) {
  const position = geometry.getAttribute('position') as THREE.BufferAttribute;
  for (let i = 0; i <= segmentsT; i++) {
    for (let j = 0; j <= segmentsV; j++) {
      const point = sample(i / segmentsT, j / segmentsV);
      position.setXYZ(i * (segmentsV + 1) + j, point[0], point[1], point[2]);
    }
  }
  position.needsUpdate = true;
  geometry.computeVertexNormals();
  geometry.computeBoundingSphere();
}

function Ribbon({ progress, animate, reduced }: SceneProps) {
  const group = useRef<THREE.Group>(null);
  const eased = useRef(progress.current);
  const geometry = useMemo<RibbonGeometrySet>(() => ({
    top: makeGrid(LONGITUDINAL, ACROSS, (t, v) => ribbonPoint(t, v * 2 - 1, progress.current, 1)),
    reverse: makeGrid(LONGITUDINAL, ACROSS, (t, v) => ribbonPoint(t, v * 2 - 1, progress.current, -1)),
    edge: makeGrid(LONGITUDINAL, 1, (t, v) => ribbonPoint(t, -1, progress.current, v * 2 - 1)),
    seam: makeGrid(LONGITUDINAL, 1, (t, v) => ribbonPoint(t, THREE.MathUtils.lerp(0.78, 1, v), progress.current, 1.006)),
  }), []);
  const materials = useMemo(() => ({
    ivory: new THREE.MeshStandardMaterial({ color: '#F3ECE4', roughness: 0.78, metalness: 0.015, side: THREE.DoubleSide }),
    clay: new THREE.MeshStandardMaterial({ color: '#C69283', roughness: 0.84, metalness: 0, side: THREE.DoubleSide }),
    edge: new THREE.MeshStandardMaterial({ color: '#36302F', roughness: 0.82, metalness: 0.01, side: THREE.DoubleSide }),
  }), []);

  useEffect(() => () => {
    Object.values(geometry).forEach((item) => item.dispose());
    Object.values(materials).forEach((item) => item.dispose());
  }, [geometry, materials]);

  useFrame((state, dt) => {
    const target = progress.current;
    if (reduced) eased.current = target;
    else eased.current += (target - eased.current) * (1 - Math.exp(-dt * 3.1));
    const p = eased.current;
    updateGrid(geometry.top, LONGITUDINAL, ACROSS, (t, v) => ribbonPoint(t, v * 2 - 1, p, 1));
    updateGrid(geometry.reverse, LONGITUDINAL, ACROSS, (t, v) => ribbonPoint(t, v * 2 - 1, p, -1));
    updateGrid(geometry.edge, LONGITUDINAL, 1, (t, v) => ribbonPoint(t, -1, p, v * 2 - 1));
    updateGrid(geometry.seam, LONGITUDINAL, 1, (t, v) => ribbonPoint(t, THREE.MathUtils.lerp(0.78, 1, v), p, 1.006));
    if (group.current) {
      group.current.rotation.y = animate ? Math.sin(state.clock.elapsedTime * 0.16) * 0.055 : 0;
      group.current.rotation.x = -0.08;
    }
  });

  return (
    <group ref={group} position={[0, 0, 0]}>
      <mesh geometry={geometry.reverse} material={materials.clay} />
      <mesh geometry={geometry.edge} material={materials.edge} />
      <mesh geometry={geometry.top} material={materials.ivory} />
      <mesh geometry={geometry.seam} material={materials.clay} />
    </group>
  );
}

function RubanFallback() {
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full" role="img" aria-label="Ruban sculptural ivoire, plié en boucle ouverte avec un revers argile">
      <defs>
        <linearGradient id="ruban-face" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F3ECE4" />
          <stop offset=".48" stopColor="#E7DCCF" />
          <stop offset="1" stopColor="#CFC0B4" />
        </linearGradient>
        <linearGradient id="ruban-reverse" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#A97669" />
          <stop offset=".55" stopColor="#C69283" />
          <stop offset="1" stopColor="#D3A596" />
        </linearGradient>
      </defs>
      <path d="M278 78 C214 47 133 69 98 132 C58 203 80 292 147 326 C187 347 236 333 266 306"
        fill="none" stroke="#171414" strokeOpacity=".58" strokeWidth="78" strokeLinecap="round" transform="translate(0 8)" />
      <path d="M278 78 C214 47 133 69 98 132 C58 203 80 292 147 326 C187 347 236 333 266 306"
        fill="none" stroke="url(#ruban-face)" strokeWidth="70" strokeLinecap="round" />
      <path d="M117 286 C139 321 175 336 208 332 C232 329 251 318 266 306"
        fill="none" stroke="url(#ruban-reverse)" strokeWidth="12" strokeLinecap="round" />
      <path d="M268 78 C243 66 216 63 190 68" fill="none" stroke="#C69283" strokeOpacity=".9" strokeWidth="5" strokeLinecap="round" />
      <path d="M266 91 C243 80 221 77 201 81" fill="none" stroke="#FFF8F0" strokeOpacity=".56" strokeWidth="2" strokeLinecap="round" />
      <path d="M91 164 C78 202 83 244 102 272" fill="none" stroke="#FFF8F0" strokeOpacity=".38" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function Ruban() {
  return (
    <Studio
      number="02"
      title="Le Ruban"
      description="Une bande souple se déploie, puis se rassemble en une boucle ouverte."
      fallback={<RubanFallback />}
      scene={(props) => <Ribbon {...props} />}
    />
  );
}
