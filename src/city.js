import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export let CW = 5.5, CH = 4.2; const CW0 = 5.5, CH0 = 4.2; let F = 1;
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
    this.o = new Float32Array(n * 3); this.s0 = new Float32Array(n * 3); this.rs = new Float32Array(n * 3); this.ps = new Float32Array(n * 3); this.rew = []; this.onRestore = null;
    this.state = new Uint8Array(n); // 0 static 1 falling 2 rubble 3 gone
    this.age = new Float32Array(n);
    this.active = []; this.rubble = [];
    this.m = new THREE.Matrix4(); this.q = new THREE.Quaternion(); this.e = new THREE.Euler(); this.vp = new THREE.Vector3(); this.vs = new THREE.Vector3();
    this.onImpact = null; this.onStep = null; this.dmin = 1e9; this.dmax = -1; this.ready = false;
  }
  set(i, x, y, z, rx, ry, rz, sx, sy, sz) {
    const k = i * 3; this.p[k] = x; this.p[k + 1] = y; this.p[k + 2] = z;
    this.r[k] = rx; this.r[k + 1] = ry; this.r[k + 2] = rz;
    this.s[k] = sx; this.s[k + 1] = sy; this.s[k + 2] = sz;
    this.o[k] = x; this.o[k + 1] = y; this.o[k + 2] = z; this.s0[k] = sx; this.s0[k + 1] = sy; this.s0[k + 2] = sz;
    this.write(i);
  }
  write(i) {
    if (i < this.dmin) this.dmin = i; if (i > this.dmax) this.dmax = i;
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
  /** time-rewind: bring broken bodies whose home is within R of c back to their origin */
  rewind(c, R) {
    const out = [], R2 = R * R;
    for (let i = 0; i < this.n; i++) {
      if (this.state[i] === 0 || this.state[i] === 4) continue; const k = i * 3;
      const dx = this.o[k] - c.x, dz = this.o[k + 2] - c.z; if (dx * dx + dz * dz > R2) continue;
      this.ps[k] = this.p[k]; this.ps[k + 1] = this.p[k + 1]; this.ps[k + 2] = this.p[k + 2];
      this.rs[k] = this.r[k]; this.rs[k + 1] = this.r[k + 1]; this.rs[k + 2] = this.r[k + 2];
      if (this.state[i] === 3) { this.ps[k] = this.o[k]; this.ps[k + 1] = this.o[k + 1] + 60; this.ps[k + 2] = this.o[k + 2]; }
      this.s[k] = this.s0[k]; this.s[k + 1] = this.s0[k + 1]; this.s[k + 2] = this.s0[k + 2];
      this.state[i] = 4; this.age[i] = 0; this.rew.push(i); out.push(i);
    }
    return out;
  }
  update(dt) {
    const { p, v, r, w, active } = this;
    let moved = false;
    for (let a = this.rew.length - 1; a >= 0; a--) {
      const i = this.rew[a], k = i * 3; this.age[i] += dt / 1.5; moved = true;
      const t = Math.min(1, this.age[i]), e = t * t * (3 - 2 * t);
      p[k] = this.ps[k] + (this.o[k] - this.ps[k]) * e; p[k + 1] = this.ps[k + 1] + (this.o[k + 1] - this.ps[k + 1]) * e; p[k + 2] = this.ps[k + 2] + (this.o[k + 2] - this.ps[k + 2]) * e;
      r[k] = this.rs[k] * (1 - e); r[k + 1] = this.rs[k + 1] * (1 - e); r[k + 2] = this.rs[k + 2] * (1 - e);
      if (t >= 1) { r[k] = r[k + 1] = r[k + 2] = 0; this.state[i] = 0; this.rew[a] = this.rew[this.rew.length - 1]; this.rew.pop(); if (this.onRestore) this.onRestore(i); }
      this.write(i);
    }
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
      const rd = this.hr ? this.hr[i] : this.rad;
      if (p[k + 1] < rd) {
        const sp = Math.hypot(v[k], v[k + 1], v[k + 2]);
        if (this.onImpact && -v[k + 1] > 5) this.onImpact(i, -v[k + 1]);
        p[k + 1] = rd;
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
    if (moved || this.dirty) {
      const am = this.mesh.instanceMatrix; am.needsUpdate = true; this.dirty = false;
      if (this.ready && this.dmax >= this.dmin && am.clearUpdateRanges) { am.clearUpdateRanges(); am.addUpdateRange(this.dmin * 16, (this.dmax - this.dmin + 1) * 16); }
      this.ready = true; this.dmin = 1e9; this.dmax = -1;
    }
  }
  /** mirror-fold slam: throw active bodies near c down & inward */
  slam(c, R, speed) {
    let n = 0;
    for (const i of this.active) { const k = i * 3; const dx = c.x - this.p[k], dz = c.z - this.p[k + 2]; if (Math.hypot(dx, dz) > R) continue; this.v[k] = dx * 0.6; this.v[k + 2] = dz * 0.6; this.v[k + 1] = -speed; n++; }
    return n;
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
  tm.colorSpace = THREE.SRGBColorSpace; te.colorSpace = THREE.SRGBColorSpace; tm.anisotropy = 8;
  return [tm, te];
}

/* ====== world layout ====== */
export const NB = 31, CEN = 15, PITCH = 64;
let LIM = 15;
const land0 = (i, j) => { const u = i - CEN, v = j - CEN; return i >= 0 && j >= 0 && i < NB && j < NB && Math.abs(u) <= LIM && Math.abs(v) <= LIM && Math.abs(u) + Math.abs(v) <= 21 && !(v === 4 || v === 5); };
const PARK = { x0: -96, x1: 96, z0: -416, z1: -32 };
const inPark = (x, z, m = 0) => x > PARK.x0 - m && x < PARK.x1 + m && z > PARK.z0 - m && z < PARK.z1 + m;
const PONDS = [{ x: 0, z: -190, rx: 42, rz: 26 }, { x: -52, z: -345, rx: 20, rz: 13 }];
export const ROUNDS = [[32, -32], [224, -160], [-224, 160], [416, -352], [-480, -224]];
const nearRound = (x, z, r) => ROUNDS.some(([a, b]) => Math.hypot(x - a, z - b) < r);
const LMC = new Set(['0,-5', '2,-3', '-2,-3', '2,0', '-2,1']);
function district(u, v) {
  if (u >= 6 && u <= 9 && v >= -9 && v <= -6) return 'airport';
  if (u >= -5 && u <= -4 && v === -8) return 'stadium';
  if (u <= -6 && v >= 7) return 'forest';
  if (u >= 11 && v <= -9) return 'forest';
  if (u <= -12 && v <= -4 && v >= -12) return 'indus';
  if (v >= 12 && u >= -3 && u <= 4) return 'mid';
  if (u >= 6 && v >= -3 && v <= 6 && v !== 4 && v !== 5) return 'hills';
  if (Math.abs(u) <= 1 && v >= -6 && v <= -1) return 'park';
  if ((u >= 5 && v >= 7) || (u <= -8 && v >= -9 && v <= -3)) return 'indus';
  if ((Math.abs(u) <= 3 && v >= -7 && v <= 3) || (Math.abs(u) <= 2 && v >= 6 && v <= 8)) return 'downtown';
  if (Math.hypot(u, v * 0.9) < 8.2) return 'mid';
  return 'resid';
}
const PAL = {
  downtown: [0xa4a9b0, 0x86a9c8, 0x667a92, 0xe3d8c4, 0xd9c3a0, 0x8f8a82, 0x5d6d85, 0xcfd6df, 0x6a3a2c, 0x24242c, 0x9a4a3a, 0xe9e9ee, 0x3a8f9a, 0xb08a4a],
  mid: [0xb89a7a, 0xa65a40, 0xd9c3a0, 0xe3d8c4, 0x9c7a5e, 0xc9b6a0, 0x8f8a82],
  resid: [0xc9a58b, 0xe8d9b8, 0xb86a55, 0xd7c6a0, 0x9fb7a0, 0xc4a4b0, 0xa8b6c9],
  indus: [0x8a8f93, 0x9a7a5a, 0x6f7a80, 0xa8a08c],
  airport: [0xe4e6ea, 0xc8ccd2, 0xaab4c0],
  stadium: [0xd8d4c8, 0xb8c0cc],
  hills: [0xd9b890, 0xc4745a, 0xe8d9b8, 0x9fb7a0, 0xb8a090],
};
const hk = (x, z) => Math.floor((x + 1024) / 32) * 128 + Math.floor((z + 1024) / 32);

/* ====== the city ====== */
export class City {
  constructor(scene, rng = mulberry32(1337), opts = {}) {
    this.scene = scene; this.rng = rng; LIM = opts.lite ? 9 : 15; this.lite = !!opts.lite; F = opts.F || (opts.lite ? 1 : 2); CW = CW0 / F; CH = CH0 / F;
    this.buildings = []; this.hash = new Map(); this.destroyed = 0; this.total = 0;
    this.pending = []; this.dustCb = null; this.blocks = []; this.paths = []; this.fountains = []; this.lamps = []; this.ponds = PONDS;
    this.overlay = [];
    this.buildGround(); this.buildBlocks(); this.buildOverlays(); this.buildPark(); this.buildRoundabouts();
    this.buildBridges(); this.buildBuildings(); this.buildTrees(); this.buildCars();
  }
  isLand(i, j) { return land0(i, j); }
  onLand(x, z) { return land0(Math.floor((x + 32) / PITCH) + CEN, Math.floor((z + 32) / PITCH) + CEN); }

  /* ---- ground tiles ---- */
  tileTexture() {
    const S = 512, k = S / PITCH, c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d'); const rnd = mulberry32(5);
    const X = v => (v + 32) * k;
    g.fillStyle = '#2b2c30'; g.fillRect(0, 0, S, S);
    for (let i = 0; i < 1800; i++) { g.fillStyle = `rgba(${rnd() < .5 ? 255 : 0},${rnd() < .5 ? 255 : 0},${rnd() < .5 ? 255 : 0},${rnd() * 0.06})`; g.fillRect(rnd() * S, rnd() * S, 4, 4); }
    // sidewalk + pavement
    g.fillStyle = '#a2a19b'; g.fillRect(X(-25), X(-25), 50 * k, 50 * k);
    g.fillStyle = '#6f6e6a'; g.fillRect(X(-23), X(-23), 46 * k, 46 * k);
    // curb line
    g.fillStyle = '#c9c8c2'; g.fillRect(X(-25), X(-25), 50 * k, 0.4 * k); g.fillRect(X(-25), X(24.6), 50 * k, 0.4 * k); g.fillRect(X(-25), X(-25), 0.4 * k, 50 * k); g.fillRect(X(24.6), X(-25), 0.4 * k, 50 * k);
    // center lines on tile edges
    g.fillStyle = '#d6a92a';
    g.fillRect(0, X(-25), 0.4 * k, 50 * k); g.fillRect(S - 0.4 * k, X(-25), 0.4 * k, 50 * k);
    g.fillRect(X(-25), 0, 50 * k, 0.4 * k); g.fillRect(X(-25), S - 0.4 * k, 50 * k, 0.4 * k);
    // lane dashes
    g.fillStyle = '#e8e8e8';
    for (const o of [-28.4, 28.4]) for (let t = -22; t < 22; t += 8) { g.fillRect(X(o - 0.12), X(t), 0.25 * k, 3.5 * k); g.fillRect(X(t), X(o - 0.12), 3.5 * k, 0.25 * k); }
    // crosswalks (4 corners, outside block)
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) for (let q = 0; q < 4; q++) {
      const a = 28.8 + q * 1.0;
      g.fillRect(X(sx > 0 ? a : -a - 0.6), X(sz > 0 ? 25.8 : -28), 0.6 * k, 2.2 * k);
      g.fillRect(X(sx > 0 ? 25.8 : -28), X(sz > 0 ? a : -a - 0.6), 2.2 * k, 0.6 * k);
    }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t;
  }
  buildGround() {
    const pos = [], uv = [], idx = [], nrm = []; let n = 0; this.cells = [];
    for (let i = 0; i < NB; i++) for (let j = 0; j < NB; j++) {
      if (!land0(i, j)) continue; const cx = (i - CEN) * PITCH, cz = (j - CEN) * PITCH, h = PITCH / 2; this.cells.push([cx, cz]);
      pos.push(cx - h, 0, cz - h, cx + h, 0, cz - h, cx + h, 0, cz + h, cx - h, 0, cz + h);
      uv.push(0, 1, 1, 1, 1, 0, 0, 0); for (let q = 0; q < 4; q++) nrm.push(0, 1, 0);
      idx.push(n, n + 2, n + 1, n, n + 3, n + 2); n += 4;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nrm, 3)); g.setIndex(idx);
    this.ground = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: this.tileTexture(), roughness: 0.93, side: THREE.DoubleSide }));
    this.scene.add(this.ground);
    // seawall under every land cell
    const wall = new THREE.InstancedMesh(new THREE.BoxGeometry(PITCH, 6, PITCH), new THREE.MeshStandardMaterial({ color: 0x77766f, roughness: 1 }), this.cells.length);
    const m = new THREE.Matrix4(); this.cells.forEach(([x, z], k) => { m.makeTranslation(x, -3.05, z); wall.setMatrixAt(k, m); }); this.scene.add(wall);
    // ocean
    this.ocean = new THREE.Mesh(new THREE.PlaneGeometry(14000, 14000).rotateX(-Math.PI / 2), new THREE.MeshPhongMaterial({ color: 0x1b4766, shininess: 160, specular: 0xffc080 }));
    this.ocean.position.y = -0.8; this.scene.add(this.ocean);
  }

  /* ---- blocks / flat overlays ---- */
  ov(x, z, sx, sz, color, y = 0.06, ry = 0) { this.overlay.push({ x, z, sx, sz, color, y, ry }); }
  buildBlocks() {
    const rnd = this.rng;
    for (let i = 0; i < NB; i++) for (let j = 0; j < NB; j++) {
      if (!land0(i, j)) continue; const u = i - CEN, v = j - CEN, bx = u * PITCH, bz = v * PITCH, kind = district(u, v);
      this.blocks.push({ bx, bz, kind, u, v });
      if (kind === 'park') continue;
      if (kind === 'airport') {
        this.ov(bx, bz, PITCH, PITCH, 0x8fa87a, 0.05);
        if (v === -9 || v === -7) { this.ov(bx, bz, PITCH, 22, 0x2c2c30, 0.08); this.ov(bx, bz, PITCH, 0.8, 0xf0f0f0, 0.1); for (let k = -28; k <= 28; k += 8) this.ov(bx + k, bz, 3.5, 0.6, 0xf0f0f0, 0.1); this.ov(bx - 27, bz, 1, 18, 0xf0f0f0, 0.1); }
        else if (v === -8) { this.ov(bx, bz, PITCH, 10, 0x3a3a3e, 0.08); this.ov(bx, bz, PITCH, 0.4, 0xffd23a, 0.1); this.ov(bx, bz + 16, 46, 14, 0x55555a, 0.07); }
        else this.ov(bx, bz, 46, 40, 0x55555a, 0.07);
        continue;
      }
      if (kind === 'stadium') { this.ov(bx + (u === -5 ? 32 : -32), bz, 70, 54, 0x4f7a3a, 0.07); for (let a = 0; a < 3; a++) this.ov(bx + (u === -5 ? 32 : -32), bz, 80 - a * 14, 12, 0x6a7a60, 0.065 + a * 0.01); continue; }
      if (kind === 'forest') {
        this.ov(bx, bz, PITCH, PITCH, 0x3d6b30, 0.05);
        if (u === -8 && v === 9 || u === -9 && v === 8 || u === -7 && v === 10) this.ov(bx, bz, 54, 44, 0x1f4f7a, 0.09);
        else if (rnd() < 0.5) this.ov(bx, bz + 8, PITCH, 4, 0x8a7a5a, 0.08);
        continue;
      }
      if (kind === 'hills') {
        this.ov(bx, bz, PITCH, PITCH, 0xc2b48a, 0.05);
        this.ov(bx, bz, PITCH, 11, 0x3a3a3e, 0.08); this.ov(bx, bz, 11, PITCH, 0x3a3a3e, 0.08);
        for (let k = 0; k < 7; k++) { const a = rnd() * 6.283, cx = bx + (rnd() - 0.5) * 40, cz = bz + (rnd() - 0.5) * 40; for (let sgm = 0; sgm < 5; sgm++) { const aa = a + sgm * 0.45, px = cx + Math.cos(aa) * sgm * 5, pz = cz + Math.sin(aa) * sgm * 5; this.ov(px, pz, 8, 3.2, 0x2e2e32, 0.075, -aa); } }
        continue;
      }
      if (kind === 'resid') {
        this.ov(bx, bz, 46, 46, new THREE.Color().setHSL(0.25 + rnd() * 0.05, 0.4, 0.28 + rnd() * 0.06));
        for (const o of [-8.4, 8.4]) { this.ov(bx, bz + o, 46, 7.5, 0x3a3a3e, 0.075); this.ov(bx + o, bz, 7.5, 46, 0x3a3a3e, 0.075); this.ov(bx, bz + o, 46, 0.25, 0xddd6a0, 0.09); this.ov(bx + o, bz, 0.25, 46, 0xddd6a0, 0.09); }
      } else if (kind === 'indus') {
        this.ov(bx, bz, 46, 46, 0x7b7a75);
        if (v === 9) { this.ov(bx, bz, PITCH, 14, 0x57534c, 0.09); for (const o of [-3.2, 3.2]) this.ov(bx, bz + o, PITCH, 0.35, 0x9a9a9a, 0.11); }
      } else { this.ov(bx, bz, 46, 16, 0x2e2e32, 0.08); this.ov(bx, bz, 16, 46, 0x2e2e32, 0.08); this.ov(bx, bz, 46, 0.3, 0xe8e0a0, 0.1); this.ov(bx, bz, 0.3, 46, 0xe8e0a0, 0.1); }
    }
  }
  buildOverlays() {
    const g = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
    const m = new THREE.MeshStandardMaterial({ roughness: 0.95, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 });
    const mesh = new THREE.InstancedMesh(g, m, this.overlay.length); const M = new THREE.Matrix4(), c = new THREE.Color();
    this.overlay.forEach((o, k) => { M.compose(new THREE.Vector3(o.x, o.y, o.z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), o.ry || 0), new THREE.Vector3(o.sx, 1, o.sz)); mesh.setMatrixAt(k, M); mesh.setColorAt(k, c.set(o.color)); });
    mesh.frustumCulled = false; this.scene.add(mesh);
  }
  buildPark() {
    const W = PARK.x1 - PARK.x0, D = PARK.z1 - PARK.z0, k = 5.3, cv = document.createElement('canvas'); cv.width = Math.round(W * k); cv.height = Math.round(D * k);
    const g = cv.getContext('2d'), rnd = mulberry32(21); const X = x => (x - PARK.x0) * k, Z = z => (z - PARK.z0) * k;
    g.fillStyle = '#3d6a2c'; g.fillRect(0, 0, cv.width, cv.height);
    for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(${rnd() < .5 ? '70,120,50' : '30,80,30'},0.2)`; g.beginPath(); g.arc(rnd() * cv.width, rnd() * cv.height, (3 + rnd() * 14) * k * 0.5, 0, 7); g.fill(); }
    g.fillStyle = 'rgba(130,170,80,0.35)'; for (const [x, z, a, b] of [[-55, -110, 30, 40], [58, -300, 32, 36], [50, -80, 20, 26], [-60, -250, 24, 30]]) { g.beginPath(); g.ellipse(X(x), Z(z), a * k, b * k, 0.3, 0, 7); g.fill(); }
    const mk = pts => { this.paths.push(pts); g.strokeStyle = '#cdbd97'; g.lineWidth = 3.4 * k; g.lineCap = g.lineJoin = 'round'; g.beginPath(); pts.forEach(([a, b], q) => q ? g.lineTo(X(a), Z(b)) : g.moveTo(X(a), Z(b))); g.stroke(); };
    for (const P of PONDS) { const ring = []; for (let a = 0; a <= 6.4; a += 0.25) ring.push([P.x + Math.cos(a) * (P.rx + 6), P.z + Math.sin(a) * (P.rz + 6)]); mk(ring); }
    mk([[-94, -412], [-60, -330], [-52, -270], [-30, -220], [-10, -190]]); mk([[94, -412], [60, -330], [48, -270], [34, -220], [20, -190]]);
    mk([[-94, -36], [-60, -100], [-40, -160], [-30, -190]]); mk([[94, -36], [60, -100], [40, -160], [30, -190]]);
    mk([[0, -412], [0, -330], [0, -260], [0, -215]]); mk([[0, -36], [0, -100], [0, -150]]); mk([[-94, -190], [-60, -190], [-42, -190]]); mk([[94, -190], [60, -190], [42, -190]]);
    for (const P of PONDS) { g.fillStyle = '#2a4f66'; g.beginPath(); g.ellipse(X(P.x), Z(P.z), P.rx * k, P.rz * k, 0, 0, 7); g.fill(); g.strokeStyle = '#8a8a7c'; g.lineWidth = k; g.stroke(); }
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    const geo = new THREE.PlaneGeometry(W, D).rotateX(-Math.PI / 2);
    const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: t, roughness: 0.95, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -6 }));
    mesh.position.set((PARK.x0 + PARK.x1) / 2, 0.1, (PARK.z0 + PARK.z1) / 2); this.scene.add(mesh);
    for (const P of PONDS) { const w = new THREE.Mesh(new THREE.CircleGeometry(1, 48).rotateX(-Math.PI / 2), new THREE.MeshPhongMaterial({ color: 0x2a6a8c, shininess: 160, specular: 0xffc080, transparent: true, opacity: 0.85 })); w.scale.set(P.rx, 1, P.rz); w.position.set(P.x, 0.2, P.z); this.scene.add(w); }
  }
  lake(x, z) { return this.blocks.some(B => B.kind === 'forest' && ((B.u === -8 && B.v === 9) || (B.u === -9 && B.v === 8) || (B.u === -7 && B.v === 10)) && Math.abs(x - B.bx) < 28 && Math.abs(z - B.bz) < 23); }
  distToPath(x, z) {
    let best = 1e9;
    for (const pts of this.paths) for (let i = 0; i < pts.length - 1; i++) {
      const [ax, az] = pts[i], [bx, bz] = pts[i + 1]; const dx = bx - ax, dz = bz - az;
      const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1)));
      best = Math.min(best, Math.hypot(x - ax - dx * t, z - az - dz * t));
    }
    return best;
  }
  buildRoundabouts() {
    const asp = new THREE.MeshStandardMaterial({ color: 0x2b2c30, roughness: 0.9, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -8 });
    const grass = new THREE.MeshStandardMaterial({ color: 0x3f7a30, roughness: 1, polygonOffset: true, polygonOffsetFactor: -5, polygonOffsetUnits: -10 });
    const line = new THREE.MeshBasicMaterial({ color: 0xdddddd, polygonOffset: true, polygonOffsetFactor: -5, polygonOffsetUnits: -10 });
    ROUNDS.forEach(([x, z], k) => {
      if (!this.onLand(x, z) || !this.onLand(x + 20, z + 20) || !this.onLand(x - 20, z - 20)) { return; }
      const a = new THREE.Mesh(new THREE.CircleGeometry(23, 48).rotateX(-Math.PI / 2), asp); a.position.set(x, 0.12, z);
      const l = new THREE.Mesh(new THREE.RingGeometry(14.5, 14.8, 48).rotateX(-Math.PI / 2), line); l.position.set(x, 0.14, z);
      const gi = new THREE.Mesh(new THREE.CircleGeometry(9.5, 40).rotateX(-Math.PI / 2), grass); gi.position.set(x, 0.16, z);
      this.scene.add(a, l, gi);
      if (k === 0 || k === 2) {
        const basin = new THREE.Mesh(new THREE.CylinderGeometry(6.5, 7, 1.3, 24), new THREE.MeshStandardMaterial({ color: 0xb8b3a6, roughness: 0.8 })); basin.position.set(x, 0.7, z);
        const water = new THREE.Mesh(new THREE.CircleGeometry(5.8, 24).rotateX(-Math.PI / 2), new THREE.MeshPhongMaterial({ color: 0x3a8cb8, shininess: 120, specular: 0xffffff })); water.position.set(x, 1.3, z);
        const col = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 1.1, 5, 10), basin.material); col.position.set(x, 3.4, z);
        this.scene.add(basin, water, col); this.fountains.push({ x, z });
      }
    });
  }
  buildBridges() {
    const zA = 224, zB = 352, len = zB - zA + 6, zc = (zA + zB) / 2; this.bridges = [];
    const deckM = new THREE.MeshStandardMaterial({ color: 0x35363b, roughness: 0.85 }), railM = new THREE.MeshStandardMaterial({ color: 0xb9bcc2, roughness: 0.6, metalness: 0.4 });
    const towerM = new THREE.MeshStandardMaterial({ color: 0xc0462f, roughness: 0.5, metalness: 0.5 });
    for (let k = -16; k <= 15; k++) {
      const x = k * PITCH + 32;
      const ok = r => land0(k + CEN, r + CEN) || land0(k + 1 + CEN, r + CEN); if (!ok(3) || !ok(6)) continue;
      const grand = k === 0; if (!grand && ((k + 13) % 3 !== 0)) continue;
      const deck = new THREE.Mesh(new THREE.BoxGeometry(14, 1.4, len), deckM); deck.position.set(x, 0.4, zc); this.scene.add(deck);
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.05, len), new THREE.MeshBasicMaterial({ color: 0xd6a92a })); stripe.position.set(x, 1.12, zc); this.scene.add(stripe);
      for (const s of [-1, 1]) { const r = new THREE.Mesh(new THREE.BoxGeometry(0.6, 1.4, len), railM); r.position.set(x + s * 6.8, 1.6, zc); this.scene.add(r); }
      for (let p = 0; p < 4; p++) { const pier = new THREE.Mesh(new THREE.BoxGeometry(5, 8, 3), railM); pier.position.set(x, -3, zA + (p + 0.5) * (zB - zA) / 4); this.scene.add(pier); }
      this.bridges.push(x);
      if (grand) {
        const zt1 = zA + 26, zt2 = zB - 26, H = 84;
        for (const s of [-1, 1]) for (const zt of [zt1, zt2]) {
          for (const dz of [-1, 1]) { const leg = new THREE.Mesh(new THREE.BoxGeometry(3, H, 3), towerM); leg.position.set(x + s * 10, H / 2, zt + dz * 2.5); this.scene.add(leg); }
          for (const hh of [30, 58, H - 2]) { const bm = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.4, 8), towerM); bm.position.set(x + s * 10, hh, zt); this.scene.add(bm); }
        }
        for (const hh of [H - 4]) for (const zt of [zt1, zt2]) { const cb = new THREE.Mesh(new THREE.BoxGeometry(23, 2.6, 2.6), towerM); cb.position.set(x, hh, zt); this.scene.add(cb); }
        const cableM = new THREE.MeshStandardMaterial({ color: 0xd8d8dc, metalness: 0.6, roughness: 0.4 }), hang = [];
        for (const s of [-1, 1]) {
          const pts = []; for (let q = 0; q <= 24; q++) { const t = q / 24; pts.push(new THREE.Vector3(x + s * 10, 6 + (H - 4 - 6) * (2 * t - 1) ** 2, zt1 + (zt2 - zt1) * t)); }
          this.scene.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, 0.5, 6), cableM));
          for (let q = 1; q < 24; q++) hang.push(pts[q].x, pts[q].y, pts[q].z, pts[q].x, 1.8, pts[q].z);
          for (const [zt, dz] of [[zt1, -1], [zt2, 1]]) { const bs = []; for (let q = 0; q <= 8; q++) { const t = q / 8; bs.push(new THREE.Vector3(x + s * 10, H - 4 - (H - 6) * t, zt + dz * 40 * t)); } this.scene.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(bs), 20, 0.4, 5), cableM)); }
        }
        const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(hang, 3));
        this.scene.add(new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: 0xcfcfd6 })));
      }
    }
  }

  /* ---- buildings ---- */
  buildBuildings() {
    const rnd = this.rng, specs = [];
    const CWo = CW0, add = (kind, x0, z0, nx, nz, nf, col, col2, per) => specs.push({ x0, z0, nx: nx * F, nz: nz * F, nf: nf * F, kind, col: col || PAL[kind][(rnd() * PAL[kind].length) | 0], col2, per });
    for (const B of this.blocks) {
      const { bx, bz, kind, u, v } = B; if (kind === 'park') continue;
      const dd = Math.hypot(u, v + 2), t = Math.max(0, 1 - dd / 9);
      if (kind === 'forest') continue;
      if (kind === 'downtown' && LMC.has(u + ',' + v)) continue;
      if (kind === 'airport') {
        if (v === -8) { if (u === 7) add('airport', bx - 24, bz + 14, 8, 3, 3); if (u === 8) { add('airport', bx - 26, bz + 14, 4, 3, 2); add('airport', bx + 6, bz + 14, 5, 3, 2); } }
        else if (rnd() < 0.7) { add('airport', bx - 18 + rnd() * 6, bz - 8, 5, 4, 2 + ((rnd() * 2) | 0)); if (u === 6 && v === -6) add('airport', bx + 12, bz + 8, 1, 1, 9); }
        continue;
      }
      if (kind === 'stadium') { const cx = bx + (u === -5 ? 32 : -32), cz = bz; add('stadium', cx - 38, cz - 30, 14, 2, 6); add('stadium', cx - 38, cz + 25, 14, 2, 6); add('stadium', cx - 38, cz - 25, 2, 18, 6); add('stadium', cx + 33, cz - 25, 2, 18, 6); continue; }
      if (kind === 'hills') { for (const [ox, oz] of [[-20, -20], [20, -20], [-20, 20], [20, 20], [0, 0]]) { if (rnd() < 0.3) continue; if (Math.abs(ox) < 5 && rnd() < 0.5) continue; add('hills', bx + ox - CWo + (rnd() - .5) * 4, bz + oz - CWo + (rnd() - .5) * 4, 2, 2, 1 + ((rnd() * 3) | 0)); } continue; }
      if (kind === 'downtown' || kind === 'mid') {
        for (const [ox, oz] of [[-14, -14], [14, -14], [-14, 14], [14, 14]]) {
          if (rnd() < 0.04) continue; const cx = bx + ox, cz = bz + oz; if (nearRound(cx, cz, 38)) continue;
          let nx = rnd() < 0.7 ? 3 : 4, nz = rnd() < 0.7 ? 3 : 4, nf;
          if (kind === 'downtown') { nf = 6 + Math.floor(Math.pow(rnd(), 1.3) * (8 + 34 * Math.pow(t, 1.1))); if (t > 0.5 && rnd() < 0.16) { nf = 42 + ((rnd() * 14) | 0); nx = nz = 4; } }
          else { nf = 3 + Math.floor(rnd() * 9); if (rnd() < 0.2) { nf = 2 + ((rnd() * 2) | 0); nx = 3; nz = 3; } }
          const w = nx * CWo, d = nz * CWo;
          add(kind, cx - w / 2 + (rnd() - 0.5) * (22 - w), cz - d / 2 + (rnd() - 0.5) * (22 - d), nx, nz, nf);
        }
      } else if (kind === 'resid') {
        for (const ox of [-16.7, 0, 16.7]) for (const oz of [-16.7, 0, 16.7]) {
          if (rnd() < 0.22) continue; const cx = bx + ox + (rnd() - 0.5) * 2, cz = bz + oz + (rnd() - 0.5) * 2; if (nearRound(cx, cz, 34)) continue;
          add('resid', cx - CWo, cz - CWo, 2, 2, 1 + ((rnd() * (rnd() < 0.15 ? 5 : 3)) | 0));
        }
      } else {
        for (const oz of [-13, 13]) {
          if (rnd() < 0.1) continue; const nz = rnd() < 0.5 ? 3 : 4, cx = bx + (rnd() - 0.5) * 10, cz = bz + oz; if (nearRound(cx, cz, 40)) continue;
          if (v === 9 && Math.abs(oz) < 8) continue;
          add('indus', cx - 3 * CWo, cz - nz * CWo / 2, 6, nz, 2 + ((rnd() * 2) | 0));
          if (rnd() < 0.35) add('indus', bx + (rnd() < 0.5 ? -20 : 20), cz + (oz > 0 ? 9 : -9) * 0, 1, 1, 10 + ((rnd() * 8) | 0));
        }
      }
    }
    // landmark towers (teal glass hotel, red/white banded tower, black tower with spire, brown tower)
    for (const B of this.blocks) {
      if (B.kind !== 'downtown') continue; const { u, v, bx, bz } = B;
      if (u === 0 && v === -5) add('downtown', bx - 8, bz - 8, 4, 4, 50, 0x2fb5a8);
      if (u === 2 && v === -3) add('downtown', bx - 8, bz - 8, 4, 4, 46, 0xd8d8de, 0xc23a2e, 4);
      if (u === -2 && v === -3) add('downtown', bx - 8, bz - 8, 4, 4, 44, 0x1e1e26);
      if (u === 2 && v === 0) add('downtown', bx - 8, bz - 8, 4, 4, 34, 0x7a3a28);
      if (u === -2 && v === 1) add('downtown', bx - 8, bz - 8, 4, 4, 38, 0x5a6a86, 0xe8c85a, 6);
    }
    let total = 0;
    for (const s of specs) {
      s.f1 = s.nf; s.f2 = s.nf; const nf0 = s.nf / F, nx0 = s.nx / F, nz0 = s.nz / F;
      if (nf0 > 13 && nx0 >= 3 && nz0 >= 3) { s.f1 = Math.floor(nf0 * (0.55 + rnd() * 0.15)) * F; if (nf0 > 26) s.f2 = Math.floor(nf0 * 0.86) * F; }
      s.mx = ((nx0 - 1) >> 1) * F; s.mz = ((nz0 - 1) >> 1) * F;
      s.idx = new Int32Array(s.nx * s.nz * s.nf).fill(-1); s.base = total; let cnt = 0;
      for (let ix = 0; ix < s.nx; ix++) for (let iz = 0; iz < s.nz; iz++) for (let iy = 0; iy < s.nf; iy++) {
        const tier = iy < s.f1 ? 0 : iy < s.f2 ? 1 : 2; let ok = true, xa = 0, xb = s.nx - 1, za = 0, zb = s.nz - 1, y0 = 0, y1 = s.f1 - 1;
        if (tier === 1) { xa = F; xb = s.nx - 1 - F; za = F; zb = s.nz - 1 - F; y0 = s.f1; y1 = s.f2 - 1; ok = ix >= xa && ix <= xb && iz >= za && iz <= zb; }
        if (tier === 2) { xa = s.mx; xb = s.mx + F - 1; za = s.mz; zb = s.mz + F - 1; y0 = s.f2; y1 = s.nf - 1; ok = ix >= xa && ix <= xb && iz >= za && iz <= zb; }
        if (tier === 0 && s.f1 === s.nf) y1 = s.nf - 1;
        if (!ok) continue;
        // hollow interior: keep outer walls, the floor of each tier and its roof layer (when F>1)
        if (F > 1 && ix > xa && ix < xb && iz > za && iz < zb && iy > y0 && iy < y1) continue;
        s.idx[(ix * s.nz + iz) * s.nf + iy] = total + cnt; cnt++;
      }
      s.count = cnt; total += cnt; s.alive = cnt;
    }
    this.total = total;
    const [tm, te] = windowTextures();
    this.sideMat = new THREE.MeshStandardMaterial({ map: tm, emissiveMap: te, emissive: 0xffffff, emissiveIntensity: 1.1, roughness: 0.7, metalness: 0.1 });
    const roof = new THREE.MeshStandardMaterial({ color: 0xbdbdbd, roughness: 0.9 });
    const mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), [this.sideMat, this.sideMat, roof, roof, this.sideMat, this.sideMat], total);
    mesh.frustumCulled = false; this.chunkMesh = mesh;
    this.chunks = new BodySet(mesh, total, CH * 0.5);
    this.cb = new Int32Array(total); this.cix = new Int16Array(total); this.ciz = new Int16Array(total); this.ciy = new Int16Array(total);
    const col = new THREE.Color();
    specs.forEach((s, bi) => {
      s.id = bi; s.w = s.nx * CW; s.d = s.nz * CW; s.h = s.nf * CH; s.cx = s.x0 + s.w / 2; s.cz = s.z0 + s.d / 2; s.r = Math.hypot(s.w, s.d) / 2;
      const bc = new THREE.Color(s.col);
      for (let ix = 0; ix < s.nx; ix++) for (let iz = 0; iz < s.nz; iz++) for (let iy = 0; iy < s.nf; iy++) {
        const c = s.idx[(ix * s.nz + iz) * s.nf + iy]; if (c < 0) continue;
        this.cb[c] = bi; this.cix[c] = ix; this.ciz[c] = iz; this.ciy[c] = iy;
        this.chunks.set(c, s.x0 + (ix + 0.5) * CW, (iy + 0.5) * CH, s.z0 + (iz + 0.5) * CW, 0, 0, 0, CW, CH, CW);
        if (s.col2 && ((iy / F / s.per) | 0) % 2) col.set(s.col2); else col.copy(bc); col.multiplyScalar(0.9 + rnd() * 0.2); mesh.setColorAt(c, col);
      }
      for (let hx = Math.floor((s.x0 + 1024) / 32); hx <= Math.floor((s.x0 + s.w + 1024) / 32); hx++)
        for (let hz = Math.floor((s.z0 + 1024) / 32); hz <= Math.floor((s.z0 + s.d + 1024) / 32); hz++) { const key = hx * 128 + hz; let l = this.hash.get(key); if (!l) this.hash.set(key, l = []); l.push(s); }
    });
    this.buildings = specs; mesh.instanceMatrix.needsUpdate = true; if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    this.scene.add(mesh);
    this.chunks.onImpact = (i, sp) => { const k = i * 3; if (this.dustCb) this.dustCb(this.chunks.p[k], 1, this.chunks.p[k + 2], sp); };
    this.chunks.onStep = i => this.crush(i);
    this.chunks.onRestore = i => { this.destroyed--; this.buildings[this.cb[i]].alive++; };
  }
  cell(b, ix, iz, iy) { if (ix < 0 || iz < 0 || iy < 0 || ix >= b.nx || iz >= b.nz || iy >= b.nf) return -1; return b.idx[(ix * b.nz + iz) * b.nf + iy]; }
  alive(b, ix, iz, iy) { const c = this.cell(b, ix, iz, iy); return c >= 0 && this.chunks.state[c] === 0; }
  queueCheck(c, delay) { this.pending.push({ c, t: delay }); }
  afterDetach(c) {
    this.destroyed++; const b = this.buildings[this.cb[c]]; b.alive--;
    const ix = this.cix[c], iz = this.ciz[c], iy = this.ciy[c], d = 0.1 + Math.random() * 0.15;
    for (const [a, bb, cc] of [[0, 0, 1], [1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0]]) { const n = this.cell(b, ix + a, iz + bb, iy + cc); if (n >= 0 && this.chunks.state[n] === 0) this.queueCheck(n, d); }
  }
  detachChunk(c, vx, vy, vz, spin = 1) { if (this.chunks.detach(c, vx, vy, vz, spin)) { this.afterDetach(c); return true; } return false; }
  supported(c) {
    const b = this.buildings[this.cb[c]], ix = this.cix[c], iz = this.ciz[c], iy = this.ciy[c];
    if (iy === 0) return true; if (this.alive(b, ix, iz, iy - 1)) return true;
    for (const [a, bb] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (this.alive(b, ix + a, iz + bb, iy) && this.alive(b, ix + a, iz + bb, iy - 1)) return true;
    return false;
  }
  crush(i) {
    const S = this.chunks, k = i * 3; if (S.v[k + 1] > -7) return;
    const b = this.buildings[this.cb[i]];
    const c = this.cell(b, Math.floor((S.p[k] - b.x0) / CW), Math.floor((S.p[k + 2] - b.z0) / CW), Math.floor((S.p[k + 1] - CH * 0.5 - 0.2) / CH));
    if (c >= 0 && S.state[c] === 0) { this.detachChunk(c, S.v[k] * 0.55, S.v[k + 1] * 0.55, S.v[k + 2] * 0.55, 1); if (this.dustCb && Math.random() < 0.5) this.dustCb(S.p[k], S.p[k + 1], S.p[k + 2], 6); S.v[k + 1] *= 0.7; }
  }
  update(dt) {
    for (let i = this.pending.length - 1; i >= 0; i--) {
      const q = this.pending[i]; if (!q) continue; q.t -= dt; if (q.t > 0) continue;
      this.pending[i] = this.pending[this.pending.length - 1]; this.pending.pop();
      const c = q.c; if (this.chunks.state[c] !== 0) continue;
      if (!this.supported(c)) { const k = c * 3, S = this.chunks; this.detachChunk(c, (Math.random() - 0.5) * 5, -1, (Math.random() - 0.5) * 5, 0.6); if (this.dustCb && Math.random() < 0.3) this.dustCb(S.p[k], S.p[k + 1], S.p[k + 2], 5); }
    }
    if (this.pending.length > 8000) this.pending.length = 8000;
    this.chunks.update(dt); this.trees.update(dt); this.cars.update(dt); this.trains.update(dt);
  }

  /* ---- queries ---- */
  solidAt(x, y, z) {
    const l = this.hash.get(hk(x, z)); if (!l) return null;
    for (const b of l) {
      if (x < b.x0 || z < b.z0 || x > b.x0 + b.w || z > b.z0 + b.d || y > b.h || y < 0) continue;
      const c = this.cell(b, Math.floor((x - b.x0) / CW), Math.floor((z - b.z0) / CW), Math.floor(y / CH));
      if (c >= 0 && this.chunks.state[c] === 0) return c;
    }
    return null;
  }
  raycast(o, d, max = 700, step = 2.2) {
    const p = new THREE.Vector3(); let prev = 0;
    for (let t = step; t <= max; t += step) {
      p.copy(o).addScaledVector(d, t);
      if (p.y <= 0) { const tt = d.y < 0 ? o.y / -d.y : t; return { point: o.clone().addScaledVector(d, Math.min(tt, t)), dist: tt, ground: true }; }
      if (this.solidAt(p.x, p.y, p.z) !== null) {
        let lo = prev, hi = t; for (let k = 0; k < 4; k++) { const m = (lo + hi) / 2; p.copy(o).addScaledVector(d, m); if (this.solidAt(p.x, p.y, p.z) !== null) hi = m; else lo = m; }
        return { point: o.clone().addScaledVector(d, hi), dist: hi, ground: false };
      }
      prev = t;
    }
    return null;
  }
  randomTarget(pos, radius) {
    const cands = []; for (const b of this.buildings) if (b.alive > 0 && Math.hypot(b.cx - pos.x, b.cz - pos.z) < radius + b.r) cands.push(b);
    if (!cands.length) return null; const b = cands[(Math.random() * cands.length) | 0]; let best = null;
    for (let tries = 0; tries < 10; tries++) { const c = b.base + ((Math.random() * b.count) | 0); if (this.chunks.state[c] !== 0 || this.cb[c] !== b.id) continue; const y = this.chunks.p[c * 3 + 1]; if (!best || y > best.y) best = new THREE.Vector3(this.chunks.p[c * 3], y, this.chunks.p[c * 3 + 2]); }
    return best;
  }
  get sets() { return [this.trees, this.cars, this.trains]; }

  /* ---- damage ---- */
  blast(c, R, force) {
    const S = this.chunks; let n = 0; const R2 = R * R;
    for (const b of this.buildings) {
      if (b.alive <= 0) continue;
      const dx = Math.max(b.x0 - c.x, 0, c.x - (b.x0 + b.w)), dz = Math.max(b.z0 - c.z, 0, c.z - (b.z0 + b.d)), dy = Math.max(0, c.y - b.h);
      if (dx * dx + dz * dz + dy * dy > R2) continue;
      const end = b.base + b.count;
      for (let i = b.base; i < end; i++) {
        if (S.state[i] !== 0) continue; const k = i * 3; const ex = S.p[k] - c.x, ey = S.p[k + 1] - c.y, ez = S.p[k + 2] - c.z;
        const d2 = ex * ex + ey * ey + ez * ez; if (d2 > R2) continue; const d = Math.sqrt(d2);
        if (d > R * 0.7 && Math.random() > 1 - (d / R - 0.7) / 0.3 * 0.95) continue;
        const kk = 1 - d / R, inv = 1 / (d + 0.001), sp = force * (0.3 + 0.7 * kk) * (0.55 + Math.random() * 0.9);
        if (this.detachChunk(i, ex * inv * sp, ey * inv * sp * 0.8 + force * 0.25 * kk + Math.random() * 6, ez * inv * sp, 1.4)) n++;
      }
    }
    for (const set of this.sets) { const P = set.p; for (let i = 0; i < set.n; i++) { if (set.state[i] !== 0) continue; const k = i * 3; const ex = P[k] - c.x, ey = P[k + 1] - c.y, ez = P[k + 2] - c.z; const d = Math.hypot(ex, ey, ez); if (d > R * 1.25) continue; const inv = 1 / (d + 0.01), sp = force * 0.6 * (1.2 - d / (R * 1.25)); set.detach(i, ex * inv * sp, Math.max(ey * inv, 0.3) * sp + 8, ez * inv * sp, 1.5); } }
    return n;
  }
  shockBand(c, r0, r1, maxH, force) {
    const S = this.chunks; let n = 0;
    for (const b of this.buildings) {
      if (b.alive <= 0) continue; const dd = Math.hypot(b.cx - c.x, b.cz - c.z); if (dd + b.r < r0 || dd - b.r > r1) continue;
      const end = b.base + b.count;
      for (let i = b.base; i < end; i++) {
        if (S.state[i] !== 0) continue; const k = i * 3; if (S.p[k + 1] > maxH) continue;
        const ex = S.p[k] - c.x, ez = S.p[k + 2] - c.z, d = Math.hypot(ex, ez); if (d < r0 || d > r1) continue;
        const inv = 1 / (d + 0.01), up = 0.6 + Math.random() * 0.8;
        if (this.detachChunk(i, ex * inv * force * 0.6, force * up * (1.2 - S.p[k + 1] / maxH * 0.6), ez * inv * force * 0.6, 1.4)) n++;
      }
    }
    for (const set of this.sets) for (let i = 0; i < set.n; i++) { if (set.state[i] !== 0) continue; const k = i * 3, ex = set.p[k] - c.x, ez = set.p[k + 2] - c.z, d = Math.hypot(ex, ez); if (d < r0 || d > r1) continue; const inv = 1 / (d + 0.01); set.detach(i, ex * inv * force * 0.7, force * 0.9, ez * inv * force * 0.7, 2); }
    return n;
  }
  pull(c, R, dt, strength, consumeR, onConsume) {
    const S = this.chunks; let consumed = 0;
    for (const b of this.buildings) {
      if (b.alive <= 0) continue; if (Math.hypot(b.cx - c.x, b.cz - c.z) - b.r > R) continue; const end = b.base + b.count;
      for (let i = b.base; i < end; i++) {
        if (S.state[i] !== 0) continue; const k = i * 3; const dx = c.x - S.p[k], dy = c.y - S.p[k + 1], dz = c.z - S.p[k + 2], d = Math.hypot(dx, dy, dz); if (d > R) continue;
        if (Math.random() < dt * (1.2 + 5 * (1 - d / R)) * strength) { const inv = 1 / (d + 0.01); this.detachChunk(i, dx * inv * 12 + (Math.random() - .5) * 6, 8 + Math.random() * 10, dz * inv * 12 + (Math.random() - .5) * 6, 1.5); }
      }
    }
    for (const set of this.sets) {
      for (let i = 0; i < set.n; i++) { if (set.state[i] !== 0) continue; const k = i * 3, dx = c.x - set.p[k], dz = c.z - set.p[k + 2]; if (Math.hypot(dx, dz) < R && Math.random() < dt * 3 * strength) set.detach(i, dx * 0.1, 12, dz * 0.1, 2); }
      for (const i of set.rubble) if (set.state[i] === 2) { const k = i * 3; if (Math.hypot(c.x - set.p[k], c.z - set.p[k + 2]) < R * 0.8 && Math.random() < dt * 2) { set.wake(i); set.v[k + 1] = 6; } }
      consumed += set.attract(c, R, 260 * strength, dt, consumeR, 0.55, onConsume);
    }
    for (const i of S.rubble) if (S.state[i] === 2) { const k = i * 3; if (Math.hypot(c.x - S.p[k], c.z - S.p[k + 2]) < R * 0.8 && Math.random() < dt * 2.5) { S.wake(i); S.v[k + 1] = 7; } }
    if (S.rubble.length > 6000 && Math.random() < 0.05) S.rubble = S.rubble.filter(i => S.state[i] === 2);
    consumed += S.attract(c, R, 300 * strength, dt, consumeR, 0.55, onConsume);
    return consumed;
  }

  /* ---- trees, cars, trains ---- */
  buildTrees() {
    const rnd = this.rng, pts = [];
    const nPark = this.lite ? 650 : 1300;
    for (let i = 0; i < 6000 && pts.length < nPark; i++) {
      const x = PARK.x0 + 4 + rnd() * (PARK.x1 - PARK.x0 - 8), z = PARK.z0 + 4 + rnd() * (PARK.z1 - PARK.z0 - 8);
      if (PONDS.some(P => ((x - P.x) / (P.rx + 5)) ** 2 + ((z - P.z) / (P.rz + 5)) ** 2 < 1)) continue;
      const n = Math.sin(x * 0.045) * Math.cos(z * 0.05) + Math.sin(x * 0.11 + z * 0.07) * 0.5; if (n < -0.25 && rnd() < 0.8) continue;
      if (this.distToPath(x, z) < 3.4) continue; pts.push([x, z]);
    }
    for (const B of this.blocks) {
      if (B.kind === 'park') continue;
      if (B.kind === 'resid') { for (const ox of [-16.7, 0, 16.7]) for (const oz of [-16.7, 0, 16.7]) for (const [sx, sz] of [[1, 1], [-1, -1]]) if (rnd() < 0.3) { const x = B.bx + ox + sx * 8.3, z = B.bz + oz + sz * 8.3; if (!nearRound(x, z, 26)) pts.push([x, z]); } }
      else for (let t = -22; t <= 22; t += 11) for (const s of [-1, 1]) { if (rnd() < 0.5) continue; for (const [x, z] of [[B.bx + t, B.bz + s * 26.4], [B.bx + s * 26.4, B.bz + t]]) if (!nearRound(x, z, 24)) pts.push([x, z]); }
    }
    for (const B of this.blocks) {
      if (B.kind === 'forest') { const nT = this.lite ? 60 : 160; for (let k = 0; k < nT; k++) { const x = B.bx + (rnd() - 0.5) * 62, z = B.bz + (rnd() - 0.5) * 62; if (this.lake(x, z)) continue; pts.push([x, z]); } }
      if (B.kind === 'hills') for (let k = 0; k < 14; k++) pts.push([B.bx + (rnd() - 0.5) * 60, B.bz + (rnd() - 0.5) * 60]);
    }
    ROUNDS.forEach(([x, z]) => { if (!this.onLand(x, z) || !this.onLand(x + 20, z + 20)) return; for (let a = 0; a < 6; a++) pts.push([x + Math.cos(a * 1.05) * 6.5, z + Math.sin(a * 1.05) * 6.5]); });
    const trunk = new THREE.CylinderGeometry(0.35, 0.5, 4, 6).toNonIndexed(); trunk.translate(0, 2, 0);
    const crown = new THREE.IcosahedronGeometry(3.2, 1); crown.scale(1, 1.25, 1); crown.translate(0, 6.4, 0);
    const paint = (g, hex) => { const c = new THREE.Color(hex); const a = new Float32Array(g.attributes.position.count * 3); for (let i = 0; i < a.length; i += 3) { a[i] = c.r; a[i + 1] = c.g; a[i + 2] = c.b; } g.setAttribute('color', new THREE.BufferAttribute(a, 3)); };
    paint(trunk, 0x5a3d26); paint(crown, 0x4f8a3a);
    const mesh = new THREE.InstancedMesh(mergeGeometries([trunk, crown]), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, flatShading: true }), pts.length); mesh.frustumCulled = false;
    const set = new BodySet(mesh, pts.length, 2.5), col = new THREE.Color();
    pts.forEach(([x, z], i) => { const s = 0.8 + rnd() * 0.9; set.set(i, x, 0.1, z, 0, rnd() * 6, 0, s, s * (0.9 + rnd() * 0.4), s); col.setHSL(0.24 - rnd() * 0.1 + (rnd() < 0.12 ? -0.12 : 0), 0.45 + rnd() * 0.2, 0.45 + rnd() * 0.15); mesh.setColorAt(i, col.multiplyScalar(2.1)); });
    mesh.instanceMatrix.needsUpdate = true; mesh.instanceColor.needsUpdate = true; this.scene.add(mesh); this.trees = set;
  }
  buildCars() {
    const rnd = this.rng, HALF = Math.PI / 2;
    const paint = (g, hex) => { const c = new THREE.Color(hex); const a = new Float32Array(g.attributes.position.count * 3); for (let i = 0; i < a.length; i += 3) { a[i] = c.r; a[i + 1] = c.g; a[i + 2] = c.b; } g.setAttribute('color', new THREE.BufferAttribute(a, 3)); };
    const lower = new THREE.BoxGeometry(4.4, 0.9, 2).toNonIndexed(); lower.translate(0, 0.75, 0);
    const cab = new THREE.BoxGeometry(2.3, 0.75, 1.75).toNonIndexed(); cab.translate(-0.2, 1.55, 0); paint(lower, 0xffffff); paint(cab, 0x303a48);
    const N = this.lite ? 300 : 900, mesh = new THREE.InstancedMesh(mergeGeometries([lower, cab]), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.4, metalness: 0.5 }), N);
    mesh.frustumCulled = false; const set = new BodySet(mesh, N, 0.8), col = new THREE.Color(), cc = [0xc0392b, 0x2c6fbb, 0xe8e8e8, 0x222222, 0xe2b72f, 0x7a7f86, 0x2e8b57, 0xe07b1a];
    const lim = (LIM + 0.5) * PITCH;
    for (let i = 0; i < N; i++) {
      let x = 0, z = 0, ry = 0;
      for (let tries = 0; tries < 40; tries++) {
        const road = (Math.floor(rnd() * 26) - 13) * PITCH + 32, along = (rnd() * 2 - 1) * lim, lane = (rnd() < 0.5 ? -1 : 1) * (2 + rnd() * 3.2), horiz = rnd() < 0.5;
        x = horiz ? along : road + lane; z = horiz ? road + lane : along; ry = (horiz ? 0 : HALF) + (lane > 0 ? 0 : Math.PI);
        if (this.onLand(x, z) && !nearRound(x, z, 24)) break; x = 99999;
      }
      if (x === 99999) { x = 0; z = 99999; }
      set.set(i, x, 0.1, z, 0, ry, 0, 1, 1, 1); col.setHex(cc[(rnd() * cc.length) | 0]); mesh.setColorAt(i, col);
    }
    mesh.instanceMatrix.needsUpdate = true; mesh.instanceColor.needsUpdate = true; this.scene.add(mesh); this.cars = set;
    // freight trains on the industrial rail row
    const tg = new THREE.BoxGeometry(12, 3.2, 3).toNonIndexed(); tg.translate(0, 2.4, 0);
    const tm = new THREE.InstancedMesh(tg, new THREE.MeshStandardMaterial({ roughness: 0.6, metalness: 0.3 }), 40); tm.frustumCulled = false;
    const tset = new BodySet(tm, 40, 1.6), rails = this.blocks.filter(b => b.kind === 'indus' && b.v === 9);
    for (let i = 0; i < 40; i++) {
      if (!rails.length) { tset.set(i, 0, 0.1, 99999, 0, 0, 0, 1, 1, 1); continue; }
      const b = rails[(i / 4) | 0 % rails.length] || rails[0]; tset.set(i, b.bx - 28 + (i % 4) * 15, 0.5, b.bz + (i % 2 ? 1.7 : -1.7) * 0, 0, 0, 0, 1, 1, 1); tm.setColorAt(i, col.setHex([0xb23a2a, 0x3a5a8a, 0x6a6a5a, 0xc8922a][i % 4]));
    }
    tm.instanceMatrix.needsUpdate = true; if (tm.instanceColor) tm.instanceColor.needsUpdate = true; this.scene.add(tm); this.trains = tset;
    // street lamp positions
    const L = []; for (const B of this.blocks) for (const [ox, oz] of [[-24.5, -24.5], [24.5, -24.5], [-24.5, 24.5], [24.5, 24.5], [0, -26], [0, 26], [-26, 0], [26, 0]]) if (!nearRound(B.bx + ox, B.bz + oz, 24)) L.push(B.bx + ox, 3.6, B.bz + oz);
    this.lamps = new Float32Array(L);
  }
  /** mirror fold: lift everything in R into a swirling float */
  fold(c, R) {
    let n = 0; const S = this.chunks;
    for (const b of this.buildings) {
      if (b.alive <= 0 || Math.hypot(b.cx - c.x, b.cz - c.z) - b.r > R) continue; const end = b.base + b.count;
      for (let i = b.base; i < end; i++) { if (S.state[i] !== 0) continue; const k = i * 3, ex = S.p[k] - c.x, ez = S.p[k + 2] - c.z, d = Math.hypot(ex, ez); if (d > R) continue; const inv = 1 / (d + 1); if (this.detachChunk(i, -ez * inv * 14 + (Math.random() - .5) * 8, 26 + Math.random() * 22, ex * inv * 14 + (Math.random() - .5) * 8, 2)) n++; }
    }
    for (const set of this.sets) for (let i = 0; i < set.n; i++) { if (set.state[i] !== 0) continue; const k = i * 3; if (Math.hypot(set.p[k] - c.x, set.p[k + 2] - c.z) < R) set.detach(i, 0, 30 + Math.random() * 15, 0, 2); }
    return n;
  }
  slam(c, R, speed) { for (const set of [this.chunks, ...this.sets]) set.slam(c, R, speed); }
  /** snap: detach a random fraction of everything within R; returns [set,i] pairs to be erased */
  snap(c, R, frac) {
    const out = [], S = this.chunks;
    for (const b of this.buildings) {
      if (b.alive <= 0 || Math.hypot(b.cx - c.x, b.cz - c.z) - b.r > R) continue; const end = b.base + b.count;
      for (let i = b.base; i < end; i++) { if (S.state[i] !== 0 || Math.random() > frac) continue; const k = i * 3; if (Math.hypot(S.p[k] - c.x, S.p[k + 2] - c.z) > R) continue; if (this.detachChunk(i, 0, 1.5, 0, 0.2)) out.push([S, i]); }
    }
    for (const set of this.sets) for (let i = 0; i < set.n; i++) { if (set.state[i] !== 0 || Math.random() > frac) continue; const k = i * 3; if (Math.hypot(set.p[k] - c.x, set.p[k + 2] - c.z) < R && set.detach(i, 0, 1.5, 0, 0.2)) out.push([set, i]); }
    return out;
  }
  rewind(c, R) { const res = []; for (const set of [this.chunks, ...this.sets]) { for (const i of set.rewind(c, R)) res.push([set, i]); } return res; }
  stats() { return { destroyed: this.destroyed, total: this.total, pct: this.total ? this.destroyed / this.total : 0 }; }
}

/* ====== sky with presets ====== */
export function buildSky(scene) {
  const U = { sun: { value: new THREE.Vector3(0.5, 0.2, -0.85) }, horizon: { value: new THREE.Vector3(1, .62, .36) }, mid: { value: new THREE.Vector3(.55, .38, .58) }, top: { value: new THREE.Vector3(.08, .12, .3) }, cloudA: { value: new THREE.Vector3(.95, .5, .35) }, cloudB: { value: new THREE.Vector3(.4, .28, .45) }, stars: { value: 0.7 }, sunGlow: { value: 1 } };
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false, uniforms: U,
    vertexShader: `varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
    fragmentShader: `
      varying vec3 vD; uniform vec3 sun, horizon, mid, top, cloudA, cloudB; uniform float stars, sunGlow;
      float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
      float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
      float fbm(vec2 p){ float a=.5, s=0.; for(int i=0;i<5;i++){ s+=a*n(p); p*=2.03; a*=.5;} return s; }
      void main(){
        vec3 d = normalize(vD); float y = max(d.y, 0.0);
        vec3 c = mix(horizon, mid, smoothstep(0.0,0.25,y)); c = mix(c, top, smoothstep(0.18,0.8,y));
        float s = max(dot(d, normalize(sun)),0.0);
        c += (vec3(1.0,0.55,0.25) * pow(s, 8.0) * 0.8 + vec3(1.0,0.85,0.6) * pow(s, 220.0) * 3.0) * sunGlow;
        if(d.y > 0.0){ vec2 uv = d.xz / (d.y + 0.18) * 1.6; float cl = smoothstep(0.45,0.8,fbm(uv + 3.0)); vec3 cc = mix(cloudA, cloudB, smoothstep(0.0,0.6,y)); c = mix(c, cc*(0.8+0.5*pow(s,2.0)), cl*0.75*smoothstep(0.0,0.12,y)); }
        float st = step(0.9965, h(floor(d.xz/(d.y+0.3)*220.))) * smoothstep(0.35,0.7,y); c += st*stars;
        if(d.y < 0.0) c = mix(horizon*0.8, top*0.5, smoothstep(0.0,-0.4,d.y));
        gl_FragColor = vec4(c,1.0);
      }`,
  });
  const m = new THREE.Mesh(new THREE.SphereGeometry(6000, 32, 24), mat); m.renderOrder = -10; scene.add(m);
  m.set = p => { U.sun.value.copy(p.sun); U.horizon.value.set(...p.horizon); U.mid.value.set(...p.mid); U.top.value.set(...p.top); U.cloudA.value.set(...p.cloudA); U.cloudB.value.set(...p.cloudB); U.stars.value = p.stars; U.sunGlow.value = p.sunGlow; };
  return m;
}
