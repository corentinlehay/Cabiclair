import { useState } from 'react';
import { Check, Monitor, RotateCcw, Smartphone } from 'lucide-react';
import { DEMO_DAYS, DEMO_TIMES, DEMONSTRATORS, type DemonstratorId, type DemonstratorUniverse } from '@/content/demonstrators';

const VIEWS = ['Accueil', 'Séances', 'Tarifs', 'Réserver'] as const;
type DemoView = (typeof VIEWS)[number];

function UniverseVisual({
  motif,
  accent,
  ink,
  compact = false,
}: {
  motif: DemonstratorUniverse['theme']['motif'];
  accent: string;
  ink: string;
  compact?: boolean;
}) {
  if (motif === 'arch-night') {
    return (
      <div
        aria-hidden
        className="relative aspect-[4/5] w-full overflow-hidden rounded-t-full border"
        style={{
          borderColor: 'rgba(234, 227, 217, 0.18)',
          background: 'radial-gradient(circle at 46% 36%, rgba(201,168,141,0.34), rgba(141,160,147,0.16) 52%, rgba(22,29,27,0.92) 88%)',
        }}
      >
        <div
          className={`absolute left-1/2 rounded-full border ${compact ? 'top-[42%] h-28 w-28' : 'top-1/2 h-40 w-40'} -translate-x-1/2 -translate-y-1/2`}
          style={{ borderColor: accent, opacity: 0.45 }}
        />
        <div
          className="absolute bottom-6 left-6 right-6 border-t pt-3 text-xs"
          style={{ borderColor: 'rgba(234, 227, 217, 0.18)', color: 'rgba(234, 227, 217, 0.72)' }}
        >
          Silence · Ancrage · Clarté
        </div>
      </div>
    );
  }
  if (motif === 'swiss-grid') {
    return (
      <div
        aria-hidden
        className="flex aspect-[4/5] w-full flex-col justify-between rounded-sm border p-6"
        style={{ borderColor: 'rgba(27, 32, 40, 0.16)', background: '#F0EBE2' }}
      >
        <div className="flex items-center justify-between text-xs uppercase tracking-widest" style={{ color: accent }}>
          <span>01 · Respiration</span>
          <span>1 h</span>
        </div>
        <div className="grid gap-3">
          <div className="h-px w-full" style={{ background: accent, opacity: 0.45 }} />
          <p className="text-2xl font-semibold leading-tight tracking-tight" style={{ color: ink }}>
            Respirer, relâcher, retrouver un rythme à soi.
          </p>
          <div className="h-px w-16" style={{ background: accent }} />
        </div>
        <div className="flex items-center justify-between border-t pt-3 text-xs" style={{ borderColor: 'rgba(27, 32, 40, 0.14)', color: '#57606F' }}>
          <span>Cabinet & visio</span>
          <span>Sur rendez-vous</span>
        </div>
      </div>
    );
  }
  return (
    <div
      aria-hidden
      className="relative flex aspect-[4/5] w-full items-center justify-center overflow-hidden rounded-[2rem] border p-6"
      style={{
        borderColor: 'rgba(35, 48, 37, 0.14)',
        background: 'linear-gradient(155deg, #E8DCC6 0%, #D9E0CE 55%, #E7CEBC 100%)',
      }}
    >
      <svg viewBox="0 0 200 240" className="h-44 w-44" fill="none">
        <circle cx="100" cy="96" r="52" fill={accent} opacity="0.22" />
        <path d="M100 205 V74" stroke={ink} strokeWidth="1.5" strokeOpacity="0.65" />
        <path d="M100 156 C74 142, 64 118, 72 94 C94 102, 102 126, 100 156 Z" fill="#738564" opacity="0.55" />
        <path d="M100 132 C126 118, 138 96, 130 72 C108 82, 100 104, 100 132 Z" fill={accent} opacity="0.6" />
      </svg>
      <span
        className="absolute bottom-4 left-4 right-4 rounded-full px-3 py-1.5 text-center text-xs font-medium"
        style={{ background: 'rgba(245, 239, 228, 0.85)', color: ink }}
      >
        Bilan de vitalité · Feuille de route écrite
      </span>
    </div>
  );
}

