import * as THREE from 'three';
import { BodySet } from './city.js';

/* Endless streamed far-field city. World is bounded at +-WORLD_HALF (1000 km across).
   Buildings are generated deterministically from their grid coordinates, only the ones near the
   camera exist as instances, and they can be destroyed (state kept in `dead`). */
export const WORLD_HALF = 500000;
const CELL = 256, LOT = 128, RADIUS = 3900, HALFN = Math.ceil(RADIUS / CELL), HOLE = 1340, MAXI = 9000;

function hash(ix, iz, s) { let h = Math.imul(ix | 0, 374761393) ^ Math.imul(iz | 0, 668265263) ^ Math.imul(s | 0, 1274126177); h = Math.imul(h ^ (h >>> 13), 1103515245); h ^= h >>> 16; return (h >>> 0) / 4294967296; }
function vnoise(x, z, s) { const ix = Math.floor(x), iz = Math.floor(z), fx = x - ix, fz = z - iz, u = fx * fx * (3 - 2 * fx), v = fz * fz * (3 - 2 * fz); const a = hash(ix, iz, s), b = hash(ix + 1, iz, s), c = hash(ix, iz + 1, s), d = hash(ix + 1, iz + 1, s); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; }
function density(x, z) { return 0.55 * vnoise(x / 14000, z / 14000, 7) + 0.3 * vnoise(x / 4200, z / 4200, 11) + 0.15 * vnoise(x / 1300, z / 1300, 13); }

