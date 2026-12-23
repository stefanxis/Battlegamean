import * as THREE from 'three';
import { BossLite } from './bosses2.js';

/* Two more original bosses, 3 skills each.
   GLACIERON   - floating crystal colossus: Spear Rain, Freeze Beam, Cryo Nova
   TEMPESTOR   - living storm front:       Lightning Barrage, Cyclone Hunt, Thunder Sweep */
const clamp = THREE.MathUtils.clamp, V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const bas = (c, o = 1) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c[0], c[1], c[2]), transparent: true, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });

/* shared: sweeping beam from the mouth across the player's flank */
function beamAttack(boss, A, dt, o) {
  const C = boss.ctx, fx = C.fx, P = C.player, M = boss.mouth();
  if (A.phase === 0) { A.lock = true; fx.doShake(0.3 + A.t * 0.2); fx.flashLight(M, o.light, 300 * A.t, 0.12); if (A.t > 1.8) { A.phase = 1; A.t = 0; C.sfx.rumble(3.4, 1); C.sfx.boom(4, 1); boss.clearMarks(); } return; }
  const s = clamp(A.t / 3, 0, 1), G = A.T0.clone().lerp(A.T1, s * s * (3 - 2 * s)), dir = G.clone().sub(M).normalize(), hit = C.city.raycast(M, dir, 2000, 3), H = hit ? hit.point : G.clone(), len = M.distanceTo(H);
  fx.addBolt(M, H, o.col, 0.08, 0, 0.03, 9); fx.addBolt(M, H, [4, 4, 4], 0.08, 0, 0.02, 3);
  for (let i = 0; i < 40; i++) { const tt = Math.random() * len, p = M.clone().addScaledVector(dir, tt); fx.add.emit(p.x + (Math.random() - .5) * 14, p.y + (Math.random() - .5) * 14, p.z + (Math.random() - .5) * 14, dir.x * 150, dir.y * 150, dir.z * 150, 0.3, 8, 1, o.col, [o.col[0] * .2, o.col[1] * .2, o.col[2] * .2], 0.8, 0.2, 0); }
  A.tick -= dt; fx.doShake(1); if (A.tick <= 0) { A.tick = 0.08; C.city.blast(H, 24, 70); fx.explosion(H, 12, o.pal, { noRing: true }); }
  const seg = H.clone().sub(M), tt = clamp(P.pos.clone().sub(M).dot(seg) / seg.lengthSq(), 0, 1), cp = M.clone().addScaledVector(seg, tt); if (cp.distanceTo(P.pos) < 26) C.hurt(240 * dt);
  if (A.t > 3) boss.finish();
}
function beamInit(boss, A, col) {
  const P = boss.ctx.player.pos, l = Math.hypot(P.x - boss.pos.x, P.z - boss.pos.z) || 1, px = -(P.z - boss.pos.z) / l, pz = (P.x - boss.pos.x) / l;
  A.T0 = V(P.x - px * 170, 0, P.z - pz * 170); A.T1 = V(P.x + px * 170, 0, P.z + pz * 170); boss.mark(A.T0, 14, col); boss.mark(A.T1, 14, col);
}
/* shared: telegraphed ground strikes */
function strikeInit(boss, A, n, r, col, rad = 200) {
  const P = boss.ctx.player.pos; A.pts = [];
  for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, d = i === 0 ? 0 : 30 + Math.random() * rad, p = V(P.x + Math.cos(a) * d, 0, P.z + Math.sin(a) * d); A.pts.push({ p, m: boss.mark(p, r, col), at: 1.6 + i * 0.28, done: false }); }
}
function strikeRun(boss, A, r, pal, onHit) {
  const C = boss.ctx, fx = C.fx, P = C.player; fx.doShake(0.3);
  for (const q of A.pts) if (!q.done && A.t >= q.at) { q.done = true; boss.scene.remove(q.m); onHit(q.p); C.explode(V(q.p.x, 6, q.p.z), r * 0.9, 105, pal, true, true); fx.addRing(V(q.p.x, 2, q.p.z), 0xffffff, r * 2.6, 0.5); fx.doShake(1.2); if (Math.hypot(P.pos.x - q.p.x, P.pos.z - q.p.z) < r + 6 && P.pos.y < 90) C.hurt(210); }
  if (A.t > 1.6 + A.pts.length * 0.28 + 1.4) boss.finish();
}

