import { useEffect, useRef, type MutableRefObject } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import EquilibreScene from './EquilibreScene';

type PointerVec = { x: number; y: number };

type Props = {
  progress: MutableRefObject<number>;
  pointer: MutableRefObject<PointerVec>;
  active: boolean;
  running: boolean;
  reduced: boolean;
  onFail: () => void;
  /** Appelé une fois la première image dessinée : l'image de départ peut alors s'effacer. */
  onReady?: () => void;
};

export default function Sculpture3D({ progress, pointer, active, running, reduced, onFail, onReady }: Props) {
  const failRef = useRef(onFail);
  failRef.current = onFail;
  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={!active ? 'never' : running && !reduced ? 'always' : 'demand'}
      camera={{ position: [0, 0.24, 7.3], fov: 35 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener('webglcontextlost', (e) => {
          e.preventDefault();
          failRef.current();
        });
      }}
      aria-hidden="true"
    >
      <hemisphereLight args={['#F3ECE4', '#211D1D', 0.85]} />
      <directionalLight position={[-3.2, 5.2, 5.2]} intensity={3.1} color="#F7F1E9" />
      <directionalLight position={[4.5, 0.6, -2.4]} intensity={2.1} color="#C69283" />
      <pointLight position={[-2.2, -1.8, 3.2]} intensity={0.9} distance={9} color="#D8A99A" />
      <EquilibreScene progress={progress} pointer={pointer} animate={running && !reduced} reduced={reduced || !running} />
      <ScrollInvalidator active={active && (reduced || !running)} />
      <FirstFrame onReady={onReady} />
    </Canvas>
  );
}

function FirstFrame({ onReady }: { onReady?: () => void }) {
  const done = useRef(false);
  useFrame(() => {
    if (done.current) return;
    done.current = true;
    // l'image vient d'être calculée ; on attend qu'elle soit à l'écran
    requestAnimationFrame(() => requestAnimationFrame(() => onReady?.()));
  });
  return null;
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
