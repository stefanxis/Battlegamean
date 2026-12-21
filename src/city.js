import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export const CW = 5.5, CH = 4.2;
const G = 32;
const HALF = Math.PI / 2;

export function mulberry32(a) {
  return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}

/* ====== generic destructible/physical body set drawn with one InstancedMesh ====== */
export class BodySet {
  constructor(mesh, n, rad) {
    this.mesh = mesh; this.n = n; this.rad = rad;
    this.p = new Float32Array(n * 3); this.v = new Float32Array(n * 3);
    this.r = new Float32Array(n * 3); this.w = new Float32Array(n * 3);
    this.s = new Float32Array(n * 3);
    this.state = new Uint8Array(n); // 0 static 1 falling 2 rubble 3 gone
    this.age = new Float32Array(n);
    this.active = []; this.rubble = [];
    this.m = new THREE.Matrix4(); this.q = new THREE.Quaternion(); this.e = new THREE.Euler(); this.vp = new THREE.Vector3(); this.vs = new THREE.Vector3();
    this.onImpact = null; this.onStep = null;
  }
  set(i, x, y, z, rx, ry, rz, sx, sy, sz) {
    const k = i * 3; this.p[k] = x; this.p[k + 1] = y; this.p[k + 2] = z;
    this.r[k] = rx; this.r[k + 1] = ry; this.r[k + 2] = rz;
    this.s[k] = sx; this.s[k + 1] = sy; this.s[k + 2] = sz;
    this.write(i);
  }
  write(i) {
    const k = i * 3;
    this.e.set(this.r[k], this.r[k + 1], this.r[k + 2]); this.q.setFromEuler(this.e);
    this.vp.set(this.p[k], this.p[k + 1], this.p[k + 2]); this.vs.set(this.s[k], this.s[k + 1], this.s[k + 2]);
    this.m.compose(this.vp, this.q, this.vs); this.mesh.setMatrixAt(i, this.m);
  }
  detach(i, vx, vy, vz, spin = 1) {
    if (this.state[i] !== 0) return false;
    this.state[i] = 1; const k = i * 3;
    this.v[k] = vx; this.v[k + 1] = vy; this.v[k + 2] = vz;
    this.w[k] = (Math.random() - 0.5) * 6 * spin; this.w[k + 1] = (Math.random() - 0.5) * 6 * spin; this.w[k + 2] = (Math.random() - 0.5) * 6 * spin;
    this.age[i] = 0; this.active.push(i); this.dirty = true; return true;
  }
  wake(i) { if (this.state[i] !== 2) return; this.state[i] = 1; this.age[i] = 0; this.active.push(i); }
  kill(i) {
    this.state[i] = 3; const k = i * 3; this.s[k] = this.s[k + 1] = this.s[k + 2] = 0; this.write(i); this.dirty = true;
  }
  update(dt) {
    const { p, v, r, w, active } = this;
    let moved = false;
    for (let a = active.length - 1; a >= 0; a--) {
      const i = active[a];
      if (this.state[i] !== 1) { active[a] = active[active.length - 1]; active.pop(); continue; }
      const k = i * 3; moved = true;
      v[k + 1] -= G * dt;
      p[k] += v[k] * dt; p[k + 1] += v[k + 1] * dt; p[k + 2] += v[k + 2] * dt;
      r[k] += w[k] * dt; r[k + 1] += w[k + 1] * dt; r[k + 2] += w[k + 2] * dt;
      this.age[i] += dt;
      if (this.onStep) this.onStep(i);
      if (this.state[i] !== 1) { this.write(i); continue; }
      if (p[k + 1] < this.rad) {
        const sp = Math.hypot(v[k], v[k + 1], v[k + 2]);
        if (this.onImpact && -v[k + 1] > 5) this.onImpact(i, -v[k + 1]);
        p[k + 1] = this.rad;
        v[k + 1] = -v[k + 1] * 0.22; v[k] *= 0.62; v[k + 2] *= 0.62;
        w[k] *= 0.5; w[k + 1] *= 0.5; w[k + 2] *= 0.5;
        if (sp < 6 || this.age[i] > 18) {
          this.state[i] = 2; this.rubble.push(i);
          r[k] = Math.round(r[k] / HALF) * HALF; r[k + 2] = Math.round(r[k + 2] / HALF) * HALF;
          v[k] = v[k + 1] = v[k + 2] = 0;
          active[a] = active[active.length - 1]; active.pop();
        }
      }
      if (p[k + 1] < -60) this.kill(i);
      this.write(i);
    }
    if (moved || this.dirty) { this.mesh.instanceMatrix.needsUpdate = true; this.dirty = false; }
  }
  /** pull active bodies toward a point; returns number consumed */
  attract(c, R, acc, dt, consumeR, swirl, onConsume) {
    const { p, v } = this; let n = 0;
    for (let a = this.active.length - 1; a >= 0; a--) {
      const i = this.active[a]; const k = i * 3;
      const dx = c.x - p[k], dy = c.y - p[k + 1], dz = c.z - p[k + 2];
      const d = Math.hypot(dx, dy, dz);
      if (d > R) continue;
      if (d < consumeR) { if (onConsume) onConsume(p[k], p[k + 1], p[k + 2]); this.kill(i); n++; continue; }
      const f = acc * (1.2 - d / R) * dt / d;
      v[k] += dx * f + (-dz) * f * swirl; v[k + 1] += dy * f + G * dt * 0.9; v[k + 2] += dz * f + dx * f * swirl;
      const dr = 1 - 0.6 * dt; v[k] *= dr; v[k + 2] *= dr;
    }
    return n;
  }
}

