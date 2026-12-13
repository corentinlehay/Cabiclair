import { Component, lazy, Suspense, useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react';
import { Pause, Play } from 'lucide-react';
import SculptureFallback from './SculptureFallback';

const Sculpture3D = lazy(() => import('./Sculpture3D'));

function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    const context = c.getContext('webgl2');
    if (!context) return false;
    context.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}

class Guard extends Component<{ fallback: ReactNode; onFail: () => void; children: ReactNode }, { err: boolean }> {
  state = { err: false };
  static getDerivedStateFromError() {
    return { err: true };
  }
  componentDidCatch() {
    this.props.onFail();
  }
  render() {
    return this.state.err ? this.props.fallback : this.props.children;
  }
}

export default function SculptureStage() {
  const box = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const pointer = useRef({ x: 0, y: 0 });
  const [webgl, setWebgl] = useState<boolean | null>(null);
  const [failed, setFailed] = useState(false);
  const [visible, setVisible] = useState(false);
  const [entered, setEntered] = useState(false);
  // La 3D ne se charge qu'au premier geste du visiteur : le dessin fixe identique occupe la place avant.
  const [interacted, setInteracted] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const upd = () => {
      setReduced(mq.matches);
      setWebgl(mq.matches ? false : hasWebGL());
    };
    upd();
    mq.addEventListener('change', upd);
    const FIRST = ['pointermove', 'pointerdown', 'touchstart', 'wheel', 'keydown', 'scroll'] as const;
    const onFirst = () => {
      setInteracted(true);
      FIRST.forEach((t) => window.removeEventListener(t, onFirst));
    };
    FIRST.forEach((t) => window.addEventListener(t, onFirst, { passive: true }));
    const vis = () => setPageVisible(!document.hidden);
    document.addEventListener('visibilitychange', vis);
    const onScroll = () => {
      const el = box.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      progress.current = Math.min(1, Math.max(0, (vh * 0.55 - r.top) / (vh * 0.7)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const io =
      'IntersectionObserver' in window
        ? new IntersectionObserver(
            ([e]) => {
              setVisible(e.isIntersecting);
              if (e.isIntersecting) setEntered(true);
            },
            { threshold: 0.01 },
          )
        : null;
    if (box.current && io) io.observe(box.current);
    if (!io) {
      setVisible(true);
      setEntered(true);
    }
    return () => {
      mq.removeEventListener('change', upd);
      FIRST.forEach((t) => window.removeEventListener(t, onFirst));
      document.removeEventListener('visibilitychange', vis);
      window.removeEventListener('scroll', onScroll);
      io?.disconnect();
    };
  }, []);

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || reduced || paused) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointer.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.current.y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
  };

  const handlePointerLeave = () => {
    pointer.current.x = 0;
    pointer.current.y = 0;
  };

  const use3D = webgl === true && entered && interacted && !reduced && !failed;
  const running = visible && pageVisible && !paused;

  return (
    <figure className="relative">
      <div
        ref={box}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="cab-sculpture-stage relative aspect-square w-full"
      >
        <div className="cab-sculpture-halo" aria-hidden="true" />
        {use3D ? (
          <Guard fallback={<SculptureFallback />} onFail={() => setFailed(true)}>
            <Suspense fallback={<SculptureFallback />}>
              <Sculpture3D
                progress={progress}
                pointer={pointer}
                active={visible && pageVisible}
                running={running}
                reduced={reduced}
                onFail={() => setFailed(true)}
              />
            </Suspense>
          </Guard>
        ) : (
          <SculptureFallback />
        )}
      </div>
      <figcaption className="cab-sculpture-caption mt-3 flex items-center justify-between gap-4 text-[hsl(42_20%_72%)]">
        {use3D && !reduced && (
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-pressed={paused}
            className="cab-sculpture-toggle inline-flex items-center gap-2 rounded-full border border-current/30 px-3 py-1.5 hover:text-[hsl(var(--ivory))]"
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
