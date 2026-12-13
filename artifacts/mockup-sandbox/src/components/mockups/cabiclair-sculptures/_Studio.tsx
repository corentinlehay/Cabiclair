import { Component, useEffect, useRef, useState, type MutableRefObject, type ReactNode } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import './_group.css';

export type SceneProps = { progress: MutableRefObject<number>; animate: boolean; reduced: boolean };

class Guard extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}

function Refresh({ value, reduced }: { value: number; reduced: boolean }) {
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => { invalidate(); }, [value, reduced, invalidate]);
  return null;
}

export function Studio({ number, title, description, fallback, scene }: {
  number: string; title: string; description: string; fallback: ReactNode;
  scene: (props: SceneProps) => ReactNode;
}) {
  const [value, setValue] = useState(65);
  const progress = useRef(.65);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [staticView, setStaticView] = useState(false);
  const [webgl, setWebgl] = useState(false);
  const [visible, setVisible] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);
  const container = useRef<HTMLDivElement>(null);
  progress.current = value / 100;
  useEffect(() => {
    try { const c = document.createElement('canvas'); setWebgl(Boolean(c.getContext('webgl2') || c.getContext('webgl'))); } catch { setWebgl(false); }
    const mq = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(mq.matches);
    update(); mq.addEventListener('change', update);
    const vis = () => setTabVisible(!document.hidden);
    document.addEventListener('visibilitychange', vis);
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    if (container.current) io.observe(container.current);
    return () => { mq.removeEventListener('change', update); document.removeEventListener('visibilitychange', vis); io.disconnect(); };
  }, []);
  const animate = !paused && !reduced && visible && tabVisible;
  return (
    <main className="cab-studio dark-band" ref={container}>
      <header className="cab-studio-head">
        <span className="mono">Cabiclair · Étude de sculpture</span>
        <span className="mono cab-accent">{number} / 04</span>
      </header>
      <div className="cab-studio-title"><h1>{title}</h1><p>{description}</p></div>
      <div className="cab-stage" role="img" aria-label={`Sculpture ${title}, ivoire mat et terre cuite sur fond charbon.`}>
        {webgl && !staticView ? (
          <Guard fallback={fallback}>
            <Canvas dpr={[1, 1.25]} camera={{ position: [0, .25, 7.2], fov: 36 }}
              frameloop={!visible || !tabVisible ? 'never' : animate ? 'always' : 'demand'}
              gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
              onCreated={({ gl }) => gl.domElement.addEventListener('webglcontextlost', (e) => { e.preventDefault(); setWebgl(false); })}>
              <ambientLight intensity={1.1} />
              <directionalLight position={[-3, 5, 5]} intensity={3.4} color="#F3ECE4" />
              <directionalLight position={[4, 0, -2]} intensity={1.8} color="#C69283" />
              {scene({ progress, animate, reduced: reduced || paused })}
              <Refresh value={value} reduced={reduced || paused} />
            </Canvas>
          </Guard>
        ) : fallback}
      </div>
      <footer className="cab-studio-controls">
        <div className="cab-control-row">
          <label className="mono" htmlFor={`progress-${number}`}>Défilement simulé</label>
          <output className="mono" htmlFor={`progress-${number}`}>{value}%</output>
        </div>
        <input id={`progress-${number}`} type="range" min="0" max="100" value={value}
          onChange={(e) => setValue(Number(e.target.value))} disabled={staticView || !webgl}
          aria-label="Simuler la transformation au défilement" />
        <div className="cab-control-row cab-buttons">
          <button type="button" onClick={() => setPaused(!paused)} disabled={reduced || staticView || !webgl}
            aria-pressed={paused}>{paused || reduced ? 'Reprendre' : 'Mettre en pause'}</button>
          <button type="button" onClick={() => setStaticView(!staticView)} aria-pressed={staticView}>
            {staticView ? 'Voir la 3D' : 'Voir le repli statique'}
          </button>
        </div>
        <p className="cab-studio-note">{reduced ? 'Mouvement réduit respecté.' : 'Faites varier le curseur pour comparer la transformation.'} Étude isolée, non intégrée au site.</p>
      </footer>
    </main>
  );
}
