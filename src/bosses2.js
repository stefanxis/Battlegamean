import * as THREE from 'three';

/* Two more original bosses, 3 skills each.
   EMBERWYRM  - coiled sky dragon:   Meteor Barrage, Inferno Breath, Dive Bomb
   STONEWARDEN - walking stone colossus: Ground Pound, Boulder Volley, Seismic Fissure */
const clamp = THREE.MathUtils.clamp, V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const bas = (c, o = 1) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c[0], c[1], c[2]), transparent: true, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });

export class BossLite {
  constructor(scene, ctx, o) {
    this.scene = scene; this.ctx = ctx; this.maxHp = o.hp; this.hp = o.hp; this.R = o.R; this.alive = true; this.dead = false; this.orbs = [];
    this.pos = V(); this.state = 'intro'; this.t = 0; this.time = 0; this.cd = 3; this.attack = null; this.last = -1; this.warn = ''; this.yaw = 0; this.dying = 0; this.marks = []; this.hurt = 0;
    this.group = new THREE.Group(); scene.add(this.group); this.names = o.names; this.dist = o.dist; this.alt = o.alt;
  }
  bob() { return 0; }
  mouth() { return this.pos.clone(); }
  contains(p, extra = 0) { return p.distanceTo(this.pos) < this.R + extra; }
  rayHit(o, d) { if (this.dead) return null; const oc = o.clone().sub(this.pos), b = oc.dot(d), cc = oc.dot(oc) - this.R * this.R, disc = b * b - cc; if (disc < 0) return null; const t = -b - Math.sqrt(disc); return t > 0 ? t : (-b + Math.sqrt(disc) > 0 ? 0.01 : null); }
  damage(a) { if (this.dead || this.state === 'intro') return; this.hp = Math.max(0, this.hp - a); this.hurt = 0.12; if (this.hp <= 0) { this.dead = true; this.state = 'dying'; this.dying = 0; this.attack = null; this.warn = ''; this.clearMarks(); this.ctx.sfx.rumble(5, 1); } }
  mark(p, r, col = [3, 0.4, 0.2]) { const m = new THREE.Mesh(new THREE.RingGeometry(r * 0.8, r, 40).rotateX(-Math.PI / 2), bas(col, 0.8)); m.position.set(p.x, Math.max(p.y, 0) + 1.2, p.z); this.scene.add(m); this.marks.push(m); return m; }
  clearMarks() { for (const m of this.marks) this.scene.remove(m); this.marks = []; }
  start(pp, ang = 0.4) { const d = V(Math.sin(ang), 0, -Math.cos(ang)); this.pos.copy(pp).addScaledVector(d, 1000); this.pos.y = this.alt + 200; this.state = 'intro'; this.t = 0; this.ctx.fx.flash(0.7, '#ffb080'); this.ctx.sfx.rumble(4, 1); }
  update(dt) {
    const C = this.ctx, P = C.player; this.time += dt; this.t += dt;
    const dx = P.pos.x - this.pos.x, dz = P.pos.z - this.pos.z, dist = Math.hypot(dx, dz);
    if (this.state !== 'dying') {
      let dy = Math.atan2(dx, dz) - this.yaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); this.yaw += dy * Math.min(1, dt * 1.6);
      if (!(this.attack && this.attack.lock)) { const want = this.dist + (this.attack ? this.attack.dd || 0 : 0), tx = P.pos.x - dx / (dist || 1) * want, tz = P.pos.z - dz / (dist || 1) * want, sp = (this.state === 'intro' ? 0.9 : 0.35) * 0.6 * this.walk; this.pos.x += (tx - this.pos.x) * Math.min(1, dt * sp); this.pos.z += (tz - this.pos.z) * Math.min(1, dt * sp); this.pos.y += (this.alt + this.bob() - this.pos.y) * Math.min(1, dt * 0.6); }
    }
    this.hurt = Math.max(0, this.hurt - dt); this.group.position.copy(this.pos); this.group.rotation.y = this.yaw; this.anim(dt);
    if (this.state === 'intro') { this.warn = ''; if (this.t > 5 || dist < 900) { this.state = 'idle'; this.t = 0; this.cd = 2.2; } return; }
    if (this.state === 'dying') return this.updateDying(dt);
    if (!this.attack) { this.warn = ''; this.cd -= dt; if (this.cd <= 0) this.begin(); } else this.runAttack(dt);
    for (let i = this.orbs.length - 1; i >= 0; i--) this.stepProjectile(i, dt);
    for (const m of this.marks) m.material.opacity = 0.5 + Math.sin(this.time * 14) * 0.3;
  }
  begin() { let k; do { k = (Math.random() * 3) | 0; } while (k === this.last); this.last = k; this.attack = { kind: k, phase: 0, t: 0, tick: 0, n: 0, lock: false }; this.warn = this.names[k]; this.init(this.attack); }
  finish() { this.attack = null; this.cd = this.hp / this.maxHp < 0.4 ? 1.5 : 2.6; this.warn = ''; this.clearMarks(); }
  stepProjectile() {}
  updateDying(dt) {
    const C = this.ctx, fx = C.fx; this.dying += dt; this.warn = '';
    if (Math.random() < dt * 9) { const p = this.pos.clone().add(V((Math.random() - .5) * this.R * 1.5, (Math.random() - .5) * this.R, (Math.random() - .5) * this.R * 1.5)); C.explode(p, 24 + Math.random() * 20, 30, Math.random() < 0.5 ? 'crimson' : 'fire', true, true); }
    this.group.position.add(V((Math.random() - .5) * 5, (Math.random() - .5) * 5, (Math.random() - .5) * 5));
    if (this.dying > 5) { const p = this.pos.clone(); C.explode(p, 110, 120, 'fire', true, true); fx.addRing(p, 0xff8040, 700, 2.4); fx.addRing(p, 0xffffff, 500, 1.8); fx.flash(1, '#fff'); fx.doShake(3.5); C.sfx.boom(8, 1); this.group.visible = false; this.alive = false; this.state = 'gone'; if (C.onDeath) C.onDeath(); }
  }
  dispose() { this.scene.remove(this.group); this.clearMarks(); for (const o of this.orbs) this.scene.remove(o.m); }
}