/* ================= GLACIERON ================= */
export class Glacieron extends BossLite {
  constructor(scene, ctx) {
    super(scene, ctx, { hp: 30000, R: 105, dist: 540, alt: 150, names: ['⚠ SPEAR RAIN — หนีวงฟ้าบนพื้น!', '⚠ FREEZE BEAM — ออกจากแนวลำแสง!', '⚠ CRYO NOVA — กระโดดข้ามคลื่นน้ำแข็ง!'] }); this.walk = 0.55;
    const ice = new THREE.MeshStandardMaterial({ color: 0x9fd8ff, roughness: 0.12, metalness: 0.2, emissive: 0x2a6aff, emissiveIntensity: 0.55, flatShading: true, transparent: true, opacity: 0.92 }), dk = new THREE.MeshStandardMaterial({ color: 0x244a78, roughness: 0.3, flatShading: true });
    this.coreMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 3.4, 4.6) });
    const mk = (g, m, x, y, z, p = this.group) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); p.add(o); return o; };
    mk(new THREE.OctahedronGeometry(1, 0), ice, 0, 0, 0).scale.set(62, 98, 62); mk(new THREE.IcosahedronGeometry(26, 0), this.coreMat, 0, 8, 0);
    this.head = new THREE.Group(); this.head.position.set(0, 96, 20); this.group.add(this.head); mk(new THREE.OctahedronGeometry(1, 0), ice, 0, 0, 0, this.head).scale.set(24, 32, 26);
    for (const s of [-1, 1]) { mk(new THREE.BoxGeometry(8, 5, 4), this.coreMat, s * 8, 2, 20, this.head); mk(new THREE.ConeGeometry(7, 48, 5), dk, s * 18, 30, -4, this.head).rotation.z = -s * 0.5; }
    this.shards = []; for (let i = 0; i < 14; i++) { const m = mk(new THREE.ConeGeometry(9, 56 + (i % 3) * 18, 5), i % 2 ? ice : dk, 0, 0, 0); this.shards.push(m); }
    this.arms = [-1, 1].map(s => { const a = new THREE.Group(); a.position.set(s * 62, 20, 0); this.group.add(a); mk(new THREE.BoxGeometry(22, 80, 22), ice, 0, -40, 0, a); mk(new THREE.OctahedronGeometry(30, 0), dk, 0, -92, 0, a); return a; });
    this.light = new THREE.PointLight(0x70c0ff, 0, 700, 1.4); this.group.add(this.light);
  }
  mouth() { return this.head.localToWorld(V(0, -4, 22)); }
  anim() {
    const t = this.time, A = this.attack; this.shards.forEach((m, i) => { const a = t * 0.8 + i / 14 * 6.283, r = 96 + (i % 3) * 10; m.position.set(Math.cos(a) * r, Math.sin(t * 1.3 + i) * 24 + (i % 2 ? 40 : -20), Math.sin(a) * r); m.rotation.set(Math.sin(a) * 1.2, 0, -Math.cos(a) * 1.2 + 0.3); });
    this.arms.forEach((a, i) => { a.rotation.x = A && A.kind === 2 && A.phase === 0 ? -2.6 * Math.min(1, A.t / 1.2) : (i ? 1 : -1) * Math.sin(t * 1.4) * 0.25; });
    this.group.position.y = this.pos.y + Math.sin(t * 0.8) * 10; this.coreMat.color.setRGB(1.6 + this.hurt * 6, 3.4, 4.6); this.light.intensity = 300 + (A ? 700 : 0);
    if (Math.random() < 0.5) this.ctx.fx.add.emit(this.pos.x + (Math.random() - .5) * 140, this.pos.y + (Math.random() - .5) * 120, this.pos.z + (Math.random() - .5) * 140, 0, -12, 0, 1.4, 5, 0.4, [2.4, 3.6, 4.6], [0.4, 0.7, 1], 0.7, 0.2, 0);
  }
  init(A) {
    const C = this.ctx; C.sfx.charge(2, 1);
    if (A.kind === 0) strikeInit(this, A, 10, 38, [1.4, 3, 4.4]); else if (A.kind === 1) beamInit(this, A, [1.4, 3, 4.4]); else { A.lock = true; this.mark(V(this.pos.x, 0, this.pos.z), 120, [1.4, 3, 4.4]); }
  }
  runAttack(dt) {
    const A = this.attack, C = this.ctx, fx = C.fx, P = C.player; A.t += dt;
    if (A.kind === 0) strikeRun(this, A, 38, 'ice', p => { const sp = new THREE.Mesh(new THREE.ConeGeometry(14, 120, 6), bas([2, 3.4, 4.6], 0.7)); sp.position.set(p.x, 60, p.z); this.scene.add(sp); let h = 0; const iv = setInterval(() => { h += 0.03; sp.material.opacity = Math.max(0, 0.7 - h * 2.4); if (h > 0.35) { clearInterval(iv); this.scene.remove(sp); } }, 30); });
    else if (A.kind === 1) beamAttack(this, A, dt, { light: 0x70c0ff, col: [1.6, 3.4, 4.6], pal: 'ice' });
    else if (A.phase === 0) { fx.doShake(0.3 + A.t * 0.4); if (A.t > 1.4) { A.phase = 1; A.t = 0; this.clearMarks(); const c = V(this.pos.x, 0, this.pos.z); C.explode(c.clone(), 60, 140, 'ice', true, true); fx.flash(0.5, '#d0f0ff'); fx.doShake(3.5); C.sfx.boom(6, 1); A.c = c; A.prev = 0; A.hit = false; A.ring = new THREE.Mesh(new THREE.TorusGeometry(1, 0.1, 6, 64).rotateX(Math.PI / 2), bas([1.6, 3.4, 4.6], 0.8)); A.ring.position.set(c.x, 4, c.z); this.scene.add(A.ring); } }
    else { const r = A.t * 340, c = A.c; A.ring.scale.set(r, r * 0.25, r); A.ring.material.opacity = Math.max(0, 0.8 - r / 560); C.city.shockBand(c, A.prev, r + 14, 120, 85); fx.addRing(V(c.x, 2, c.z), 0xaee4ff, r, 0.15); fx.doShake(1.2); const dd = Math.hypot(P.pos.x - c.x, P.pos.z - c.z); if (Math.abs(dd - r) < 28 && P.pos.y < 36 && !A.hit) { A.hit = true; C.hurt(280); } A.prev = r - 10; if (r > 560) { this.scene.remove(A.ring); this.finish(); } }
  }
}

