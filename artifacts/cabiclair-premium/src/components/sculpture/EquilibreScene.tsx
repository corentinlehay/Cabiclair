import { useEffect, useMemo, useRef, type MutableRefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

type PointerVec = { x: number; y: number };

type Props = {
  progress: MutableRefObject<number>;
  pointer: MutableRefObject<PointerVec>;
  animate: boolean;
  reduced: boolean;
};

type PebblePart = {
  position: [number, number, number];
  scattered: [number, number, number];
  rotation: [number, number, number];
  spreadRotation: [number, number, number];
  scale: [number, number, number];
  color: string;
  roughness: number;
  metalness: number;
  bumpScale: number;
  seed: number;
};

const PARTS: PebblePart[] = [
  {
    // Base minérale charbon, ancrage large et stable
    position: [-0.04, -1.04, 0.02],
    scattered: [-0.82, -1.24, 0.1],
    rotation: [0.05, -0.14, -0.03],
    spreadRotation: [-0.08, 0.24, -0.18],
    scale: [1.08, 0.44, 0.68],
    color: '#36302F',
    roughness: 0.84,
    metalness: 0.04,
    bumpScale: 0.018,
    seed: 1,
  },
  {
    // Corps principal ivoire céramique mat
    position: [0.13, -0.02, 0.08],
    scattered: [0.68, -0.1, -0.06],
    rotation: [-0.08, 0.12, 0.05],
    spreadRotation: [0.14, -0.26, 0.22],
    scale: [0.77, 0.85, 0.68],
    color: '#F3ECE4',
    roughness: 0.68,
    metalness: 0.02,
    bumpScale: 0.012,
    seed: 2,
  },
  {
    // Galet d'équilibre argile / terre cuite poudrée
    position: [-0.19, 0.94, 0.07],
    scattered: [-0.56, 1.24, 0.14],
    rotation: [0.11, -0.18, -0.14],
    spreadRotation: [-0.14, 0.34, -0.28],
    scale: [0.44, 0.49, 0.41],
    color: '#C69283',
    roughness: 0.72,
    metalness: 0.05,
    bumpScale: 0.014,
    seed: 3,
  },
];

function pebbleGeometry(seed: number) {
  const geometry = new THREE.SphereGeometry(1, 56, 40);
  const position = geometry.attributes.position;
  const vertex = new THREE.Vector3();
  for (let i = 0; i < position.count; i += 1) {
    vertex.fromBufferAttribute(position, i);
    const { x, y, z } = vertex;
    const ripple =
      1 +
      0.052 * Math.sin(x * 3.3 + seed) * Math.cos(y * 2.7 - z * 1.6) +
      0.03 * Math.sin(z * 4.0 + y * 2.1 + seed * 2.1) +
      0.014 * Math.cos(x * 5.6 - y * 4.2 + seed * 1.4);
    vertex.multiplyScalar(ripple);
    vertex.x += 0.042 * y * z * (seed % 2 ? 1 : -1);
    vertex.z += 0.034 * x * y;
    // Légère assise organique sur la face inférieure pour un empilement crédible
    if (y < -0.45) {
      vertex.y += (-0.45 - y) * 0.12;
    }
    position.setXYZ(i, vertex.x, vertex.y, vertex.z);
  }
  geometry.computeVertexNormals();
  return geometry;
}

/** Texture procédurale légère de grès / céramique mate (aucun téléchargement réseau). */
function createStonewareTexture(): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  const img = ctx.createImageData(size, size);
  const data = img.data;
  let state = 1337;
  const rand = () => {
    state = (state * 16807) % 2147483647;
    return (state - 1) / 2147483646;
  };
  for (let i = 0; i < data.length; i += 4) {
    const grain = 112 + Math.floor(rand() * 34);
    data[i] = grain;
    data[i + 1] = grain;
    data[i + 2] = grain;
    data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(3, 3);
  texture.needsUpdate = true;
  return texture;
}

/** Ombre de contact douce au sol pour ancrer la sculpture dans l'espace. */
function createShadowTexture(): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  const grad = ctx.createRadialGradient(size / 2, size / 2, 4, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(12, 9, 9, 0.62)');
  grad.addColorStop(0.5, 'rgba(12, 9, 9, 0.24)');
  grad.addColorStop(1, 'rgba(12, 9, 9, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

/** Sculpture « L’Équilibre » enrichie : trois galets de grès, anneau architectural argile et ombre ancrée. */
export default function EquilibreScene({ progress, pointer, animate, reduced }: Props) {
  const group = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const meshes = useRef<(THREE.Mesh | null)[]>([]);
  // Départ toujours écarté, comme l'image affichée avant la 3D : les galets rejoignent ensuite leur position.
  const eased = useRef(0);
  const smoothPtr = useRef<PointerVec>({ x: 0, y: 0 });
  const elapsedRef = useRef(0);

  const geometries = useMemo(() => PARTS.map((part) => pebbleGeometry(part.seed)), []);
  const ringGeometry = useMemo(() => new THREE.TorusGeometry(1.52, 0.013, 16, 128), []);
  const shadowGeometry = useMemo(() => new THREE.PlaneGeometry(3.2, 2.2), []);
  const stonewareTexture = useMemo(() => createStonewareTexture(), []);
  const shadowTexture = useMemo(() => createShadowTexture(), []);

  const materials = useMemo(
    () =>
      PARTS.map(
        (part) =>
          new THREE.MeshStandardMaterial({
            color: part.color,
            roughness: part.roughness,
            metalness: part.metalness,
            bumpMap: stonewareTexture,
            bumpScale: part.bumpScale,
          }),
      ),
    [stonewareTexture],
  );

  const ringMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#C69283',
        roughness: 0.34,
        metalness: 0.65,
        transparent: true,
        opacity: 0.72,
      }),
    [],
  );

  const shadowMaterial = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        map: shadowTexture,
        transparent: true,
        depthWrite: false,
        opacity: 0.85,
      }),
    [shadowTexture],
  );

  useEffect(
    () => () => {
      geometries.forEach((geometry) => geometry.dispose());
      ringGeometry.dispose();
      shadowGeometry.dispose();
      materials.forEach((material) => material.dispose());
      ringMaterial.dispose();
      shadowMaterial.dispose();
      stonewareTexture?.dispose();
      shadowTexture?.dispose();
    },
    [geometries, ringGeometry, shadowGeometry, materials, ringMaterial, shadowMaterial, stonewareTexture, shadowTexture],
  );

  useFrame((_state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (animate && !reduced) {
      elapsedRef.current += dt;
    }

    const target = THREE.MathUtils.clamp(progress.current, 0, 1);
    const blend = reduced ? 1 : 1 - Math.exp(-dt * 3.1);
    eased.current += (target - eased.current) * blend;
    const t = eased.current * eased.current * (3 - 2 * eased.current);

    const ptrTargetX = animate && !reduced ? pointer.current.x : 0;
    const ptrTargetY = animate && !reduced ? pointer.current.y : 0;
    const ptrBlend = reduced ? 1 : 1 - Math.exp(-dt * 4.2);
    smoothPtr.current.x += (ptrTargetX - smoothPtr.current.x) * ptrBlend;
    smoothPtr.current.y += (ptrTargetY - smoothPtr.current.y) * ptrBlend;

    const time = elapsedRef.current;

    PARTS.forEach((part, index) => {
      const mesh = meshes.current[index];
      if (!mesh) return;
      const breath = animate && !reduced ? Math.sin(time * 0.65 + index * 1.4) * 0.018 : 0;
      mesh.position.set(
        THREE.MathUtils.lerp(part.scattered[0], part.position[0], t),
        THREE.MathUtils.lerp(part.scattered[1], part.position[1], t) + breath,
        THREE.MathUtils.lerp(part.scattered[2], part.position[2], t),
      );
      mesh.rotation.set(
        THREE.MathUtils.lerp(part.spreadRotation[0], part.rotation[0], t),
        THREE.MathUtils.lerp(part.spreadRotation[1], part.rotation[1], t),
        THREE.MathUtils.lerp(part.spreadRotation[2], part.rotation[2], t),
      );
    });

    if (ringRef.current) {
      const ringTilt = THREE.MathUtils.lerp(0.95, 1.18, t);
      const ringDrift = animate && !reduced ? Math.sin(time * 0.35) * 0.05 : 0;
      ringRef.current.rotation.set(ringTilt + smoothPtr.current.y * 0.08, -0.32 + ringDrift, 0.24 - t * 0.16);
    }

    if (group.current && animate && !reduced) {
      group.current.rotation.y = Math.sin(time * 0.22) * 0.05 + smoothPtr.current.x * 0.16;
      group.current.rotation.x = Math.sin(time * 0.17) * 0.016 - smoothPtr.current.y * 0.09;
    } else if (group.current) {
      group.current.rotation.set(0, 0, 0);
    }
  });

  return (
    <group ref={group} position={[0, -0.02, 0]} scale={1.08}>
      {PARTS.map((part, index) => (
        <mesh
          key={part.seed}
          ref={(mesh) => {
            meshes.current[index] = mesh;
          }}
          geometry={geometries[index]}
          material={materials[index]}
          scale={part.scale}
        />
      ))}
      <mesh
        ref={ringRef}
        geometry={ringGeometry}
        material={ringMaterial}
        position={[0.02, 0.02, -0.08]}
        rotation={[1.05, -0.32, 0.2]}
      />
      <mesh
        geometry={shadowGeometry}
        material={shadowMaterial}
        position={[0, -1.62, -0.05]}
        rotation={[-Math.PI / 2, 0, 0]}
      />
    </group>
  );
}
