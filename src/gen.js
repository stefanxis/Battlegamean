/* Parametric power archetypes for the second wave of heroes (ids 15-24).
   Each hero's ten skills mix different archetypes, shapes, colours, counts and sizes. */
export function addGen(T, e) {
  const { THREE, V, E, R6, bossAt, flat, bas, std, rm, later, gaim, hand, setInv, fx, city, sfx, P, look, scene, bx, gp, done, wp, cylM } = e;
  const mk = (shape, col, size, op = 0.95) => {
    const g = shape === 'cone' ? new THREE.ConeGeometry(0.5, 2, 6).rotateX(Math.PI / 2) : shape === 'cube' ? new THREE.BoxGeometry(1, 1, 1) : shape === 'shard' ? new THREE.OctahedronGeometry(0.8, 0).scale(0.6, 0.6, 1.8) : shape === 'disc' ? new THREE.CylinderGeometry(1, 1, 0.2, 14) : shape === 'ring' ? new THREE.TorusGeometry(0.8, 0.18, 6, 16) : shape === 'spike' ? new THREE.ConeGeometry(0.4, 3, 5).rotateX(Math.PI / 2) : new THREE.SphereGeometry(0.8, 12, 9);
    const m = new THREE.Mesh(g, bas(col, op)); m.scale.setScalar(size); return m;
  };
  const trail = (c, s = 3) => p => fx.add.emit(p.x, p.y, p.z, 0, 0, 0, 0.4, s, 0.3, c, [c[0] * .2, c[1] * .2, c[2] * .2], 0.8, 0, 0);
  const proj = (m, from, to, spd, hit, tr, spin) => { m.position.copy(from); m.lookAt(to); scene.add(m); const d = to.clone().sub(from), L = d.length(); d.normalize(); let s = 0; E(dt => { s += spd * dt; m.position.copy(from).addScaledVector(d, Math.min(s, L)); if (tr) tr(m.position); if (spin) m.rotation.z += dt * spin; if (s >= L) { rm(m); hit(to); return true; } }); };
  const B = (p, pt, R, F, d) => bx(pt, R || p.R, F || p.F || 100, p.pal, false, d || (R || p.R) * 8);
  const ringAt = (p, x, y, z, R, d = 0.5) => fx.addRing(V(x, y, z), p.ring, R, d);
  const A = {};

  A.stream = p => dt => { p.t = (p.t || 0) - dt; if (p.t > 0) return; p.t = p.rate || 0.14; const c = gaim(), o = hand(Math.random() < .5 ? 1 : 0), sp = p.spread || 26; const tg = gp(c.x + (Math.random() - .5) * sp, c.z + (Math.random() - .5) * sp); proj(mk(p.shape, p.col, p.size || 2), o.clone(), tg, p.spd || 480, q => { B(p, q, p.R, p.F); if (p.rings) ringAt(p, q.x, q.y + 2, q.z, 50, 0.35); }, trail(p.col), p.spin); sfx.zap(0.15); };

  A.rain = p => () => { const c = gaim().clone(); sfx.rumble(3, 1); const n = p.n || 30; for (let i = 0; i < n; i++) later(i * (p.dur || 2.4) / n, () => { const a = R6(), r = Math.sqrt(Math.random()) * (p.rad || 120), g = gp(c.x + Math.cos(a) * r, c.z + Math.sin(a) * r), m = mk(p.shape, p.col, p.size || 3); m.position.set(g.x + (p.slant || 30), g.y + 420, g.z); scene.add(m); let v = 0; E(dt => { v += (p.acc || 700) * dt; m.position.y -= v * dt; m.position.x -= (p.slant || 30) * dt * (v / 400); m.rotation.x += dt * 5; if (p.tr) trail(p.col, 5)(m.position); if (m.position.y <= g.y + 4 || city.solidAt(m.position.x, m.position.y, m.position.z) !== null) { rm(m); B(p, m.position.clone(), p.R); if (i % 3 === 0) ringAt(p, g.x, g.y + 2, g.z, 55, 0.4); fx.doShake(0.5); return true; } }); }); };

  A.pulse = p => () => { const c = (p.atAim ? gaim() : P.pos).clone(); sfx.charge(0.6, 1); for (let i = 0; i < (p.n || 4); i++) later(0.35 + i * (p.gap || 0.5), () => { const R = (p.R0 || 90) + i * (p.step || 60); fx.addRing(V(c.x, 2, c.z), p.ring, R, 0.6); if (p.vert) fx.addRing(V(c.x, 3, c.z), p.ring, R * 0.7, 0.5, true); city.shockBand(c, R * 0.1, R, (p.h || 50) + i * 30, (p.F || 80) + i * 14); bx(V(c.x, c.y - 2, c.z), 22 + i * 14, 80 + i * 18, p.pal, i === (p.n || 4) - 1, 400 + i * 500); bossAt(c, R, 300); fx.doShake(1.2 + i * 0.7); sfx.boom(2 + i, 1); }); };

  A.dash = p => () => { const d = look.clone().normalize(), s0 = P.pos.clone(), L = p.L || 420; let t = 0, tk = 0; setInv(1.3); sfx.whoosh(1); sfx.charge(0.4, 1.8); const g = mk(p.shape || 'cone', p.col, 8, 0.6); scene.add(g);
    E(dt => { t += dt; tk -= dt; const u = Math.min(1, t / (p.T || 0.5)); P.pos.copy(s0).addScaledVector(d, L * u); P.vel.set(0, 0, 0); g.position.copy(P.pos).addScaledVector(d, 12); g.lookAt(P.pos.clone().add(d)); if (tk <= 0) { tk = 0.02; city.blast(P.pos, p.R || 28, p.F || 105); fx.explosion(P.pos.clone(), 8, p.pal, { noRing: true }); fx.addBolt(s0, P.pos.clone(), p.col, 0.1, 0, 0.1, 1.4); bossAt(P.pos, 26, 100); } fx.doShake(0.8); if (u >= 1) { rm(g); B(p, P.pos.clone(), 55, 135, 1800); ringAt(p, P.pos.x, P.pos.y, P.pos.z, 220, 0.8); return true; } }); };

  A.pillars = p => () => { const c = gaim().clone(); sfx.charge(1, 1.2); const n = p.n || 14; for (let i = 0; i < n; i++) { const a = R6(), r = Math.sqrt(Math.random()) * (p.rad || 110), g = gp(c.x + Math.cos(a) * r, c.z + Math.sin(a) * r), t0 = 0.5 + i * 0.12; const mkr = new THREE.Mesh(new THREE.RingGeometry(p.R * 0.8, p.R, 28).rotateX(-Math.PI / 2), bas(p.col, 0.8)); mkr.position.set(g.x, g.y + 1.2, g.z); scene.add(mkr); later(t0, () => { rm(mkr); const col = cylM(p.col, 0.8); col.scale.set(p.R * 0.9, 1, p.R * 0.9); col.position.set(g.x, g.y + 220, g.z); col.scale.y = 440; scene.add(col); B(p, g.clone().add(V(0, 8, 0)), p.R, p.F, 400); fx.doShake(0.8); let h = 0; E(dt => { h += dt; col.material.opacity = 0.8 * Math.max(0, 1 - h / 0.35); if (h > 0.35) { rm(col); return true; } }); }); } };

  A.swarm = p => () => { const n = p.n || 14, c = gaim().clone(); sfx.whoosh(1); for (let i = 0; i < n; i++) later(i * 0.07, () => { const o = hand(i % 2).clone(), m = mk(p.shape, p.col, p.size || 2), tg = city.randomTarget(c, p.rad || 180) || gp(c.x + (Math.random() - .5) * 200, c.z + (Math.random() - .5) * 200), v = V((Math.random() - .5) * 120, 150 + Math.random() * 90, (Math.random() - .5) * 120); m.position.copy(o); scene.add(m); let t = 0; E(dt => { t += dt; const want = tg.clone().sub(m.position).normalize().multiplyScalar(t < 0.5 ? 40 : 380); v.lerp(want, Math.min(1, dt * (t < 0.5 ? 1 : 4))); m.position.addScaledVector(v, dt); m.lookAt(m.position.clone().add(v)); trail(p.col, 3)(m.position); if (m.position.distanceTo(tg) < 14 || t > 4 || city.solidAt(m.position.x, m.position.y, m.position.z) !== null) { rm(m); B(p, m.position.clone(), p.R); return true; } }); }); };

  A.slam = p => () => { const c = gaim().clone(), g = gp(c.x, c.z), m = mk(p.shape, p.col, p.size || 40, 0.9); m.position.set(g.x, g.y + 700, g.z); scene.add(m); let v = 0, t = 0; sfx.charge(1.4, 0.8);
    E(dt => { t += dt; if (t < (p.delay || 0.6)) return; v += 900 * dt; m.position.y -= v * dt; m.rotation.y += dt * 2; trail(p.col, 14)(m.position); fx.doShake(0.3 + v / 900);
      if (m.position.y <= g.y + (p.size || 40) * 0.6) { rm(m); const R = p.R; bx(g.clone().setY(g.y + 6), R, p.F || 170, p.pal, true, R * 40); city.shockBand(g, 0, R * 3.2, R * 2.2, 85); ringAt(p, g.x, g.y + 3, g.z, R * 4, 1.2); ringAt(p, g.x, g.y + 3, g.z, R * 2.4, 0.9); fx.flash(0.8, '#fff'); fx.doShake(5); sfx.boom(7, 1); return true; } }); };

  A.sweep = p => () => { const fwd = flat(), side = V(-fwd.z, 0, fwd.x), base = P.pos.clone().addScaledVector(fwd, 60), w = p.w || 520, bar = mk('cube', p.col, 1, 0.5); bar.scale.set(10, p.hh || 260, w); scene.add(bar); let t = 0, tk = 0; const dir = Math.random() < 0.5 ? 1 : -1; sfx.charge(0.6, 1.4);
    E(dt => { t += dt; tk -= dt; const off = (t / (p.T || 1.7) - 0.5) * 700 * dir, c = base.clone().addScaledVector(side, off).addScaledVector(fwd, 200); bar.position.set(c.x, (p.hh || 260) / 2, c.z); bar.rotation.y = Math.atan2(fwd.x, fwd.z); bar.material.opacity = 0.4 + Math.sin(t * 40) * 0.12; if (tk <= 0) { tk = 0.03; for (let k = -6; k <= 6; k++) { const q = base.clone().addScaledVector(side, off).addScaledVector(fwd, 200 + k * (w / 14)); city.blast(V(q.x, 14, q.z), p.R || 30, p.F || 100); if (Math.random() < 0.14) fx.explosion(V(q.x, 8, q.z), 8, p.pal, { noRing: true }); } bossAt(c, 140, 160); } fx.doShake(0.8); if (t > (p.T || 1.7)) { rm(bar); return true; } }); };

  A.vortex = p => () => { const c = gaim().clone(), rs = [0, 1, 2].map(i => { const m = new THREE.Mesh(new THREE.TorusGeometry(1, 0.05, 6, 48).rotateX(Math.PI / 2), bas(p.col, 0.7)); scene.add(m); return m; }); let t = 0, tk = 0; sfx.rumble(5, 1);
    E(dt => { t += dt; tk -= dt; rs.forEach((m, i) => { m.position.set(c.x, Math.max(0, c.y) + 2 + i * 14, c.z); m.scale.setScalar((p.rad || 120) * (1 - i * 0.25) * Math.min(1, t * 2)); m.rotation.y += dt * (4 + i * 2); }); city.pull(c, p.rad || 120, dt, 1.8, 16, null); for (let k = 0; k < 22; k++) { const a = R6() + t * 5, r = 10 + Math.random() * (p.rad || 120); fx.add.emit(c.x + Math.cos(a) * r, c.y + 2 + Math.random() * 30, c.z + Math.sin(a) * r, -Math.sin(a) * 110, 20, Math.cos(a) * 110, 0.6, 3, 0.3, p.col, [p.col[0] * .2, p.col[1] * .2, p.col[2] * .2], 0.7, 0.3, 0); } if (tk <= 0) { tk = 0.12; city.blast(V(c.x + (Math.random() - .5) * 90, 8, c.z + (Math.random() - .5) * 90), 24, 90); bossAt(c, 110, 150); } fx.doShake(0.8);
      if (done(t, p.T || 3.6)) { rm(...rs); bx(c.clone(), p.R || 70, 145, p.pal, true, 3000); ringAt(p, c.x, 2, c.z, 220, 1); fx.doShake(3.5); sfx.boom(5, 1); return true; } }); };

  A.chain = p => () => { const c = gaim().clone(), pts = []; for (let i = 0; i < (p.n || 12); i++) pts.push(city.randomTarget(c, p.rad || 160) || gp(c.x + (Math.random() - .5) * 240, c.z + (Math.random() - .5) * 240)); let prev = hand(1).clone(); sfx.zap(1); pts.forEach((q, i) => later(i * 0.09, () => { const t = V(q.x, q.y + 6, q.z); fx.addBolt(prev, t, p.col, 0.35, 0, 0.2, 1.8); fx.addBolt(prev, t, [3.6, 3.6, 3.6], 0.2, 0, 0.1, 0.7); prev = t; B(p, q.clone().add(V(0, 5, 0)), p.R, p.F, 500); fx.flashLight(t, 0xffffff, 300, 0.1); })); };

  A.mines = p => () => { const c = gaim().clone(), ms = []; for (let i = 0; i < (p.n || 16); i++) { const a = R6(), r = Math.sqrt(Math.random()) * (p.rad || 100), g = gp(c.x + Math.cos(a) * r, c.z + Math.sin(a) * r), m = mk(p.shape, p.col, p.size || 4, 0.9); m.position.set(g.x, g.y + 5, g.z); scene.add(m); ms.push({ m, g }); } sfx.charge(0.8, 1.5);
    let t = 0; E(dt => { t += dt; ms.forEach((q, i) => { if (q.d) return; q.m.rotation.y += dt * 2; q.m.scale.setScalar((p.size || 4) * (1 + Math.sin(t * 8 + i) * 0.15)); if (t > 1.4 + i * 0.12) { q.d = 1; rm(q.m); B(p, V(q.g.x, q.g.y + 6, q.g.z), p.R, p.F, 400); ringAt(p, q.g.x, q.g.y + 3, q.g.z, 60, 0.4); fx.doShake(0.8); } }); return t > 1.6 + ms.length * 0.12; }); };

  A.laser = p => () => { const fwd = flat(), c = gaim().clone().addScaledVector(fwd, -90), top = V(0, 700, 0); let t = 0, tk = 0; sfx.charge(1, 1.6);
    E(dt => { t += dt; if (t < 0.7) { fx.flashLight(V(c.x, 600, c.z), 0xffffff, 600, 0.1); return; } const u = (t - 0.7) / (p.T || 2.4), q = c.clone().addScaledVector(fwd, u * (p.L || 300)); const g = gp(q.x, q.z), tp = V(g.x - 60, 700, g.z); fx.addBolt(tp, g, p.col, 0.08, 0, 0.02, 7); fx.addBolt(tp, g, [4, 4, 4], 0.08, 0, 0.02, 2.4); tk -= dt; if (tk <= 0) { tk = 0.04; city.blast(V(g.x, g.y + 8, g.z), p.R || 34, p.F || 115); fx.explosion(V(g.x, g.y + 5, g.z), 11, p.pal, { noRing: true }); bossAt(g, 30, 140); } fx.doShake(1); if (u >= 1) { B(p, g.clone().add(V(0, 8, 0)), 70, 150, 2500); return true; } }); };

  A.wall = p => () => { const dir = flat(), side = V(-dir.z, 0, dir.x), bl = [], N = p.n || 6; for (let n = 0; n < N; n++) { const m = mk(p.shape, p.col, p.size || 14, 0.9), o = P.pos.clone().addScaledVector(dir, 40).addScaledVector(side, (n - (N - 1) / 2) * 30); o.y = 14; m.position.copy(o); scene.add(m); bl.push({ m, d: dir.clone().applyAxisAngle(V(0, 1, 0), (n - (N - 1) / 2) * 0.07) }); } let t = 0; sfx.rumble(3, 1);
    E(dt => { t += dt; for (const b of bl) { b.m.position.addScaledVector(b.d, (p.spd || 260) * dt); const g = gp(b.m.position.x, b.m.position.z); b.m.position.y = g.y + 14 + Math.abs(Math.sin(t * 6 + b.d.x * 5)) * 7; b.m.rotation.x += dt * 8; if (Math.random() < 0.6) { city.blast(b.m.position, 26, 105); fx.explosion(V(b.m.position.x, 6, b.m.position.z), 8, p.pal, { noRing: true }); } fx.dust(b.m.position.x, 3, b.m.position.z, 4, 16); bossAt(b.m.position, 20, 100); } fx.doShake(0.6); if (t >= 3.2) { for (const b of bl) { rm(b.m); B(p, b.m.position.clone(), 36, 118, 700); } return true; } }); };

  A.spiral = p => () => { const c = gaim().clone(); sfx.charge(0.6, 1.2); const n = p.n || 28; for (let i = 0; i < n; i++) later(i * 0.07, () => { const a = i * 0.55, r = 14 + i * (p.step || 7), g = gp(c.x + Math.cos(a) * r, c.z + Math.sin(a) * r); B(p, g.clone().add(V(0, 5, 0)), p.R, p.F, 400); fx.addBolt(V(c.x, c.y + 4, c.z), V(g.x, g.y + 4, g.z), p.col, 0.1, 0, 0.1, 1); if (i % 5 === 0) ringAt(p, g.x, g.y + 2, g.z, 55, 0.4); }); later(n * 0.07 + 0.3, () => { bx(c.clone(), 70, 145, p.pal, true, 2600); fx.doShake(3); sfx.boom(4, 1); }); };

  A.carpet = p => () => { const fwd = flat(), o = P.pos.clone().addScaledVector(fwd, 40); sfx.whoosh(1); const n = p.n || 24; for (let i = 0; i < n; i++) later(i * 0.07, () => { const g = gp(o.x + fwd.x * i * (p.gap || 20), o.z + fwd.z * i * (p.gap || 20)), m = mk(p.shape, p.col, p.size || 3); m.position.set(g.x, g.y + 320, g.z); scene.add(m); let v = 0; E(dt => { v += 800 * dt; m.position.y -= v * dt; if (m.position.y <= g.y + 5) { rm(m); B(p, V(g.x, g.y + 5, g.z), p.R, p.F, 500); return true; } }); }); };

  A.nova = p => () => { const c = gaim().clone(), s = mk('ball', p.col, 1, 0.5); s.position.copy(c); scene.add(s); let t = 0; sfx.charge(p.T || 2, 1.2);
    E(dt => { t += dt; s.scale.setScalar(p.R * Math.min(1, t / 0.6) * (1 + Math.sin(t * 20) * 0.04)); for (let k = 0; k < 4; k++) { const a = R6(), r = Math.random() * p.R; fx.addBolt(V(c.x + Math.cos(a) * r, c.y + Math.random() * 40, c.z + Math.sin(a) * r), c.clone().add(V(0, 20, 0)), p.col, 0.1, 0, 0.1, 0.8); } fx.doShake(0.4 + t * 0.4);
      if (done(t, p.T || 2)) { rm(s); city.snap(c, p.R, 0.9); bx(c.clone(), p.R, 160, p.pal, true, p.R * 40); city.shockBand(c, 0, p.R * 3, p.R * 2, 90); ringAt(p, c.x, 2, c.z, p.R * 4, 1.1); ringAt(p, c.x, 2, c.z, p.R * 2.4, 0.9); fx.flash(0.9, '#fff'); fx.doShake(5); sfx.boom(7, 1); return true; } }); };

  A.orbit = p => () => { const n = p.n || 6, ms = []; for (let i = 0; i < n; i++) { const m = mk(p.shape, p.col, p.size || 5, 0.95); scene.add(m); ms.push(m); } let t = 0, tk = 0; sfx.charge(0.6, 1.4);
    E(dt => { t += dt; tk -= dt; ms.forEach((m, i) => { const a = t * (p.w || 3) + i / n * 6.283, r = p.rad || 50; m.position.set(P.pos.x + Math.cos(a) * r, P.pos.y + Math.sin(t * 2 + i) * 6, P.pos.z + Math.sin(a) * r); m.rotation.y += dt * 4; if (tk <= 0) { city.blast(m.position, p.R || 26, p.F || 100); fx.explosion(m.position.clone(), 7, p.pal, { noRing: true }); bossAt(m.position, 20, 110); } }); if (tk <= 0) tk = 0.1; fx.doShake(0.4); if (done(t, p.T || 5)) { ms.forEach(m => { rm(m); B(p, m.position.clone(), 30, 115, 600); }); return true; } }); };

  A.blink = p => () => { const c = gaim().clone(), n = p.n || 6; setInv(n * 0.28 + 0.4); for (let i = 0; i < n; i++) later(i * 0.28, () => { const a = i * 1.1 + R6() * 0.2, r = 40 + i * 14, g = gp(c.x + Math.cos(a) * r, c.z + Math.sin(a) * r); fx.addBolt(P.pos.clone(), V(g.x, g.y + 20, g.z), p.col, 0.15, 0, 0.2, 1.4); P.pos.set(g.x, g.y + 22, g.z); P.vel.set(0, 0, 0); B(p, V(g.x, g.y + 6, g.z), p.R, p.F, 500); fx.addRing(V(g.x, g.y + 3, g.z), p.ring, 70, 0.4); sfx.zap(0.5); }); };

  A.fan = p => () => { const fwd = flat(), N = p.n || 9; sfx.charge(0.5, 1.6); for (let i = 0; i < N; i++) later(i * 0.04, () => { const ang = (i - (N - 1) / 2) * (p.arc || 0.16), d = fwd.clone().applyAxisAngle(V(0, 1, 0), ang), o = hand(i % 2).clone(), tg = gp(P.pos.x + d.x * (p.len || 300), P.pos.z + d.z * (p.len || 300)); proj(mk(p.shape, p.col, p.size || 3), o, tg, p.spd || 520, q => B(p, q.clone().add(V(0, 3, 0)), p.R, p.F, 500), trail(p.col, 4)); }); };

  /* ---------------- roster ---------------- */
  const H = {
    15: { pal: 'cyan', ring: 0xaee4ff, col: [2.2, 3.4, 4.4], sk: [
      ['stream', 'Gale Darts', 'ลูกดอกลมพายุยิงรัว (กดค้าง)', '➶', 0, { shape: 'shard', R: 20, F: 95, spread: 30 }],
      ['rain', 'Thunderhead', 'เมฆฝนฟ้าคะนอง ลูกเห็บฟ้าผ่าตกทั่วย่าน', '⛈', 11, { shape: 'ball', n: 36, R: 20, F: 95, rad: 140 }],
      ['pulse', 'Squall Line', 'แนวพายุระลอก 4 ชั้นกวาดออกจากตัว', '≋', 12, { n: 4, R0: 100, step: 70, h: 45 }],
      ['dash', 'Jetstream', 'พุ่งไปตามกระแสลมแรงทะลุตึก', '➳', 9, { L: 460, shape: 'cone' }],
      ['pillars', 'Waterspout Choir', 'พายุทอร์นาโดเสาน้ำ 14 ต้น', '🌪', 13, { n: 14, R: 24, F: 100 }],
      ['swarm', 'Cyclone Flock', 'ลมหมุน 16 ลูกพุ่งเลี้ยวไปหาเป้า', '◌', 11, { shape: 'ring', n: 16, R: 22, F: 98 }],
      ['sweep', 'Front Wall', 'กำแพงลมกรรโชกกวาดเมือง', '▮', 12, { hh: 300, R: 32 }],
      ['vortex', 'Eye of the Storm', 'ดวงตาพายุดูดตึกแล้วระเบิด (กดค้าง)', '◎', 15, { rad: 140, R: 85, T: 3.6 }],
      ['laser', 'Lightning Rod', 'ฟ้าผ่าต่อเนื่องไล่เป็นแนว', '⚡', 13, { L: 360, R: 36 }],
      ['nova', 'Hypercane', 'พายุเฮอริเคนยักษ์ลงกลางเมือง (กดค้าง)', '🌀', 26, { R: 110, T: 2.2 }] ] },
    16: { pal: 'violet', ring: 0xb890ff, col: [1.6, 0.5, 3.6], sk: [
      ['stream', 'Umbral Bolts', 'ลูกบอลเงามืดยิงรัว (กดค้าง)', '●', 0, { shape: 'ball', R: 21, F: 96, size: 2.4 }],
      ['blink', 'Shade Step', 'ก้าวเงาวาร์ป 7 จุด ระเบิดทุกจุด', '◐', 10, { n: 7, R: 26, F: 105 }],
      ['mines', 'Dusk Traps', 'กับดักเงา 18 จุดระเบิดตามกัน', '✦', 11, { n: 18, R: 24, F: 100, shape: 'cube' }],
      ['swarm', 'Crow Murder', 'ฝูงอีกาเงา 20 ตัวโฉบลงเป้า', '✇', 11, { shape: 'cone', n: 20, R: 20, F: 94 }],
      ['wall', 'Night Tide', 'คลื่นความมืดไหลท่วมเมือง', '▥', 12, { shape: 'disc', size: 16, n: 7 }],
      ['pillars', 'Eclipse Spires', 'เสาเงาแหลมแทงขึ้นจากพื้น', '⟁', 13, { n: 16, R: 22, F: 102 }],
      ['chain', 'Soul Lash', 'แส้เงาฟาดเป้า 14 จุด', '〰', 10, { n: 14, R: 22 }],
      ['vortex', 'Abyss Maw', 'ปากเหวมืดดูดทุกอย่าง (กดค้าง)', '⬤', 16, { rad: 130, R: 80 }],
      ['slam', 'Moon Fall', 'พระจันทร์ดำตกใส่เมือง', '☾', 20, { shape: 'ball', size: 45, R: 80, delay: 0.8 }],
      ['nova', 'Total Eclipse', 'สุริยุปราคา กลืนทั้งย่าน (กดค้าง)', '◍', 28, { R: 120, T: 2.3 }] ] },
    17: { pal: 'gold', ring: 0xffe080, col: [4, 3.4, 1], sk: [
      ['stream', 'Sun Darts', 'ลูกศรแสงอาทิตย์ยิงรัว (กดค้าง)', '✺', 0, { shape: 'spike', R: 20, F: 95, spd: 620 }],
      ['laser', 'Zenith Beam', 'ลำแสงอาทิตย์จากฟ้ากวาดเป็นแนว', '☀', 12, { L: 320, R: 34 }],
      ['rain', 'Solar Flares', 'เปลวสุริยะ 30 ลูกถล่ม', '✹', 11, { shape: 'ball', n: 30, R: 22, F: 98, tr: 1 }],
      ['orbit', 'Corona Guard', 'ลูกไฟโคโรนาหมุนรอบตัวเผาตึก (กดค้าง)', '◉', 12, { n: 8, shape: 'ball', rad: 60, T: 5 }],
      ['pulse', 'Radiant Pulse', 'คลื่นแสงสว่าง 5 ชั้น', '☼', 12, { n: 5, R0: 80, step: 55 }],
      ['dash', 'Lightspeed', 'พุ่งด้วยความเร็วแสง', '➤', 9, { L: 500, shape: 'spike' }],
      ['fan', 'Prism Lances', 'หอกแสง 11 เล่มแผ่เป็นพัด', '⋔', 10, { n: 11, shape: 'spike', R: 22, F: 98 }],
      ['pillars', 'Judgement Columns', 'เสาแสงพิพากษาตกลงมา 16 ต้น', '▮', 13, { n: 16, R: 24, F: 104 }],
      ['slam', 'Falling Star', 'ดาวเคราะห์น้อยทองคำพุ่งชน', '★', 22, { shape: 'ball', size: 40, R: 85 }],
      ['nova', 'Supernova', 'ซูเปอร์โนวาระเบิดกลางเมือง (กดค้าง)', '✸', 30, { R: 130, T: 2.4 }] ] },
    18: { pal: 'green', ring: 0xa0ff60, col: [1.6, 3.4, 0.5], sk: [
      ['stream', 'Acid Spit', 'กรดกัดกร่อนพุ่งรัว (กดค้าง)', '◉', 0, { shape: 'ball', R: 21, F: 95 }],
      ['mines', 'Spore Mines', 'ระเบิดสปอร์ 20 จุด', '❂', 11, { n: 20, R: 22, shape: 'ball' }],
      ['wall', 'Rust Tide', 'คลื่นสนิมกัดตึกพังเป็นแนว', '▤', 12, { shape: 'cube', size: 15, n: 6 }],
      ['rain', 'Toxic Rain', 'ฝนกรด 36 หยดยักษ์', '☔', 11, { shape: 'ball', n: 36, R: 21, F: 96, size: 4 }],
      ['vortex', 'Plague Sink', 'หลุมพิษดูดแล้วระเบิด (กดค้าง)', '☣', 14, { rad: 120, R: 75 }],
      ['chain', 'Contagion', 'พิษลามไป 14 จุดต่อเนื่อง', '☠', 10, { n: 14, R: 22 }],
      ['spiral', 'Blight Spiral', 'เกลียวพิษแผ่ขยายระเบิดต่อเนื่อง', '꩜', 12, { n: 30, R: 22 }],
      ['pillars', 'Corroder Geysers', 'น้ำพุกรด 16 จุดพุ่งขึ้น', '⇧', 12, { n: 16, R: 24 }],
      ['sweep', 'Meltdown Wave', 'คลื่นหลอมละลายกวาดเมือง', '▐', 13, { hh: 220 }],
      ['nova', 'Wasteland', 'ผืนดินพิษระเบิดครั้งใหญ่ (กดค้าง)', '☢', 26, { R: 115, T: 2.2 }] ] },
    19: { pal: 'crimson', ring: 0xff4060, col: [4, 0.3, 0.7], sk: [
      ['stream', 'Blood Needles', 'เข็มเลือดยิงรัว (กดค้าง)', '⁞', 0, { shape: 'spike', R: 19, F: 94, rate: 0.1 }],
      ['swarm', 'Bat Storm', 'ฝูงค้างคาวเลือด 22 ตัว', '🦇', 11, { shape: 'cone', n: 22, R: 20 }],
      ['blink', 'Crimson Mist Step', 'กลายเป็นหมอกเลือดวาร์ปฟาด', '≈', 10, { n: 6, R: 28 }],
      ['rain', 'Blood Moon Rain', 'ฝนเลือดอุกกาบาตแดง', '☄', 12, { shape: 'ball', n: 32, R: 22, tr: 1 }],
      ['chain', 'Heart Strings', 'เส้นเลือดฟาดเป้าต่อเนื่อง', '♥', 10, { n: 16, R: 21 }],
      ['pillars', 'Thorn Spires', 'หนามเลือดพุ่งจากพื้น', '⟰', 12, { n: 16, R: 22 }],
      ['pulse', 'Sanguine Wave', 'คลื่นเลือดสาดสามระลอก', '≋', 12, { n: 3, R0: 110, step: 90 }],
      ['wall', 'Gore Rollers', 'ลูกเลือดยักษ์กลิ้งบดเมือง', '●', 12, { shape: 'ball', size: 14, n: 5 }],
      ['orbit', 'Blood Orbit', 'ดาบเลือดหมุนรอบตัว (กดค้าง)', '⚔', 13, { shape: 'spike', n: 8, rad: 55, T: 5 }],
      ['slam', 'Crimson Moon', 'จันทร์แดงตกสู่เมือง', '🌑', 26, { shape: 'ball', size: 48, R: 95, delay: 0.9 }] ] },
    20: { pal: 'violet', ring: 0xa080ff, col: [2, 1.4, 4.4], sk: [
      ['stream', 'Gravity Shots', 'กระสุนแรงโน้มถ่วงรัว (กดค้าง)', '◍', 0, { shape: 'ball', R: 22, F: 98, size: 2.6 }],
      ['vortex', 'Singularity', 'จุดดูดแรงโน้มถ่วงยักษ์ (กดค้าง)', '⬤', 15, { rad: 150, R: 85 }],
      ['slam', 'Crush Point', 'ทุบด้วยแรงโน้มถ่วงเท่าตัว 10 เท่า', '⬇', 14, { shape: 'disc', size: 30, R: 65 }],
      ['rain', 'Debris Fall', 'ยกซากขึ้นแล้วทิ้ง', '☄', 11, { shape: 'cube', n: 34, R: 21, size: 4 }],
      ['pulse', 'Gravity Waves', 'คลื่นความโน้มถ่วง 5 ระลอก', '≋', 13, { n: 5, R0: 90, step: 60 }],
      ['orbit', 'Moon Ring', 'ดวงจันทร์จิ๋วหมุนรอบตัว (กดค้าง)', '◎', 12, { n: 7, shape: 'ball', size: 6, T: 5 }],
      ['mines', 'Gravity Wells', 'หลุมโน้มถ่วง 16 จุดระเบิด', '◌', 11, { n: 16, shape: 'ring' }],
      ['carpet', 'Mass Drop', 'วัตถุหนักตกเป็นแนวยาว', '⇊', 10, { shape: 'cube', n: 26, size: 4, R: 24 }],
      ['swarm', 'Tidal Hooks', 'ตะขอแรงน้ำขึ้นลงไล่ตามเป้า', '⟲', 11, { shape: 'ring', n: 14 }],
      ['nova', 'Event Horizon', 'ขอบฟ้าเหตุการณ์กลืนทุกสิ่ง (กดค้าง)', '⚫', 30, { R: 125, T: 2.4 }] ] },
    21: { pal: 'green', ring: 0x60ffa0, col: [0.6, 3.6, 1.6], sk: [
      ['stream', 'Bone Shards', 'เศษกระดูกพุ่งรัว (กดค้าง)', '✱', 0, { shape: 'shard', R: 20, F: 94 }],
      ['pillars', 'Grave Spires', 'หอกกระดูกพุ่งจากหลุม', '⟰', 12, { n: 16, R: 23, F: 100 }],
      ['wall', 'Skeleton March', 'กองทัพโครงกระดูกเดินบดเมือง', '☠', 13, { shape: 'cube', size: 12, n: 8 }],
      ['swarm', 'Wraith Hounds', 'วิญญาณสุนัข 18 ตัวพุ่งกัดเป้า', '◈', 11, { shape: 'cone', n: 18 }],
      ['chain', 'Soul Siphon', 'ดูดวิญญาณ 14 จุด', '✧', 10, { n: 14 }],
      ['rain', 'Skull Rain', 'กะโหลกยักษ์ร่วงจากฟ้า', '💀', 12, { shape: 'ball', n: 28, size: 5, R: 23 }],
      ['mines', 'Crypt Charges', 'ระเบิดสุสาน 18 จุด', '⚰', 11, { n: 18, shape: 'cube' }],
      ['vortex', 'Death Whirl', 'วังวนวิญญาณดูดตึก (กดค้าง)', '☯', 15, { rad: 130, R: 78 }],
      ['spiral', 'Ossuary Spiral', 'เกลียวกระดูกระเบิดต่อเนื่อง', '꩜', 12, { n: 30 }],
      ['nova', 'Necropolis', 'นครแห่งความตายผุดจากพื้น (กดค้าง)', '☬', 28, { R: 120, T: 2.3 }] ] },
    22: { pal: 'sonic', ring: 0xffd070, col: [3.6, 2.6, 0.8], sk: [
      ['stream', 'Sand Bullets', 'กระสุนทรายรัว (กดค้าง)', '∴', 0, { shape: 'ball', R: 20, F: 95, size: 2 }],
      ['wall', 'Dune Wave', 'คลื่นทรายถล่มเมือง', '▬', 12, { shape: 'disc', size: 18, n: 7 }],
      ['vortex', 'Quicksand', 'ทรายดูดจมตึก (กดค้าง)', '⌛', 14, { rad: 130, R: 75 }],
      ['pillars', 'Sand Spouts', 'เสาทรายพุ่งขึ้น 16 จุด', '⇧', 12, { n: 16, R: 24 }],
      ['sweep', 'Sandstorm Wall', 'พายุทรายกวาดเมือง', '▮', 13, { hh: 280, w: 600 }],
      ['rain', 'Scorpion Rain', 'หางแมงป่องทรายตกจากฟ้า', '⟱', 11, { shape: 'spike', n: 32, R: 21, tr: 1 }],
      ['mines', 'Buried Mines', 'กับดักทราย 18 จุด', '◉', 11, { n: 18, shape: 'disc' }],
      ['dash', 'Sand Surf', 'ไถลบนคลื่นทราย', '≈', 9, { L: 440, shape: 'disc' }],
      ['carpet', 'Pyramid Drop', 'พีระมิดจิ๋วหล่นเป็นแนว', '▲', 10, { shape: 'cone', n: 24, size: 5, R: 25 }],
      ['slam', 'Pyramid of Ruin', 'พีระมิดยักษ์ทิ้งตัวทับเมือง', '△', 24, { shape: 'cone', size: 60, R: 90, delay: 0.8 }] ] },
    23: { pal: 'neon', ring: 0xffe0ff, col: [3.6, 2.8, 4.4], sk: [
      ['stream', 'Starlight Beads', 'ลูกแสงดาวยิงรัว (กดค้าง)', '✦', 0, { shape: 'ball', R: 20, F: 95, size: 2.2, rings: 1 }],
      ['rain', 'Meteor Shower', 'ฝนดาวตก 40 ลูก', '☄', 11, { shape: 'ball', n: 40, R: 21, tr: 1 }],
      ['laser', 'Comet Beam', 'ดาวหางลากลำแสงผ่านเมือง', '⌁', 12, { L: 380, R: 36 }],
      ['orbit', 'Planet Ring', 'ดาวเคราะห์จิ๋วโคจรรอบตัว (กดค้าง)', '🪐', 12, { n: 5, shape: 'ball', size: 7, T: 5 }],
      ['pillars', 'Starfall Columns', 'เสาแสงดาวตก 16 ต้น', '▮', 12, { n: 16, R: 25 }],
      ['blink', 'Warp Jump', 'วาร์ปข้ามดวงดาว 7 จุด', '➳', 10, { n: 7, R: 27 }],
      ['pulse', 'Nebula Pulse', 'คลื่นเนบิวลา 5 ชั้น', '≋', 13, { n: 5, R0: 90, step: 60 }],
      ['spiral', 'Galaxy Arm', 'แขนกาแล็กซีเกลียวระเบิด', '🌌', 12, { n: 32, step: 8 }],
      ['slam', 'Dwarf Star', 'ดาวแคระตกใส่เมือง', '★', 24, { shape: 'ball', size: 46, R: 90 }],
      ['nova', 'Big Bang', 'บิ๊กแบงจิ๋ว (กดค้าง)', '✸', 32, { R: 140, T: 2.6 }] ] },
    24: { pal: 'steel', ring: 0xffffff, col: [3.4, 3.4, 4], sk: [
      ['stream', 'Wind Cuts', 'คมดาบลมฟันรัว (กดค้าง)', '⟋', 0, { shape: 'shard', R: 20, F: 96, spd: 600 }],
      ['fan', 'Crescent Fan', 'ดาบเสี้ยวจันทร์ 11 เล่มแผ่เป็นพัด', '☽', 10, { n: 11, shape: 'shard', R: 23, F: 100 }],
      ['dash', 'Iai Dash', 'พุ่งตัดทะลุตึกในพริบตา', '➤', 8, { L: 520, shape: 'shard', R: 30 }],
      ['sweep', 'Moonlit Slash', 'ฟันกวาดหนึ่งครั้งตัดตึกทั้งแถว', '⌒', 11, { hh: 340, R: 34 }],
      ['pillars', 'Sword Rain', 'ฝนดาบปักลงพื้น 18 เล่ม', '†', 12, { n: 18, R: 22 }],
      ['orbit', 'Blade Orbit', 'ดาบหมุนรอบตัว (กดค้าง)', '✠', 12, { n: 8, shape: 'shard', rad: 50, T: 5 }],
      ['laser', 'Sky Cleaver', 'รอยฟันจากท้องฟ้าผ่ากลางเมือง', '⟍', 13, { L: 340, R: 36 }],
      ['blink', 'Phantom Cuts', 'ร่างแยกฟัน 7 จุดพร้อมกัน', '⁂', 10, { n: 7, R: 26 }],
      ['carpet', 'Katana Barrage', 'ดาบตกเป็นแนวยาว', '⇊', 10, { shape: 'shard', n: 26, R: 24 }],
      ['slam', 'World Cutter', 'ดาบยักษ์ปักลงกลางเมือง', '⚔', 26, { shape: 'spike', size: 55, R: 95, delay: 0.8 }] ] },
  };
  const keyOf = (h, i) => 'x' + h + '_' + i;
  e.GENKITS = {};
  for (const h in H) {
    const d = H[h]; e.GENKITS[h] = [];
    d.sk.forEach(([a, name, th, icon, cd, prm], i) => {
      const p = Object.assign({ pal: d.pal, ring: d.ring, col: d.col, R: 24, F: 100 }, prm);
      const k = keyOf(h, i);
      T[k] = A[a](p);
      e.GENKITS[h].push({ key: k, name, th, icon, cd });
    });
  }
}