/* ====== textures ====== */
function windowTextures() {
  const S = 128; const rnd = mulberry32(7);
  const mk = () => { const c = document.createElement('canvas'); c.width = c.height = S; return c; };
  const cm = mk(), ce = mk(); const x = cm.getContext('2d'), y = ce.getContext('2d');
  x.fillStyle = '#d9d4cb'; x.fillRect(0, 0, S, S);
  for (let i = 0; i < 600; i++) { x.fillStyle = `rgba(${rnd() < .5 ? 0 : 255},${rnd() < .5 ? 0 : 255},${rnd() < .5 ? 0 : 255},0.025)`; x.fillRect(rnd() * S, rnd() * S, 3, 3); }
  y.fillStyle = '#000'; y.fillRect(0, 0, S, S);
  x.fillStyle = 'rgba(0,0,0,0.18)'; x.fillRect(0, 0, S, 4); x.fillRect(0, 0, 3, S);
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
    const wx = 12 + i * 60, wy = 12 + j * 58, ww = 44, wh = 42;
    x.fillStyle = '#222'; x.fillRect(wx - 3, wy - 3, ww + 6, wh + 6);
    const lit = rnd() < 0.42;
    x.fillStyle = lit ? '#ffd68a' : (rnd() < 0.5 ? '#1c2a40' : '#27384f');
    x.fillRect(wx, wy, ww, wh);
    const g = x.createLinearGradient(wx, wy, wx + ww, wy + wh); g.addColorStop(0, 'rgba(255,255,255,0.28)'); g.addColorStop(0.5, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(wx, wy, ww, wh);
    x.fillStyle = '#1a1a1a'; x.fillRect(wx + ww / 2 - 1, wy, 2, wh);
    if (lit) { y.fillStyle = '#ff9a3a'; y.fillRect(wx, wy, ww, wh); }
  }
  const tm = new THREE.CanvasTexture(cm), te = new THREE.CanvasTexture(ce);
  tm.colorSpace = THREE.SRGBColorSpace; te.colorSpace = THREE.SRGBColorSpace;
  tm.anisotropy = 8; tm.wrapS = tm.wrapT = THREE.ClampToEdgeWrapping;
  return [tm, te];
}

/* ====== the city ====== */
const NB = 9, PITCH = 64, BLOCK = 50, ROAD = 14;
const PARK = { x0: -89, x1: 89, z0: -153, z1: 153 };
const POND = { x: 0, z: 14, rx: 34, rz: 22 };
const inPark = (x, z, m = 0) => x > PARK.x0 - m && x < PARK.x1 + m && z > PARK.z0 - m && z < PARK.z1 + m;

const BCOL = [0xb89a7a, 0xd9c3a0, 0xa4a9b0, 0x86a9c8, 0x667a92, 0xe3d8c4, 0xa65a40, 0x8f8a82, 0xc9b6a0];

export class City {
  constructor(scene, rng = mulberry32(1337)) {
    this.scene = scene; this.rng = rng;
    this.buildings = []; this.hash = new Map();
    this.destroyed = 0; this.total = 0;
    this.pending = []; this.dustCb = null; this.crashCb = null;
    this.paths = [];
    this.buildGround();
    this.buildBuildings();
    this.buildTrees();
    this.buildCars();
  }

