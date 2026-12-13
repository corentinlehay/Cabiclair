// Outil de développement : rend la sculpture dans son état de départ (galets écartés),
// pour l'image affichée avant le chargement de la 3D. Voir tools/affiche-galets.py.
import { createRoot } from 'react-dom/client';
import Sculpture3D from '../src/components/sculpture/Sculpture3D';

const progress = { current: 0 };
const pointer = { current: { x: 0, y: 0 } };
createRoot(document.getElementById('root')!).render(
  <div style={{ width: 520, height: 520 }}>
    <Sculpture3D
      progress={progress}
      pointer={pointer}
      active
      running={false}
      reduced={false}
      onFail={() => {}}
      onReady={() => {
        (window as unknown as { __ready: boolean }).__ready = true;
      }}
    />
  </div>,
);
