import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Studio, type SceneProps } from './_Studio';

type PebblePart = {
  position: [number, number, number];
  scattered: [number, number, number];
  rotation: [number, number, number];
  spreadRotation: [number, number, number];
  scale: [number, number, number];
  color: string;
  seed: number;
};

const PARTS: PebblePart[] = [
  {
    position: [-0.03, -1.02, 0.02],
    scattered: [-0.88, -1.18, 0.08],
    rotation: [0.04, -0.12, -0.03],
    spreadRotation: [-0.06, 0.2, -0.16],
    scale: [1.02, 0.43, 0.63],
    color: '#36302F',
    seed: 1,
  },
  {
    position: [0.12, -0.02, 0.07],
    scattered: [0.68, -0.11, -0.04],
    rotation: [-0.08, 0.1, 0.05],
    spreadRotation: [0.13, -0.24, 0.2],
    scale: [0.75, 0.83, 0.66],
    color: '#F3ECE4',
    seed: 2,
  },
  {
    position: [-0.18, 0.91, 0.06],
    scattered: [-0.54, 1.18, 0.12],
    rotation: [0.11, -0.18, -0.14],
    spreadRotation: [-0.12, 0.32, -0.28],
    scale: [0.43, 0.48, 0.4],
    color: '#C69283',
    seed: 3,
  },
];

function pebbleGeometry(seed: number) {
  const geometry = new THREE.SphereGeometry(1, 48, 32);
  const position = geometry.attributes.position;
  const vertex = new THREE.Vector3();
  for (let i = 0; i < position.count; i += 1) {
    vertex.fromBufferAttribute(position, i);
    const { x, y, z } = vertex;
    const ripple =
      1 +
      0.055 * Math.sin(x * 3.4 + seed) * Math.cos(y * 2.8 - z * 1.7) +
      0.032 * Math.sin(z * 4.1 + y * 2.1 + seed * 2);
    vertex.multiplyScalar(ripple);
    vertex.x += 0.045 * y * z * (seed % 2 ? 1 : -1);
    vertex.z += 0.035 * x * y;
    position.setXYZ(i, vertex.x, vertex.y, vertex.z);
  }
  geometry.computeVertexNormals();
  return geometry;
}

function EquilibreScene({ progress, animate, reduced }: SceneProps) {
  const group = useRef<THREE.Group>(null);
  const meshes = useRef<(THREE.Mesh | null)[]>([]);
  const eased = useRef(progress.current);
  const geometries = useMemo(() => PARTS.map((part) => pebbleGeometry(part.seed)), []);
  const materials = useMemo(
    () =>
      PARTS.map(
        (part) =>
          new THREE.MeshStandardMaterial({
            color: part.color,
            roughness: 0.77,
            metalness: 0,
          }),
      ),
    [],
  );

  useEffect(
    () => () => {
      geometries.forEach((geometry) => geometry.dispose());
      materials.forEach((material) => material.dispose());
    },
    [geometries, materials],
  );

  useFrame((state, delta) => {
    const target = THREE.MathUtils.clamp(progress.current, 0, 1);
    const blend = reduced ? 1 : 1 - Math.exp(-delta * 3.1);
    eased.current += (target - eased.current) * blend;
    const t = eased.current * eased.current * (3 - 2 * eased.current);

    PARTS.forEach((part, index) => {
      const mesh = meshes.current[index];
      if (!mesh) return;
      mesh.position.set(
        THREE.MathUtils.lerp(part.scattered[0], part.position[0], t),
        THREE.MathUtils.lerp(part.scattered[1], part.position[1], t),
        THREE.MathUtils.lerp(part.scattered[2], part.position[2], t),
      );
      mesh.rotation.set(
        THREE.MathUtils.lerp(part.spreadRotation[0], part.rotation[0], t),
        THREE.MathUtils.lerp(part.spreadRotation[1], part.rotation[1], t),
        THREE.MathUtils.lerp(part.spreadRotation[2], part.rotation[2], t),
      );
    });

    if (group.current && animate && !reduced) {
      group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.22) * 0.045;
      group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.17) * 0.012;
    } else if (group.current) {
      group.current.rotation.set(0, 0, 0);
    }
  });

  return (
    <group ref={group} position={[0, -0.03, 0]} scale={1.12}>
      {PARTS.map((part, index) => (
        <mesh
          key={part.seed}
          ref={(mesh) => {
            meshes.current[index] = mesh;
          }}
          geometry={geometries[index]}
          material={materials[index]}
          scale={part.scale}
          castShadow
          receiveShadow
        />
      ))}
    </group>
  );
}

function EquilibreFallback() {
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full" role="img" aria-label="Trois galets de céramique en équilibre, charbon, ivoire et argile.">
      <defs>
        <linearGradient id="equilibre-base" x1="0" y1="0" x2="0.85" y2="1">
          <stop offset="0" stopColor="#514845" />
          <stop offset=".52" stopColor="#36302F" />
          <stop offset="1" stopColor="#211D1D" />
        </linearGradient>
        <linearGradient id="equilibre-ivory" x1="0" y1="0" x2=".9" y2="1">
          <stop offset="0" stopColor="#F3ECE4" />
          <stop offset=".58" stopColor="#E4D9CE" />
          <stop offset="1" stopColor="#B9A99D" />
        </linearGradient>
        <linearGradient id="equilibre-clay" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#D8A99A" />
          <stop offset=".55" stopColor="#C69283" />
          <stop offset="1" stopColor="#9B665A" />
        </linearGradient>
        <filter id="equilibre-shadow" x="-40%" y="-40%" width="180%" height="200%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>
      <ellipse cx="202" cy="332" rx="100" ry="16" fill="#120F0F" opacity=".65" filter="url(#equilibre-shadow)" />
      <path d="M96 294c7-28 40-48 91-50 46-2 97 10 112 34 16 26-13 49-62 56-51 8-116-1-136-18-8-6-9-14-5-22Z" fill="url(#equilibre-base)" />
      <path d="M108 286c16-20 54-30 92-29 40 1 73 8 90 24-22 17-64 27-107 25-34-1-62-8-75-20Z" fill="#514744" opacity=".54" />
      <path d="M145 227c-3-36 19-77 51-88 31-11 69 9 81 40 9 24 1 53-17 76-14 19-34 29-59 28-32-1-54-19-56-56Z" fill="url(#equilibre-ivory)" />
      <path d="M156 192c8-23 27-42 48-46 19-4 37 3 49 17-17-8-38-7-54 2-18 10-29 27-34 47-5 20 0 41 12 59-19-12-29-38-21-79Z" fill="#F3ECE4" opacity=".48" />
      <path d="M198 113c1-22 18-42 39-45 20-3 38 11 40 31 2 21-11 42-31 47-23 7-49-9-48-33Z" fill="url(#equilibre-clay)" />
      <path d="M208 99c7-13 18-21 31-22 10 0 20 6 25 15-10-5-20-4-29 1-10 6-16 14-19 27-4-7-6-14-8-21Z" fill="#F3ECE4" opacity=".22" />
      <path d="M173 270c14 7 34 10 52 9" fill="none" stroke="#A79B90" strokeWidth="1.3" opacity=".55" />
    </svg>
  );
}

export function Equilibre() {
  return (
    <Studio
      number="03"
      title="L’Équilibre"
      description="Trois galets de céramique se rapprochent et trouvent leur point d’appui."
      fallback={<EquilibreFallback />}
      scene={(props) => <EquilibreScene {...props} />}
    />
  );
}
