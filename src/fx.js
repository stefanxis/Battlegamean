import * as THREE from 'three';

/* ---------- GPU point-sprite particle pool ---------- */
const VERT = `
attribute float size; attribute vec4 col;
varying vec4 vCol;
uniform float uScale;
void main(){
  vCol = col;
  vec4 mv = modelViewMatrix * vec4(position,1.0);
  gl_PointSize = clamp(size * uScale / max(-mv.z, 0.1), 0.0, 900.0);
  gl_Position = projectionMatrix * mv;
}`;
const FRAG_ADD = `
varying vec4 vCol;
void main(){
  float d = length(gl_PointCoord - 0.5) * 2.0;
  if(d > 1.0) discard;
  float a = pow(1.0 - d, 1.6);
  gl_FragColor = vec4(vCol.rgb, vCol.a * a);
}`;
const FRAG_SMOKE = `
varying vec4 vCol;
void main(){
  float d = length(gl_PointCoord - 0.5) * 2.0;
  if(d > 1.0) discard;
  float a = smoothstep(1.0, 0.15, d);
  gl_FragColor = vec4(vCol.rgb, vCol.a * a);
}`;

export class Pool {
  constructor(scene, n, additive, uScale) {
    this.n = n; this.i = 0;
    this.pos = new Float32Array(n * 3);
    this.col = new Float32Array(n * 4);
    this.size = new Float32Array(n);
    this.vel = new Float32Array(n * 3);
    this.life = new Float32Array(n);
    this.max = new Float32Array(n);
    this.s0 = new Float32Array(n); this.s1 = new Float32Array(n);
    this.c0 = new Float32Array(n * 3); this.c1 = new Float32Array(n * 3);
    this.a0 = new Float32Array(n);
    this.drag = new Float32Array(n); this.grav = new Float32Array(n);
    this.additive = additive;
    const g = new THREE.BufferGeometry();
    this.gp = new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage);
    this.gc = new THREE.BufferAttribute(this.col, 4).setUsage(THREE.DynamicDrawUsage);
    this.gs = new THREE.BufferAttribute(this.size, 1).setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('position', this.gp);
    g.setAttribute('col', this.gc);
    g.setAttribute('size', this.gs);
    this.uniforms = { uScale: { value: uScale } };
    const m = new THREE.ShaderMaterial({
      uniforms: this.uniforms, vertexShader: VERT,
      fragmentShader: additive ? FRAG_ADD : FRAG_SMOKE,
      transparent: true, depthWrite: false,
      blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    });
    this.points = new THREE.Points(g, m);
    this.points.frustumCulled = false;
    this.points.renderOrder = additive ? 5 : 4;
    scene.add(this.points);
  }
  emit(x, y, z, vx, vy, vz, life, s0, s1, c0, c1, a, drag = 0.5, grav = 0) {
    if (QF.keep < 1 && Math.random() > QF.keep) return;
    if (this.additive) a *= QF.glow;
    const i = this.i; this.i = (i + 1) % this.n;
    const k = i * 3;
    this.pos[k] = x; this.pos[k + 1] = y; this.pos[k + 2] = z;
    this.vel[k] = vx; this.vel[k + 1] = vy; this.vel[k + 2] = vz;
    this.life[i] = life; this.max[i] = life;
    this.s0[i] = s0; this.s1[i] = s1;
    this.c0[k] = c0[0]; this.c0[k + 1] = c0[1]; this.c0[k + 2] = c0[2];
    this.c1[k] = c1[0]; this.c1[k + 1] = c1[1]; this.c1[k + 2] = c1[2];
    this.a0[i] = a; this.drag[i] = drag; this.grav[i] = grav;
  }
  update(dt) {
    const { pos, vel, life, max, col, size, s0, s1, c0, c1, a0, drag, grav } = this;
    for (let i = 0; i < this.n; i++) {
      if (life[i] <= 0) { size[i] = 0; continue; }
      life[i] -= dt;
      const t = 1 - Math.max(life[i], 0) / max[i];
      const k = i * 3, c = i * 4;
      const dr = Math.max(0, 1 - drag[i] * dt);
      vel[k] *= dr; vel[k + 1] = vel[k + 1] * dr - grav[i] * dt; vel[k + 2] *= dr;
      pos[k] += vel[k] * dt; pos[k + 1] += vel[k + 1] * dt; pos[k + 2] += vel[k + 2] * dt;
      if (pos[k + 1] < 0.2 && grav[i] > 0) { pos[k + 1] = 0.2; vel[k + 1] *= -0.3; vel[k] *= 0.8; vel[k + 2] *= 0.8; }
      size[i] = s0[i] + (s1[i] - s0[i]) * t;
      col[c] = c0[k] + (c1[k] - c0[k]) * t;
      col[c + 1] = c0[k + 1] + (c1[k + 1] - c0[k + 1]) * t;
      col[c + 2] = c0[k + 2] + (c1[k + 2] - c0[k + 2]) * t;
      col[c + 3] = a0[i] * Math.min(1, t * 12) * (1 - t);
    }
    this.gp.needsUpdate = this.gc.needsUpdate = this.gs.needsUpdate = true;
  }
}

