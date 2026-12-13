import './style.css';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp01 = (x) => Math.min(1, Math.max(0, x));
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const portraitMQ = matchMedia('(orientation: portrait)');

/* ---------- apparitions ---------- */
const io = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}, { rootMargin: '0px 0px -8% 0px' });
$$('.reveal').forEach((el) => io.observe(el));

/* ---------- salles 1 et 2 : le parcours ---------- */
const section = $('#cabinet');
const stage = $('.stage', section);
const cartels = $$('.cartel', stage);
const planLinks = $$('.rooms a', stage);
const planN = $('.plan-n', stage);
const clock = $('.clock', stage);
// [début, fin) de chaque cartel dans la progression du parcours
const STEPS = [[0, 0.24], [0.40, 0.52], [0.52, 0.64], [0.64, 0.76], [0.76, 0.88], [0.88, 1.01]];
let progress = 0, stepOn = 0, cabinet = null;

function readProgress() {
  const r = section.getBoundingClientRect();
  return clamp01(-r.top / Math.max(1, r.height - innerHeight));
}
function showStep(p) {
  const i = STEPS.findIndex(([a, b]) => p >= a && p < b);
  if (i !== stepOn) {
    cartels.forEach((c, j) => c.classList.toggle('is-on', j === i));
    stepOn = i;
  }
  const room = p < 0.32 ? 1 : 2;
  planLinks.forEach((a) => a.classList.toggle('on', +a.dataset.room === room));
  planN.textContent = `${room} / 6`;
  const m = 40 + Math.round(18 * clamp01(p / 0.3)) + Math.round(10 * clamp01((p - 0.4) / 0.6));
  clock.textContent = m >= 60 ? `17\u00a0h\u00a0${String(m - 60).padStart(2, '0')}` : `16\u00a0h\u00a0${m}`;
  stage.classList.toggle('salle2', p >= 0.32);
  stage.classList.toggle('moved', p > 0.01);
}
// un lien du premier cartel reçoit le focus alors qu'on est plus loin : on revient à l'entrée
cartels.forEach((c, j) => c.addEventListener('focusin', () => {
  if (j !== stepOn) scrollTo({ top: section.offsetTop + STEPS[j][0] * (section.offsetHeight - innerHeight), behavior: 'instant' });
}));

/* ---------- la journée : le soleil suit les étapes ---------- */
const journee = $('#methode');
const etapes = $$('.etape', journee);
const astre = $('.astre', journee), arcOn = $('.arc-on', journee);
function updateJournee() {
  const r = $('.etapes', journee).getBoundingClientRect();
  if (r.top > innerHeight * 1.5 || r.bottom < -innerHeight * 0.5) {
    // hors champ : l'état reste cohérent (tout éteint avant, tout allumé après)
    if (journee.dataset.etat === (r.top > 0 ? 'avant' : 'apres')) return;
    journee.dataset.etat = r.top > 0 ? 'avant' : 'apres';
  } else journee.dataset.etat = '';
  const line = innerHeight * 0.62;
  const t = clamp01((line - r.top) / r.height);
  etapes.forEach((e) => e.classList.toggle('lit', e.getBoundingClientRect().top < line));
  const u = 1 - t;
  astre.setAttribute('cx', (u * u * 20 + 2 * u * t * 210 + t * t * 400).toFixed(1));
  astre.setAttribute('cy', (u * u * 170 + 2 * u * t * -20 + t * t * 170).toFixed(1));
  arcOn.style.strokeDashoffset = (1 - t).toFixed(3);
}

/* ---------- défilement ---------- */
let ticking = false;
function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    ticking = false;
    progress = readProgress();
    showStep(progress);
    updateJournee();
    if (cabinet) cabinet.update(progress);
  });
}
addEventListener('scroll', onScroll, { passive: true });
addEventListener('resize', onScroll);
onScroll();

/* ---------- rubrique active dans l'en-tête ---------- */
const navLinks = $$('.nav a');
const roomOf = { cabinet: 1, registre: 2, demonstration: 3, offres: 3, methode: 4, galerie: 5, praticien: 5, questions: 6, 'rendez-vous': 6 };
const navIO = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (!e.isIntersecting) continue;
    const room = roomOf[e.target.id];
    navLinks.forEach((a) => { const on = +a.dataset.room === room || (room === 2 && +a.dataset.room === 1); a.classList.toggle('on', on); });
  }
}, { rootMargin: '-45% 0px -50% 0px' });
Object.keys(roomOf).forEach((id) => { const el = document.getElementById(id); if (el) navIO.observe(el); });