/* ================= TEMPESTOR ================= */
export class Tempestor extends BossLite {
  constructor(scene, ctx) {
    super(scene, ctx, { hp: 28000, R: 110, dist: 620, alt: 300, names: ['⚠ LIGHTNING BARRAGE — หนีวงฟ้าผ่า!', '⚠ CYCLONE HUNT — ทอร์นาโดไล่ล่า!', '⚠ THUNDER SWEEP — ออกจากแนวสายฟ้า!'] }); this.walk = 0.7;
    const cloud = new THREE.MeshStandardMaterial({ color: 0x4a5266, roughness: 1, emissive: 0x20284a, emissiveIntensity: 0.6, flatShading: true }), dark = new THREE.MeshStandardMaterial({ color: 0x20242e, roughness: 1, flatShading: true });
    this.eyeMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(3.4, 3.6, 4.6) });
    this.puffs = []; for (let i = 0; i < 26; i++) { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 1), i % 4 ? cloud : dark); const a = i / 26 * 6.283, r = i < 6 ? 0 : 36 + (i % 5) * 14; m.userData = { a, r, s: 38 + (i % 4) * 12 - (i < 6 ? -22 : 0), h: (i % 3) * 22 - 20 }; this.group.add(m); this.puffs.push(m); }
    this.head = new THREE.Group(); this.head.position.set(0, 20, 60); this.group.add(this.head); const ey = new THREE.Mesh(new THREE.SphereGeometry(16, 14, 10), this.eyeMat); ey.scale.set(1.6, 0.8, 0.8); this.head.add(ey);
    this.light = new THREE.PointLight(0x9ab8ff, 0, 900, 1.3); this.group.add(this.light); this.tornados = [];
  }
  mouth() { return this.head.localToWorld(V(0, -10, 12)); }
  anim(dt) {
    const t = this.time; this.puffs.forEach(m => { const u = m.userData, a = u.a + t * 0.25 * (u.r ? 1 : 0); m.position.set(Math.cos(a) * u.r, u.h + Math.sin(t * 0.9 + u.a * 3) * 9, Math.sin(a) * u.r); m.scale.setScalar(u.s * (1 + Math.sin(t * 1.4 + u.a) * 0.06)); });
    this.eyeMat.color.setRGB(3.4 + this.hurt * 6, 3.6, 4.6); this.light.intensity = (Math.random() < 0.06 ? 3000 : 200) + (this.attack ? 500 : 0);
    if (Math.random() < 0.18) { const f = this.pos.clone().add(V((Math.random() - .5) * 160, -20, (Math.random() - .5) * 160)); this.ctx.fx.addBolt(f, V(f.x + (Math.random() - .5) * 60, 0, f.z + (Math.random() - .5) * 60), [2.4, 3, 4.6], 0.15, 0, 0.3, 1.2); }
    for (let i = this.tornados.length - 1; i >= 0; i--) this.stepTornado(i, dt);
  }
  stepTornado(i, dt) {
    const T = this.tornados[i], C = this.ctx, P = C.player; T.t += dt; const d = V(P.pos.x - T.m.position.x, 0, P.pos.z - T.m.position.z), L = d.length() || 1; d.divideScalar(L); T.m.position.addScaledVector(d, 85 * dt);
    T.m.rotation.y += dt * 9; T.m.position.y = 0; C.fx.doShake(0.25); C.city.blast(V(T.m.position.x, 14, T.m.position.z), 28, 80); if (Math.random() < 0.3) C.fx.dust(T.m.position.x, 4, T.m.position.z, 6, 22);
    for (let k = 0; k < 6; k++) { const a = Math.random() * 6.28, r = 20 * Math.random(), h = Math.random() * 130; C.fx.add.emit(T.m.position.x + Math.cos(a) * r * (1 + h / 60), h, T.m.position.z + Math.sin(a) * r * (1 + h / 60), -Math.sin(a) * 90, 20, Math.cos(a) * 90, 0.5, 4, 0.4, [1.6, 2.2, 3.4], [0.4, 0.5, 0.7], 0.6, 0.3, 0); }
    if (Math.hypot(P.pos.x - T.m.position.x, P.pos.z - T.m.position.z) < 34 + P.pos.y * 0.2 && P.pos.y < 140) C.hurt(160 * dt);
    if (T.t > 7) { this.scene.remove(T.m); this.tornados.splice(i, 1); }
  }
  dispose() { super.dispose(); for (const T of this.tornados) this.scene.remove(T.m); }
  init(A) {
    const C = this.ctx; C.sfx.charge(2, 0.8);
    if (A.kind === 0) strikeInit(this, A, 12, 30, [2.4, 3, 4.6], 230); else if (A.kind === 1) { A.lock = false; A.n = 0; } else beamInit(this, A, [2.4, 3, 4.6]);
  }
  runAttack(dt) {
    const A = this.attack, C = this.ctx, fx = C.fx, P = C.player; A.t += dt;
    if (A.kind === 0) strikeRun(this, A, 30, 'bolt', p => fx.addBolt(V(p.x + 20, 700, p.z), V(p.x, 0, p.z), [3, 3.4, 4.6], 0.3, 0, 0.15, 5));
    else if (A.kind === 1) { fx.doShake(0.2); if (A.n < 3 && A.t > 1.2 + A.n * 1.1) { A.n++; const a = Math.random() * 6.28, m = new THREE.Mesh(new THREE.CylinderGeometry(34, 4, 150, 12, 1, true).translate(0, 75, 0), bas([1.4, 2, 3.4], 0.35)); m.position.set(P.pos.x + Math.cos(a) * 320, 0, P.pos.z + Math.sin(a) * 320); this.scene.add(m); this.tornados.push({ m, t: 0 }); C.sfx.rumble(2, 1); } if (A.t > 5.5) this.finish(); }
    else beamAttack(this, A, dt, { light: 0x9ab8ff, col: [2.4, 3.2, 4.6], pal: 'bolt' });
  }
}
