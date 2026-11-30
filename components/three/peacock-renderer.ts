import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/**
 * One offscreen WebGL renderer draws every peacock-feather glyph on the page
 * into its own small 2D canvas, so any number of glyphs share one GL context.
 * Each feather sways like it is floating, tilts toward the pointer wherever it
 * is, twirls once on hover and twice when poked, then settles. Off-screen
 * glyphs are skipped.
 */

/** Canvas size in px; the feather is taller than it is wide. */
export const GLYPH_W = 240;
export const GLYPH_H = 320;
const TAU = Math.PI * 2;

type Glyph = {
  ctx: CanvasRenderingContext2D;
  el: HTMLElement;
  t: number;
  spin: number;
  boost: number;
  visible: boolean;
  still: boolean;
};

type Engine = {
  add(canvas: HTMLCanvasElement, el: HTMLElement, still: boolean): () => void;
  poke(el: HTMLElement, amount: number): void;
};

let engine: Engine | null | undefined;

const col = (hex: string) => new THREE.Color(hex);

function buildFeather() {
  const g = new THREE.Group();
  const mat = (color: string, roughness = 0.36, clearcoat = 0.6) =>
    new THREE.MeshPhysicalMaterial({ color: col(color), roughness, clearcoat, clearcoatRoughness: 0.25 });

  // Vane: a teardrop lathe (round top, tapering into the quill), flattened.
  const radiusAt = (y: number) => {
    const u = Math.min(1, Math.max(0, (y + 1.25) / 2.3));
    return 0.74 * Math.pow(Math.sin(Math.PI * u), 0.55) * (0.3 + 0.7 * Math.pow(u, 0.6));
  };
  const pts: THREE.Vector2[] = [];
  const N = 40;
  for (let i = 0; i <= N; i++) {
    const y = -1.25 + (i / N) * 2.3;
    pts.push(new THREE.Vector2(Math.max(radiusAt(y), 0.001), y));
  }
  const vane = new THREE.Mesh(new THREE.LatheGeometry(pts, 64), mat("#2f7d5b", 0.5, 0.35));
  vane.scale.z = 0.22;
  g.add(vane);

  // Barbs: thin strands from the shaft that poke past the vane edge, so the
  // silhouette reads as a frayed feather rather than a smooth drop.
  const barbGeo = new THREE.SphereGeometry(1, 12, 8);
  const barbMats = [mat("#3f8f5f", 0.55, 0.2), mat("#7a9a3a", 0.55, 0.2)];
  const barb = (x: number, y: number, angle: number, length: number, i: number) => {
    const b = new THREE.Mesh(barbGeo, barbMats[i % 2]);
    b.scale.set(0.024, length / 2, 0.02);
    b.position.set(x - Math.sin(angle) * (length / 2), y + Math.cos(angle) * (length / 2), 0);
    b.rotation.z = angle;
    g.add(b);
  };
  const SIDE = 13;
  const LEAN = 0.78;
  for (let k = 0; k < SIDE; k++) {
    const y = -1.02 + k * 0.13;
    const len = (radiusAt(y) + 0.19) / Math.sin(LEAN);
    barb(0, y, -LEAN, len, k);
    barb(0, y, LEAN, len, k + 1);
  }
  for (let k = 0; k <= 6; k++) {
    const angle = -0.95 + (k / 6) * 1.9;
    barb(0, 0.66, angle, 0.5, k);
  }

  // The eye, stacked puffy layers: gold, turquoise, copper, deep blue.
  const sphere = new THREE.SphereGeometry(1, 48, 32);
  const layers: [string, number, number, number, number, number][] = [
    // color, sx, sy, sz, y, roughness
    ["#d9a441", 0.62, 0.74, 0.22, 0.22, 0.34],
    ["#1fb0aa", 0.49, 0.59, 0.27, 0.2, 0.34],
    ["#9a5f2c", 0.37, 0.45, 0.32, 0.17, 0.4],
    ["#173a8a", 0.26, 0.32, 0.37, 0.14, 0.2],
  ];
  layers.forEach(([c, sx, sy, sz, y, r], i) => {
    const m = new THREE.Mesh(sphere, mat(c, r, i === 3 ? 0.9 : 0.6));
    m.scale.set(sx, sy, sz);
    m.position.set(0, y, i * 0.03);
    g.add(m);
  });
  const dot = new THREE.Mesh(sphere, mat("#eaf7f8", 0.2, 1));
  dot.scale.setScalar(0.065);
  dot.position.set(0.08, 0.22, 0.38);
  g.add(dot);

  // Quill.
  const quill = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.055, 0.8, 16), mat("#e7dcc2", 0.45, 0.2));
  quill.position.set(0, -1.55, 0);
  g.add(quill);

  // Centre the whole feather in the frame.
  g.position.y = 0.3;
  const wrap = new THREE.Group();
  wrap.add(g);
  wrap.scale.setScalar(0.98);
  return wrap;
}