/* ================= EMBERWYRM ================= */
export class Emberwyrm extends BossLite {
  constructor(scene, ctx) {
    super(scene, ctx, { hp: 26000, R: 95, dist: 560, alt: 260, names: ['⚠ METEOR BARRAGE — หนีวงแดงบนพื้น!', '⚠ INFERNO BREATH — ออกจากแนวไฟ!', '⚠ DIVE BOMB — มันจะพุ่งใส่คุณ!'] }); this.walk = 1;
    const scale = new THREE.MeshStandardMaterial({ color: 0x3a0e08, roughness: 0.4, metalness: 0.6, emissive: 0x401000, emissiveIntensity: 0.5, flatShading: true }), horn = new THREE.MeshStandardMaterial({ color: 0xd8c8a0, roughness: 0.5 });
    this.eyeMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(4, 2.4, 0.5) });
    this.segs = []; for (let i = 0; i < 28; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 10), scale); m.scale.setScalar(Math.max(8, 34 - i * 0.95)); this.group.add(m); this.segs.push(m); if (i > 2 && i % 3 === 0) { const sp = new THREE.Mesh(new THREE.ConeGeometry(0.5, 1.4, 5), horn); sp.position.y = 0.9; m.add(sp); } }
    this.head = new THREE.Group(); this.group.add(this.head);
    this.head.add(new THREE.Mesh(new THREE.BoxGeometry(34, 26, 54), scale)); const jaw = new THREE.Mesh(new THREE.BoxGeometry(30, 8, 44), scale); jaw.position.set(0, -14, 4); this.head.add(jaw);
    for (const s of [-1, 1]) { const h = new THREE.Mesh(new THREE.ConeGeometry(5, 46, 6), horn); h.position.set(s * 14, 18, -14); h.rotation.set(-0.7, 0, -s * 0.35); this.head.add(h); const e = new THREE.Mesh(new THREE.SphereGeometry(3.4, 8, 8), this.eyeMat); e.position.set(s * 12, 6, 24); this.head.add(e); }
    this.fire = new THREE.PointLight(0xff6020, 0, 800, 1.4); this.head.add(this.fire);
    this.wings = []; for (const s of [-1, 1]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(190, 80).translate(s * 95, 0, 0), new THREE.MeshStandardMaterial({ color: 0x601408, side: THREE.DoubleSide, emissive: 0x802000, emissiveIntensity: 0.6, roughness: 0.8 })); w.position.y = 25; this.group.add(w); this.wings.push({ w, s }); }
    this.dive = null;
  }
  bob() { return Math.sin(this.time * 0.7) * 16; }
  mouth() { return this.head.localToWorld(V(0, -4, 30)); }
  anim(dt) {
    const t = this.time, dv = this.dive;
    this.segs.forEach((m, i) => { const a = t * 0.5 - i * 0.26, r = (66 - i * 1.7) * (dv ? 0.3 : 1); m.position.set(Math.cos(a) * r, Math.sin(i * 0.5 + t * 1.3) * 16 - i * 0.6, Math.sin(a) * r - (dv ? i * 14 : 0)); });
    const h0 = this.segs[0].position; this.head.position.set(h0.x, h0.y + 10, h0.z + 6); this.head.lookAt(this.group.localToWorld(V(h0.x + 0, h0.y + 4, h0.z + 200)));
    this.wings.forEach(o => { o.w.rotation.z = o.s * Math.sin(t * 2.6) * 0.5; });
    this.eyeMat.color.setRGB(4 + this.hurt * 6, 2.4, 0.5); this.fire.intensity = 300 + (this.attack ? 900 : 0);
    if (Math.random() < 0.6) this.ctx.fx.add.emit(this.pos.x + (Math.random() - .5) * 120, this.pos.y + (Math.random() - .5) * 60, this.pos.z + (Math.random() - .5) * 120, 0, 15, 0, 1.4, 5, 0.4, [3, 1.2, 0.3], [0.5, 0.1, 0], 0.7, 0.2, 0);
  }
  init(A) {
    const C = this.ctx, P = C.player.pos; C.sfx.charge(2, 1);
    if (A.kind === 0) { A.pts = []; for (let i = 0; i < 9; i++) { const a = Math.random() * 6.28, r = i === 0 ? 0 : 30 + Math.random() * 190, p = V(P.x + Math.cos(a) * r, 0, P.z + Math.sin(a) * r); A.pts.push({ p, m: this.mark(p, 42), at: 1.6 + i * 0.28, done: false }); } }
    else if (A.kind === 1) { const l = Math.hypot(P.x - this.pos.x, P.z - this.pos.z) || 1, px = -(P.z - this.pos.z) / l, pz = (P.x - this.pos.x) / l; A.T0 = V(P.x - px * 170, 0, P.z - pz * 170); A.T1 = V(P.x + px * 170, 0, P.z + pz * 170); this.mark(A.T0, 14); this.mark(A.T1, 14); }
    else { A.tg = P.clone(); A.tg.y = 0; this.mark(A.tg, 80); A.lock = false; A.dd = 120; }
  }
  runAttack(dt) {
    const A = this.attack, C = this.ctx, fx = C.fx, P = C.player; A.t += dt;
    if (A.kind === 0) {
      fx.doShake(0.3);
      for (const q of A.pts) if (!q.done && A.t >= q.at) { q.done = true; this.scene.remove(q.m); const sky = V(q.p.x + 120, 700, q.p.z); const m = new THREE.Mesh(new THREE.SphereGeometry(14, 12, 10), bas([4, 1.4, 0.3], 1)); m.position.copy(sky); this.scene.add(m); this.orbs.push({ m, v: q.p.clone().sub(sky).normalize().multiplyScalar(520), tg: q.p, kind: 'met' }); }
      if (A.t > 1.6 + 9 * 0.28 + 1.8) this.finish();
    } else if (A.kind === 1) {
      const M = this.mouth();
      if (A.phase === 0) { A.lock = true; fx.doShake(0.3 + A.t * 0.2); fx.flashLight(M, 0xff7020, 300 * A.t, 0.12); if (A.t > 1.8) { A.phase = 1; A.t = 0; C.sfx.rumble(3.4, 1); C.sfx.boom(4, 1); this.clearMarks(); } }
      else { const s = clamp(A.t / 3, 0, 1), G = A.T0.clone().lerp(A.T1, s * s * (3 - 2 * s)), dir = G.clone().sub(M).normalize(), hit = C.city.raycast(M, dir, 2000, 3), H = hit ? hit.point : G.clone(), len = M.distanceTo(H);
        for (let i = 0; i < 70; i++) { const tt = Math.random() * len, p = M.clone().addScaledVector(dir, tt); fx.add.emit(p.x + (Math.random() - .5) * 14, p.y + (Math.random() - .5) * 14, p.z + (Math.random() - .5) * 14, dir.x * 150, dir.y * 150, dir.z * 150, 0.5, 7 + tt / len * 12, 14, [4, 1.6, 0.3], [0.6, 0.1, 0], 0.8, 0.4, 0); }
        A.tick -= dt; fx.doShake(1); if (A.tick <= 0) { A.tick = 0.08; C.city.blast(H, 24, 70); fx.explosion(H, 12, 'fire', { noRing: true }); fx.addFire(V(H.x, Math.max(0, H.y - 3), H.z), 12); }
        const seg = H.clone().sub(M), tt = clamp(P.pos.clone().sub(M).dot(seg) / seg.lengthSq(), 0, 1), cp = M.clone().addScaledVector(seg, tt); if (cp.distanceTo(P.pos) < 26) C.hurt(240 * dt);
        if (A.t > 3) this.finish(); }
    } else {
      if (A.phase === 0) { if (A.t > 1.8) { A.phase = 1; A.t = 0; A.lock = true; this.dive = true; A.from = this.pos.clone(); C.sfx.whoosh(1); } }
      else if (A.phase === 1) { const d = A.tg.clone().add(V(0, 40, 0)).sub(this.pos), L = d.length(); d.normalize(); this.pos.addScaledVector(d, Math.min(L, 760 * dt)); fx.addBolt(this.pos.clone(), this.pos.clone().addScaledVector(d, -160), [4, 1.6, 0.3], 0.15, 0, 0.3, 4); fx.doShake(1);
        if (L < 90 || A.t > 3) { A.phase = 2; A.t = 0; C.explode(A.tg.clone(), 75, 140, 'fire', true, true); fx.addRing(V(A.tg.x, 2, A.tg.z), 0xff6020, 320, 1.1); fx.flash(0.6, '#ffb060'); fx.doShake(3.5); C.sfx.boom(5, 1); C.city.shockBand(A.tg, 0, 200, 90, 80); if (P.pos.distanceTo(A.tg) < 110) C.hurt(320); this.clearMarks(); } }
      else { this.dive = null; this.pos.y += (this.alt - this.pos.y) * Math.min(1, dt * 1.5); if (A.t > 1.6) this.finish(); }
    }
  }
  stepProjectile(i, dt) {
    const o = this.orbs[i], C = this.ctx, p = o.m.position; p.addScaledVector(o.v, dt); C.fx.add.emit(p.x, p.y, p.z, 0, 0, 0, 0.6, 18, 2, [4, 1.5, 0.3], [0.6, 0.1, 0], 0.8, 0.2, 0);
    if (p.y <= 3 || C.city.solidAt(p.x, p.y, p.z) !== null) { this.scene.remove(o.m); this.orbs.splice(i, 1); C.explode(p.clone(), 40, 105, 'fire', true, true); C.fx.addRing(V(p.x, 2, p.z), 0xff6020, 110, 0.7); if (p.distanceTo(C.player.pos) < 50) C.hurt(200); }
  }
}