/* ---------- la 3D : chargée à la première interaction, jamais avant ---------- */
function webglOK() {
  try { return !!document.createElement('canvas').getContext('webgl2'); } catch { return false; }
}
function chooseTier() {
  const coarse = matchMedia('(pointer: coarse)').matches;
  if ((navigator.hardwareConcurrency || 4) <= 2 || (navigator.deviceMemory && navigator.deviceMemory < 3)) return 'low';
  return coarse || portraitMQ.matches ? 'mid' : 'high';
}
const allow3D = () => !reduceMotion.matches && !navigator.connection?.saveData && webglOK();

function loadSecondPoster() {
  $$('.poster-2 [data-srcset]').forEach((s) => { s.srcset = s.dataset.srcset; s.removeAttribute('data-srcset'); });
  $$('.poster-2 [data-src]').forEach((i) => { i.src = i.dataset.src; i.removeAttribute('data-src'); });
}

async function start3D() {
  if (!allow3D()) return;
  const canvas = $('.scene', stage);
  const tier = chooseTier();
  let mod;
  try { mod = await import('./scene.js'); } catch { return; }
  let cab;
  try { cab = await mod.createCabinet(canvas, { portrait: portraitMQ.matches, tier, base: './' }); } catch (err) { console.warn('3D indisponible', err); return; }

  let visible = true, need = true, raf = 0, lastFrame = 0, slow = 0, degraded = 0;
  const parallax = tier === 'high' && matchMedia('(pointer: fine)').matches;
  const size = () => { cab.resize(stage.clientWidth, stage.clientHeight); need = true; schedule(); };
  new ResizeObserver(size).observe(stage);
  cab.resize(stage.clientWidth, stage.clientHeight);
  cab.setProgress(progress);
  await cab.warm();

  function frame(now) {
    raf = 0;
    if (!visible) return;
    const moving = parallax && cab.step();
    if (need || moving) {
      // un appareil qui peine (plus de 50 ms par image en continu) passe à un rendu plus léger
      if (lastFrame && now - lastFrame < 200) {
        slow = now - lastFrame > 50 ? slow + 1 : Math.max(0, slow - 1);
        if (slow > 10 && degraded < 2) { cab.degrade(); degraded++; slow = 0; }
      }
      lastFrame = now;
      cab.render(); need = false;
    }
    if (moving) schedule();
  }
  function schedule() { if (!raf) raf = requestAnimationFrame(frame); }

  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) { need = true; schedule(); } }).observe(section);
  if (parallax) {
    addEventListener('pointermove', (e) => {
      cab.setPointer((e.clientX / innerWidth - 0.5) * 2, -(e.clientY / innerHeight - 0.5) * 2);
      schedule();
    }, { passive: true });
  }
  cabinet = { update(p) { cab.setProgress(p); need = true; schedule(); } };
  cab.render();
  requestAnimationFrame(() => stage.classList.add('live'));
  // un changement d'orientation change de décor : on recharge la scène
  portraitMQ.addEventListener('change', () => { cabinet = null; stage.classList.remove('live'); cab.dispose(); started = false; kick(); }, { once: true });
}

let started = false;
function kick() {
  if (started) return;
  started = true;
  loadSecondPoster();
  start3D();
}
const FIRST = ['pointermove', 'pointerdown', 'wheel', 'touchstart', 'keydown', 'scroll'];
const onFirst = () => { FIRST.forEach((t) => removeEventListener(t, onFirst)); kick(); };
FIRST.forEach((t) => addEventListener(t, onFirst, { passive: true, once: true }));
reduceMotion.addEventListener?.('change', () => { if (reduceMotion.matches) { stage.classList.remove('live'); cabinet = null; } });

