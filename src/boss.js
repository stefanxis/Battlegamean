import * as THREE from 'three';

/* ORBIVORE — original planet-devouring cosmic beast. Obsidian shell, glowing magma veins,
   a ring-toothed spiral maw and six lashing tentacles. Three skills: Maw Cannon, Devour, Starfall Spit. */
const MAW_VERT = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`;
const MAW_FRAG = `
varying vec2 vUv; uniform float time; uniform float glow;
void main(){
  vec2 p = vUv - 0.5; float r = length(p) * 2.0; float a = atan(p.y, p.x);
  float sw = a + (1.0 - r) * 7.0 - time * 2.2;
  float bands = 0.5 + 0.5 * sin(sw * 4.0 + r * 18.0 - time * 7.0);
  vec3 deep = vec3(0.02, 0.0, 0.06);
  vec3 hot = mix(vec3(2.4, 0.25, 1.4), vec3(3.4, 1.8, 0.45), bands);
  float k = clamp(glow * (1.0 - r * 0.55), 0.0, 1.0);
  vec3 c = mix(deep, hot, k * (0.35 + 0.65 * bands));
  c += vec3(3.5, 2.5, 1.5) * pow(max(0.0, 1.0 - r), 5.0) * glow;
  if (r > 1.0) discard;
  gl_FragColor = vec4(c, 1.0);
}`;

const lerp = THREE.MathUtils.lerp;
const clamp = THREE.MathUtils.clamp;
function raySphere(o, d, c, r) {
  const oc = o.clone().sub(c), b = oc.dot(d), cc = oc.dot(oc) - r * r, disc = b * b - cc;
  if (disc < 0) return null; const t = -b - Math.sqrt(disc); return t > 0 ? t : (-b + Math.sqrt(disc) > 0 ? 0.01 : null);
}
export { raySphere };

export class Boss {
  constructor(scene, ctx) {
    this.scene = scene; this.ctx = ctx;
    this.maxHp = 30000; this.hp = this.maxHp; this.R = 105; this.alive = true; this.dead = false;
    this.pos = new THREE.Vector3(); this.state = 'intro'; this.t = 0; this.time = 0; this.cd = 3; this.attack = null; this.last = -1;
    this.warn = ''; this.hurt = 0; this.yaw = 0; this.orbs = []; this.marks = []; this.glow = 0.35; this.dying = 0;
    this.build();
  }
  build() {
    const g = this.group = new THREE.Group(); this.scene.add(g);
    const shell = new THREE.MeshStandardMaterial({ color: 0x17121f, roughness: 0.4, metalness: 0.7, flatShading: true });
    const plate = new THREE.MeshStandardMaterial({ color: 0x2a2236, roughness: 0.35, metalness: 0.8, flatShading: true });
    const bone = new THREE.MeshStandardMaterial({ color: 0xd9cfc0, roughness: 0.5, metalness: 0.1, emissive: 0x401020, emissiveIntensity: 0.6 });
    // core
    const geo = new THREE.IcosahedronGeometry(70, 4), p = geo.attributes.position, v = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const n = 1 + 0.05 * Math.sin(v.x * 0.11) * Math.cos(v.y * 0.13 + v.z * 0.09) + 0.03 * Math.sin(v.z * 0.31 + v.x * 0.17); v.multiplyScalar(n); p.setXYZ(i, v.x, v.y, v.z); }
    geo.computeVertexNormals(); this.core = new THREE.Mesh(geo, shell); g.add(this.core);
    // magma veins
    this.veinMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 0.8, 0.5) }); this.veinBase = new THREE.Color(3, 0.8, 0.5);
    for (let k = 0; k < 22; k++) {
      const a = new THREE.Vector3(Math.random() - .5, Math.random() - .5, Math.random() - .5).normalize(), b = new THREE.Vector3(Math.random() - .5, Math.random() - .5, Math.random() - .5).normalize(), pts = [];
      for (let i = 0; i <= 26; i++) { const t = i / 26, q = a.clone().lerp(b, t).normalize(); q.x += Math.sin(t * 19 + k) * 0.04; q.y += Math.cos(t * 23 + k) * 0.04; q.normalize().multiplyScalar(71.2); if (q.z > 52 && Math.hypot(q.x, q.y) < 55) q.z = 52; pts.push(q); }
      g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 26, 0.7, 4), this.veinMat));
    }
    // spikes
    for (let i = 0; i < 60; i++) {
      const d = new THREE.Vector3(Math.random() - .5, Math.random() - .5, Math.random() - .5).normalize(); if (d.z > 0.5 && Math.hypot(d.x, d.y) < 0.8) continue;
      const len = 10 + Math.random() * 22, s = new THREE.Mesh(new THREE.ConeGeometry(3 + Math.random() * 4, len, 5), plate); s.geometry.rotateX(Math.PI / 2); s.position.copy(d).multiplyScalar(68); s.lookAt(d.clone().multiplyScalar(200)); g.add(s);
    }
    // maw: funnel, rim, swirl disc, teeth rings
    const funnel = new THREE.Mesh(new THREE.CylinderGeometry(56, 50, 26, 40, 1, true).rotateX(Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x120c1a, roughness: 0.5, metalness: 0.6, side: THREE.DoubleSide })); funnel.position.z = 58; g.add(funnel);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(56, 9, 12, 56), plate); rim.position.z = 71; g.add(rim);
    this.mawU = { time: { value: 0 }, glow: { value: 0.35 } };
    const disc = new THREE.Mesh(new THREE.CircleGeometry(50, 48), new THREE.ShaderMaterial({ uniforms: this.mawU, vertexShader: MAW_VERT, fragmentShader: MAW_FRAG })); disc.position.z = 52; g.add(disc);
    this.rings = [];
    for (const [n, r, z, len, dir] of [[30, 49, 68, 22, 1], [22, 38, 62, 20, -1], [14, 26, 56, 17, 1]]) {
      const rg = new THREE.Group(); rg.position.z = z; g.add(rg);
      for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, t = new THREE.Mesh(new THREE.ConeGeometry(3.8, len, 6).rotateX(Math.PI / 2), bone); t.position.set(Math.cos(a) * r, Math.sin(a) * r, 0); t.lookAt(0, 0, z - 0 + len * 2.2 + 30); rg.add(t); }
      this.rings.push({ g: rg, dir, spd: 0.25 + 0.1 * Math.abs(dir) });
    }
    // eyes
    this.eyes = []; const eyeMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(3.4, 0.4, 2.2) });
    for (const d of [[-.55, .62, .3], [.55, .62, .3], [-.3, .85, .2], [.3, .85, .2], [0, .96, .05], [-.82, .3, .1], [.82, .3, .1]]) { const dv = new THREE.Vector3(...d).normalize().multiplyScalar(69); const e = new THREE.Mesh(new THREE.SphereGeometry(6, 14, 10), eyeMat); e.position.copy(dv); e.scale.set(1, 0.7, 1); e.lookAt(dv.clone().multiplyScalar(2)); g.add(e); this.eyes.push(e); }
    // tentacles
    this.tent = [];
    for (let k = 0; k < 6; k++) {
      const a = k / 6 * Math.PI * 2 + 0.3, base = new THREE.Vector3(Math.cos(a), Math.sin(a), -0.55).normalize(), segs = [];
      for (let i = 0; i < 18; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 8), i % 3 === 2 ? plate : shell); const r = lerp(11, 2.2, i / 17); m.scale.setScalar(r); g.add(m); segs.push(m); }
      const side = new THREE.Vector3().crossVectors(base, new THREE.Vector3(0, 1, 0.2)).normalize(), up = new THREE.Vector3().crossVectors(base, side).normalize();
      this.tent.push({ base, side, up, segs, ph: k * 1.3 });
    }
    // orbiting rocks
    this.rocks = []; for (let i = 0; i < 30; i++) { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(2 + Math.random() * 6, 0), shell); g.add(m); this.rocks.push({ m, a: Math.random() * 6.28, r: 120 + Math.random() * 60, y: (Math.random() - .5) * 40, s: 0.15 + Math.random() * 0.3 }); }
    this.light = new THREE.PointLight(0xff3aa0, 0, 900, 1.4); this.light.position.set(0, 0, 110); g.add(this.light);
    g.scale.setScalar(1.45);
  }
  mouth() { return this.group.localToWorld(new THREE.Vector3(0, 0, 76)); }
  contains(p, extra = 0) { return p.distanceTo(this.pos) < this.R + extra; }
  rayHit(o, d) { return this.dead ? null : raySphere(o, d, this.pos, this.R); }
  damage(a, point) {
    if (this.dead || this.state === 'intro') return; let m = 1;
    if (point && point.distanceTo(this.mouth()) < 70 && this.glow > 0.8) m = 1.6;
    this.hp = Math.max(0, this.hp - a * m); this.hurt = 0.12;
    if (this.hp <= 0) { this.dead = true; this.state = 'dying'; this.dying = 0; this.attack = null; this.warn = ''; this.clearMarks(); this.ctx.sfx.rumble(5, 1); }
  }
  clearMarks() { for (const m of this.marks) this.scene.remove(m); this.marks = []; }
  start(playerPos, ang = 0.4) {
    const d = new THREE.Vector3(Math.sin(ang), 0, -Math.cos(ang)); this.pos.copy(playerPos).addScaledVector(d, 1000); this.pos.y = 520; this.state = 'intro'; this.t = 0;
    this.ctx.fx.flash(0.7, '#ff9af0'); this.ctx.sfx.rumble(4, 1);
  }

  update(dt) {
    const C = this.ctx, fx = C.fx, P = C.player; this.time += dt; this.t += dt; this.mawU.time.value = this.time;
    // facing + movement
    const dx = P.pos.x - this.pos.x, dz = P.pos.z - this.pos.z, dist = Math.hypot(dx, dz);
    let ty = Math.atan2(dx, dz); let dy = ty - this.yaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); this.yaw += dy * Math.min(1, dt * 1.6);
    if (this.state !== 'dying') {
      const want = this.attack && this.attack.kind === 1 ? 380 : this.attack && this.attack.kind === 0 ? 640 : 540;
      const ny = 230 + Math.sin(this.time * 0.6) * 14; const k = Math.min(1, dt * 0.5);
      const dirx = dist > 1 ? -dx / dist : 0, dirz = dist > 1 ? -dz / dist : 1;
      const tx = P.pos.x + dirx * want, tz = P.pos.z + dirz * want;
      const sp = this.state === 'intro' ? 0.9 : 0.35; this.pos.x = lerp(this.pos.x, tx, Math.min(1, dt * sp * 0.6)); this.pos.z = lerp(this.pos.z, tz, Math.min(1, dt * sp * 0.6)); this.pos.y = lerp(this.pos.y, ny, k);
    }
    const sh = this.state === 'dying' ? 1 : 0;
    this.group.position.copy(this.pos); if (sh) this.group.position.add(new THREE.Vector3((Math.random() - .5) * 6, (Math.random() - .5) * 6, (Math.random() - .5) * 6));
    this.group.rotation.y = this.yaw; this.group.rotation.x = Math.sin(this.time * 0.5) * 0.04; this.group.updateMatrixWorld(true);
    // animate parts
    const openMul = this.attack && (this.attack.kind === 1) ? 4 : 1;
    this.rings.forEach(r => { r.g.rotation.z += dt * r.dir * r.spd * openMul * (1 + this.glow * 2); });
    this.tent.forEach(T => {
      let p = T.base.clone().multiplyScalar(60);
      for (let i = 0; i < T.segs.length; i++) {
        const t = i / (T.segs.length - 1), amp = 22 * t * t + 4 * t;
        const dir = T.base.clone().addScaledVector(T.side, Math.sin(this.time * 1.4 + T.ph + i * 0.35) * 0.55 * t).addScaledVector(T.up, Math.cos(this.time * 1.1 + T.ph * 0.7 + i * 0.3) * 0.45 * t).normalize();
        p.addScaledVector(dir, 11.5 - 4 * t); T.segs[i].position.copy(p); void amp;
      }
    });
    this.rocks.forEach(r => { r.a += dt * r.s; r.m.position.set(Math.cos(r.a) * r.r, r.y, Math.sin(r.a) * r.r * 0.7); r.m.rotation.x += dt; r.m.rotation.y += dt * 0.7; });
    this.hurt = Math.max(0, this.hurt - dt);
    const enr = this.hp / this.maxHp < 0.4 ? 1 : 0;
    this.veinMat.color.copy(this.veinBase).multiplyScalar(0.7 + this.hurt * 6 + enr * 0.5 + Math.sin(this.time * 3) * 0.15);
    for (const e of this.eyes) e.material.color.setRGB(3.4 + enr * 2, 0.4, 2.2 - enr * 1.2);
    const targetGlow = this.attack ? (this.attack.glow ?? 1) : 0.35; this.glow = lerp(this.glow, targetGlow, Math.min(1, dt * 2.5)); this.mawU.glow.value = this.glow;
    this.light.intensity = 300 + this.glow * 900;
    // ambient embers from the maw
    const M = this.mouth();
    if (Math.random() < 0.7) fx.add.emit(M.x + (Math.random() - .5) * 40, M.y + (Math.random() - .5) * 40, M.z + (Math.random() - .5) * 40, (Math.random() - .5) * 20, 10 + Math.random() * 20, (Math.random() - .5) * 20, 2, 5, 0.5, [3, 1, 1.2], [0.5, 0.05, 0.3], 0.8, 0.2, 0);

    if (this.state === 'intro') { this.warn = ''; if (this.t > 5.5 || dist < 900) { this.state = 'idle'; this.t = 0; this.cd = 2.5; } return; }
    if (this.state === 'dying') return this.updateDying(dt);
    // brain
    if (!this.attack) { this.warn = ''; this.cd -= dt; if (this.cd <= 0) this.begin(); } else this.runAttack(dt, M, P);
    // orbs
    for (let i = this.orbs.length - 1; i >= 0; i--) {
      const o = this.orbs[i]; o.m.position.addScaledVector(o.v, dt); o.life -= dt; const p = o.m.position;
      fx.add.emit(p.x, p.y, p.z, 0, 0, 0, 0.5, 14, 1, [3, 1, 1.6], [0.6, 0.05, 0.3], 0.8, 0, 0);
      const hitP = p.distanceTo(P.pos) < 12, hitW = p.y <= 1 || C.city.solidAt(p.x, p.y, p.z) !== null;
      if (hitP || hitW || o.life <= 0) { this.scene.remove(o.m); this.orbs.splice(i, 1); C.explode(p.clone(), 26, 75, 'crimson', true, true); if (p.distanceTo(P.pos) < 38) C.hurt(170); }
    }
    for (const m of this.marks) { m.material.opacity = 0.5 + Math.sin(this.time * 14) * 0.3; }
  }

  begin() {
    let k; do { k = (Math.random() * 3) | 0; } while (k === this.last); this.last = k; this.t = 0;
    this.attack = { kind: k, phase: 0, t: 0, tick: 0, shots: 0, glow: 1 };
    const C = this.ctx;
    if (k === 0) {
      this.warn = '⚠ MAW CANNON — หลบเส้นแดง / ออกจากแนวลำแสง'; C.sfx.charge(2.4, 1);
      const P = C.player.pos, dx = P.x - this.pos.x, dz = P.z - this.pos.z, l = Math.hypot(dx, dz) || 1, px = -dz / l, pz = dx / l, W = 150;
      this.attack.T0 = new THREE.Vector3(P.x - px * W, 0, P.z - pz * W); this.attack.T1 = new THREE.Vector3(P.x + px * W, 0, P.z + pz * W);
      for (const T of [this.attack.T0, this.attack.T1]) { const m = new THREE.Mesh(new THREE.RingGeometry(12, 16, 32).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 0.3, 0.3), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); m.position.set(T.x, 1, T.z); this.scene.add(m); this.marks.push(m); }
      const lg = new THREE.BufferGeometry().setFromPoints([this.attack.T0, this.attack.T1]); const ln = new THREE.Line(lg, new THREE.LineBasicMaterial({ color: new THREE.Color(3, 0.3, 0.3), transparent: true })); ln.position.y = 1; ln.material.opacity = 0.8; this.scene.add(ln); this.marks.push(ln);
      this.beam = this.beam || { core: new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 16, 1, true), new THREE.MeshBasicMaterial({ color: new THREE.Color(5, 3.5, 4), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })), glow: new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 16, 1, true), new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 0.35, 1.2), transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false })) };
      for (const b of [this.beam.core, this.beam.glow]) { b.frustumCulled = false; b.visible = false; this.scene.add(b); }
    } else if (k === 1) { this.warn = '⚠ DEVOUR — แรงดูดมหาศาล! บินหนีให้ไกล'; C.sfx.charge(1.2, 1); }
    else { this.warn = '⚠ STARFALL — ลูกพลาสม่าพุ่งใส่ ระวัง!'; C.sfx.whoosh(1); }
  }
  runAttack(dt, M, P) {
    const A = this.attack, C = this.ctx, fx = C.fx; A.t += dt;
    if (A.kind === 0) {
      if (A.phase === 0) {
        for (let i = 0; i < 12; i++) { const a = Math.random() * 6.28, r = 60 + Math.random() * 80, q = new THREE.Vector3(M.x + Math.cos(a) * r, M.y + Math.sin(a) * r, M.z + (Math.random() - .5) * r); const v = M.clone().sub(q).multiplyScalar(2.2); fx.add.emit(q.x, q.y, q.z, v.x, v.y, v.z, 0.45, 5, 1, [3, 1, 2], [1, 0.1, 0.5], 0.9, 0, 0); }
        fx.doShake(0.3 + A.t * 0.25); fx.flashLight(M, 0xff3aa0, 400 * A.t, 0.12);
        if (A.t > 2.4) { A.phase = 1; A.t = 0; this.warn = '🔥 MAW CANNON'; this.clearMarks(); C.sfx.boom(5, 1); C.sfx.rumble(3.4, 1); fx.flash(0.5, '#ff7ac0'); this.beam.core.visible = this.beam.glow.visible = true; }
      } else if (A.phase === 1) {
        const s = clamp(A.t / 3.4, 0, 1), e = s * s * (3 - 2 * s), G = A.T0.clone().lerp(A.T1, e), dir = G.clone().sub(M).normalize();
        const hit = C.city.raycast(M, dir, 2200, 3), H = hit ? hit.point : G.clone(), len = M.distanceTo(H), mid = M.clone().add(H).multiplyScalar(0.5), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone());
        const pu = 1 + Math.sin(this.time * 40) * 0.12; for (const [b, r] of [[this.beam.core, 3.2 * pu], [this.beam.glow, 9 * pu]]) { b.position.copy(mid); b.quaternion.copy(q); b.scale.set(r, len, r); }
        A.tick -= dt; fx.doShake(1.0); fx.flashLight(H, 0xff3a80, 600, 0.12);
        for (let i = 0; i < 36; i++) { const tt = Math.random() * len, p = M.clone().addScaledVector(dir, tt); fx.add.emit(p.x + (Math.random() - .5) * 8, p.y + (Math.random() - .5) * 8, p.z + (Math.random() - .5) * 8, dir.x * 120, dir.y * 120, dir.z * 120, 0.3, 5, 0.5, [3, 1.2, 2.4], [1, 0.1, 0.5], 0.8, 0, 0); }
        for (let i = 0; i < 6; i++) fx.add.emit(H.x, H.y, H.z, (Math.random() - .5) * 60, 20 + Math.random() * 50, (Math.random() - .5) * 60, 0.7, 7, 0.5, [3.4, 1.8, 0.6], [1, 0.1, 0.1], 0.9, 0.5, 20);
        if (A.tick <= 0) { A.tick = 0.09; C.city.blast(H, 20, 52); fx.explosion(H, 10, Math.random() < 0.5 ? 'crimson' : 'violet', { noRing: false }); if (Math.random() < 0.25) fx.addFire(new THREE.Vector3(H.x, Math.max(0, H.y - 3), H.z), 14); }
        // damage player near the beam
        const seg = H.clone().sub(M), tt = clamp(P.pos.clone().sub(M).dot(seg) / seg.lengthSq(), 0, 1), cp = M.clone().addScaledVector(seg, tt);
        if (cp.distanceTo(P.pos) < 20) C.hurt(260 * dt);
        if (A.t > 3.4) { this.beam.core.visible = this.beam.glow.visible = false; this.finish(); }
      }
    } else if (A.kind === 1) {
      if (A.phase === 0) { A.glow = 1; if (A.t > 1.0) { A.phase = 1; A.t = 0; this.warn = '🌀 DEVOUR — แรงดูดสูงสุด!'; C.sfx.rumble(5, 1); C.sfx.charge(4.5, 1); } }
      else {
        const R = 520, ramp = clamp(A.t / 1.2, 0, 1);
        C.city.pull(M, R, dt, 1.3 * ramp, 45, (x, y, z) => { if (Math.random() < 0.2) fx.add.emit(x, y, z, 0, 0, 0, 0.3, 6, 0.3, [3, 1.2, 2], [0.5, 0.05, 0.3], 0.9, 0, 0); });
        for (let i = 0; i < 90; i++) { const a = Math.random() * 6.28, el = (Math.random() - 0.3) * 1.2, r = 120 + Math.random() * 380, q = new THREE.Vector3(M.x + Math.cos(a) * Math.cos(el) * r, M.y + Math.sin(el) * r * 0.8, M.z + Math.sin(a) * Math.cos(el) * r), v = M.clone().sub(q).multiplyScalar(0.9); fx.add.emit(q.x, Math.max(2, q.y), q.z, v.x, v.y, v.z, 0.9, 5, 1, [2.6, 0.8, 1.8], [0.6, 0.05, 0.4], 0.5, 0, 0); }
        fx.doShake(0.6); fx.flashLight(M, 0xff3aa0, 500, 0.1);
        const dv = M.clone().sub(P.pos), d = dv.length(); if (d < 640) { const sp = 150 * Math.pow(1 - d / 640, 0.75) * ramp; C.push(dv.normalize().multiplyScalar(sp * dt)); }
        if (d < 55) C.hurt(420 * dt);
        if (A.t > 5.2) { C.explode(M.clone(), 40, 90, 'crimson', true, true); this.finish(); }
      }
    } else {
      A.glow = 0.9; A.tick -= dt;
      if (A.tick <= 0 && A.shots < 9) {
        A.tick = 0.3; A.shots++; C.sfx.whoosh(0.7);
        const T = P.pos.clone().addScaledVector(P.vel, 1.5); T.x += (Math.random() - .5) * 60; T.z += (Math.random() - .5) * 60; if (A.shots % 3 === 0) T.copy(P.pos);
        const dirv = T.clone().sub(M).normalize(), m = new THREE.Mesh(new THREE.SphereGeometry(8, 14, 10), new THREE.MeshBasicMaterial({ color: new THREE.Color(3.6, 0.8, 1.8) })); m.position.copy(M); this.scene.add(m);
        this.orbs.push({ m, v: dirv.multiplyScalar(190), life: 9 }); fx.burst(M, 20, 60, 'crimson', 3);
      }
      if (A.shots >= 9 && A.t > 3.6) this.finish();
    }
  }
  finish() { this.attack = null; this.cd = this.hp / this.maxHp < 0.4 ? 1.6 : 2.8; this.warn = ''; this.clearMarks(); }
  updateDying(dt) {
    const C = this.ctx, fx = C.fx; this.dying += dt; this.glow = 1; this.warn = '';
    if (Math.random() < dt * 9) { const p = this.pos.clone().add(new THREE.Vector3((Math.random() - .5) * 190, (Math.random() - .5) * 150, (Math.random() - .5) * 190)); C.explode(p, 24 + Math.random() * 20, 30, Math.random() < 0.5 ? 'crimson' : 'fire', false, true); fx.doShake(1.5); }
    this.pos.y -= dt * 8;
    if (this.dying > 5) {
      const p = this.pos.clone(); C.explode(p, 110, 120, 'crimson', true, true); fx.addRing(p, 0xff6040, 700, 2.4); fx.addRing(p, 0xffffff, 500, 1.8); fx.flash(1, '#ffffff'); fx.doShake(3.5); C.sfx.boom(8, 1);
      this.group.visible = false; this.alive = false; this.state = 'gone'; if (this.ctx.onDeath) this.ctx.onDeath();
    }
  }
  dispose() { this.scene.remove(this.group); this.clearMarks(); for (const o of this.orbs) this.scene.remove(o.m); if (this.beam) { this.scene.remove(this.beam.core, this.beam.glow); } }
}
