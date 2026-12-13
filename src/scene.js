// Le cabinet de lumière : deux salles en plâtre de chaux, éclairées par le soleil de fin d'après-midi.
// Les textures (plâtre, gravures, cartes de normales) sont précalculées dans public/tex :
// aucune boucle sur les pixels au chargement, seulement des images à envoyer au GPU.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

const WALL_W = 13, WALL_H = 6.8, WALL_X0 = -4.0;
const R2X0 = WALL_X0 + WALL_W - 0.25, R2X1 = 20.0, RW = R2X1 - R2X0;
const SL0 = 0.75, SL1 = 2.3;                       // fente zénithale de la salle 2 (z)
const NW = 1.35, NY0 = 0.75, NY1 = 2.9, GAP = (RW - 4 * NW) / 5;
export const NICHES = [0, 1, 2, 3].map((i) => GAP + NW / 2 + i * (NW + GAP)); // centres, repère de la salle 2

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp01 = (x) => Math.min(1, Math.max(0, x));
const seg = (p, a, b) => clamp01((p - a) / (b - a));
const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

// Parcours de caméra : clés [progression, position, cible]. Paysage et portrait ont chacun le leur.
const nx = (i) => R2X0 + NICHES[i];
const PATHS = {
  landscape: {
    fov: 40, aspect: 1.6, alignY: 0.5,
    keys: [
      [0.00, V(2.3, 1.45, 10.2), V(0.45, 2.2, 0)],
      [0.24, V(3.0, 1.5, 9.6), V(1.1, 2.3, 0)],
      [0.40, V(14.2, 1.6, 9.6), V(14.2, 2.95, 0)],
      [0.47, V(14.2, 1.58, 9.0), V(14.2, 3.0, 0)],
      // chaque niche se place entre le cartel (à gauche) et le plan (à droite)
      [0.58, V(nx(0) - 0.8, 1.55, 7.6), V(nx(0) - 0.8, 2.1, 0)],
      [0.70, V(nx(1) - 0.8, 1.55, 7.6), V(nx(1) - 0.8, 2.1, 0)],
      [0.82, V(nx(2) - 0.8, 1.55, 7.6), V(nx(2) - 0.8, 2.1, 0)],
      [0.94, V(nx(3) - 0.8, 1.55, 7.6), V(nx(3) - 0.8, 2.1, 0)],
      [1.00, V(nx(3) - 0.8, 1.55, 7.6), V(nx(3) - 0.8, 2.1, 0)],
    ],
  },
  portrait: {
    fov: 52, aspect: 0.4625, alignY: 0.3,
    keys: [
      [0.00, V(1.75, 1.5, 7.6), V(1.55, 2.75, 0)],
      [0.24, V(1.95, 1.5, 7.0), V(1.65, 2.7, 0)],
      [0.40, V(14.35, 1.6, 12.4), V(14.35, 2.75, 0)],
      [0.47, V(14.35, 1.6, 11.8), V(14.35, 2.7, 0)],
      [0.58, V(nx(0), 1.5, 5.8), V(nx(0), 1.2, 0)],
      [0.70, V(nx(1), 1.5, 5.8), V(nx(1), 1.2, 0)],
      [0.82, V(nx(2), 1.5, 5.8), V(nx(2), 1.2, 0)],
      [0.94, V(nx(3), 1.5, 5.8), V(nx(3), 1.2, 0)],
      [1.00, V(nx(3), 1.5, 5.8), V(nx(3), 1.2, 0)],
    ],
  },
};
// Le volet posé sur le toit s'ouvre niche après niche : ses bords, dans le repère de la salle 2.
// Le soleil descend vers +x de 0,12 m par mètre : on recule le bord d'autant.
const SHUTTER = [-1.5, ...NICHES.slice(0, 3).map((c) => c + (NW + GAP) / 2 - 0.62), RW + 1.5];
const SHUTTER_P = [0.58, 0.70, 0.82, 0.94];             // fin de chaque ouverture

