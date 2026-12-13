import { useEffect, useMemo, useRef, type MutableRefObject } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

/*
  « Cinq plans, une clarté » — cinq lames dispersées (le flou du praticien
  qui s'installe) s'alignent avec le défilement en une pile nette, et un
  anneau de lueur se pose : le rendez-vous.
*/

type Props = {
  progress: MutableRefObject<number>;
  active: boolean;
  running: boolean;
  reduced: boolean;
  onFail: () => void;
};

const SCATTER = [
  { p: [-1.5, 1.1, 0.4], r: [0.9, 0.5, 0.6] },
  { p: [1.3, 0.7, -0.6], r: [-0.6, 1.1, -0.3] },
  { p: [-0.6, -0.2, 1.0], r: [0.3, -0.8, 1.0] },
  { p: [1.0, -0.8, 0.5], r: [1.2, 0.2, -0.9] },
  { p: [-1.1, -1.2, -0.7], r: [-0.4, 0.7, 0.5] },
];

function Slabs({ progress, reduced }: { progress: MutableRefObject<number>; reduced: boolean }) {
  const group = useRef<THREE.Group>(null);
  const slabs = useRef<(THREE.Mesh | null)[]>([]);
  const ring = useRef<THREE.Mesh>(null);
  const eased = useRef(progress.current);
  const invalidate = useThree((s) => s.invalidate);

  const geo = useMemo(() => new THREE.BoxGeometry(2.1, 0.09, 1.35, 1, 1, 1), []);
  const mats = useMemo(
    () =>
      SCATTER.map((_, i) =>
        new THREE.MeshStandardMaterial({
          color: new THREE.Color().setHSL(0.035, 0.08, 0.86 - i * 0.05),
          roughness: 0.55,
          metalness: 0.05,
        }),
      ),
    [],
  );
  const ringMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#C69283', emissive: '#8C594D', emissiveIntensity: 0.2, roughness: 0.4 }),
    [],
  );
  useEffect(() => () => { geo.dispose(); mats.forEach((m) => m.dispose()); ringMat.dispose(); }, [geo, mats, ringMat]);

  useFrame((state, dt) => {
    const target = progress.current;
    const k = reduced ? 1 : 1 - Math.exp(-dt * 3.2);
    eased.current += (target - eased.current) * k;
    const t = eased.current;
    const s = t * t * (3 - 2 * t);
    const time = state.clock.elapsedTime;
    slabs.current.forEach((m, i) => {
      if (!m) return;
      const sc = SCATTER[i];
      const ay = (i - 2) * 0.22;
      const drift = reduced ? 0 : Math.sin(time * 0.5 + i) * 0.06 * (1 - s);
      m.position.set(
        THREE.MathUtils.lerp(sc.p[0], 0, s),
        THREE.MathUtils.lerp(sc.p[1], ay, s) + drift,
        THREE.MathUtils.lerp(sc.p[2], 0, s),
      );
      m.rotation.set(
        THREE.MathUtils.lerp(sc.r[0], 0, s),
        THREE.MathUtils.lerp(sc.r[1], i * 0.02, s),
        THREE.MathUtils.lerp(sc.r[2], 0, s),
      );
    });
    if (ring.current) {
      const r = THREE.MathUtils.clamp((s - 0.55) / 0.45, 0, 1);
      ring.current.scale.setScalar(0.001 + r);
      ring.current.position.y = THREE.MathUtils.lerp(1.8, 0, r);
      ring.current.rotation.z = reduced ? 0 : time * 0.15;
    }
    if (group.current && !reduced) group.current.rotation.y = -0.5 + Math.sin(time * 0.12) * 0.12 + s * 0.35;
    if (reduced && Math.abs(target - eased.current) > 0.001) invalidate();
  });

  return (
    <group ref={group} rotation={[0.42, -0.5, 0]}>
      {SCATTER.map((_, i) => (
        <mesh key={i} ref={(m) => { slabs.current[i] = m; }} geometry={geo} material={mats[i]} castShadow />
      ))}
      <mesh ref={ring} material={ringMat} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.55, 0.028, 12, 96]} />
      </mesh>
    </group>
  );
}

export default function Sculpture3D({ progress, active, running, reduced, onFail }: Props) {
  const failRef = useRef(onFail);
  failRef.current = onFail;
  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={!active ? 'never' : running && !reduced ? 'always' : 'demand'}
      camera={{ position: [0, 0.6, 6.2], fov: 36 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener('webglcontextlost', (e) => { e.preventDefault(); failRef.current(); });
      }}
      aria-hidden="true"
    >
      <ambientLight intensity={0.55} />
      <directionalLight position={[3, 5, 4]} intensity={1.6} color="#F3ECE4" />
      <directionalLight position={[-4, -1, -2]} intensity={0.5} color="#C69283" />
      <Slabs progress={progress} reduced={reduced || !running} />
      <ScrollInvalidator active={active && (reduced || !running)} />
    </Canvas>
  );
}

// En mode « demand » (pause / mouvement réduit), on redessine sur défilement uniquement.
function ScrollInvalidator({ active }: { active: boolean }) {
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    if (!active) return;
    const onScroll = () => invalidate();
    window.addEventListener('scroll', onScroll, { passive: true });
    invalidate();
    return () => window.removeEventListener('scroll', onScroll);
  }, [active, invalidate]);
  return null;
}
