import { Component, lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
import { Pause, Play } from 'lucide-react';

const Sculpture3D = lazy(() => import('./_Current3D'));

function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

class Guard extends Component<{ fallback: ReactNode; onFail: () => void; children: ReactNode }, { err: boolean }> {
  state = { err: false };
  static getDerivedStateFromError() { return { err: true }; }
  componentDidCatch() { this.props.onFail(); }
  render() { return this.state.err ? this.props.fallback : this.props.children; }
}

/* Repli statique dessiné : la même sculpture, déjà alignée. */
export function SculptureFallback() {
  const slabs = [0, 1, 2, 3, 4];
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full" role="img" aria-label="Sculpture Cabiclair : cinq plans alignés et un anneau terre cuite, version statique">
      <defs>
        <linearGradient id="fb-top" x1="0" x2="1">
          <stop offset="0" stopColor="hsl(var(--ivory))" />
          <stop offset="1" stopColor="hsl(12 10% 70%)" />
        </linearGradient>
      </defs>
      <ellipse cx="200" cy="215" rx="168" ry="62" fill="none" stroke="hsl(var(--lueur))" strokeWidth="2.5" />
      {slabs.map((i) => {
        const y = 270 - i * 26;
        return (
          <g key={i} opacity={0.55 + i * 0.1}>
            <path d={`M80 ${y} L200 ${y - 44} L320 ${y} L200 ${y + 44} Z`} fill="url(#fb-top)" stroke="hsl(var(--ink) / .35)" />
            <path d={`M80 ${y} L200 ${y + 44} L200 ${y + 50} L80 ${y + 6} Z`} fill="hsl(9 7% 30%)" />
            <path d={`M200 ${y + 44} L320 ${y} L320 ${y + 6} L200 ${y + 50} Z`} fill="hsl(var(--anthracite))" />
          </g>
        );
      })}
      <path d="M32 215 A168 62 0 0 0 368 215" fill="none" stroke="hsl(var(--lueur))" strokeWidth="2.5" />
    </svg>
  );
}

export default function SculptureStage() {
  const box = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const [webgl, setWebgl] = useState<boolean | null>(null);
  const [failed, setFailed] = useState(false);
  const [visible, setVisible] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setWebgl(hasWebGL());
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const upd = () => setReduced(mq.matches);
    upd();
    mq.addEventListener('change', upd);
    const vis = () => setPageVisible(!document.hidden);
    document.addEventListener('visibilitychange', vis);
    const onScroll = () => {
      const el = box.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 : sculpture en haut de l'écran initial ; 1 : elle a traversé la moitié de l'écran
      progress.current = Math.min(1, Math.max(0, (vh * 0.55 - r.top) / (vh * 0.7)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: '80px' });
    if (box.current) io.observe(box.current);
    return () => {
      mq.removeEventListener('change', upd);
      document.removeEventListener('visibilitychange', vis);
      window.removeEventListener('scroll', onScroll);
      io.disconnect();
    };
  }, []);

  const use3D = webgl === true && !failed;
  const running = visible && pageVisible && !paused;

  return (
    <figure className="relative">
      <div ref={box} className="relative aspect-square w-full">
        {use3D ? (
          <Guard fallback={<SculptureFallback />} onFail={() => setFailed(true)}>
            <Suspense fallback={<SculptureFallback />}>
              <Sculpture3D progress={progress} active={visible && pageVisible} running={running} reduced={reduced} onFail={() => setFailed(true)} />
            </Suspense>
          </Guard>
        ) : (
          <SculptureFallback />
        )}
      </div>
      <figcaption className="mt-3 flex items-center justify-between gap-4 text-[hsl(42_20%_72%)]">
        <span className="mono">Cinq plans dispersés, une pile claire. Défilez.</span>
        {use3D && !reduced && (
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-pressed={paused}
            className="mono inline-flex items-center gap-2 rounded-full border border-current/30 px-3 py-1.5 hover:text-[hsl(var(--ivory))]"
            data-testid="button-toggle-sculpture"
          >
            {paused ? <Play size={12} aria-hidden /> : <Pause size={12} aria-hidden />}
            {paused ? "Reprendre l'animation" : "Mettre en pause l'animation"}
          </button>
        )}
      </figcaption>
    </figure>
  );
}