const TIERS = {
  high: { dpr: 1.75, ao: true, sun: 4096, sun2: 2048 },
  mid: { dpr: 1.5, ao: false, sun: 2048, sun2: 1024 },
  low: { dpr: 1.0, ao: false, sun: 2048, sun2: 1024 },  // l'ombre du soleil ne se recalcule que s'il bouge : 2048 reste abordable
};

export async function createCabinet(canvas, { portrait = false, tier = 'mid', base = './', dpr = 0 } = {}) {
  const T = TIERS[tier] || TIERS.mid;
  const path = PATHS[portrait ? 'portrait' : 'landscape'];
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: !!window.__poster });
  renderer.setPixelRatio(dpr || Math.min(devicePixelRatio || 1, T.dpr));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.AgXToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());

  // ---------- textures ----------
  const loader = new THREE.TextureLoader();
  const tex = async (name, { repeat = 1, srgb = true } = {}) => {
    const t = await loader.loadAsync(`${base}tex/${name}.webp`);
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat, repeat); t.anisotropy = aniso;
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    return t;
  };
  const w1 = portrait ? 'wall1m' : 'wall1';
  const [plasterMap, bumpMap, floorMap, terraMap, travMap, sageMap, w1c, w1n, w2c, w2n] = await Promise.all([
    tex('plaster'), tex('bump', { repeat: 3, srgb: false }), tex('floor', { repeat: 6 }), tex('terra', { repeat: 2 }),
    tex('trav'), tex('sage'), tex(`${w1}-color`), tex(`${w1}-normal`, { srgb: false }), tex('wall2-color'), tex('wall2-normal', { srgb: false }),
  ]);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#251f1b');

  const plaster = new THREE.MeshStandardMaterial({ map: plasterMap, bumpMap, bumpScale: 0.35, roughness: 0.96 });
  const trav = new THREE.MeshStandardMaterial({ map: travMap, roughness: 0.85 });
  const terra = new THREE.MeshStandardMaterial({ map: terraMap, roughness: 0.92, side: THREE.DoubleSide });
  const sage = new THREE.MeshStandardMaterial({ map: sageMap, roughness: 0.8 });
  const add = (mesh, cast = true, receive = true) => { mesh.castShadow = cast; mesh.receiveShadow = receive; scene.add(mesh); return mesh; };

  // ---------- salle 1 : le mur gravé ----------
  const back = new THREE.Mesh(new THREE.PlaneGeometry(WALL_W, WALL_H),
    new THREE.MeshStandardMaterial({ map: w1c, normalMap: w1n, normalScale: new THREE.Vector2(1.6, 1.6), roughness: 0.95 }));
  back.position.set(WALL_X0 + WALL_W / 2 - 0.25, WALL_H / 2, 0);
  add(back, false, true);
  const backBox = new THREE.Mesh(new THREE.BoxGeometry(28, WALL_H + 1, 0.4), plaster);
  backBox.position.set(WALL_X0 - 1 + 14, WALL_H / 2, -0.21); add(backBox);

  // mur de gauche percé de deux arches
  const s = new THREE.Shape();
  s.moveTo(-0.6, 0); s.lineTo(45, 0); s.lineTo(45, WALL_H + 0.2); s.lineTo(-0.6, WALL_H + 0.2); s.lineTo(-0.6, 0);
  const aw = 1.55, ay0 = 2.1, ay1 = 4.55;
  for (const z of [2.3, 5.0]) {
    const h = new THREE.Path();
    h.moveTo(z - aw / 2, ay0); h.lineTo(z - aw / 2, ay1); h.absarc(z, ay1, aw / 2, Math.PI, 0, true);
    h.lineTo(z + aw / 2, ay0); h.lineTo(z - aw / 2, ay0); s.holes.push(h);
  }
  const lw = new THREE.ExtrudeGeometry(s, { depth: 0.55, bevelEnabled: false, curveSegments: 48 });
  lw.rotateY(-Math.PI / 2);
  const leftMat = plaster.clone(); leftMat.shadowSide = THREE.FrontSide; // évite la fuite de lumière dans l'angle
  const leftWall = add(new THREE.Mesh(lw, leftMat)); leftWall.position.x = WALL_X0;
  const outside = new THREE.Mesh(new THREE.PlaneGeometry(40, 20), new THREE.MeshBasicMaterial({ color: new THREE.Color('#fff1de').multiplyScalar(5) }));
  outside.position.set(WALL_X0 - 6, 6, 4); outside.rotation.y = Math.PI / 2; scene.add(outside);

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.MeshStandardMaterial({ map: floorMap, roughness: 0.9 }));
  floor.rotation.x = -Math.PI / 2; floor.position.set(8, 0, 10); add(floor, false, true);
  const ceil = (x0, x1, z0, z1) => { const m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, 0.3, z1 - z0), plaster); m.position.set((x0 + x1) / 2, WALL_H + 0.15, (z0 + z1) / 2); add(m, true, false); };
  ceil(-30, R2X0, -15, 45); ceil(R2X0, 24, SL1, 45); ceil(R2X0, 24, -15, SL0);
  // le ciel vu à travers la fente zénithale
  const sky = new THREE.Mesh(new THREE.PlaneGeometry(RW + 4, 40), new THREE.MeshBasicMaterial({ color: new THREE.Color('#fff4e4').multiplyScalar(3) }));
  sky.rotation.x = Math.PI / 2; sky.position.set(R2X0 + RW / 2, WALL_H + 4, -15); scene.add(sky);
  const parapet = new THREE.Mesh(new THREE.BoxGeometry(0.3, 3.4, 30), plaster); parapet.position.set(R2X0, WALL_H + 2, 0); add(parapet, true, false);
  const right = new THREE.Mesh(new THREE.BoxGeometry(0.4, WALL_H, 14), plaster); right.position.set(20.2, WALL_H / 2, 5); add(right);

  const curve = new THREE.Mesh(new THREE.CylinderGeometry(2.3, 2.3, WALL_H, 96, 1, true, Math.PI * 0.95, Math.PI * 0.62), terra);
  curve.position.set(7.25, WALL_H / 2, 2.3); add(curve, false, true); // ne porte pas d'ombre : évite l'acné d'ombre sur sa face concave
  const bench = new THREE.Mesh(new RoundedBoxGeometry(3.4, 0.46, 0.9, 4, 0.05), trav); bench.position.set(2.4, 0.23, 0.75); add(bench);
  const step = new THREE.Mesh(new RoundedBoxGeometry(5.5, 0.16, 2.2, 3, 0.03), trav); step.position.set(-1.0, 0.08, 1.4); add(step);
  const vase = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.3, 0.95, 64), sage); vase.position.set(3.55, 0.935, 0.8); add(vase, true, false);

  // ---------- salle 2 : la salle d'attente, quatre niches ----------
  const ns = new THREE.Shape(); ns.moveTo(0, 0); ns.lineTo(RW, 0); ns.lineTo(RW, WALL_H); ns.lineTo(0, WALL_H); ns.lineTo(0, 0);
  for (const cx of NICHES) {
    const h = new THREE.Path();
    h.moveTo(cx - NW / 2, NY0); h.lineTo(cx - NW / 2, NY1); h.absarc(cx, NY1, NW / 2, Math.PI, 0, true);
    h.lineTo(cx + NW / 2, NY0); h.lineTo(cx - NW / 2, NY0); ns.holes.push(h);
  }
  for (const t of [w2c, w2n]) t.repeat.set(1 / RW, 1 / WALL_H);
  const capMat = new THREE.MeshStandardMaterial({ map: w2c, normalMap: w2n, normalScale: new THREE.Vector2(1.6, 1.6), roughness: 0.95 });
  const nwall = new THREE.Mesh(new THREE.ExtrudeGeometry(ns, { depth: 0.55, bevelEnabled: false, curveSegments: 40 }), [capMat, plaster.clone()]);
  nwall.position.set(R2X0, 0, 0); add(nwall);
  const objs = [
    [new THREE.CylinderGeometry(0.16, 0.22, 0.7, 48), sage, 0.35],
    [new THREE.SphereGeometry(0.3, 48, 32), trav, 0.3],
    [new RoundedBoxGeometry(0.62, 0.16, 0.42, 3, 0.02), terra, 0.08],
    [new THREE.ConeGeometry(0.26, 0.62, 48), trav, 0.31],
  ];
  objs.forEach(([g, m, y], i) => { const o = new THREE.Mesh(g, m); o.position.set(nx(i), NY0 + y, 0.28); add(o); });
  const book = new THREE.Mesh(new RoundedBoxGeometry(0.5, 0.14, 0.36, 3, 0.02), trav); book.position.set(nx(2), NY0 + 0.23, 0.28); book.rotation.y = 0.2; add(book, true, false);
  // volet sur le toit, au-dessus de la partie extérieure de la fente : la lumière des niches passe par là
  // vu d'en bas à travers la fente, il se lit comme un verre dépoli : matière non éclairée, claire
  const shutter = new THREE.Mesh(new THREE.BoxGeometry(1, 0.06, 1.3), new THREE.MeshBasicMaterial({ color: '#e9dcc8' }));
  shutter.position.set(0, WALL_H + 0.34, 2.27); shutter.castShadow = true; scene.add(shutter);
  const setShutter = (open) => { const x0 = R2X0 + open, x1 = R2X1 + 2; shutter.scale.x = Math.max(0.001, x1 - x0); shutter.position.x = (x0 + x1) / 2; };

  // ---------- lumière ----------
  const sun = new THREE.DirectionalLight('#ffcf9c', 8.5);
  sun.target.position.set(1.0, 2.2, 1.5); scene.add(sun.target);
  sun.castShadow = true; sun.shadow.mapSize.set(T.sun, T.sun);
  Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, near: 1, far: 60 });
  sun.shadow.radius = 5; sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.02;
  scene.add(sun);
  const sun2 = new THREE.DirectionalLight('#ffe6c8', 6.5);
  sun2.target.position.set(R2X0 + RW / 2, 3, 0.6); scene.add(sun2.target);
  sun2.position.copy(sun2.target.position).addScaledVector(V(0.12, -1, -0.34).normalize(), -16);
  sun2.castShadow = true; sun2.shadow.mapSize.set(T.sun2, T.sun2);
  Object.assign(sun2.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 1, far: 40 });
  sun2.shadow.radius = 3; sun2.shadow.bias = -0.0006; sun2.shadow.normalBias = 0.02;
  scene.add(sun2);
  scene.add(new THREE.HemisphereLight('#dfe4e8', '#9a8270', 0.6));
  const bounce = new THREE.PointLight('#ffc89a', 4.5, 14, 1.5); bounce.position.set(1.0, 2.6, 2.6); scene.add(bounce);
  // lumière renvoyée par le sol de la salle 2 : elle grandit à mesure que le volet s'ouvre
  const bounce2 = new THREE.PointLight('#ffd2a8', 2.0, 16, 1.4); bounce2.position.set(R2X0 + RW / 2, 1.2, 4.5); scene.add(bounce2);
  // les ombres ne se recalculent que si le soleil ou le volet bougent
  sun.shadow.autoUpdate = false; sun2.shadow.autoUpdate = false;

  // ---------- caméra : même recadrage que l'affiche (object-fit: cover, object-position 50 % alignY) ----------
  const camera = new THREE.PerspectiveCamera(path.fov, path.aspect, 0.1, 100);
  let W = 1, H = 1;
  const fit = () => {
    const a0 = path.aspect;
    camera.aspect = a0;
    if (W / H > a0) { const fullH = W / a0; camera.setViewOffset(W, fullH, 0, path.alignY * (fullH - H), W, H); }
    else { const fullW = H * a0; camera.setViewOffset(fullW, H, (fullW - W) / 2, 0, W, H); }
    camera.updateProjectionMatrix();
  };

  // ---------- rendu ----------
  let composer = null;
  const buildComposer = () => {
    if (!T.ao) { composer = null; return; }
    const rt = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 });
    composer = new EffectComposer(renderer, rt);
    composer.addPass(new RenderPass(scene, camera));
    const ao = new GTAOPass(scene, camera, 1, 1);
    ao.updateGtaoMaterial({ radius: 0.9, distanceExponent: 1.4, thickness: 1.2, scale: 1.0, samples: 16 });
    ao.blendIntensity = 0.9;
    composer.addPass(ao);
    composer.addPass(new OutputPass());
  };
  buildComposer();

  const pos = new THREE.Vector3(), look = new THREE.Vector3();
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  let progress = 0, shutterP = null, lastSweep = -1, lastOpen = -1;

  function pose(p) {
    const k = path.keys;
    let i = 0; while (i < k.length - 2 && p > k[i + 1][0]) i++;
    const f = ease(seg(p, k[i][0], k[i + 1][0]));
    pos.lerpVectors(k[i][1], k[i + 1][1], f); look.lerpVectors(k[i][2], k[i + 1][2], f);
    pos.x += pointer.x * 0.16; pos.y += pointer.y * 0.07;
    camera.position.copy(pos); camera.lookAt(look); camera.updateMatrixWorld();
    // soleil de la salle 1 : il tourne pendant qu'on avance (16 h 40 → 16 h 58)
    const sweep = Math.round(ease(seg(p, 0, 0.3)) * 200) / 200;
    if (sweep !== lastSweep) {
      lastSweep = sweep;
      sun.position.copy(sun.target.position).addScaledVector(V(10, -1, -7.6 + 2.8 * sweep).normalize(), -22);
      sun.shadow.needsUpdate = true;
    }
    // volet : fermé à l'arrivée dans la salle 2, puis une niche après l'autre
    let open = SHUTTER[0];
    const ps = shutterP ?? p;
    for (let j = 0; j < SHUTTER.length - 1; j++) {
      const t = ease(seg(ps, SHUTTER_P[j] - 0.06, SHUTTER_P[j]));
      if (t > 0) open = SHUTTER[j] + (SHUTTER[j + 1] - SHUTTER[j]) * t;
    }
    open = Math.round(open * 100) / 100;
    if (open !== lastOpen) {
      lastOpen = open; setShutter(open); sun2.shadow.needsUpdate = true;
      bounce2.intensity = 2.0 + 3.0 * clamp01((open - SHUTTER[0]) / (SHUTTER[4] - SHUTTER[0]));
    }
  }

  function render() {
    pose(progress);
    if (composer) composer.render(); else renderer.render(scene, camera);
  }
  function resize(w, h) {
    W = Math.max(1, w); H = Math.max(1, h);
    renderer.setSize(W, H, false);
    if (composer) composer.setSize(W, H);
    fit();
  }
  // pendant le chargement des matériaux, compile tout d'un coup pour éviter un à-coup au premier défilement
  async function warm() { pose(progress); await renderer.compileAsync(scene, camera); }

  return {
    renderer, camera,
    resize, render, warm,
    setProgress(p, sp = null) { progress = clamp01(p); shutterP = sp; },
    setPointer(x, y) { pointer.tx = x; pointer.ty = y; },
    // amortit la parallaxe ; renvoie vrai tant qu'elle bouge encore
    step() {
      const dx = pointer.tx - pointer.x, dy = pointer.ty - pointer.y;
      if (Math.abs(dx) < 0.001 && Math.abs(dy) < 0.001) { pointer.x = pointer.tx; pointer.y = pointer.ty; return false; }
      pointer.x += dx * 0.08; pointer.y += dy * 0.08; return true;
    },
    // repli quand l'appareil peine : pas d'occlusion ambiante, définition réduite
    degrade() {
      if (composer) { composer.dispose?.(); composer = null; renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.25)); }
      else renderer.setPixelRatio(Math.max(0.75, renderer.getPixelRatio() * 0.8));
      renderer.setSize(W, H, false);
    },
    dispose() { renderer.dispose(); },
  };
}