  /* ---- ground ---- */
  buildGround() {
    const S = 3072, EXT = 800, sc = S / EXT; const rnd = this.rng;
    const cv = document.createElement('canvas'); cv.width = cv.height = S; const g = cv.getContext('2d');
    const X = v => (v + EXT / 2) * sc;
    g.fillStyle = '#5a6a43'; g.fillRect(0, 0, S, S);
    for (let i = 0; i < 1800; i++) { g.fillStyle = `rgba(${40 + rnd() * 40},${70 + rnd() * 40},${30 + rnd() * 30},0.12)`; g.beginPath(); g.arc(rnd() * S, rnd() * S, 8 + rnd() * 40, 0, 7); g.fill(); }
    const ext = 296;
    // asphalt
    g.fillStyle = '#2b2c30'; g.fillRect(X(-ext), X(-ext), ext * 2 * sc, ext * 2 * sc);
    for (let i = 0; i < 5000; i++) { const a = rnd() * 0.07; g.fillStyle = `rgba(${rnd() < .5 ? 255 : 0},${rnd() < .5 ? 255 : 0},${rnd() < .5 ? 255 : 0},${a})`; g.fillRect(X(-ext) + rnd() * ext * 2 * sc, X(-ext) + rnd() * ext * 2 * sc, 6, 6); }
    // lane markings
    const roads = []; for (let i = -1; i < NB; i++) roads.push((i - 4) * PITCH + PITCH / 2);
    g.fillStyle = '#d6a92a';
    for (const r of roads) {
      g.fillRect(X(r - 0.35), X(-ext), 0.7 * sc, ext * 2 * sc);
      g.fillRect(X(-ext), X(r - 0.35), ext * 2 * sc, 0.7 * sc);
    }
    g.fillStyle = '#e8e8e8';
    for (const r of roads) for (const o of [-3.6, 3.6]) {
      for (let t = -ext; t < ext; t += 8) { g.fillRect(X(r + o - 0.12), X(t), 0.25 * sc, 3.5 * sc); g.fillRect(X(t), X(r + o - 0.12), 3.5 * sc, 0.25 * sc); }
    }
    // intersection patch + crosswalks
    for (const rx of roads) for (const rz of roads) {
      g.fillStyle = '#2b2c30'; g.fillRect(X(rx - 7), X(rz - 7), 14 * sc, 14 * sc);
      g.fillStyle = '#e6e6e6';
      for (let k = -6; k <= 6; k += 1.6) {
        g.fillRect(X(rx + k - 0.4), X(rz - 9.2), 0.8 * sc, 2 * sc); g.fillRect(X(rx + k - 0.4), X(rz + 7.4), 0.8 * sc, 2 * sc);
        g.fillRect(X(rx - 9.2), X(rz + k - 0.4), 2 * sc, 0.8 * sc); g.fillRect(X(rx + 7.4), X(rz + k - 0.4), 2 * sc, 0.8 * sc);
      }
    }
    // blocks
    for (let i = 0; i < NB; i++) for (let j = 0; j < NB; j++) {
      const cx = (i - 4) * PITCH, cz = (j - 4) * PITCH;
      if (inPark(cx, cz)) continue;
      g.fillStyle = '#9b9a95'; g.fillRect(X(cx - 25 - 0.5), X(cz - 25 - 0.5), 51 * sc, 51 * sc);
      g.fillStyle = '#6e6d69'; g.fillRect(X(cx - 23), X(cz - 23), 46 * sc, 46 * sc);
    }
    // park
    const pw = PARK.x1 - PARK.x0, pd = PARK.z1 - PARK.z0;
    g.fillStyle = '#3d6a2c'; g.fillRect(X(PARK.x0), X(PARK.z0), pw * sc, pd * sc);
    for (let i = 0; i < 1400; i++) { const c = rnd() < .5 ? '70,120,50' : '30,80,30'; g.fillStyle = `rgba(${c},0.22)`; g.beginPath(); g.arc(X(PARK.x0 + rnd() * pw), X(PARK.z0 + rnd() * pd), (3 + rnd() * 14) * sc * 0.5, 0, 7); g.fill(); }
    // meadow
    g.fillStyle = 'rgba(120,160,70,0.35)'; g.beginPath(); g.ellipse(X(-45), X(-95), 30 * sc, 36 * sc, 0.3, 0, 7); g.fill();
    g.beginPath(); g.ellipse(X(48), X(95), 28 * sc, 34 * sc, -0.3, 0, 7); g.fill();
    // paths
    const mkPath = pts => { this.paths.push(pts); g.strokeStyle = '#cdbd97'; g.lineWidth = 3.2 * sc; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); pts.forEach(([a, b], k) => k ? g.lineTo(X(a), X(b)) : g.moveTo(X(a), X(b))); g.stroke(); g.strokeStyle = '#b3a37e'; g.lineWidth = 3.8 * sc; g.globalCompositeOperation = 'destination-over'; g.globalCompositeOperation = 'source-over'; };
    // outline pond ring path and long walks
    const ring = []; for (let a = 0; a <= Math.PI * 2 + 0.1; a += 0.25) ring.push([POND.x + Math.cos(a) * (POND.rx + 7), POND.z + Math.sin(a) * (POND.rz + 7)]);
    mkPath(ring);
    mkPath([[-85, -150], [-60, -110], [-30, -70], [-20, -30], [-35, 0], [-41, 14]]);
    mkPath([[85, -150], [55, -105], [30, -60], [28, -25], [38, 5], [41, 14]]);
    mkPath([[-85, 150], [-55, 110], [-25, 60], [-10, 37], [0, 29]]);
    mkPath([[85, 150], [50, 110], [30, 70], [15, 40], [0, 29]]);
    mkPath([[-89, 14], [-70, 18], [-41, 14]]); mkPath([[89, 14], [70, 10], [41, 14]]);
    // pond
    g.fillStyle = '#2a4f66'; g.beginPath(); g.ellipse(X(POND.x), X(POND.z), POND.rx * sc, POND.rz * sc, 0, 0, 7); g.fill();
    const gr = g.createRadialGradient(X(POND.x), X(POND.z), 4, X(POND.x), X(POND.z), POND.rx * sc); gr.addColorStop(0, 'rgba(110,190,230,0.55)'); gr.addColorStop(1, 'rgba(20,50,70,0.0)');
    g.fillStyle = gr; g.beginPath(); g.ellipse(X(POND.x), X(POND.z), POND.rx * sc, POND.rz * sc, 0, 0, 7); g.fill();
    g.strokeStyle = '#8a8a7c'; g.lineWidth = 1 * sc; g.beginPath(); g.ellipse(X(POND.x), X(POND.z), POND.rx * sc, POND.rz * sc, 0, 0, 7); g.stroke();
    // embankments east/west
    g.fillStyle = '#8c8a80'; g.fillRect(X(300), 0, 14 * sc, S); g.fillRect(X(-314), 0, 14 * sc, S);

    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    const geo = new THREE.PlaneGeometry(EXT, EXT); geo.rotateX(-HALF);
    this.ground = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.92, metalness: 0 }));
    this.scene.add(this.ground);
    const far = new THREE.Mesh(new THREE.PlaneGeometry(6000, 6000).rotateX(-HALF), new THREE.MeshStandardMaterial({ color: 0x4d5a3a, roughness: 1 }));
    far.position.y = -0.4; this.scene.add(far);
    // rivers
    const wm = new THREE.MeshPhongMaterial({ color: 0x1e4a68, shininess: 140, specular: 0xffc080, transparent: true, opacity: 0.96 });
    for (const sgn of [-1, 1]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(1500, 6000).rotateX(-HALF), wm); w.position.set(sgn * (314 + 750), 0.05, 0); this.scene.add(w); }
    // pond water surface (glossy)
    const pw2 = new THREE.Mesh(new THREE.CircleGeometry(1, 48).rotateX(-HALF), new THREE.MeshPhongMaterial({ color: 0x2a6a8c, shininess: 160, specular: 0xffc080, transparent: true, opacity: 0.82 }));
    pw2.scale.set(POND.rx, 1, POND.rz); pw2.position.set(POND.x, 0.08, POND.z); this.scene.add(pw2);
  }

  distToPath(x, z) {
    let best = 1e9;
    for (const pts of this.paths) for (let i = 0; i < pts.length - 1; i++) {
      const [ax, az] = pts[i], [bx, bz] = pts[i + 1]; const dx = bx - ax, dz = bz - az;
      const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1)));
      best = Math.min(best, Math.hypot(x - ax - dx * t, z - az - dz * t));
    }
    return best;
  }

  /* ---- buildings ---- */
  buildBuildings() {
    const rnd = this.rng; const specs = [];
    for (let i = 0; i < NB; i++) for (let j = 0; j < NB; j++) {
      const bx = (i - 4) * PITCH, bz = (j - 4) * PITCH;
      if (inPark(bx, bz)) continue;
      const dC = Math.hypot(bx, bz); const nearPark = inPark(bx, bz, 70) ? 1 : 0;
      const t = Math.max(0, 1 - dC / 300) * 0.8 + nearPark * 0.25;
      for (const [ox, oz] of [[-12.5, -12.5], [12.5, -12.5], [-12.5, 12.5], [12.5, 12.5]]) {
        if (rnd() < 0.05) continue;
        let nx = rnd() < 0.55 ? 3 : 4, nz = rnd() < 0.55 ? 3 : 4;
        let low = rnd() < 0.14; if (low) { nx = 2 + (rnd() < 0.5 ? 1 : 0); nz = 3; }
        const w = nx * CW, d = nz * CW;
        const x0 = bx + ox - w / 2 + (rnd() - 0.5) * Math.max(0, 25 - w - 1), z0 = bz + oz - d / 2 + (rnd() - 0.5) * Math.max(0, 25 - d - 1);
        let nf = low ? 2 + (rnd() * 3 | 0) : 3 + Math.floor(Math.pow(rnd(), 1.5) * (7 + 30 * t));
        if (!low && nearPark && rnd() < 0.18) nf = 30 + (rnd() * 14 | 0);
        specs.push({ x0, z0, nx, nz, nf, col: BCOL[(rnd() * BCOL.length) | 0], low });
      }
    }
    let total = 0;
    for (const s of specs) {
      s.f1 = s.nf; s.f2 = s.nf;
      if (s.nf > 13 && s.nx >= 3 && s.nz >= 3) { s.f1 = Math.floor(s.nf * (0.55 + rnd() * 0.15)); s.f2 = s.nf; if (s.nf > 26) { s.f2 = Math.floor(s.nf * 0.86); } }
      s.mx = (s.nx - 1) >> 1; s.mz = (s.nz - 1) >> 1;
      s.idx = new Int32Array(s.nx * s.nz * s.nf).fill(-1);
      s.base = total; let cnt = 0;
      for (let ix = 0; ix < s.nx; ix++) for (let iz = 0; iz < s.nz; iz++) for (let iy = 0; iy < s.nf; iy++) {
        const tier = iy < s.f1 ? 0 : iy < s.f2 ? 1 : 2; let ok = true;
        if (tier === 1) ok = ix >= 1 && ix <= s.nx - 2 && iz >= 1 && iz <= s.nz - 2;
        if (tier === 2) ok = ix === s.mx && iz === s.mz;
        if (!ok) continue;
        s.idx[(ix * s.nz + iz) * s.nf + iy] = total + cnt; cnt++;
      }
      s.count = cnt; total += cnt; s.alive = cnt;
    }
    this.total = total;
    const [tm, te] = windowTextures();
    const side = new THREE.MeshStandardMaterial({ map: tm, emissiveMap: te, emissive: 0xffffff, emissiveIntensity: 1.1, roughness: 0.7, metalness: 0.1 });
    const roof = new THREE.MeshStandardMaterial({ color: 0xbdbdbd, roughness: 0.9 });
    const geo = new THREE.BoxGeometry(1, 1, 1);
    const mesh = new THREE.InstancedMesh(geo, [side, side, roof, roof, side, side], total);
    mesh.frustumCulled = false; this.chunkMesh = mesh;
    this.chunks = new BodySet(mesh, total, CH * 0.5);
    this.cb = new Int32Array(total); this.cix = new Int16Array(total); this.ciz = new Int16Array(total); this.ciy = new Int16Array(total);
    const col = new THREE.Color();
    specs.forEach((s, bi) => {
      s.id = bi; s.w = s.nx * CW; s.d = s.nz * CW; s.h = s.nf * CH;
      s.cx = s.x0 + s.w / 2; s.cz = s.z0 + s.d / 2; s.r = Math.hypot(s.w, s.d) / 2;
      const bc = new THREE.Color(s.col);
      for (let ix = 0; ix < s.nx; ix++) for (let iz = 0; iz < s.nz; iz++) for (let iy = 0; iy < s.nf; iy++) {
        const c = s.idx[(ix * s.nz + iz) * s.nf + iy]; if (c < 0) continue;
        this.cb[c] = bi; this.cix[c] = ix; this.ciz[c] = iz; this.ciy[c] = iy;
        this.chunks.set(c, s.x0 + (ix + 0.5) * CW, (iy + 0.5) * CH, s.z0 + (iz + 0.5) * CW, 0, 0, 0, CW, CH, CW);
        const j = 0.9 + rnd() * 0.2; col.copy(bc).multiplyScalar(j); mesh.setColorAt(c, col);
      }
      // register in hash
      for (let hx = Math.floor((s.x0 + 512) / 32); hx <= Math.floor((s.x0 + s.w + 512) / 32); hx++)
        for (let hz = Math.floor((s.z0 + 512) / 32); hz <= Math.floor((s.z0 + s.d + 512) / 32); hz++) {
          const key = hx * 128 + hz; let l = this.hash.get(key); if (!l) this.hash.set(key, l = []); l.push(s);
        }
    });
    this.buildings = specs;
    mesh.instanceMatrix.needsUpdate = true; if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    this.scene.add(mesh);
    this.chunks.onImpact = (i, sp) => {
      const k = i * 3;
      if (this.dustCb) this.dustCb(this.chunks.p[k], 1, this.chunks.p[k + 2], sp);
    };
    this.chunks.onStep = i => this.crush(i);
  }

  cell(b, ix, iz, iy) {
    if (ix < 0 || iz < 0 || iy < 0 || ix >= b.nx || iz >= b.nz || iy >= b.nf) return -1;
    return b.idx[(ix * b.nz + iz) * b.nf + iy];
  }
  alive(b, ix, iz, iy) { const c = this.cell(b, ix, iz, iy); return c >= 0 && this.chunks.state[c] === 0; }

  queueCheck(c, delay) { this.pending.push({ c, t: delay }); }
  afterDetach(c) {
    this.destroyed++;
    const b = this.buildings[this.cb[c]]; b.alive--;
    const ix = this.cix[c], iz = this.ciz[c], iy = this.ciy[c];
    const d = 0.1 + Math.random() * 0.15;
    for (const [a, bb, cc] of [[0, 0, 1], [1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0]]) {
      const n = this.cell(b, ix + a, iz + bb, iy + cc);
      if (n >= 0 && this.chunks.state[n] === 0) this.queueCheck(n, d);
    }
  }
  detachChunk(c, vx, vy, vz, spin = 1) {
    if (this.chunks.detach(c, vx, vy, vz, spin)) { this.afterDetach(c); return true; }
    return false;
  }
  supported(c) {
    const b = this.buildings[this.cb[c]]; const ix = this.cix[c], iz = this.ciz[c], iy = this.ciy[c];
    if (iy === 0) return true;
    if (this.alive(b, ix, iz, iy - 1)) return true;
    for (const [a, bb] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      if (this.alive(b, ix + a, iz + bb, iy)) { if (iy === 0 || this.alive(b, ix + a, iz + bb, iy - 1)) return true; }
    }
    return false;
  }
  crush(i) {
    const S = this.chunks, k = i * 3;
    if (S.v[k + 1] > -7) return;
    const b = this.buildings[this.cb[i]];
    const ix = Math.floor((S.p[k] - b.x0) / CW), iz = Math.floor((S.p[k + 2] - b.z0) / CW);
    const iy = Math.floor((S.p[k + 1] - CH * 0.5 - 0.2) / CH);
    const c = this.cell(b, ix, iz, iy);
    if (c >= 0 && S.state[c] === 0) {
      const f = 0.55;
      this.detachChunk(c, S.v[k] * f, S.v[k + 1] * f, S.v[k + 2] * f, 1);
      if (this.dustCb && Math.random() < 0.5) this.dustCb(S.p[k], S.p[k + 1], S.p[k + 2], 6);
      S.v[k + 1] *= 0.7;
    }
  }

  update(dt) {
    // delayed support checks
    for (let i = this.pending.length - 1; i >= 0; i--) {
      const q = this.pending[i]; q.t -= dt;
      if (q.t > 0) continue;
      this.pending[i] = this.pending[this.pending.length - 1]; this.pending.pop();
      const c = q.c; if (this.chunks.state[c] !== 0) continue;
      if (!this.supported(c)) {
        const k = c * 3, S = this.chunks;
        this.detachChunk(c, (Math.random() - 0.5) * 5, -1, (Math.random() - 0.5) * 5, 0.6);
        if (this.dustCb && Math.random() < 0.3) this.dustCb(S.p[k], S.p[k + 1], S.p[k + 2], 5);
      }
      if (this.pending.length > 6000) this.pending.length = 6000;
    }
    this.chunks.update(dt);
    this.trees.update(dt); this.cars.update(dt);
  }

  /* ---- queries ---- */
  solidAt(x, y, z) {
    const l = this.hash.get(Math.floor((x + 512) / 32) * 128 + Math.floor((z + 512) / 32)); if (!l) return null;
    for (const b of l) {
      if (x < b.x0 || z < b.z0 || x > b.x0 + b.w || z > b.z0 + b.d || y > b.h || y < 0) continue;
      const c = this.cell(b, Math.floor((x - b.x0) / CW), Math.floor((z - b.z0) / CW), Math.floor(y / CH));
      if (c >= 0 && this.chunks.state[c] === 0) return c;
    }
    return null;
  }
  raycast(o, d, max = 700, step = 2.2) {
    const p = new THREE.Vector3();
    let prev = 0;
    for (let t = step; t <= max; t += step) {
      p.copy(o).addScaledVector(d, t);
      if (p.y <= 0) { const tt = d.y < 0 ? o.y / -d.y : t; return { point: o.clone().addScaledVector(d, Math.min(tt, t)), dist: tt, ground: true }; }
      if (this.solidAt(p.x, p.y, p.z) !== null) {
        // refine
        let lo = prev, hi = t;
        for (let k = 0; k < 4; k++) { const m = (lo + hi) / 2; p.copy(o).addScaledVector(d, m); if (this.solidAt(p.x, p.y, p.z) !== null) hi = m; else lo = m; }
        return { point: o.clone().addScaledVector(d, hi), dist: hi, ground: false };
      }
      prev = t;
    }
    return null;
  }
  /** random alive chunk position near a point, preferring tall ones */
  randomTarget(pos, radius) {
    const cands = [];
    for (const b of this.buildings) if (b.alive > 0 && Math.hypot(b.cx - pos.x, b.cz - pos.z) < radius + b.r) cands.push(b);
    if (!cands.length) return null;
    const b = cands[(Math.random() * cands.length) | 0];
    let best = null;
    for (let tries = 0; tries < 10; tries++) {
      const c = b.base + ((Math.random() * b.count) | 0); if (this.chunks.state[c] !== 0 || this.cb[c] !== b.id) continue;
      const y = this.chunks.p[c * 3 + 1]; if (!best || y > best.y) best = new THREE.Vector3(this.chunks.p[c * 3], y, this.chunks.p[c * 3 + 2]);
    }
    return best;
  }

  /* ---- damage ---- */
  blast(c, R, force) {
    const S = this.chunks; let n = 0; const R2 = R * R;
    for (const b of this.buildings) {
      if (b.alive <= 0) continue;
      const dx = Math.max(b.x0 - c.x, 0, c.x - (b.x0 + b.w)), dz = Math.max(b.z0 - c.z, 0, c.z - (b.z0 + b.d)), dy = Math.max(0, c.y - b.h);
      if (dx * dx + dz * dz + dy * dy > R2) continue;
      const end = b.base + b.count;
      for (let i = b.base; i < end; i++) {
        if (S.state[i] !== 0) continue;
        const k = i * 3; const ex = S.p[k] - c.x, ey = S.p[k + 1] - c.y, ez = S.p[k + 2] - c.z;
        const d2 = ex * ex + ey * ey + ez * ez; if (d2 > R2) continue;
        const d = Math.sqrt(d2);
        if (d > R * 0.7 && Math.random() > 1 - (d / R - 0.7) / 0.3 * 0.95) continue;
        const kk = 1 - d / R, inv = 1 / (d + 0.001);
        const sp = force * (0.3 + 0.7 * kk) * (0.55 + Math.random() * 0.9);
        if (this.detachChunk(i, ex * inv * sp, ey * inv * sp * 0.8 + force * 0.25 * kk + Math.random() * 6, ez * inv * sp, 1.4)) n++;
      }
    }
    for (const set of [this.trees, this.cars]) {
      const P = set.p;
      for (let i = 0; i < set.n; i++) {
        if (set.state[i] !== 0) continue; const k = i * 3;
        const ex = P[k] - c.x, ey = P[k + 1] - c.y, ez = P[k + 2] - c.z; const d = Math.hypot(ex, ey, ez);
        if (d > R * 1.25) continue; const inv = 1 / (d + 0.01); const sp = force * 0.6 * (1.2 - d / (R * 1.25));
        set.detach(i, ex * inv * sp, Math.max(ey * inv, 0.3) * sp + 8, ez * inv * sp, 1.5);
      }
    }
    return n;
  }
  /** expanding ground shockwave: damages a thin ring */
  shockBand(c, r0, r1, maxH, force) {
    const S = this.chunks; let n = 0;
    for (const b of this.buildings) {
      if (b.alive <= 0) continue;
      const dd = Math.hypot(b.cx - c.x, b.cz - c.z);
      if (dd + b.r < r0 || dd - b.r > r1) continue;
      const end = b.base + b.count;
      for (let i = b.base; i < end; i++) {
        if (S.state[i] !== 0) continue; const k = i * 3;
        if (S.p[k + 1] > maxH) continue;
        const ex = S.p[k] - c.x, ez = S.p[k + 2] - c.z; const d = Math.hypot(ex, ez);
        if (d < r0 || d > r1) continue;
        const inv = 1 / (d + 0.01), up = 0.6 + Math.random() * 0.8;
        if (this.detachChunk(i, ex * inv * force * 0.6, force * up * (1.2 - S.p[k + 1] / maxH * 0.6), ez * inv * force * 0.6, 1.4)) n++;
      }
    }
    for (const set of [this.trees, this.cars]) for (let i = 0; i < set.n; i++) {
      if (set.state[i] !== 0) continue; const k = i * 3; const ex = set.p[k] - c.x, ez = set.p[k + 2] - c.z; const d = Math.hypot(ex, ez);
      if (d < r0 || d > r1) continue; const inv = 1 / (d + 0.01);
      set.detach(i, ex * inv * force * 0.7, force * 0.9, ez * inv * force * 0.7, 2);
    }
    return n;
  }
  /** singularity gravity */
  pull(c, R, dt, strength, consumeR, onConsume) {
    const S = this.chunks; let consumed = 0;
    for (const b of this.buildings) {
      if (b.alive <= 0) continue;
      if (Math.hypot(b.cx - c.x, b.cz - c.z) - b.r > R) continue;
      const end = b.base + b.count;
      for (let i = b.base; i < end; i++) {
        if (S.state[i] !== 0) continue; const k = i * 3;
        const dx = c.x - S.p[k], dy = c.y - S.p[k + 1], dz = c.z - S.p[k + 2]; const d = Math.hypot(dx, dy, dz);
        if (d > R) continue;
        if (Math.random() < dt * (1.2 + 5 * (1 - d / R)) * strength) {
          const inv = 1 / (d + 0.01);
          this.detachChunk(i, dx * inv * 12 + (Math.random() - .5) * 6, 8 + Math.random() * 10, dz * inv * 12 + (Math.random() - .5) * 6, 1.5);
        }
      }
    }
    for (const set of [this.trees, this.cars]) {
      for (let i = 0; i < set.n; i++) {
        if (set.state[i] !== 0) continue; const k = i * 3; const dx = c.x - set.p[k], dz = c.z - set.p[k + 2]; if (Math.hypot(dx, dz) < R && Math.random() < dt * 3 * strength) set.detach(i, dx * 0.1, 12, dz * 0.1, 2);
      }
      for (const i of set.rubble) if (set.state[i] === 2) { const k = i * 3; if (Math.hypot(c.x - set.p[k], c.z - set.p[k + 2]) < R * 0.8 && Math.random() < dt * 2) { set.wake(i); set.v[k + 1] = 6; } }
      consumed += set.attract(c, R, 260 * strength, dt, consumeR, 0.55, onConsume);
    }
    for (const i of S.rubble) if (S.state[i] === 2) { const k = i * 3; if (Math.hypot(c.x - S.p[k], c.z - S.p[k + 2]) < R * 0.8 && Math.random() < dt * 2.5) { S.wake(i); S.v[k + 1] = 7; } }
    if (S.rubble.length > 4000 && Math.random() < 0.05) S.rubble = S.rubble.filter(i => S.state[i] === 2);
    consumed += S.attract(c, R, 300 * strength, dt, consumeR, 0.55, onConsume);
    return consumed;
  }

  /* ---- trees & cars ---- */
  buildTrees() {
    const rnd = this.rng; const pts = [];
    // park
    for (let i = 0; i < 1500 && pts.length < 760; i++) {
      const x = PARK.x0 + 4 + rnd() * (PARK.x1 - PARK.x0 - 8), z = PARK.z0 + 4 + rnd() * (PARK.z1 - PARK.z0 - 8);
      const e = ((x - POND.x) / (POND.rx + 5)) ** 2 + ((z - POND.z) / (POND.rz + 5)) ** 2; if (e < 1) continue;
      // clustered: noise
      const n = Math.sin(x * 0.045) * Math.cos(z * 0.05) + Math.sin(x * 0.11 + z * 0.07) * 0.5; if (n < -0.25 && rnd() < 0.8) continue;
      if (this.distToPath(x, z) < 3.2) continue; pts.push([x, z]);
    }
    // street trees
    for (let i = 0; i < NB; i++) for (let j = 0; j < NB; j++) {
      const bx = (i - 4) * PITCH, bz = (j - 4) * PITCH; if (inPark(bx, bz)) continue;
      for (let t = -22; t <= 22; t += 11) for (const s of [-1, 1]) { if (rnd() < 0.45) continue; pts.push([bx + t, bz + s * 26]); pts.push([bx + s * 26, bz + t]); }
    }
    const trunk = new THREE.CylinderGeometry(0.35, 0.5, 4, 6).toNonIndexed(); trunk.translate(0, 2, 0);
    const crown = new THREE.IcosahedronGeometry(3.2, 1); crown.scale(1, 1.25, 1); crown.translate(0, 6.4, 0);
    const paint = (g, hex) => { const c = new THREE.Color(hex); const a = new Float32Array(g.attributes.position.count * 3); for (let i = 0; i < a.length; i += 3) { a[i] = c.r; a[i + 1] = c.g; a[i + 2] = c.b; } g.setAttribute('color', new THREE.BufferAttribute(a, 3)); };
    paint(trunk, 0x5a3d26); paint(crown, 0x4f8a3a);
    const geo = mergeGeometries([trunk, crown.toNonIndexed()]);
    const mesh = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, flatShading: true }), pts.length);
    mesh.frustumCulled = false;
    const set = new BodySet(mesh, pts.length, 2.5); const col = new THREE.Color();
    pts.forEach(([x, z], i) => { const s = 0.8 + rnd() * 0.9; set.set(i, x, 0, z, 0, rnd() * 6, 0, s, s * (0.9 + rnd() * 0.4), s);
      const h = rnd(); col.setHSL(0.24 - h * 0.1 + (rnd() < 0.12 ? -0.12 : 0), 0.45 + rnd() * 0.2, 0.45 + rnd() * 0.15); mesh.setColorAt(i, col.multiplyScalar(2.1)); });
    mesh.instanceMatrix.needsUpdate = true; mesh.instanceColor.needsUpdate = true;
    this.scene.add(mesh); this.trees = set;
    set.onImpact = null;
  }
  buildCars() {
    const rnd = this.rng; const roads = []; for (let i = -1; i < NB; i++) roads.push((i - 4) * PITCH + PITCH / 2);
    const lower = new THREE.BoxGeometry(4.4, 0.9, 2).toNonIndexed(); lower.translate(0, 0.75, 0);
    const cab = new THREE.BoxGeometry(2.3, 0.75, 1.75).toNonIndexed(); cab.translate(-0.2, 1.55, 0);
    const paint = (g, hex) => { const c = new THREE.Color(hex); const a = new Float32Array(g.attributes.position.count * 3); for (let i = 0; i < a.length; i += 3) { a[i] = c.r; a[i + 1] = c.g; a[i + 2] = c.b; } g.setAttribute('color', new THREE.BufferAttribute(a, 3)); };
    paint(lower, 0xffffff); paint(cab, 0x303a48);
    const geo = mergeGeometries([lower, cab]); const N = 260;
    const mesh = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.4, metalness: 0.5 }), N);
    mesh.frustumCulled = false; const set = new BodySet(mesh, N, 0.8); const col = new THREE.Color();
    const cc = [0xc0392b, 0x2c6fbb, 0xe8e8e8, 0x222222, 0xe2b72f, 0x7a7f86, 0x2e8b57, 0xe07b1a];
    for (let i = 0; i < N; i++) {
      const road = roads[(rnd() * roads.length) | 0], along = (rnd() * 2 - 1) * 280, lane = (rnd() < 0.5 ? -1 : 1) * (2 + rnd() * 3.2);
      const horiz = rnd() < 0.5;
      const x = horiz ? along : road + lane, z = horiz ? road + lane : along;
      const ry = (horiz ? 0 : HALF) + (lane > 0 ? 0 : Math.PI);
      // skip intersections
      const rx = roads.some(r => Math.abs((horiz ? z : x) - r) < 8) ? 1 : 0; void rx;
      set.set(i, x, 0, z, 0, ry, 0, 1, 1, 1);
      col.setHex(cc[(rnd() * cc.length) | 0]); mesh.setColorAt(i, col);
    }
    mesh.instanceMatrix.needsUpdate = true; mesh.instanceColor.needsUpdate = true;
    this.scene.add(mesh); this.cars = set;
  }

  stats() { return { destroyed: this.destroyed, total: this.total, pct: this.total ? this.destroyed / this.total : 0 }; }
}