/* ---------- palettes ---------- */
export const PAL = {
  fire:    { core: [3.2, 1.6, 0.4], mid: [2.4, 0.55, 0.08], end: [0.5, 0.06, 0.0], spark: [3, 2.2, 0.8], light: 0xff7a22, ring: 0xffa040 },
  violet:  { core: [2.6, 1.0, 3.4], mid: [1.5, 0.3, 2.4], end: [0.25, 0.02, 0.5], spark: [2.8, 1.4, 3.4], light: 0xb050ff, ring: 0xc080ff },
  cyan:    { core: [1.6, 3.0, 3.6], mid: [0.5, 1.6, 3.0], end: [0.05, 0.2, 0.6], spark: [2.4, 3.2, 3.6], light: 0x55ccff, ring: 0x77ddff },
  bolt:    { core: [2.6, 3.2, 4.0], mid: [1.0, 1.8, 3.6], end: [0.1, 0.2, 0.8], spark: [3, 3.4, 4], light: 0x88bbff, ring: 0x99ccff },
  gold:    { core: [3.6, 2.6, 0.9], mid: [2.6, 1.3, 0.25], end: [0.45, 0.18, 0.0], spark: [3.6, 3.0, 1.4], light: 0xffc050, ring: 0xffd070 },
  green: { core: [1.4, 3.6, 1.0], mid: [0.5, 2.4, 0.3], end: [0.05, 0.4, 0.05], spark: [2.4, 3.4, 1.2], light: 0x60ff50, ring: 0x70ff60 },
  ice: { core: [2.6, 3.6, 4.6], mid: [1.0, 2.2, 3.6], end: [0.1, 0.3, 0.6], spark: [3, 4, 4.6], light: 0x9ad8ff, ring: 0xaee4ff },
  neon: { core: [3.6, 1.0, 3.4], mid: [2.6, 0.2, 2.8], end: [0.3, 0.0, 0.5], spark: [3.6, 2.4, 3.8], light: 0xff40e0, ring: 0xff70f0 },
  aqua: { core: [1.0, 3.2, 4.4], mid: [0.3, 1.8, 3.6], end: [0.0, 0.2, 0.5], spark: [2.4, 3.8, 4.6], light: 0x40b0ff, ring: 0x60c8ff },
  steel: { core: [3.6, 2.8, 2.2], mid: [2.8, 1.4, 0.8], end: [0.4, 0.15, 0.05], spark: [3.8, 3.2, 2.6], light: 0xffa060, ring: 0xffc090 },
  sonic: { core: [3.8, 3.6, 1.2], mid: [3.0, 2.6, 0.3], end: [0.4, 0.4, 0.0], spark: [3.8, 3.8, 2.0], light: 0xfff060, ring: 0xfff880 },
  crimson: { core: [3.4, 1.2, 0.6], mid: [2.6, 0.2, 0.25], end: [0.5, 0.0, 0.05], spark: [3.4, 2.0, 1.0], light: 0xff3a30, ring: 0xff6040 },
};