/* ================= STONEWARDEN ================= */
export class Stonewarden extends BossLite {
  constructor(scene, ctx) {
    super(scene, ctx, { hp: 34000, R: 115, dist: 520, alt: 125, names: ['⚠ GROUND POUND — กระโดดข้ามคลื่นกระแทก!', '⚠ BOULDER VOLLEY — หลบก้อนหิน!', '⚠ SEISMIC FISSURE — ขยับหนีแนวแยก!'] }); this.walk = 0.5;
    const rock = new THREE.MeshStandardMaterial({ color: 0x4a4540, roughness: 0.9, metalness: 0.1, flatShading: true }), dk = new THREE.MeshStandardMaterial({ color: 0x2a2622, roughness: 0.9, flatShading: true });
    this.glowMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.2, 3.2, 3.6) });
    const mk = (g, m, x, y, z, par = this.body = this.body || new THREE.Group()) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); par.add(o); return o; };
    this.body = new THREE.Group(); this.group.add(this.body); const B = this.body;
    mk(new THREE.BoxGeometry(70, 80, 46), rock, 0, 10, 0, B); mk(new THREE.BoxGeometry(46, 36, 30), dk, 0, -42, 0, B); this.head = new THREE.Group(); this.head.position.set(0, 66, 6); B.add(this.head); mk(new THREE.BoxGeometry(34, 30, 30), rock, 0, 0, 0, this.head);
    for (const s of [-1, 1]) { mk(new THREE.BoxGeometry(8, 6, 4), this.glowMat, s * 8, 3, 15.5, this.head); mk(new THREE.ConeGeometry(5, 26, 5), dk, s * 20, 24, -4, B === this.head ? B : this.head).rotation.z = -s * 0.5; }
    mk(new THREE.BoxGeometry(10, 36, 4), this.glowMat, 0, 14, 23.5, B);
    this.arms = [-1, 1].map(s => { const a = new THREE.Group(); a.position.set(s * 46, 40, 0); B.add(a); mk(new THREE.BoxGeometry(22, 70, 22), rock, 0, -30, 0, a); mk(new THREE.BoxGeometry(32, 30, 32), dk, 0, -76, 0, a); return a; });
    this.legs = [-1, 1].map(s => { const l = new THREE.Group(); l.position.set(s * 20, -40, 0); this.group.add(l); mk(new THREE.BoxGeometry(26, 70, 28), rock, 0, -34, 0, l); mk(new THREE.BoxGeometry(34, 12, 44), dk, 0, -74, 6, l); return l; });
    this.group.scale.setScalar(1.15); this.step = 0; this.stepT = 0;
  }
  bob() { return Math.abs(Math.sin(this.time * 2)) * 4; }
  mouth() { return this.head.localToWorld(V(0, 0, 18)); }
  anim(dt) {
    const w = Math.sin(this.time * 2); this.legs[0].rotation.x = w * 0.35; this.legs[1].rotation.x = -w * 0.35; this.body.rotation.z = w * 0.03;
    const A = this.attack, up = A && A.kind === 0 && A.phase === 0 ? Math.min(1, A.t / 1.2) : 0, slam = A && A.kind === 0 && A.phase === 1 ? 1 - Math.min(1, A.t / 0.2) : 0;
    this.arms.forEach((a, i) => { a.rotation.x = A && A.kind === 0 ? -2.7 * (A.phase === 0 ? up : slam) : A && A.kind === 1 && A.phase === 0 ? -2.2 : (i ? w : -w) * 0.4; });
    this.stepT -= dt; if (this.state !== 'dying' && this.stepT <= 0 && !(this.attack && this.attack.lock)) { this.stepT = 0.95; const f = V(this.pos.x, 2, this.pos.z), C = this.ctx; C.explode(f, 34, 100, 'fire', false, true); C.city.shockBand(f, 0, 80, 40, 40); C.fx.doShake(0.8); C.sfx.boom(2, 0.9); }
    this.glowMat.color.setRGB(1.2 + this.hurt * 6, 3.2, 3.6);
  }
  init(A) {
    const C = this.ctx, P = C.player.pos; C.sfx.charge(1.8, 0.7);
    if (A.kind === 0) { A.lock = true; this.mark(V(this.pos.x, 0, this.pos.z), 120, [3, 2, 0.4]); }
    else if (A.kind === 1) { A.lock = true; }
    else { const d = V(P.x - this.pos.x, 0, P.z - this.pos.z).normalize(); A.dir = d; A.o = V(this.pos.x, 0, this.pos.z).addScaledVector(d, 110); A.len = 0; const e = A.o.clone().addScaledVector(d, 700); this.mark(e, 30, [3, 1.5, 0.3]); }
  }
  runAttack(dt) {
    const A = this.attack, C = this.ctx, fx = C.fx, P = C.player; A.t += dt;
    if (A.kind === 0) {
      if (A.phase === 0) { fx.doShake(0.3 + A.t * 0.4); if (A.t > 1.4) { A.phase = 1; A.t = 0; this.clearMarks(); const c = V(this.pos.x, 0, this.pos.z); C.explode(c.clone(), 60, 140, 'fire', true, true); fx.flash(0.5, '#ffd0a0'); fx.doShake(3.5); C.sfx.boom(6, 1); A.ring = new THREE.Mesh(new THREE.TorusGeometry(1, 0.03, 8, 64).rotateX(Math.PI / 2), bas([3.4, 2.6, 1], 0.8)); A.ring.position.set(c.x, 6, c.z); this.scene.add(A.ring); A.prev = 0; A.c = c; } }
      else { const r = A.t * 340, c = A.c; A.ring.scale.set(r, r * 0.06, r); A.ring.material.opacity = Math.max(0, 0.8 - r / 520); C.city.shockBand(c, A.prev, r + 14, 120, 85); fx.addRing(V(c.x, 2, c.z), 0xffc080, r, 0.15); fx.doShake(1.2);
        const dd = Math.hypot(P.pos.x - c.x, P.pos.z - c.z); if (Math.abs(dd - r) < 28 && P.pos.y < 36 && !A.hit) { A.hit = true; C.hurt(280); } A.prev = r - 10;
        if (r > 520) { this.scene.remove(A.ring); this.finish(); } }
    } else if (A.kind === 1) {
      if (A.phase === 0 && A.t > 1.2) { A.phase = 1; A.t = 0; }
      if (A.phase === 1) { A.tick -= dt; if (A.tick <= 0 && A.n < 7) { A.tick = 0.4; A.n++; C.sfx.whoosh(0.7); const o = this.mouth().add(V(0, 40, 0)), T = P.pos.clone().addScaledVector(P.vel, 1.6); T.x += (Math.random() - .5) * 70; T.z += (Math.random() - .5) * 70; if (A.n % 3 === 0) T.copy(P.pos); T.y = Math.max(0, T.y - 3); const Tm = 2.4, v = T.clone().sub(o).multiplyScalar(1 / Tm); v.y = (T.y - o.y) / Tm + 0.5 * 90 * Tm; const m = new THREE.Mesh(new THREE.IcosahedronGeometry(15, 0), new THREE.MeshStandardMaterial({ color: 0x5a554a, emissive: 0xff5a10, emissiveIntensity: 0.6, flatShading: true })); m.position.copy(o); this.scene.add(m); this.orbs.push({ m, v, kind: 'rock' }); fx.burst(o, 16, 60, 'fire', 2); }
        if (A.n >= 7 && A.t > 4.4) this.finish(); }
    } else {
      A.len += 330 * dt; const p = A.o.clone().addScaledVector(A.dir, A.len), g = C.city.raycast(V(p.x, 400, p.z), V(0, -1, 0), 800, 3); fx.doShake(1);
      C.city.blast(V(p.x, 8, p.z), 30, 110); C.explode(V(p.x, 4, p.z), 22, 85, 'fire', false, true); fx.dust(p.x, 3, p.z, 8, 30); fx.addBolt(V(p.x, 60, p.z), V(p.x, 0, p.z), [3.4, 2, 0.5], 0.1, 0, 0.3, 2); void g;
      if (Math.hypot(P.pos.x - p.x, P.pos.z - p.z) < 32 && P.pos.y < 50 && !A.hit) { A.hit = true; C.hurt(250); }
      if (A.len > 700) this.finish();
    }
  }
  stepProjectile(i, dt) {
    const o = this.orbs[i], C = this.ctx, p = o.m.position; o.v.y -= 90 * dt; p.addScaledVector(o.v, dt); o.m.rotation.x += dt * 3; o.m.rotation.z += dt * 2; C.fx.add.emit(p.x, p.y, p.z, 0, 0, 0, 0.5, 10, 1, [3.4, 1.4, 0.3], [0.5, 0.1, 0], 0.7, 0.3, 0);
    if (p.y <= 5 || C.city.solidAt(p.x, p.y, p.z) !== null) { this.scene.remove(o.m); this.orbs.splice(i, 1); C.explode(p.clone(), 34, 110, 'fire', true, true); C.fx.doShake(1.4); if (p.distanceTo(C.player.pos) < 46) C.hurt(190); }
  }
}