/* ====== sky ====== */
export function buildSky(scene, sunDir) {
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { sun: { value: sunDir.clone().normalize() } },
    vertexShader: `varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
    fragmentShader: `
      varying vec3 vD; uniform vec3 sun;
      float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
      float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
      float fbm(vec2 p){ float a=.5, s=0.; for(int i=0;i<5;i++){ s+=a*n(p); p*=2.03; a*=.5;} return s; }
      void main(){
        vec3 d = normalize(vD); float y = max(d.y, 0.0);
        vec3 horizon = vec3(1.0,0.62,0.36), mid = vec3(0.55,0.38,0.58), top = vec3(0.08,0.12,0.30);
        vec3 c = mix(horizon, mid, smoothstep(0.0,0.25,y)); c = mix(c, top, smoothstep(0.18,0.8,y));
        float s = max(dot(d, normalize(sun)),0.0);
        c += vec3(1.0,0.55,0.25) * pow(s, 8.0) * 0.8 + vec3(1.0,0.85,0.6) * pow(s, 220.0) * 3.0;
        if(d.y > 0.0){ vec2 uv = d.xz / (d.y + 0.18) * 1.6; float cl = smoothstep(0.45,0.8,fbm(uv + 3.0)); vec3 cc = mix(vec3(0.95,0.5,0.35), vec3(0.4,0.28,0.45), smoothstep(0.0,0.6,y)); c = mix(c, cc*(0.8+0.5*pow(s,2.0)), cl*0.75*smoothstep(0.0,0.12,y)); }
        float st = step(0.9965, h(floor(d.xz/(d.y+0.3)*220.))) * smoothstep(0.35,0.7,y); c += st*0.7;
        if(d.y < 0.0) c = mix(horizon*0.8, vec3(0.2,0.15,0.18), smoothstep(0.0,-0.4,d.y));
        gl_FragColor = vec4(c,1.0);
      }`,
  });
  const m = new THREE.Mesh(new THREE.SphereGeometry(3000, 32, 24), mat); m.renderOrder = -10; scene.add(m); return m;
}