/* ---------- démonstration : un site fictif qu'on peut parcourir ---------- */
const ecran = $('.ecran');
$$('.seg button').forEach((b) => b.addEventListener('click', () => {
  ecran.dataset.format = b.dataset.format;
  $$('.seg button').forEach((x) => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
}));
// sur un téléphone, l'aperçu s'ouvre au format téléphone
if (matchMedia('(max-width: 699px)').matches) $('.seg button[data-format="telephone"]').click();
const tabs = $$('.f-tabs button', ecran);
function goTab(name) {
  tabs.forEach((t) => t.setAttribute('aria-pressed', t.dataset.tab === name));
  $$('.f-panel', ecran).forEach((p) => { p.hidden = p.dataset.panel !== name; });
}
tabs.forEach((t) => t.addEventListener('click', () => goTab(t.dataset.tab)));
$$('[data-goto]', ecran).forEach((b) => b.addEventListener('click', () => goTab(b.dataset.goto)));
const CRENEAUX = { 'Lun.': ['9 h 30', '14 h', '17 h 30'], 'Mar.': ['10 h', '11 h 30', '18 h 30'], 'Mer.': ['9 h 30', '14 h', '16 h 30', '18 h 30'], 'Jeu.': ['13 h', '19 h'], 'Ven.': ['9 h', '11 h', '15 h 30'] };
for (const j in CRENEAUX) CRENEAUX[j] = CRENEAUX[j].map((h) => h.replaceAll(' ', '\u00a0'));
const resa = { jour: null, heure: null };
const jours = $('[data-jours]', ecran), heures = $('[data-heures]', ecran), heuresBox = $('[data-heures-box]', ecran);
const confirmer = $('[data-confirmer]', ecran), ok = $('.f-ok', ecran), form = $('.f-resa', ecran);
const choix = (box, items, current, pick) => {
  box.replaceChildren(...items.map((v) => {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = v; b.setAttribute('aria-pressed', v === current);
    b.addEventListener('click', () => pick(v));
    return b;
  }));
};
function drawResa() {
  choix(jours, Object.keys(CRENEAUX), resa.jour, (v) => { resa.jour = v; resa.heure = null; drawResa(); });
  heuresBox.hidden = !resa.jour;
  if (resa.jour) choix(heures, CRENEAUX[resa.jour], resa.heure, (v) => { resa.heure = v; drawResa(); });
  confirmer.disabled = !(resa.jour && resa.heure);
}
confirmer.addEventListener('click', () => {
  $('.f-ok-t', ok).textContent = `Simulation terminée\u00a0: ${resa.jour} à ${resa.heure}`;
  form.hidden = true; ok.hidden = false;
});
$('[data-reset]', ecran).addEventListener('click', () => {
  resa.jour = resa.heure = null; drawResa(); ok.hidden = true; form.hidden = false;
});
drawResa();

/* ---------- copier l'adresse email ---------- */
$$('.copier').forEach((b) => b.addEventListener('click', async () => {
  const out = b.nextElementSibling;
  try { await navigator.clipboard.writeText(b.dataset.copy); out.textContent = 'Adresse copiée.'; }
  catch { out.textContent = b.dataset.copy; }
  setTimeout(() => { out.textContent = ''; }, 3500);
}));

/* ---------- agenda Cal.com, chargé à la demande ---------- */
$('#afficher-cal')?.addEventListener('click', (ev) => {
  const btn = ev.currentTarget, box = $('#cal-inline');
  box.hidden = false; btn.hidden = true;
  (function (C, A, L) {
    const p = (a, ar) => a.q.push(ar); const d = C.document;
    C.Cal = C.Cal || function () {
      const cal = C.Cal; const ar = arguments;
      if (!cal.loaded) { cal.ns = {}; cal.q = cal.q || []; d.head.appendChild(d.createElement('script')).src = A; cal.loaded = true; }
      if (ar[0] === L) {
        const api = function () { p(api, arguments); }; const ns = ar[1]; api.q = api.q || [];
        if (typeof ns === 'string') { cal.ns[ns] = cal.ns[ns] || api; p(cal.ns[ns], ar); p(cal, ['initNamespace', ns]); } else p(cal, ar);
        return;
      }
      p(cal, ar);
    };
  })(window, 'https://app.cal.com/embed/embed.js', 'init');
  const ns = 'appeldecouvertecab';
  window.Cal('init', ns, { origin: 'https://app.cal.com' });
  window.Cal.ns[ns]('inline', { elementOrSelector: '#cal-inline', config: { layout: 'month_view' }, calLink: 'corentinlehay/appeldecouvertecab' });
  window.Cal.ns[ns]('ui', { hideEventTypeDetails: false, layout: 'month_view' });
  box.focus?.();
});

/* ---------- plan du cabinet en plein écran ---------- */
const dlg = $('#plan');
$('.plan-btn').addEventListener('click', () => dlg.showModal());
dlg.addEventListener('click', (e) => {
  if (e.target === dlg || e.target.closest('[data-close]') || e.target.closest('a')) dlg.close();
});
