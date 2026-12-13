import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Studio, type SceneProps } from './_Studio';

function FoldedSheet({ progress, animate, reduced }: SceneProps) {
  const mesh = useRef<THREE.Mesh>(null);
  const geometry = useMemo(() => {
    const w = 1.31;
    const h = 1.18;
    const r = 0.13;
    const segments = 40;
    const row = segments + 1;
    const frontCount = row * row;
    const vertices: number[] = [];
    const indices: number[] = [];
    for (let j = 0; j <= segments; j += 1) {
      const y = -h + (2 * h * j) / segments;
      const edge = Math.max(0, Math.abs(y) - (h - r));
      const halfWidth = w - r + Math.sqrt(Math.max(0, r * r - edge * edge));
      for (let i = 0; i <= segments; i += 1) {
        const x = -halfWidth + (2 * halfWidth * i) / segments;
        vertices.push(x, y, 0.045);
      }
    }
    for (let j = 0; j <= segments; j += 1) {
      const y = -h + (2 * h * j) / segments;
      const edge = Math.max(0, Math.abs(y) - (h - r));
      const halfWidth = w - r + Math.sqrt(Math.max(0, r * r - edge * edge));
      for (let i = 0; i <= segments; i += 1) {
        const x = -halfWidth + (2 * halfWidth * i) / segments;
        vertices.push(x, y, -0.045);
      }
    }
    const frontStart = indices.length;
    for (let j = 0; j < segments; j += 1) {
      for (let i = 0; i < segments; i += 1) {
        const a = j * row + i;
        const b = a + 1;
        const c = a + row;
        const d = c + 1;
        indices.push(a, b, c, b, d, c);
      }
    }
    const frontLength = indices.length - frontStart;
    const backStart = indices.length;
    for (let j = 0; j < segments; j += 1) {
      for (let i = 0; i < segments; i += 1) {
        const a = frontCount + j * row + i;
        const b = a + 1;
        const c = a + row;
        const d = c + 1;
        indices.push(a, c, b, b, c, d);
      }
    }
    const backLength = indices.length - backStart;
    const sideStart = indices.length;
    const perimeter: number[] = [];
    for (let i = 0; i <= segments; i += 1) perimeter.push(i);
    for (let j = 1; j <= segments; j += 1) perimeter.push(j * row + segments);
    for (let i = segments - 1; i >= 0; i -= 1) perimeter.push(segments * row + i);
    for (let j = segments - 1; j > 0; j -= 1) perimeter.push(j * row);
    for (let i = 0; i < perimeter.length; i += 1) {
      const a = perimeter[i];
      const b = perimeter[(i + 1) % perimeter.length];
      const backA = frontCount + a;
      const backB = frontCount + b;
      indices.push(a, b, backA, b, backB, backA);
    }
    const sideLength = indices.length - sideStart;
    const result = new THREE.BufferGeometry();
    result.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    result.setIndex(indices);
    result.addGroup(frontStart, frontLength, 0);
    result.addGroup(backStart, backLength, 0);
    result.addGroup(sideStart, sideLength, 1);
    result.computeVertexNormals();
    return result;
  }, []);
  const ivory = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#F3ECE4',
    roughness: 0.78,
    metalness: 0,
  }), []);
  const clay = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#C69283',
    roughness: 0.66,
    metalness: 0,
  }), []);
  const base = useMemo(() => new Float32Array(geometry.attributes.position.array), [geometry]);
  const eased = useRef(progress.current);

  useEffect(() => () => {
    geometry.dispose();
    ivory.dispose();
    clay.dispose();
  }, [geometry, ivory, clay]);

  useFrame((state, dt) => {
    const next = progress.current;
    const blend = reduced ? 1 : 1 - Math.exp(-dt * 4.2);
    eased.current += (next - eased.current) * blend;
    const open = eased.current;
    const fold = 1 - open;
    const positions = geometry.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < positions.count; i += 1) {
      const x = base[i * 3];
      const y = base[i * 3 + 1];
      const z = base[i * 3 + 2];
      const wing = Math.abs(x) / 1.31;
      const crease = Math.exp(-((x / 0.15) ** 2));
      const foldedProfile = fold * (wing * 1.12 - crease * 0.16);
      const openBow = open * (0.045 * (1 - wing * wing) * Math.cos(y * 1.45)
        + 0.018 * Math.sin((y / 1.18) * Math.PI) * wing);
      positions.setZ(i, z + foldedProfile + openBow);
    }
    positions.needsUpdate = true;
    geometry.computeVertexNormals();

    if (mesh.current && animate && !reduced) {
      mesh.current.rotation.y = -0.16 + Math.sin(state.clock.elapsedTime * 0.18) * 0.035;
      mesh.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.13) * 0.012;
    }
  });

  return (
    <group rotation={[-0.24, -0.12, 0]}>
      <mesh ref={mesh} geometry={geometry} material={[ivory, clay]} castShadow receiveShadow />
    </group>
  );
}

function PliFallback() {
  return (
    <svg viewBox="0 0 400 400" role="img" aria-label="Une feuille ivoire épaisse, ouverte en un pli doux, avec sa tranche argile.">
      <defs>
        <linearGradient id="pli-face" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F3ECE4" />
          <stop offset=".62" stopColor="#E8DED3" />
          <stop offset="1" stopColor="#CFC0B4" />
        </linearGradient>
        <linearGradient id="pli-fold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F3ECE4" stopOpacity=".08" />
          <stop offset=".5" stopColor="#36302F" stopOpacity=".19" />
          <stop offset="1" stopColor="#F3ECE4" stopOpacity=".14" />
        </linearGradient>
        <linearGradient id="pli-edge" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#C69283" />
          <stop offset="1" stopColor="#8F6258" />
        </linearGradient>
      </defs>
      <ellipse cx="203" cy="309" rx="130" ry="20" fill="#0E0C0C" opacity=".28" />
      <path d="M68 132 Q68 124 77 121 L190 87 Q199 84 207 87 L322 123 Q331 126 331 135 L324 261 Q323 270 314 273 L207 307 Q199 310 191 307 L82 273 Q73 270 73 261 Z"
        fill="url(#pli-edge)" />
      <path d="M68 124 Q68 116 77 113 L190 79 Q199 76 207 79 L322 115 Q331 118 331 127 L324 253 Q323 262 314 265 L207 299 Q199 302 191 299 L82 265 Q73 262 73 253 Z"
        fill="url(#pli-face)" stroke="#F3ECE4" strokeOpacity=".42" strokeWidth="1.4" />
      <path d="M199 79 Q202 78 207 79 L322 115 Q331 118 331 127 L324 253 Q323 262 314 265 L207 299 Q203 300 199 299 Z"
        fill="url(#pli-fold)" />
      <path d="M199 80 Q200 142 199 195 Q199 251 199 299" fill="none" stroke="#C69283" strokeOpacity=".78" strokeWidth="2" />
      <path d="M77 113 Q137 133 199 147 Q260 132 322 115" fill="none" stroke="#F3ECE4" strokeOpacity=".5" strokeWidth="1.5" />
    </svg>
  );
}

export function Pli() {
  return (
    <Studio
      number="04"
      title="Le Pli"
      description="Une feuille épaisse s’ouvre, du pli franc à la page courbe."
      fallback={<PliFallback />}
      scene={(props) => <FoldedSheet {...props} />}
    />
  );
}