/* ---------- FX manager ---------- */
export const QF = { keep: 1, glow: 0.8 };
export class FX {
  constructor(scene, camera, renderer) {
    this.scene = scene; this.camera = camera;
    const h = renderer.domElement.height;
    const uScale = (h / 2) / Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2);
    this.add = new Pool(scene, 14000, true, uScale);
    this.smoke = new Pool(scene, 5000, false, uScale);
    this.uScale = uScale;
    this.rings = [];
    this.lights = [];
    for (let i = 0; i < 4; i++) {
      const l = new THREE.PointLight(0xffffff, 0, 300, 1.6);
      scene.add(l); this.lights.push({ l, t: 0, dur: 1, peak: 0 });
    }
    this.shake = 0;
    this.glows = [];
    this.fires = [];
    this.bolts = [];
    this.decals = [];
    this.flashEl = document.getElementById('flash');
    this._ringGeo = new THREE.RingGeometry(0.82, 1, 64, 1);
    this._ringGeo.rotateX(-Math.PI / 2);
    const dg = new THREE.CircleGeometry(1, 24); dg.rotateX(-Math.PI / 2);
    this._decalGeo = dg;
    this._decalMat = new THREE.MeshBasicMaterial({ color: 0x050403, transparent: true, opacity: 0.55, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  }
  resize(renderer) {
    const h = renderer.domElement.height;
    this.uScale = (h / 2) / Math.tan(THREE.MathUtils.degToRad(this.camera.fov) / 2);
    this.add.uniforms.uScale.value = this.uScale;
    this.smoke.uniforms.uScale.value = this.uScale;
    for (const g of this.glows) g.material.uniforms.uScale.value = this.uScale;
  }
  makeGlow(positions, color, size, alpha = 0.9) {
    const n = positions.length / 3, g = new THREE.BufferGeometry(), col = new Float32Array(n * 4), sz = new Float32Array(n).fill(size);
    for (let i = 0; i < n; i++) { col[i * 4] = color[0]; col[i * 4 + 1] = color[1]; col[i * 4 + 2] = color[2]; col[i * 4 + 3] = alpha; }
    g.setAttribute('position', new THREE.BufferAttribute(positions, 3)); g.setAttribute('col', new THREE.BufferAttribute(col, 4)); g.setAttribute('size', new THREE.BufferAttribute(sz, 1));
    const m = new THREE.ShaderMaterial({ uniforms: { uScale: { value: this.uScale } }, vertexShader: VERT, fragmentShader: FRAG_ADD, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
    const pts = new THREE.Points(g, m); pts.frustumCulled = false; pts.visible = false; this.scene.add(pts); this.glows.push(pts); return pts;
  }

  flashLight(pos, color, peak, dur) {
    let best = this.lights[0];
    for (const L of this.lights) if (L.t <= 0) { best = L; break; } else if (L.t < best.t) best = L;
    best.l.position.copy(pos); best.l.color.set(color);
    best.peak = peak; best.dur = dur; best.t = dur;
  }
  addRing(pos, color, maxR, dur, vertical = false, thick = 1) {
    const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 1, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
    mat.color.multiplyScalar(2.2);
    const m = new THREE.Mesh(this._ringGeo, mat);
    m.position.copy(pos);
    if (vertical) m.rotation.x = Math.PI / 2;
    m.scale.setScalar(0.1);
    this.scene.add(m);
    this.rings.push({ m, t: 0, dur, maxR, thick });
  }
  addDecal(x, z, r) {
    if (this.decals.length > 90) { const d = this.decals.shift(); this.scene.remove(d); }
    const d = new THREE.Mesh(this._decalGeo, this._decalMat);
    d.position.set(x, 0.12, z); d.scale.setScalar(r); d.rotation.y = Math.random() * 6;
    this.scene.add(d); this.decals.push(d);
  }
  doShake(a) { this.shake = Math.min(3.5, Math.max(this.shake, a)); }
  flash(a, color = '#fff') {
    if (!this.flashEl) return;
    this.flashEl.style.background = color; this.flashEl.style.opacity = String(Math.min(1, a));
  }

  /** big explosion */
  explosion(pos, radius, pal = 'fire', opts = {}) {
    const P = PAL[pal] || PAL.fire;
    const { add, smoke } = this;
    const R = radius;
    const nCore = Math.min(90, 14 + R * 2.2) | 0;
    for (let i = 0; i < nCore; i++) {
      const d = randDir(); const sp = R * (0.5 + Math.random() * 1.6);
      add.emit(pos.x + d[0] * R * 0.15, pos.y + d[1] * R * 0.15, pos.z + d[2] * R * 0.15,
        d[0] * sp, d[1] * sp * 0.9 + R * 0.4, d[2] * sp,
        0.5 + Math.random() * 0.7, R * (0.45 + Math.random() * 0.5), R * 1.5,
        Math.random() < 0.4 ? P.core : P.mid, P.end, 0.95, 2.4, -2);
    }
    // hot flash
    add.emit(pos.x, pos.y, pos.z, 0, 0, 0, 0.25, R * 1.2, R * 3.4, [4, 4, 4], P.core, 1.0, 0, 0);
    // sparks
    const nSp = Math.min(150, 20 + R * 4) | 0;
    for (let i = 0; i < nSp; i++) {
      const d = randDir(); const sp = R * (2 + Math.random() * 4);
      add.emit(pos.x, pos.y, pos.z, d[0] * sp, Math.abs(d[1]) * sp + R, d[2] * sp,
        0.6 + Math.random() * 1.2, 0.5 + R * 0.04, 0.05, P.spark, P.mid, 1, 0.8, 30);
    }
    // smoke column
    const nSm = Math.min(50, 8 + R * 1.2) | 0;
    for (let i = 0; i < nSm; i++) {
      const d = randDir(); const sp = R * (0.2 + Math.random() * 0.6);
      const g = 0.06 + Math.random() * 0.08;
      smoke.emit(pos.x + d[0] * R * 0.3, pos.y + Math.abs(d[1]) * R * 0.3, pos.z + d[2] * R * 0.3,
        d[0] * sp, Math.abs(d[1]) * sp + R * 0.5 + Math.random() * R * 0.4, d[2] * sp,
        2.5 + Math.random() * 3.0, R * 0.5, R * (1.6 + Math.random()), [g * 1.6, g * 1.4, g * 1.3], [g, g, g], 0.8, 0.9, -1.2);
    }
    this.flashLight(pos, P.light, 40 + R * 14, 0.5 + R * 0.02);
    if (pos.y < R * 2.2 && !opts.noRing) {
      this.addRing(new THREE.Vector3(pos.x, Math.max(0.5, pos.y * 0.2), pos.z), P.ring, R * 2.4, 0.6 + R * 0.02);
      this.addDecal(pos.x, pos.z, R * 0.9);
    }
    // camera shake based on distance
    const dist = this.camera.position.distanceTo(pos);
    this.doShake(Math.min(2.6, R * 0.09 * (1 / (1 + dist * 0.01))));
    if (R > 30) this.flash(0.55, '#fff');
    return P;
  }

  burst(pos, n, speed, pal, size = 1) {
    const P = PAL[pal] || PAL.fire;
    for (let i = 0; i < n; i++) {
      const d = randDir(); const sp = speed * (0.3 + Math.random());
      this.add.emit(pos.x, pos.y, pos.z, d[0] * sp, d[1] * sp, d[2] * sp, 0.3 + Math.random() * 0.6, size * (0.6 + Math.random()), 0.05, P.spark, P.mid, 1, 1.2, 10);
    }
  }

  dust(x, y, z, n = 4, size = 5) {
    for (let i = 0; i < n; i++) {
      const g = 0.18 + Math.random() * 0.1;
      this.smoke.emit(x + (Math.random() - 0.5) * 3, y, z + (Math.random() - 0.5) * 3,
        (Math.random() - 0.5) * 8, 2 + Math.random() * 5, (Math.random() - 0.5) * 8,
        1.5 + Math.random() * 1.8, size * 0.5, size * (1.4 + Math.random()), [g * 1.2, g * 1.1, g], [g, g * 0.95, g * 0.9], 0.55, 1.2, -0.5);
    }
  }

  addFire(pos, life = 14) {
    if (this.fires.length > 34) this.fires.shift();
    this.fires.push({ p: pos.clone(), t: life, acc: 0, s: 1 + Math.random() * 1.5 });
  }

  /** lightning polyline */
  addBolt(a, b, color = [1.6, 2.2, 4], life = 0.28, delay = 0, jitter = 0.07, width = 1) {
    const segs = Math.max(6, Math.min(40, (a.distanceTo(b) / 3) | 0));
    const pts = []; const dir = new THREE.Vector3().subVectors(b, a); const len = dir.length();
    for (let i = 0; i <= segs; i++) {
      const t = i / segs; const p = a.clone().addScaledVector(dir, t);
      if (i > 0 && i < segs) { const j = len * jitter * Math.sin(t * Math.PI) * 0.6 + 0.3; p.x += (Math.random() - 0.5) * j * 2; p.y += (Math.random() - 0.5) * j * 2; p.z += (Math.random() - 0.5) * j * 2; }
      pts.push(p);
    }
    const lines = [];
    for (let k = 0; k < 3; k++) {
      const geo = new THREE.BufferGeometry().setFromPoints(pts.map(p => k === 0 ? p : p.clone().add(new THREE.Vector3((Math.random() - .5) * 0.6, (Math.random() - .5) * 0.6, (Math.random() - .5) * 0.6) .multiplyScalar(width))));
      const mat = new THREE.LineBasicMaterial({ color: new THREE.Color(color[0], color[1], color[2]).multiplyScalar(k === 0 ? 1.6 : 0.8), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
      const l = new THREE.Line(geo, mat); l.visible = delay <= 0; l.frustumCulled = false;
      this.scene.add(l); lines.push(l);
    }
    this.bolts.push({ lines, t: life, life, delay, pts, color });
    return pts;
  }

  update(dt) {
    this.add.update(dt); this.smoke.update(dt);
    for (const L of this.lights) {
      if (L.t > 0) { L.t -= dt; L.l.intensity = L.peak * Math.max(0, L.t / L.dur) ** 2; } else L.l.intensity = 0;
    }
    for (let i = this.rings.length - 1; i >= 0; i--) {
      const r = this.rings[i]; r.t += dt; const k = r.t / r.dur;
      if (k >= 1) { this.scene.remove(r.m); r.m.material.dispose(); this.rings.splice(i, 1); continue; }
      const e = 1 - (1 - k) ** 3;
      r.m.scale.setScalar(Math.max(0.1, r.maxR * e));
      r.m.material.opacity = (1 - k) ** 1.5;
    }
    for (let i = this.fires.length - 1; i >= 0; i--) {
      const f = this.fires[i]; f.t -= dt;
      if (f.t <= 0) { this.fires.splice(i, 1); continue; }
      f.acc += dt * 26;
      while (f.acc > 1) {
        f.acc -= 1;
        const s = f.s; const fade = Math.min(1, f.t / 3);
        this.add.emit(f.p.x + (Math.random() - 0.5) * 5 * s, f.p.y + Math.random() * 2, f.p.z + (Math.random() - 0.5) * 5 * s,
          (Math.random() - 0.5) * 2, 8 + Math.random() * 8, (Math.random() - 0.5) * 2,
          0.7 + Math.random() * 0.5, 3.5 * s * fade, 0.6, PAL.fire.mid, PAL.fire.end, 0.7, 0.5, 0);
        if (Math.random() < 0.35) { const g = 0.07; this.smoke.emit(f.p.x + (Math.random() - 0.5) * 4, f.p.y + 3, f.p.z + (Math.random() - 0.5) * 4, (Math.random() - .5) * 3, 9 + Math.random() * 5, (Math.random() - .5) * 3, 3 + Math.random() * 2, 3 * s, 10 * s, [g * 1.5, g * 1.3, g * 1.2], [g, g, g], 0.6 * fade, 0.3, -2); }
      }
    }
    for (let i = this.bolts.length - 1; i >= 0; i--) {
      const b = this.bolts[i];
      if (b.delay > 0) { b.delay -= dt; if (b.delay <= 0) b.lines.forEach(l => l.visible = true); continue; }
      b.t -= dt;
      if (b.t <= 0) { b.lines.forEach(l => { this.scene.remove(l); l.geometry.dispose(); l.material.dispose(); }); this.bolts.splice(i, 1); continue; }
      const a = b.t / b.life; const flick = 0.6 + 0.4 * Math.random();
      b.lines.forEach(l => { l.material.opacity = a * flick; });
    }
    this.shake *= Math.max(0, 1 - dt * 3.2);
    if (this.flashEl) { const o = parseFloat(this.flashEl.style.opacity || '0'); this.flashEl.style.opacity = String(Math.max(0, o - dt * 2.2)); }
  }
}

export function randDir() {
  const u = Math.random() * 2 - 1, a = Math.random() * Math.PI * 2, s = Math.sqrt(1 - u * u);
  return [s * Math.cos(a), u, s * Math.sin(a)];
}
