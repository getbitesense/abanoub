/* Real 3D sparkle for the hero — the four-point star from the AB logo.
   Loads three.js only when the canvas is about to be seen, stops drawing when
   it leaves the screen, and does nothing at all under prefers-reduced-motion. */

const THREE_URL = 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js';

const host = document.getElementById('hero3d');
const canvas = document.getElementById('spark3d');
const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');

let THREE = null;
let renderer = null;
let scene = null;
let camera = null;
let group = null;
let raf = 0;
let running = false;
let booting = false;
let clock = 0;
let last = 0;

function sparkleGeometry(THREE) {
  const shape = new THREE.Shape();
  const points = 4;
  const outer = 1;
  const inner = 0.17;
  const step = (Math.PI * 2) / points;

  const tip = (i) => {
    const a = i * step - Math.PI / 2;
    return [Math.cos(a) * outer, Math.sin(a) * outer];
  };
  const ctrl = (i) => {
    const a = i * step + step / 2 - Math.PI / 2;
    return [Math.cos(a) * inner, Math.sin(a) * inner];
  };

  const first = tip(0);
  shape.moveTo(first[0], first[1]);
  for (let i = 0; i < points; i++) {
    const c = ctrl(i);
    const next = tip(i + 1);
    shape.quadraticCurveTo(c[0], c[1], next[0], next[1]);
  }
  shape.closePath();

  return new THREE.ExtrudeGeometry(shape, {
    depth: 0.34,
    bevelEnabled: true,
    bevelThickness: 0.05,
    bevelSize: 0.05,
    bevelSegments: 3,
    curveSegments: 22
  });
}

async function build() {
  booting = true;
  const mod = await import(THREE_URL);
  THREE = mod;

  renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'low-power'
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
  camera.position.set(0, 0, 4.4);

  group = new THREE.Group();
  const geometry = sparkleGeometry(THREE);

  const solid = new THREE.Mesh(
    geometry,
    new THREE.MeshStandardMaterial({ color: 0xc80000, metalness: 0.5, roughness: 0.34 })
  );
  solid.position.z = -0.17;
  group.add(solid);

  const edges = new THREE.LineSegments(
    new THREE.EdgesGeometry(geometry, 24),
    new THREE.LineBasicMaterial({ color: 0xff4a4a, transparent: true, opacity: 0.28 })
  );
  edges.position.z = -0.17;
  group.add(edges);

  const halo = new THREE.Mesh(
    new THREE.RingGeometry(1.16, 1.2, 96),
    new THREE.MeshBasicMaterial({ color: 0xc80000, transparent: true, opacity: 0.22, side: THREE.DoubleSide })
  );
  group.add(halo);

  group.rotation.x = -0.22;
  scene.add(group);

  scene.add(new THREE.AmbientLight(0xffffff, 0.42));

  const key = new THREE.DirectionalLight(0xffffff, 2.6);
  key.position.set(3, 4.5, 5);
  scene.add(key);

  const rim = new THREE.PointLight(0xff2d2d, 14, 12);
  rim.position.set(-3.2, -2.4, 2.6);
  scene.add(rim);

  const fill = new THREE.PointLight(0xffffff, 6, 12);
  fill.position.set(0, 0, 3.4);
  scene.add(fill);

  resize();
  if ('ResizeObserver' in window) {
    new ResizeObserver(resize).observe(host);
  } else {
    window.addEventListener('resize', resize);
  }

  booting = false;
}

function resize() {
  if (!renderer || !host) return;
  const w = host.clientWidth || 1;
  const h = host.clientHeight || 1;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  if (!running) draw(0); // paint one frame so the fade-in has content
}

function draw(dt) {
  if (!renderer) return;
  clock += dt;
  group.rotation.y += dt * 0.5;
  group.rotation.z = Math.sin(clock * 0.5) * 0.16;
  group.rotation.x = -0.22 + Math.sin(clock * 0.35) * 0.1;
  group.scale.setScalar(1 + Math.sin(clock * 0.9) * 0.02);
  renderer.render(scene, camera);
}

function loop(now) {
  if (!running) return;
  const dt = last ? Math.min((now - last) / 1000, 0.05) : 0.016;
  last = now;
  draw(dt);
  raf = requestAnimationFrame(loop);
}

function start() {
  if (running || !renderer) return;
  running = true;
  last = 0;
  host.classList.add('is-ready');
  raf = requestAnimationFrame(loop);
}

function stop() {
  running = false;
  if (raf) cancelAnimationFrame(raf);
  raf = 0;
}

async function wake() {
  if (reduced && reduced.matches) return;
  try {
    if (!renderer && !booting) await build();
    start();
  } catch (err) {
    stop();
  }
}

if (host && canvas && !(reduced && reduced.matches)) {
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        const seen = entries.some((e) => e.isIntersecting);
        if (seen) wake();
        else stop();
      },
      { rootMargin: '240px' }
    );
    io.observe(host);
  } else {
    wake();
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
    else if (host.getBoundingClientRect().top < window.innerHeight) start();
  });
}
