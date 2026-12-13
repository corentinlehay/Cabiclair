import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Studio, type SceneProps } from './_Studio';

const IVORY = '#F3ECE4';
const CLAY = '#C69283';

function roundedBlock(width: number, height: number, depth: number, radius: number) {
  const w = width / 2;
  const h = height / 2;
  const r = Math.min(radius, w * 0.8, h * 0.8);
  const shape = new THREE.Shape();
  shape.moveTo(-w + r, -h);
  shape.lineTo(w - r, -h);
  shape.quadraticCurveTo(w, -h, w, -h + r);
  shape.lineTo(w, h - r);
  shape.quadraticCurveTo(w, h, w - r, h);
  shape.lineTo(-w + r, h);
  shape.quadraticCurveTo(-w, h, -w, h - r);
  shape.lineTo(-w, -h + r);
  shape.quadraticCurveTo(-w, -h, -w + r, -h);
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelSegments: 4,
    steps: 1,
    bevelSize: 0.065,
    bevelThickness: 0.065,
    curveSegments: 8,
  });
  geometry.translate(0, 0, -depth / 2);
  geometry.computeVertexNormals();
  return geometry;
}

function crownGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(-1.06, -0.08);
  shape.bezierCurveTo(-1.06, 0.68, -0.52, 1.26, 0, 1.26);
  shape.bezierCurveTo(0.52, 1.26, 1.06, 0.68, 1.06, -0.08);
  shape.lineTo(0.57, -0.08);
  shape.bezierCurveTo(0.57, 0.40, 0.31, 0.73, 0, 0.73);
  shape.bezierCurveTo(-0.31, 0.73, -0.57, 0.40, -0.57, -0.08);
  shape.closePath();
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: 0.42,
    bevelEnabled: true,
    bevelSegments: 5,
    steps: 1,
    bevelSize: 0.065,
    bevelThickness: 0.065,
    curveSegments: 14,
  });
  geometry.translate(0, 0, -0.21);
  geometry.computeVertexNormals();
  return geometry;
}

function ArchStudy({ progress, animate, reduced }: SceneProps) {
  const left = useRef<THREE.Mesh>(null);
  const right = useRef<THREE.Mesh>(null);
  const crown = useRef<THREE.Mesh>(null);
  const insert = useRef<THREE.Mesh>(null);
  const assembly = useRef<THREE.Group>(null);
  const eased = useRef(progress.current);

  const pierGeometry = useMemo(() => roundedBlock(0.52, 1.34, 0.42, 0.105), []);
  const archGeometry = useMemo(crownGeometry, []);
  const insertGeometry = useMemo(() => roundedBlock(0.32, 0.78, 0.30, 0.13), []);
  const ivory = useMemo(
    () => new THREE.MeshStandardMaterial({ color: IVORY, roughness: 0.84, metalness: 0 }),
    [],
  );
  const clay = useMemo(
    () => new THREE.MeshStandardMaterial({ color: CLAY, roughness: 0.88, metalness: 0 }),
    [],
  );

  useEffect(() => () => {
    pierGeometry.dispose();
    archGeometry.dispose();
    insertGeometry.dispose();
    ivory.dispose();
    clay.dispose();
  }, [pierGeometry, archGeometry, insertGeometry, ivory, clay]);

  useFrame((state, delta) => {
    const target = THREE.MathUtils.clamp(progress.current, 0, 1);
    const blend = reduced ? 1 : 1 - Math.exp(-delta * 3.4);
    eased.current += (target - eased.current) * blend;
    const t = eased.current;
    const archProgress = THREE.MathUtils.clamp(t / 0.7, 0, 1);
    const settle = archProgress * archProgress * (3 - 2 * archProgress);
    const insertProgress = THREE.MathUtils.clamp((t - 0.25) / 0.45, 0, 1);
    const insertSettle = insertProgress * insertProgress * (3 - 2 * insertProgress);
    const move = (
      mesh: THREE.Mesh | null,
      from: [number, number, number],
      to: [number, number, number],
      startRotation: number,
      amount = settle,
    ) => {
      if (!mesh) return;
      mesh.position.set(
        THREE.MathUtils.lerp(from[0], to[0], amount),
        THREE.MathUtils.lerp(from[1], to[1], amount),
        THREE.MathUtils.lerp(from[2], to[2], amount),
      );
      mesh.rotation.z = THREE.MathUtils.lerp(startRotation, 0, amount);
    };

    move(left.current, [-1.22, -0.98, 0.12], [-0.81, -0.79, 0], -0.13);
    move(right.current, [1.24, -0.80, -0.26], [0.81, -0.79, 0], 0.11);
    move(crown.current, [-0.12, 0.79, -0.42], [0, 0, 0], 0.12);
    move(insert.current, [1.19, -0.20, -0.44], [0.25, -0.84, 0.28], -0.20, insertSettle);

    if (assembly.current) {
      const time = state.clock.elapsedTime;
      assembly.current.rotation.y = animate ? Math.sin(time * 0.24) * 0.045 : 0;
      assembly.current.position.y = animate ? Math.sin(time * 0.42) * 0.018 : 0;
    }
  });

  return (
    <group ref={assembly}>
      <mesh ref={left} geometry={pierGeometry} material={ivory} castShadow receiveShadow />
      <mesh ref={right} geometry={pierGeometry} material={ivory} castShadow receiveShadow />
      <mesh ref={crown} geometry={archGeometry} material={ivory} castShadow receiveShadow />
      <mesh ref={insert} geometry={insertGeometry} material={clay} castShadow receiveShadow />
    </group>
  );
}

function ArcheFallback() {
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full" role="img" aria-label="Arche ivoire mate et petit insert arrondi en terre cuite">
      <defs>
        <linearGradient id="arche-face" x1="0" y1="0" x2="1" y2="0.25">
          <stop offset="0" stopColor="#F3ECE4" />
          <stop offset="0.56" stopColor="#E9DED3" />
          <stop offset="1" stopColor="#CFC0B4" />
        </linearGradient>
        <linearGradient id="arche-clay" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#D2A092" />
          <stop offset="1" stopColor="#A97468" />
        </linearGradient>
      </defs>
      <ellipse cx="202" cy="354" rx="112" ry="17" fill="#211D1D" opacity=".55" />
      <path d="M91 347V151C91 85 139 43 200 43S309 85 309 151V347H258V153C258 116 233 91 200 91S142 116 142 153V347Z"
        fill="#36302F" opacity=".82" transform="translate(10 8)" />
      <path d="M91 347V151C91 85 139 43 200 43S309 85 309 151V347H258V153C258 116 233 91 200 91S142 116 142 153V347Z"
        fill="url(#arche-face)" fillRule="evenodd" stroke="#F3ECE4" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M143 347V154C143 120 165 94 200 94S257 120 257 154V347"
        fill="none" stroke="#CFC0B4" strokeWidth="2" opacity=".75" />
      <rect x="213" y="249" width="38" height="86" rx="18" fill="#36302F" opacity=".7" transform="translate(5 4)" />
      <rect x="211" y="244" width="38" height="86" rx="18" fill="url(#arche-clay)" stroke="#D6A99B" strokeWidth="1.5" />
      <path d="M220 256V317" stroke="#F3ECE4" strokeWidth="2" strokeLinecap="round" opacity=".38" />
    </svg>
  );
}

export function Arche() {
  return (
    <Studio
      number="01"
      title="L’Arche"
      description="Une ouverture se pose, puis la terre cuite trouve sa place."
      fallback={<ArcheFallback />}
      scene={(props) => <ArchStudy {...props} />}
    />
  );
}