export function DemonstratorsShowcase({ compactHeader = false }: { compactHeader?: boolean }) {
  const [selectedId, setSelectedId] = useState<DemonstratorId>('hypno');
  const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop');
  const [view, setView] = useState<DemoView>('Accueil');
  const [day, setDay] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const universe = DEMONSTRATORS.find((d) => d.id === selectedId) ?? DEMONSTRATORS[0];
  const { theme } = universe;
  const mobile = device === 'mobile';

  const switchUniverse = (id: DemonstratorId) => {
    setSelectedId(id);
    setView('Accueil');
    setDay(null);
    setTime(null);
    setDone(false);
  };

  const go = (next: DemoView) => {
    setView(next);
    if (next !== 'Réserver') setDone(false);
  };

  const reset = () => {
    setDay(null);
    setTime(null);
    setDone(false);
  };

  return (
    <section id="demo" className="section bg-[hsl(var(--ivory-2))]" aria-labelledby="demo-title">
      <div className="wrap">
        <p className="eyebrow reveal">Démonstrations fictives · Univers de conception</p>
        <div className="mt-6 grid gap-6 md:grid-cols-12 md:items-end">
          <h2 id="demo-title" className={`h2 reveal max-w-[18ch] md:col-span-7 ${compactHeader ? '' : ''}`}>
            Trois disciplines, trois directions artistiques sur mesure
          </h2>
          <p className="reveal leading-relaxed text-[hsl(var(--slate))] md:col-span-5">
            Aucun modèle répété : chaque métier du bien-être appelle sa propre palette, sa typographie et son rythme. Explorez ces trois sites fictifs et testez la réservation simulée.
          </p>
        </div>

        {/* Sélecteur des 3 univers */}
        <div
          role="tablist"
          aria-label="Choisir un univers de démonstration"
          className="reveal mt-10 grid gap-3 md:grid-cols-3"
        >
          {DEMONSTRATORS.map((item) => {
            const active = item.id === selectedId;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => switchUniverse(item.id)}
                data-testid={`button-demo-universe-${item.id}`}
                className={`flex flex-col items-start rounded-xl border p-5 text-left transition-all duration-300 ${
                  active
                    ? 'border-[hsl(var(--ink))] bg-[hsl(var(--ink))] text-[hsl(var(--ivory))] shadow-[var(--shadow-card)]'
                    : 'border-[hsl(var(--hairline-light))] bg-[hsl(var(--card))] text-[hsl(var(--ink))] hover:border-[hsl(var(--ink)/.4)]'
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span className="text-base font-semibold">{item.discipline}</span>
                  <span className="inline-flex items-center gap-1.5" aria-hidden>
                    <span className="h-3 w-3 rounded-full border border-black/15" style={{ background: item.theme.canvasBg }} />
                    <span className="h-3 w-3 rounded-full border border-black/15" style={{ background: item.theme.accent }} />
                  </span>
                </div>
                <span className={`mt-1 text-sm ${active ? 'text-[hsl(var(--ink-muted-on-dark))]' : 'text-[hsl(var(--slate))]'}`}>
                  {item.brand} · {item.directionLabel}
                </span>
              </button>
            );
          })}
        </div>

        {/* Barre d'état fictif + switch ordinateur/téléphone */}
        <div className="mb-6 mt-8 flex flex-wrap items-center justify-between gap-4">
          <p
            className="mono rounded-full bg-[hsl(var(--lueur))] px-3.5 py-1.5 text-[hsl(var(--ink))]"
            data-testid="text-demo-fictive"
          >
            Démonstration fictive · aucune réservation réelle
          </p>
          <div
            role="group"
            aria-label="Format d'affichage"
            className="inline-flex rounded-full border border-[hsl(var(--ink)/.25)] bg-[hsl(var(--card)/.7)] p-1"
          >
            {(['desktop', 'mobile'] as const).map((d) => (
              <button
                key={d}
                type="button"
                aria-pressed={device === d}
                onClick={() => setDevice(d)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  device === d ? 'bg-[hsl(var(--ink))] text-[hsl(var(--ivory))]' : ''
                }`}
                data-testid={`button-device-${d}`}
              >
                {d === 'desktop' ? <Monitor size={15} aria-hidden /> : <Smartphone size={15} aria-hidden />}
                {d === 'desktop' ? 'Ordinateur' : 'Téléphone'}
              </button>
            ))}
          </div>
        </div>

        {/* Fenêtre du démonstrateur actif */}
        <div className="flex justify-center">
          <div
            style={{
              backgroundColor: theme.canvasBg,
              color: theme.ink,
              borderColor: theme.border,
            }}
            className={`overflow-hidden border shadow-[var(--shadow-editorial)] transition-[max-width] duration-500 ${
              mobile
                ? 'w-full max-w-[360px] rounded-[2rem] border-[6px] !border-[hsl(var(--ink))]'
                : 'w-full max-w-[1020px] rounded-xl'
            }`}
            data-testid="demo-frame"
          >
            {!mobile && (
              <div
                className="flex items-center justify-between gap-3 border-b px-4 py-2.5"
                style={{ backgroundColor: theme.barBg, borderColor: theme.border }}
              >
                <div className="flex min-w-0 items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full opacity-35" style={{ backgroundColor: theme.ink }} />
                  <span className="h-2.5 w-2.5 rounded-full opacity-35" style={{ backgroundColor: theme.ink }} />
                  <span className="h-2.5 w-2.5 rounded-full opacity-35" style={{ backgroundColor: theme.ink }} />
                  <span className="mono ml-3 truncate normal-case tracking-normal" style={{ color: theme.muted }}>
                    {universe.domain}
                  </span>
                </div>
                <span className="hidden shrink-0 text-xs font-medium sm:inline" style={{ color: theme.muted }}>
                  Univers fictif · {universe.discipline}
                </span>
              </div>
            )}

            <nav
              aria-label={`Navigation du site fictif ${universe.brand}`}
              className={`flex items-center justify-between gap-3 border-b px-5 ${
                mobile ? 'flex-col items-start py-3.5' : 'py-4 md:px-10'
              }`}
              style={{ borderColor: theme.border }}
            >
              <span className="text-lg font-semibold tracking-tight" style={{ fontFamily: theme.headingFont }}>
                {universe.brand}
              </span>
              <ul className={`flex ${mobile ? 'w-full flex-nowrap justify-between gap-1' : 'flex-wrap gap-1.5'}`}>
                {VIEWS.map((p) => (
                  <li key={p}>
                    <button
                      type="button"
                      aria-current={view === p ? 'page' : undefined}
                      onClick={() => go(p)}
                      style={
                        view === p
                          ? { backgroundColor: theme.accent, color: theme.accentText }
                          : { color: theme.ink }
                      }
                      className={`whitespace-nowrap rounded-full font-medium transition-opacity hover:opacity-85 ${
                        mobile ? 'px-2.5 py-1 text-xs' : 'px-3.5 py-1.5 text-sm'
                      }`}
                      data-testid={`button-demo-nav-${p}`}
                    >
                      {p}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>

            <div className={`min-h-[430px] px-5 py-8 ${mobile ? '' : 'md:px-12 md:py-12'}`} aria-live="polite">
              {view === 'Accueil' && (
                <div className={mobile ? '' : 'grid gap-10 md:grid-cols-[1.28fr_0.92fr] md:items-center'}>
                  <div>
                    <p className="text-sm font-medium" style={{ color: theme.accent }}>
                      {universe.tagline}
                    </p>
                    <h3
                      className={`mt-3 leading-[1.06] tracking-tight ${mobile ? 'text-3xl' : 'text-4xl md:text-[2.95rem]'}`}
                      style={{ fontFamily: theme.headingFont }}
                    >
                      {universe.headline}
                      <span style={{ color: theme.accent, fontStyle: theme.motif === 'swiss-grid' ? 'normal' : 'italic' }}>
                        {universe.headlineAccent}
                      </span>
                    </h3>
                    <p className="mt-4 max-w-md text-[0.98rem] leading-relaxed" style={{ color: theme.muted }}>
                      {universe.intro}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {universe.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border px-3 py-1 text-xs font-medium"
                          style={{ borderColor: theme.border, color: theme.muted }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="mt-7 flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={() => go('Réserver')}
                        style={{ backgroundColor: theme.accent, color: theme.accentText }}
                        className="rounded-full px-5 py-3 text-sm font-semibold transition-opacity hover:opacity-90"
                        data-testid="button-demo-hero-book"
                      >
                        {universe.cta}
                      </button>
                      <span className="text-xs" style={{ color: theme.muted }}>
                        {universe.badge}
                      </span>
                    </div>
                  </div>
                  <div className={mobile ? 'mx-auto mt-8 w-2/3' : ''}>
                    <UniverseVisual motif={theme.motif} accent={theme.accent} ink={theme.ink} compact={mobile} />
                  </div>
                </div>
              )}

              {view === 'Séances' && (
                <div>
                  <p className="text-sm font-medium" style={{ color: theme.accent }}>
                    {universe.practitioner}
                  </p>
                  <h3 className="mt-2 text-3xl leading-tight" style={{ fontFamily: theme.headingFont }}>
                    {universe.stepsTitle}
                  </h3>
                  <ol className={`mt-8 grid gap-6 ${mobile ? '' : 'md:grid-cols-3'}`}>
                    {universe.steps.map((step, i) => (
                      <li key={step.title} className="border-t pt-4" style={{ borderColor: theme.border }}>
                        <span className="text-sm font-semibold" style={{ color: theme.accent }}>
                          0{i + 1}
                        </span>
                        <p className="mt-2 text-lg font-semibold">{step.title}</p>
                        <p className="mt-2 text-sm leading-relaxed" style={{ color: theme.muted }}>
                          {step.detail}
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {view === 'Tarifs' && (
                <div className="max-w-xl">
                  <p className="text-sm font-medium" style={{ color: theme.accent }}>
                    Modalités claires · Exemple fictif
                  </p>
                  <h3 className="mt-2 text-3xl" style={{ fontFamily: theme.headingFont }}>
                    Tarifs & durée
                  </h3>
                  <div className="mt-6">
                    {universe.prices.map((row) => (
                      <div
                        key={row.title}
                        className="flex items-baseline justify-between gap-3 border-b py-5"
                        style={{ borderColor: theme.border }}
                      >
                        <span className="min-w-0 flex-1">
                          <strong className="block">{row.title}</strong>
                          <span className="text-sm" style={{ color: theme.muted }}>
                            {row.detail}
                          </span>
                        </span>
                        <b
                          className={`shrink-0 whitespace-nowrap text-right ${mobile ? 'text-lg' : 'text-xl'}`}
                          style={{ color: theme.accent }}
                        >
                          {row.price}
                        </b>
                      </div>
                    ))}
                  </div>
                  <p className="mt-4 text-xs" style={{ color: theme.muted }}>
                    Tarifs fictifs présentés uniquement à titre d'exemple de mise en page.
                  </p>
                </div>
              )}

              {view === 'Réserver' && (
                <div>
                  <h3 className="text-3xl" style={{ fontFamily: theme.headingFont }}>
                    Réserver · {universe.brand}
                  </h3>
                  {done ? (
                    <div
                      className="mt-6 rounded-xl border p-6"
                      style={{ backgroundColor: theme.surfaceBg, borderColor: theme.accent }}
                      role="status"
                      data-testid="status-demo-confirm"
                    >
                      <p className="flex items-center gap-2 text-lg font-semibold">
                        <Check size={18} aria-hidden /> Simulation terminée : {day} à {time}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed" style={{ color: theme.muted }}>
                        Rien n'a été réservé et aucune donnée n'a été envoyée. Sur votre vrai site, votre agenda (Cal.com ou votre outil actuel) prendrait le relais à cette étape.
                      </p>
                      <button
                        type="button"
                        onClick={reset}
                        className="mt-4 inline-flex items-center gap-2 text-sm font-semibold underline underline-offset-4"
                        data-testid="button-demo-reset"
                      >
                        <RotateCcw size={14} aria-hidden /> Recommencer la simulation
                      </button>
                    </div>
                  ) : (
                    <>
                      <p className="mt-2 text-sm" style={{ color: theme.muted }}>
                        {universe.bookingNote}
                      </p>
                      <fieldset className="mt-6">
                        <legend className="text-sm font-semibold">Jour</legend>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {DEMO_DAYS.map((d) => (
                            <button
                              key={d}
                              type="button"
                              aria-pressed={day === d}
                              onClick={() => {
                                setDay(d);
                                setTime(null);
                              }}
                              style={
                                day === d
                                  ? { backgroundColor: theme.accent, color: theme.accentText, borderColor: theme.accent }
                                  : { borderColor: theme.border, color: theme.ink }
                              }
                              className="min-w-14 rounded-md border px-3 py-2 text-sm font-medium transition-colors"
                              data-testid={`button-demo-day-${d}`}
                            >
                              {d}
                            </button>
                          ))}
                        </div>
                      </fieldset>
                      {day && (
                        <fieldset className="mt-5">
                          <legend className="text-sm font-semibold">Horaire</legend>
                          <div className="mt-2 flex flex-wrap gap-2">
                            {DEMO_TIMES[day].map((t) => (
                              <button
                                key={t}
                                type="button"
                                aria-pressed={time === t}
                                onClick={() => setTime(t)}
                                style={
                                  time === t
                                    ? { backgroundColor: theme.accent, color: theme.accentText, borderColor: theme.accent }
                                    : { borderColor: theme.border, color: theme.ink }
                                }
                                className="rounded-md border px-3 py-2 text-sm font-medium transition-colors"
                                data-testid={`button-demo-time-${t}`}
                              >
                                {t}
                              </button>
                            ))}
                          </div>
                        </fieldset>
                      )}
                      <button
                        type="button"
                        disabled={!day || !time}
                        onClick={() => setDone(true)}
                        style={{ backgroundColor: theme.accent, color: theme.accentText }}
                        className="mt-7 rounded-full px-5 py-3 text-sm font-semibold disabled:opacity-40"
                        data-testid="button-demo-confirm"
                      >
                        Simuler la confirmation
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>

            <div
              className="border-t px-5 py-3 text-xs md:px-10"
              style={{ borderColor: theme.border, color: theme.muted }}
            >
              {universe.disclaimer}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