function wallTex(emissive) {
  const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
  g.fillStyle = emissive ? '#000' : '#d8d4cc'; g.fillRect(0, 0, 64, 64);
  const wins = [[6, 6], [38, 6], [6, 38], [38, 38]];
  wins.forEach(([x, y], i) => { g.fillStyle = emissive ? (i === 2 ? '#000' : '#ffc070') : '#24313f'; g.fillRect(x, y, 20, 20); });
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; if (!emissive) t.colorSpace = THREE.SRGBColorSpace; else t.colorSpace = THREE.SRGBColorSpace; return t;
}
function groundTex() {
  const S = 512, c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d');
  g.fillStyle = '#7d7f7a'; g.fillRect(0, 0, S, S);
  for (let i = 0; i < 1600; i++) { const v = 105 + Math.random() * 40; g.fillStyle = `rgb(${v},${v + 2},${v - 4})`; g.fillRect(Math.random() * S, Math.random() * S, 3 + Math.random() * 10, 3 + Math.random() * 10); }
  g.fillStyle = '#2b2d31'; for (const p of [0, 256]) { g.fillRect(p - 14, 0, 28, S); g.fillRect(0, p - 14, S, 28); g.fillRect(p - 14 + S, 0, 28, S); g.fillRect(0, p - 14 + S, S, 28); }
  g.fillStyle = '#d8c060'; for (const p of [0, 256]) for (let k = 0; k < S; k += 32) { g.fillRect(p - 1, k, 2, 16); g.fillRect(k, p - 1, 16, 2); }
  g.fillStyle = '#5a5c60'; for (const p of [0, 256]) { g.fillRect(p - 18, 0, 4, S); g.fillRect(p + 14, 0, 4, S); g.fillRect(0, p - 18, S, 4); g.fillRect(0, p + 14, S, 4); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.repeat.set(36, 36); return t;
}

export class FarWorld {
  constructor(scene, fx) {
    this.scene = scene; this.fx = fx; this.dead = new Set(); this.falling = []; this.cx = 1e9; this.cz = 1e9; this.n = 0; this.killed = 0;
    this.bx = new Float32Array(MAXI); this.bz = new Float32Array(MAXI); this.bw = new Float32Array(MAXI); this.bd = new Float32Array(MAXI); this.bh = new Float32Array(MAXI); this.by = new Float32Array(MAXI);
    this.cg = new Array(30000); this.cc = new Int16Array(30000 * 3); this.cb = new Uint8Array(30000); this.key = new Float64Array(MAXI); this.top = new Int32Array(MAXI); this.col = new Float32Array(MAXI * 3); this.gone = new Uint8Array(MAXI);
    const map = wallTex(false), em = wallTex(true);
    this.mat = new THREE.MeshStandardMaterial({ map, emissiveMap: em, emissive: 0xffffff, emissiveIntensity: 0.6, roughness: 0.7, metalness: 0.25 });
    this.mat.onBeforeCompile = sh => {
      sh.vertexShader = sh.vertexShader.replace('#include <uv_vertex>', `#include <uv_vertex>
        vec3 isc = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
        float hz = abs(normal.x) > 0.5 ? isc.z : isc.x;
        vec2 wuv = abs(normal.y) > 0.5 ? vec2(0.02) : vec2(uv.x * hz / 8.0, uv.y * isc.y / 8.4);
        #ifdef USE_MAP
        vMapUv = wuv;
        #endif
        #ifdef USE_EMISSIVEMAP
        vEmissiveMapUv = wuv;
        #endif`);
    };
    this.mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0), this.mat, MAXI); this.mesh.count = 0; this.mesh.frustumCulled = false;
    this.mesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(MAXI * 3), 3); this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage); scene.add(this.mesh);
    // endless land plane with a hole where the hand-built island city stands
    const gt = groundTex();
    this.land = new THREE.Mesh(new THREE.PlaneGeometry(9216, 9216).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: gt, roughness: 0.95, metalness: 0 }));
    this.land.material.onBeforeCompile = sh => {
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWp = (modelMatrix * vec4(transformed, 1.0)).xyz;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp;').replace('void main() {', `void main() { if (abs(vWp.x) < ${HOLE.toFixed(1)} && abs(vWp.z) < ${HOLE.toFixed(1)}) discard;`);
    };
    this.land.position.y = -0.05; this.land.receiveShadow = false; scene.add(this.land);
    this.m = new THREE.Matrix4(); this.q = new THREE.Quaternion(); this.s = new THREE.Vector3(); this.p = new THREE.Vector3(); this.c = new THREE.Color();
    // physical block pool: far buildings that get hit break into blocks that fall, tumble and pile up
    const MC = 30000; this.MC = MC;
    this.cmesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), this.mat, MC); this.cmesh.frustumCulled = false; this.cmesh.count = MC;
    this.cmesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(MC * 3), 3); this.cmesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.bs = new BodySet(this.cmesh, MC, 4); this.bs.hr = new Float32Array(MC); for (let i = 0; i < MC; i++) { this.bs.state[i] = 3; this.bs.set(i, 0, -9999, 0, 0, 0, 0, 0, 0, 0); }
    this.free = []; for (let i = MC - 1; i >= 0; i--) this.free.push(i);
    this.groups = []; this.pend = []; this.ax = 0; this.az = 0; this.cmesh.position.set(0, 0, 0); scene.add(this.cmesh);
    this.bs.onImpact = (i, sp) => { if (sp > 22 && this.dustBudget > 0 && Math.random() < 0.12) { this.dustBudget--; const k = i * 3; this.fx.dust(this.bs.p[k] + this.ax, 2, this.bs.p[k + 2] + this.az, 5, 12); } };
    this.dustBudget = 0; this.hit = null;
  }
  /* turn building i into physical blocks; blocks near the hit point fly, the rest collapse when their support is gone */
  shatter(i) {
    const w = this.bw[i], d = this.bd[i], h = this.bh[i], t = this.top[i], th = t >= 0 ? this.bh[t] : 0;
    const nx = Math.max(3, Math.min(8, Math.round(w / 8))), nz = Math.max(3, Math.min(8, Math.round(d / 8))), nfm = Math.max(4, Math.min(26, Math.ceil(h / 7))), nft = th > 0 ? 3 : 0, nf = nfm + nft;
    const solid = (ix, iz, iy) => ix === 0 || iz === 0 || ix === nx - 1 || iz === nz - 1 || iy === 0 || iy === nfm - 1; let need = nft; for (let ix = 0; ix < nx; ix++) for (let iz = 0; iz < nz; iz++) for (let iy = 0; iy < nfm; iy++) if (solid(ix, iz, iy)) need++; if (need > this.free.length) { const g = this.groups.shift(); if (g) for (const c of g.ids) { this.bs.kill(c); this.free.push(c); g.alive = false; } }
    if (need > this.free.length) return false;
    const bx = this.bx[i], bz = this.bz[i];
    if (this.groups.length === 0 && Math.hypot(bx - this.ax, bz - this.az) > 3000) { this.ax = bx; this.az = bz; this.cmesh.position.set(this.ax, 0, this.az); } else if (Math.hypot(bx - this.ax, bz - this.az) > 30000) return false;
    const g = { nx, nz, nf, nfm, ids: [], idx: new Int32Array(nx * nz * nf).fill(-1), alive: true, nxt: 0, hit: this.hit }; const cwx = w / nx, cwz = d / nz, chm = h / nfm, cht = th / Math.max(1, nft), S = this.bs, col = this.c.setRGB(this.col[i * 3], this.col[i * 3 + 1], this.col[i * 3 + 2]);
    const mk = (ix, iz, iy, x, y, z, sx, sy, sz) => { const c = this.free.pop(); g.idx[(ix * nz + iz) * nf + iy] = c; g.ids.push(c); S.state[c] = 0; S.hr[c] = sy / 2; S.set(c, x - this.ax, y, z - this.az, 0, 0, 0, sx, sy, sz); this.cmesh.setColorAt(c, col.clone().multiplyScalar(0.92 + Math.random() * 0.16)); this.cb[c] = 0; this.cg[c] = g; this.cc[c * 3] = ix; this.cc[c * 3 + 1] = iz; this.cc[c * 3 + 2] = iy; };
    for (let ix = 0; ix < nx; ix++) for (let iz = 0; iz < nz; iz++) for (let iy = 0; iy < nfm; iy++) if (solid(ix, iz, iy)) mk(ix, iz, iy, bx - w / 2 + (ix + 0.5) * cwx, (iy + 0.5) * chm, bz - d / 2 + (iz + 0.5) * cwz, cwx, chm, cwz);
    const mx = (nx - 1) >> 1, mz = (nz - 1) >> 1; for (let k = 0; k < nft; k++) mk(mx, mz, nfm + k, bx, h + (k + 0.5) * cht, bz, w * 0.62, cht, d * 0.62);
    this.cmesh.instanceMatrix.needsUpdate = true; this.cmesh.instanceColor.needsUpdate = true; this.groups.push(g);
    // initial damage: blocks inside the blast detach with an outward impulse; at least some ground blocks so the rest follows
    const hit = this.hit, S2 = this.bs; let any = 0;
    const out = (c, f) => { const k = c * 3, ex = S2.p[k] + this.ax - (hit ? hit.c.x : bx), ez = S2.p[k + 2] + this.az - (hit ? hit.c.z : bz), dd = Math.hypot(ex, ez) + 0.01, sp = (hit ? hit.f : 30) * f * (0.5 + Math.random() * 0.8); this.detach(g, c, ex / dd * sp, 6 + Math.random() * 14 + sp * 0.25, ez / dd * sp, 1.2); };
    for (const c of g.ids) { const k = c * 3; if (hit && hit.c.distanceTo(this.p.set(S2.p[k] + this.ax, S2.p[k + 1], S2.p[k + 2] + this.az)) < hit.R * 0.55) { out(c, 1); any++; } }
    if (!any) for (const c of g.ids) if (this.cc[c * 3 + 2] === 0 && Math.random() < 0.6) { out(c, 0.25); any++; }
    return true;
  }
  detach(g, c, vx, vy, vz, spin) {
    if (!this.bs.detach(c, vx, vy, vz, spin)) return false;
    const ix = this.cc[c * 3], iz = this.cc[c * 3 + 1], iy = this.cc[c * 3 + 2];
    for (const [a, b, e] of [[0, 0, 1], [1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0]]) { const n = this.cell(g, ix + a, iz + b, iy + e); if (n >= 0 && this.bs.state[n] === 0) this.pend.push({ c: n, t: 0.12 + Math.random() * 0.2 }); }
    return true;
  }
  cell(g, ix, iz, iy) { if (ix < 0 || iz < 0 || iy < 0 || ix >= g.nx || iz >= g.nz || iy >= g.nf) return -1; return g.idx[(ix * g.nz + iz) * g.nf + iy]; }
  live(g, ix, iz, iy) { const c = this.cell(g, ix, iz, iy); return c >= 0 && this.bs.state[c] === 0; }
  supportedBlock(c) {
    const g = this.cg[c], ix = this.cc[c * 3], iz = this.cc[c * 3 + 1], iy = this.cc[c * 3 + 2]; if (iy === 0) return true; if (this.live(g, ix, iz, iy - 1)) return true;
    if (iy >= g.nfm) return false;
    for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (this.live(g, ix + a, iz + b, iy) && this.live(g, ix + a, iz + b, iy - 1)) return true; return false;
  }
  setWin(v) { this.mat.emissiveIntensity = v * 0.55; }
  gen(camX, camZ) {
    const cx = Math.floor(camX / CELL), cz = Math.floor(camZ / CELL); this.cx = cx; this.cz = cz; let n = 0;
    this.baseX = cx * CELL; this.baseZ = cz * CELL; this.mesh.position.set(this.baseX, 0, this.baseZ);
    const pal = [[.78, .76, .72], [.62, .66, .72], [.7, .62, .5], [.5, .56, .66], [.82, .8, .76], [.46, .5, .56], [.72, .5, .42]];
    for (let ix = cx - HALFN; ix <= cx + HALFN; ix++) for (let iz = cz - HALFN; iz <= cz + HALFN; iz++) {
      for (let lot = 0; lot < 4; lot++) {
        const lx = ix * CELL + (lot & 1) * LOT + LOT / 2, lz = iz * CELL + (lot >> 1) * LOT + LOT / 2;
        if (Math.abs(lx) < HOLE + 40 && Math.abs(lz) < HOLE + 40) continue; if (Math.abs(lx) > WORLD_HALF || Math.abs(lz) > WORLD_HALF) continue;
        if (Math.hypot(lx - camX, lz - camZ) > RADIUS) continue;
        const key = ((ix + 4096) * 8192 + (iz + 4096)) * 4 + lot; if (this.dead.has(key)) continue;
        const dn = density(lx, lz), r0 = hash(ix, iz, lot * 3 + 1), r1 = hash(ix, iz, lot * 3 + 2), r2 = hash(ix, iz, lot * 3 + 3);
        if (r0 < 0.1 - dn * 0.08) continue; if (n >= MAXI - 2) break;
        const w = 40 + r1 * 54, d = 40 + r2 * 54, h = 14 + Math.pow(hash(ix, iz, lot + 40), 2.0) * (30 + dn * dn * 520), ox = (hash(ix, iz, lot + 50) - .5) * 10, oz = (hash(ix, iz, lot + 60) - .5) * 10;
        const pc = pal[(hash(ix, iz, lot + 70) * pal.length) | 0], j = 0.85 + hash(ix, iz, lot + 80) * 0.3; let top = -1;
        const i = n++; this.bx[i] = lx + ox; this.bz[i] = lz + oz; this.bw[i] = w; this.bd[i] = d; this.bh[i] = h; this.by[i] = 0; this.key[i] = key; this.gone[i] = 0; this.top[i] = -1; this.col.set([pc[0] * j, pc[1] * j, pc[2] * j], i * 3);
        if (h > 90 && n < MAXI - 2) { top = n++; this.bx[top] = lx + ox; this.bz[top] = lz + oz; this.bw[top] = w * 0.62; this.bd[top] = d * 0.62; this.bh[top] = h * 0.35; this.by[top] = h; this.key[top] = key; this.gone[top] = 0; this.top[top] = -2; this.col.set([pc[0] * j * 0.9, pc[1] * j * 0.9, pc[2] * j], top * 3); this.top[i] = top; }
      }
    }
    this.n = n; this.mesh.count = n; this.falling.length = 0;
    for (let i = 0; i < n; i++) { this.write(i, 1, 0); this.mesh.setColorAt(i, this.c.setRGB(this.col[i * 3], this.col[i * 3 + 1], this.col[i * 3 + 2])); }
    this.mesh.instanceMatrix.needsUpdate = true; this.mesh.instanceColor.needsUpdate = true;
  }
  write(i, f, tilt) {
    this.p.set(this.bx[i] - this.baseX, this.by[i] * (this.top[i] === -2 ? 1 : 1), this.bz[i] - this.baseZ); this.s.set(this.bw[i], Math.max(0.001, this.bh[i] * f), this.bd[i]);
    this.q.setFromAxisAngle(this.p.set(1, 0, 0), 0); if (tilt) this.q.setFromEuler(new THREE.Euler(tilt * 0.12, 0, tilt * 0.08));
    this.p.set(this.bx[i] - this.baseX, this.by[i] * f, this.bz[i] - this.baseZ); this.m.compose(this.p, this.q, this.s); this.mesh.setMatrixAt(i, this.m);
  }
  kill(i) {
    if (this.gone[i]) return; this.gone[i] = 1; this.dead.add(this.key[i]); this.killed++;
    const t = this.top[i]; if (t >= 0 && !this.gone[t]) this.gone[t] = 1;
    if (this.shatter(i)) { this.write(i, 0.0001, 0); if (t >= 0) this.write(t, 0.0001, 0); this.mesh.instanceMatrix.needsUpdate = true; }
    else { this.falling.push({ i, t: 0 }); if (t >= 0) this.falling.push({ i: t, t: 0 }); }
    if (this.fxBudget > 0) { this.fxBudget--; this.fx.dust(this.bx[i], Math.min(30, this.bh[i] * 0.4), this.bz[i], 6, 14); if (Math.random() < 0.3) this.fx.addFire(new THREE.Vector3(this.bx[i], 3, this.bz[i]), 7); }
  }
  /** apply fn(i) -> bool to each building near a point (rough 2D reject first) */
  scan(cx, cz, rad, fn) {
    this.fxBudget = 40; this.dustBudget = 30; let n = 0;
    for (let i = 0; i < this.n; i++) { if (this.gone[i] || this.top[i] === -2) continue; const dx = this.bx[i] - cx, dz = this.bz[i] - cz; if (dx * dx + dz * dz > (rad + 70) * (rad + 70)) continue; if (fn(i, dx, dz)) { this.kill(i); n++; } }
    return n;
  }
  blast(c, R) { this.hit = { c: c.clone ? c.clone() : c, R, f: 45 }; return this.scan(c.x, c.z, R, (i, dx, dz) => { const ex = Math.max(0, Math.abs(dx) - this.bw[i] / 2), ez = Math.max(0, Math.abs(dz) - this.bd[i] / 2); const ey = Math.max(0, c.y - this.bh[i] * 1.2); return ex * ex + ez * ez + ey * ey < R * R * 1.1; }); }
  band(c, r0, r1, maxH) { this.hit = { c, R: 0, f: 55 }; return this.scan(c.x, c.z, r1, (i, dx, dz) => { const d = Math.hypot(dx, dz); return d >= r0 - 20 && d <= r1 + 20 && this.by[i] < maxH; }); }
  disc(c, R, prob) { this.hit = { c, R: 0, f: 40 }; return this.scan(c.x, c.z, R, (i, dx, dz) => Math.hypot(dx, dz) < R && Math.random() < prob); }
  update(cam, dt) {
    const cx = Math.floor(cam.x / CELL), cz = Math.floor(cam.z / CELL);
    this.land.position.set(Math.round(cam.x / CELL) * CELL, -0.05, Math.round(cam.z / CELL) * CELL);
    if (cx !== this.cx || cz !== this.cz) this.gen(cam.x, cam.z);
    for (let i = this.pend.length - 1; i >= 0; i--) { const q = this.pend[i]; q.t -= dt; if (q.t > 0) continue; this.pend[i] = this.pend[this.pend.length - 1]; this.pend.pop(); const c = q.c; if (this.bs.state[c] !== 0 || !this.cg[c] || !this.cg[c].alive) continue; if (!this.supportedBlock(c)) this.detach(this.cg[c], c, (Math.random() - .5) * 6, -1, (Math.random() - .5) * 6, 0.6); }
    if (this.pend.length > 6000) this.pend.length = 6000;
    this.bs.update(dt);
    if (this.falling.length) {
      for (let k = this.falling.length - 1; k >= 0; k--) { const f = this.falling[k]; f.t += dt; const u = Math.min(1, f.t / 0.9); this.write(f.i, 1 - u * u, u); if (u >= 1) { this.write(f.i, 0.0001, 0); this.falling.splice(k, 1); } }
      this.mesh.instanceMatrix.needsUpdate = true;
    }
  }
}
