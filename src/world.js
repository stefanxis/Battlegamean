import * as THREE from 'three';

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
    this.key = new Float64Array(MAXI); this.top = new Int32Array(MAXI); this.col = new Float32Array(MAXI * 3); this.gone = new Uint8Array(MAXI);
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
    this.falling.push({ i, t: 0 }); const t = this.top[i]; if (t >= 0 && !this.gone[t]) { this.gone[t] = 1; this.falling.push({ i: t, t: 0 }); }
    if (this.fxBudget > 0) { this.fxBudget--; this.fx.dust(this.bx[i], Math.min(30, this.bh[i] * 0.4), this.bz[i], 6, 14); if (Math.random() < 0.3) this.fx.addFire(new THREE.Vector3(this.bx[i], 3, this.bz[i]), 7); }
  }
  /** apply fn(i) -> bool to each building near a point (rough 2D reject first) */
  scan(cx, cz, rad, fn) {
    this.fxBudget = 40; let n = 0;
    for (let i = 0; i < this.n; i++) { if (this.gone[i] || this.top[i] === -2) continue; const dx = this.bx[i] - cx, dz = this.bz[i] - cz; if (dx * dx + dz * dz > (rad + 70) * (rad + 70)) continue; if (fn(i, dx, dz)) { this.kill(i); n++; } }
    return n;
  }
  blast(c, R) { return this.scan(c.x, c.z, R, (i, dx, dz) => { const ex = Math.max(0, Math.abs(dx) - this.bw[i] / 2), ez = Math.max(0, Math.abs(dz) - this.bd[i] / 2); const ey = Math.max(0, c.y - this.bh[i] * 1.2); return ex * ex + ez * ez + ey * ey < R * R * 1.1; }); }
  band(c, r0, r1, maxH) { return this.scan(c.x, c.z, r1, (i, dx, dz) => { const d = Math.hypot(dx, dz); return d >= r0 - 20 && d <= r1 + 20 && this.by[i] < maxH; }); }
  disc(c, R, prob) { return this.scan(c.x, c.z, R, (i, dx, dz) => Math.hypot(dx, dz) < R && Math.random() < prob); }
  update(cam, dt) {
    const cx = Math.floor(cam.x / CELL), cz = Math.floor(cam.z / CELL);
    this.land.position.set(Math.round(cam.x / CELL) * CELL, -0.05, Math.round(cam.z / CELL) * CELL);
    if (cx !== this.cx || cz !== this.cz) this.gen(cam.x, cam.z);
    if (this.falling.length) {
      for (let k = this.falling.length - 1; k >= 0; k--) { const f = this.falling[k]; f.t += dt; const u = Math.min(1, f.t / 0.9); this.write(f.i, 1 - u * u, u); if (u >= 1) { this.write(f.i, 0.0001, 0); this.falling.splice(k, 1); } }
      this.mesh.instanceMatrix.needsUpdate = true;
    }
  }
}