function createEngine(): Engine | null {
  try {
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
    renderer.setSize(GLYPH_W, GLYPH_H, false);
    renderer.setPixelRatio(1);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environmentIntensity = 0.55;
    scene.add(new THREE.HemisphereLight(0xffffff, 0x9fc9cc, 0.6));
    const key = new THREE.DirectionalLight(0xffffff, 1.6);
    key.position.set(3, 4, 6);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x7fe3e8, 0.8);
    rim.position.set(-4, -2, 2);
    scene.add(rim);

    const cam = new THREE.PerspectiveCamera(28, GLYPH_W / GLYPH_H, 0.1, 50);
    cam.position.set(0, 0, 6.2);

    const feather = buildFeather();
    scene.add(feather);

    const glyphs: Glyph[] = [];
    const io = new IntersectionObserver((entries) =>
      entries.forEach((en) => {
        const g = glyphs.find((x) => x.el === en.target);
        if (g) g.visible = en.isIntersecting;
      }),
    );

    const ptr = { x: 0, y: 0, on: false };
    addEventListener(
      "pointermove",
      (e) => {
        ptr.x = e.clientX;
        ptr.y = e.clientY;
        if (e.pointerType === "mouse") ptr.on = true;
      },
      { passive: true },
    );

    const draw = (g: Glyph, dt: number) => {
      if (!g.still) {
        g.t += dt;
        g.spin += dt * g.boost;
        g.boost *= Math.pow(0.94, dt * 60);
        if (g.boost < 1) {
          // Finish the twirl forward to the next full turn, then rest.
          const target = Math.ceil((g.spin - 1e-3) / TAU) * TAU;
          g.spin += (target - g.spin) * Math.min(1, dt * 5);
        }
      }
      const sway = g.still ? 0 : Math.sin(g.t * 1.1) * 0.5;
      const roll = g.still ? 0 : Math.sin(g.t * 0.7) * 0.14;
      const bob = g.still ? 0 : Math.sin(g.t * 0.9) * 0.08;
      let tx = 0;
      let ty = 0;
      if (ptr.on && !g.still) {
        const r = g.el.getBoundingClientRect();
        tx = Math.max(-0.6, Math.min(0.6, (ptr.y - (r.top + r.height / 2)) / 450));
        ty = Math.max(-0.6, Math.min(0.6, (ptr.x - (r.left + r.width / 2)) / 450));
      }
      feather.rotation.set(tx + bob, ty + sway + g.spin, roll);
      renderer.render(scene, cam);
      g.ctx.clearRect(0, 0, GLYPH_W, GLYPH_H);
      g.ctx.drawImage(renderer.domElement, 0, 0);
    };

    let raf = 0;
    let prev = performance.now();
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - prev) / 1000);
      prev = now;
      for (const g of glyphs) if (g.visible && !g.still) draw(g, dt);
      raf = requestAnimationFrame(frame);
    };

    return {
      add(canvas, el, still) {
        const ctx = canvas.getContext("2d");
        if (!ctx) return () => {};
        const g: Glyph = { ctx, el, t: glyphs.length * 1.7, spin: 0, boost: 0, visible: true, still };
        glyphs.push(g);
        io.observe(el);
        draw(g, 0);
        if (!raf) raf = requestAnimationFrame(frame);
        return () => {
          io.unobserve(el);
          glyphs.splice(glyphs.indexOf(g), 1);
          if (!glyphs.length) {
            cancelAnimationFrame(raf);
            raf = 0;
          }
        };
      },
      poke(el, amount) {
        const g = glyphs.find((x) => x.el === el);
        if (g && !g.still) g.boost = Math.max(g.boost, amount);
      },
    };
  } catch (e) {
    console.warn("WebGL unavailable, showing the flat feather instead", e);
    return null;
  }
}

/** The shared engine, or null when WebGL isn't available. */
export function getPeacockEngine() {
  if (engine === undefined) engine = createEngine();
  return engine;
}
