import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Studio, type SceneProps } from './_Studio';

const IVORY = '#F3ECE4';
const CLAY = '#C69283';

function sculptedVolume(scale: [number, number, number], phase: number) {
  const geometry = new THREE.SphereGeometry(1, 64, 48);
  const position = geometry.attributes.position;
  const point = new THREE.Vector3();
  for (let i = 0; i < position.count; i += 1) {
    point.fromBufferAttribute(position, i);
    const { x, y, z } = point;
    const swell =
      1 +
      0.17 * Math.sin(y * 2.15 + phase) * Math.cos(x * 1.45 - phase * 0.5) +
      0.085 * Math.sin(z * 2.6 + x * 1.2 + phase) +
      0.075 * y * Math.cos(x * 1.8 + phase);
    point.multiplyScalar(swell);
    point.x += 0.12 * y * y - 0.065 * z + 0.045 * Math.sin(y * 2 + phase);
    point.y += 0.035 * Math.sin(x * 2.5 + phase) * (1 - Math.abs(y) * 0.45);
    point.z += 0.055 * Math.sin(y * Math.PI + phase);
    position.setXYZ(i, point.x * scale[0], point.y * scale[1], point.z * scale[2]);
  }
  geometry.computeVertexNormals();
  return geometry;
}

function ConfluenceStudy({ progress, animate, reduced }: SceneProps) {
  const pale = useRef<THREE.Mesh>(null);
  const clay = useRef<THREE.Mesh>(null);
  const assembly = useRef<THREE.Group>(null);
  const eased = useRef(progress.current);
  const paleGeometry = useMemo(() => sculptedVolume([1.14, 1.03, 0.63], 0.3), []);
  const clayGeometry = useMemo(() => sculptedVolume([0.79, 0.84, 0.58], 2.1), []);
  const ivory = useMemo(
    () => new THREE.MeshStandardMaterial({ color: IVORY, roughness: 0.8, metalness: 0 }),
    [],
  );
  const clayMaterial = useMemo(
    () => new THREE.MeshStandardMaterial({ color: CLAY, roughness: 0.86, metalness: 0 }),
    [],
  );

  useEffect(() => () => {
    paleGeometry.dispose();
    clayGeometry.dispose();
    ivory.dispose();
    clayMaterial.dispose();
  }, [paleGeometry, clayGeometry, ivory, clayMaterial]);

  useFrame((state, delta) => {
    const target = THREE.MathUtils.clamp(progress.current, 0, 1);
    eased.current += (target - eased.current) * (reduced ? 1 : 1 - Math.exp(-delta * 3.2));
    const t = eased.current;
    const approach = THREE.MathUtils.smoothstep(t, 0.04, 0.76);
    const settle = THREE.MathUtils.smoothstep(t, 0.46, 1);

    if (pale.current) {
      pale.current.position.set(
        THREE.MathUtils.lerp(-1.02, -0.57, approach),
        THREE.MathUtils.lerp(0.18, -0.58, settle),
        0,
      );
      pale.current.rotation.z = THREE.MathUtils.lerp(-0.16, -0.055, settle);
      pale.current.rotation.y = THREE.MathUtils.lerp(-0.13, 0.03, settle);
    }
    if (clay.current) {
      clay.current.position.set(
        THREE.MathUtils.lerp(1.12, 0.69, approach),
        THREE.MathUtils.lerp(-0.02, -0.72, settle),
        0.17,
      );
      clay.current.rotation.z = THREE.MathUtils.lerp(0.2, 0.095, settle);
      clay.current.rotation.y = THREE.MathUtils.lerp(0.19, -0.08, settle);
    }
    if (assembly.current) {
      assembly.current.rotation.y = animate ? Math.sin(state.clock.elapsedTime * 0.23) * 0.035 : 0;
      assembly.current.position.y = animate ? Math.sin(state.clock.elapsedTime * 0.4) * 0.012 : 0;
    }
  });

  return (
    <group ref={assembly}>
      <mesh ref={pale} geometry={paleGeometry} material={ivory} castShadow receiveShadow />
      <mesh ref={clay} geometry={clayGeometry} material={clayMaterial} castShadow receiveShadow />
    </group>
  );
}

function ConfluenceFallback() {
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full" role="img" aria-label="Deux volumes organiques ivoire et argile se rapprochent et reposent l’un contre l’autre.">
      <defs>
        <linearGradient id="confluence-ivory" x1="0" y1="0" x2="1" y2="0.8">
          <stop offset="0" stopColor="#F3ECE4" />
          <stop offset=".52" stopColor="#E8DDD2" />
          <stop offset="1" stopColor="#CFC0B4" />
        </linearGradient>
        <linearGradient id="confluence-clay" x1="0" y1="0" x2="1" y2=".8">
          <stop offset="0" stopColor="#D8AA9B" />
          <stop offset=".56" stopColor="#C69283" />
          <stop offset="1" stopColor="#A97468" />
        </linearGradient>
        <radialGradient id="confluence-light" cx=".28" cy=".2" r=".85">
          <stop offset="0" stopColor="#fff" stopOpacity=".34" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="206" cy="344" rx="123" ry="17" fill="#211D1D" opacity=".58" />
      <path d="M87 274c-20-29-17-73-3-111 16-44 51-76 97-79 38-3 75 20 89 53 12 28 6 55-4 78 23 8 37 27 35 53-3 39-43 73-94 78-44 5-96-20-120-72Z"
        fill="#211D1D" opacity=".4" transform="translate(8 10)" />
      <path d="M83 265c-19-31-14-74 2-111 18-42 53-70 97-72 36-2 68 18 81 49 12 28 8 55-5 79 26 3 46 21 47 47 1 39-39 73-91 80-48 7-105-20-131-72Z"
        fill="url(#confluence-ivory)" stroke="#F3ECE4" strokeWidth="2" strokeLinejoin="round" />
      <path d="M83 265c-19-31-14-74 2-111 18-42 53-70 97-72 36-2 68 18 81 49 12 28 8 55-5 79 26 3 46 21 47 47 1 39-39 73-91 80-48 7-105-20-131-72Z"
        fill="url(#confluence-light)" />
      <path d="M221 224c15-26 43-39 69-29 27 10 45 35 42 63-3 32-29 62-66 71-33 8-68-7-81-34-14-28 5-58 36-71Z"
        fill="#211D1D" opacity=".32" transform="translate(6 8)" />
      <path d="M214 218c15-26 44-38 70-28 27 10 43 34 40 61-3 32-29 61-65 70-34 8-68-6-82-33-14-27 6-57 37-70Z"
        fill="url(#confluence-clay)" stroke="#D7A99A" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M230 209c15-13 33-17 48-12" fill="none" stroke="#F3ECE4" strokeWidth="3" strokeLinecap="round" opacity=".42" />
    </svg>
  );
}

export function Confluence() {
  return (
    <Studio
      number="04"
      title="Confluence"
      description="Deux formes en approche. Elles se rejoignent, puis trouvent leur aplomb."
      fallback={<ConfluenceFallback />}
      scene={(props) => <ConfluenceStudy {...props} />}
    />
  );
}
