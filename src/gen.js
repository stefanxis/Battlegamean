/* Parametric power archetypes for the second wave of heroes (ids 15-24).
   Each hero's ten skills mix different archetypes, shapes, colours, counts and sizes. */
export function addGen(T, e) {
  const { THREE, V, E, R6, bossAt, flat, bas, std, rm, later, gaim, hand, setInv, fx, city, sfx, P, look, scene, bx, gp, done, wp, cylM, setSlow } = e;
  const mk = (shape, col, size, op = 0.95) => {
    const g = shape === 'cone' ? new THREE.ConeGeometry(0.5, 2, 6).rotateX(Math.PI / 2) : shape === 'cube' ? new THREE.BoxGeometry(1, 1, 1) : shape === 'shard' ? new THREE.OctahedronGeometry(0.8, 0).scale(0.6, 0.6, 1.8) : shape === 'disc' ? new THREE.CylinderGeometry(1, 1, 0.2, 14) : shape === 'ring' ? new THREE.TorusGeometry(0.8, 0.18, 6, 16) : shape === 'spike' ? new THREE.ConeGeometry(0.4, 3, 5).rotateX(Math.PI / 2) : new THREE.SphereGeometry(0.8, 12, 9);
    const m = new THREE.Mesh(g, bas(col, op)); m.scale.setScalar(size); return m;
  };
  const trail = (c, s = 3) => p => fx.add.emit(p.x, p.y, p.z, 0, 0, 0, 0.4, s, 0.3, c, [c[0] * .2, c[1] * .2, c[2] * .2], 0.8, 0, 0);
  const proj = (m, from, to, spd, hit, tr, spin) => { m.position.copy(from); m.lookAt(to); scene.add(m); const d = to.clone().sub(from), L = d.length(); d.normalize(); let s = 0; E(dt => { s += spd * dt; m.position.copy(from).addScaledVector(d, Math.min(s, L)); if (tr) tr(m.position); if (spin) m.rotation.z += dt * spin; if (s >= L) { rm(m); hit(to); return true; } }); };
  const B = (p, pt, R, F, d) => bx(pt, R || p.R, F || p.F || 100, p.pal, false, d || (R || p.R) * 8);
  const ringAt = (p, x, y, z, R, d = 0.5) => fx.addRing(V(x, y, z), p.ring, R, d);
  const A = {};

  A.stream = p => dt => { p.t = (p.t || 0) - dt; if (p.t > 0) return; p.t = p.rate || 0.14; const c = gaim(), o = hand(Math.random() < .5 ? 1 : 0); const tg = gp(c.x, c.z); proj(mk(p.shape, p.col, p.size || 2), o.clone(), tg, p.spd || 480, q => { B(p, q, p.R, p.F); if (p.rings) ringAt(p, q.x, q.y + 2, q.z, 50, 0.35); }, trail(p.col), p.spin); sfx.zap(0.15); };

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


  /* ---- time archetypes (very wide) ---- */
  A.clock = p => () => {
    const c = gaim().clone(), R = p.rad || 420, g = gp(c.x, c.z), root = new THREE.Group(); root.position.set(g.x, g.y + 3, g.z); scene.add(root);
    const face = new THREE.Mesh(new THREE.RingGeometry(R * 0.97, R, 96).rotateX(-Math.PI / 2), bas(p.col, 0.8)), inner = new THREE.Mesh(new THREE.CircleGeometry(R * 0.97, 64).rotateX(-Math.PI / 2), bas([1.2, 0.9, 1.6], 0.12)); root.add(face, inner);
    const ticks = []; for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283, m = mk('cube', p.col, 1, 0.9); m.scale.set(8, 6, 40); m.position.set(Math.sin(a) * R * 0.9, 3, -Math.cos(a) * R * 0.9); m.rotation.y = -a; root.add(m); ticks.push(m); }
    const hand = (len, w) => { const m = mk('cube', p.col, 1, 0.85); m.scale.set(w, 4, len); const pv = new THREE.Group(); m.position.z = -len / 2; pv.add(m); root.add(pv); return pv; };
    const hm = hand(R * 0.9, 10), hh = hand(R * 0.6, 16); let t = 0, tk = 0, n = 0; sfx.charge(1.6, 0.8); sfx.rumble(5, 1);
    E(dt => { t += dt; tk -= dt; const k = Math.min(1, t / 0.8); face.scale.setScalar(k); inner.scale.setScalar(k); ticks.forEach((m, i) => { m.visible = t > 0.2 + i * 0.06; if (m.visible && !m.userData.x) { m.userData.x = 1; const q = m.position.clone().add(root.position); B(p, q, 30, 100, 400); fx.addRing(q, p.ring, 90, 0.4); } });
      if (t > 1.2) { const u = (t - 1.2) * (p.spin || 2.1); hm.rotation.y = -u * 4; hh.rotation.y = -u * 0.33; if (tk <= 0) { tk = 0.035; for (const [pv, len] of [[hm, R * 0.9], [hh, R * 0.6]]) { const a = pv.rotation.y; for (let r = 40; r <= len; r += 50) { const q = V(root.position.x - Math.sin(a) * r, root.position.y + 6, root.position.z - Math.cos(a) * r); city.blast(q, 26, 100); if (Math.random() < 0.16) fx.explosion(q.clone(), 9, p.pal, { noRing: true }); } } bossAt(root.position, R, 160); } fx.doShake(0.9); }
      if (done(t, p.T || 4.4)) { rm(root); bx(g.clone().add(V(0, 8, 0)), 110, 165, p.pal, true, 4500); city.shockBand(g, 0, R, 150, 85); fx.addRing(g.clone(), 0xffffff, R * 1.3, 1.1); fx.flash(0.8, '#fff'); fx.doShake(5); sfx.boom(6, 1); return true; } });
  };
  A.ages = p => () => {
    const c = gaim().clone(), R = p.rad || 480; let t = 0, tk = 0; sfx.rumble(8, 1); sfx.charge(2, 0.5); fx.addRing(V(c.x, 2, c.z), p.ring, R, 2.2); const disc = new THREE.Mesh(new THREE.CircleGeometry(R, 64).rotateX(-Math.PI / 2), bas([1.6, 1.2, 0.6], 0.15)); disc.position.set(c.x, Math.max(0, c.y) + 1, c.z); scene.add(disc);
    E(dt => { t += dt; tk -= dt; disc.scale.setScalar(Math.min(1, t / 1.2)); const rate = 0.12 / (1 + t * 1.1); if (tk <= 0) { tk = rate; const a = R6(), r = Math.sqrt(Math.random()) * R, q = gp(c.x + Math.cos(a) * r, c.z + Math.sin(a) * r); city.blast(V(q.x, 10 + Math.random() * 40, q.z), 22 + t * 5, 85); fx.dust(q.x, 4, q.z, 6, 22); if (Math.random() < 0.3) fx.explosion(V(q.x, 8, q.z), 9, p.pal, { noRing: true }); } fx.doShake(0.4 + t * 0.15); bossAt(c, R, 120);
      if (done(t, p.T || 5)) { rm(disc); city.snap(c, R, 0.5); city.shockBand(c, 0, R, 160, 80); bx(c.clone(), 100, 160, p.pal, true, 4000); fx.addRing(V(c.x, 2, c.z), 0xffffff, R * 1.2, 1.2); fx.flash(0.7, '#ffe8c0'); fx.doShake(5); sfx.boom(6, 1); return true; } });
  };
  A.stopfield = p => () => {
    const c = P.pos.clone(), R = p.rad || 420; let t = 0, tk = 0; setSlow(true); sfx.charge(1, 0.6); fx.flash(0.6, '#e8e0ff'); fx.addRing(V(c.x, 2, c.z), p.ring, R, 1.4); fx.addRing(V(c.x, 60, c.z), p.ring, R * 0.8, 1.2, true);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 16, 0, 6.283, 0, 1.5708), bas([1.6, 1.4, 2.4], 0.14)); dome.position.set(c.x, 0, c.z); scene.add(dome);
    E(dt => { t += dt / Math.max(0.2, 0.25); dome.scale.setScalar(R * Math.min(1, t * 2)); tk -= dt; if (tk <= 0) { tk = 0.05; const a = R6(), r = Math.sqrt(Math.random()) * R, q = gp(c.x + Math.cos(a) * r, c.z + Math.sin(a) * r); city.blast(V(q.x, 12 + Math.random() * 30, q.z), 30, 95); fx.addBolt(V(q.x, q.y + 300, q.z), q, p.col, 0.2, 0, 0.1, 1.6); if (Math.random() < 0.4) fx.explosion(V(q.x, 8, q.z), 10, p.pal, { noRing: true }); } bossAt(c, R, 90); fx.doShake(0.5);
      if (t > (p.T || 5)) { setSlow(false); rm(dome); bx(c.clone(), 90, 150, p.pal, true, 3500); city.shockBand(c, 0, R, 140, 80); fx.addRing(V(c.x, 2, c.z), 0xffffff, R * 1.2, 1); fx.doShake(4); sfx.boom(5, 1); return true; } });
  };
  A.rewindw = p => () => {
    const c = gaim().clone(), R = p.rad || 500; let t = 0, tk = 0; sfx.charge(1.4, 0.5); fx.flash(0.4, '#c8a0ff');
    const rg = new THREE.Mesh(new THREE.RingGeometry(R * 0.96, R, 96).rotateX(-Math.PI / 2), bas(p.col, 0.8)); rg.position.set(c.x, Math.max(0, c.y) + 1.5, c.z); scene.add(rg);
    E(dt => { t += dt; tk -= dt; rg.rotation.y -= dt * 2; rg.scale.setScalar(1 - 0.03 * Math.sin(t * 8)); if (tk <= 0) { tk = 0.18; city.rewind(c, R); fx.addRing(V(c.x, 3, c.z), p.ring, R * (0.4 + Math.random() * 0.6), 0.6); } for (let k = 0; k < 10; k++) { const a = R6(), r = Math.random() * R; fx.add.emit(c.x + Math.cos(a) * r, c.y + 6, c.z + Math.sin(a) * r, 0, 60 + Math.random() * 60, 0, 1.1, 4, 0.4, p.col, [0.3, 0.2, 0.5], 0.7, 0.2, -30); } fx.doShake(0.3);
      if (done(t, p.T || 4)) { rm(rg); fx.addRing(V(c.x, 2, c.z), 0xffffff, R * 1.1, 0.9); return true; } });
  };
  A.echo = p => () => { const c = gaim().clone(); sfx.charge(1.2, 0.7); [[0.6, 90, 'PAST'], [1.7, 150, 'NOW'], [2.8, 230, 'FUTURE']].forEach(([d, R], i) => later(d, () => { const ghost = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 14), bas(p.col, 0.35 - i * 0.05)); ghost.position.copy(c); ghost.scale.setScalar(R * 0.2); scene.add(ghost); let h = 0; E(dt => { h += dt; ghost.scale.setScalar(R * (0.2 + h * 1.4)); ghost.material.opacity = Math.max(0, 0.4 - h * 0.6); if (h > 0.6) { rm(ghost); return true; } }); city.snap(c, R * 0.6, 0.5 + i * 0.2); bx(c.clone(), R * 0.5, 140 + i * 14, p.pal, i === 2, R * 20); city.shockBand(c, 0, R * 1.6, 100 + i * 50, 70 + i * 10); fx.addRing(V(c.x, 2, c.z), p.ring, R * 2.4, 0.8); fx.addRing(V(c.x, 2, c.z), 0xffffff, R * 1.4, 0.6); fx.doShake(2 + i * 1.5); fx.flash(0.3 + i * 0.2, '#fff'); sfx.boom(3 + i * 2, 1); })); };

  /* ================= behaviour modifiers: every use of an archetype plays differently ================= */
  const M = { stream: {}, rain: {}, pillars: {}, nova: {}, vortex: {}, slam: {}, pulse: {}, swarm: {}, mines: {}, wall: {}, orbit: {} };
  const path = (p, fn, T, tick, end, shape, size) => { const m = mk(shape || p.shape, p.col, size || p.size || 2); scene.add(m); let t = 0, ac = 0; E(dt => { t += dt; ac += dt; const u = Math.min(1, t / T), q = fn(u); m.lookAt(q); m.position.copy(q); trail(p.col)(q); if (tick) tick(q, u, dt); if (u >= 1 || city.solidAt(q.x, q.y, q.z) !== null && u > 0.15) { rm(m); end && end(q); return true; } }); };
  const strm = (f) => p => dt => { p.t = (p.t || 0) - dt; if (p.t > 0) return; p.t = p.rate || 0.14; const c = gaim(), o = hand(Math.random() < .5 ? 1 : 0).clone(), tg = gp(c.x, c.z); f(p, o, V(tg.x, tg.y + 3, tg.z)); sfx.zap(0.15); };
  const hitB = (p, q) => B(p, q.clone(), p.R, p.F);
  M.stream.pierce = strm((p, o, tg) => { const e2 = o.clone().add(tg.clone().sub(o).normalize().multiplyScalar(750)); let ac = 0; path(p, u => o.clone().lerp(e2, u), 0.75, q => { ac++; if (ac % 3 === 0) { city.blast(q, p.R, p.F); fx.explosion(q.clone(), 5, p.pal, { noRing: true }); } }, q => hitB(p, q)); });
  M.stream.bounce = strm((p, o, tg) => { const hop = (from, to, k) => path(p, u => from.clone().lerp(to, u).add(V(0, Math.sin(u * 3.14159) * 60, 0)), 0.32, null, q => { hitB(p, q); if (k < 2) { const d = to.clone().sub(from).normalize(); const n = gp(q.x + d.x * 80, q.z + d.z * 80); hop(q, V(n.x, n.y + 3, n.z), k + 1); } }); hop(o, tg, 0); });
  M.stream.split = strm((p, o, tg) => { const mid = o.clone().lerp(tg, 0.5); path(p, u => o.clone().lerp(mid, u), 0.3, null, q => { for (let s = -1; s <= 1; s++) { const e2 = tg.clone().add(V(s * 40, 0, s * 40 * 0.5)); path(p, u => q.clone().lerp(e2, u), 0.3, null, z => hitB(p, z), 'shard', 1.4); } }); });
  M.stream.boomerang = strm((p, o, tg) => { const o0 = o.clone(); path(p, u => u < 0.5 ? o0.clone().lerp(tg, u * 2) : tg.clone().lerp(hand(0), (u - 0.5) * 2), 0.8, (q, u) => { if (Math.abs(u - 0.5) < 0.02) hitB(p, q); else if (Math.random() < 0.3) city.blast(q, p.R * 0.7, p.F * 0.8); }, q => B(p, q, p.R * 0.6, p.F * 0.8), 'disc', 3); });
  M.stream.wave = strm((p, o, tg) => { const d = tg.clone().sub(o), sd = V(-d.z, 0, d.x).normalize(); path(p, u => o.clone().lerp(tg, u).addScaledVector(sd, Math.sin(u * 18) * 14 * Math.sin(u * 3.14)).add(V(0, Math.cos(u * 18) * 8, 0)), 0.5, null, q => hitB(p, q)); });
  M.stream.lob = strm((p, o, tg) => { path(p, u => o.clone().lerp(tg, u).add(V(0, Math.sin(u * 3.14159) * 220, 0)), 1.05, null, q => { B(p, q, p.R * 1.7, p.F * 1.1, 600); fx.addRing(V(q.x, q.y + 2, q.z), p.ring, 90, 0.5); }, 'ball', 4); });
  M.stream.twin = strm((p, o, tg) => { const d = tg.clone().sub(o), sd = V(-d.z, 0, d.x).normalize(); for (const s of [-1, 1]) path(p, u => o.clone().lerp(tg, u).addScaledVector(sd, Math.cos(u * 14) * 10 * s).add(V(0, Math.sin(u * 14) * 10 * s, 0)), 0.4, null, q => hitB(p, q), 'ball', 1.4); });
  M.stream.drill = strm((p, o, tg) => { const s0 = gp(o.x, o.z), dd = tg.clone().sub(s0); path(p, u => { const x = s0.x + dd.x * u, z = s0.z + dd.z * u, g = gp(x, z); return V(x, g.y + 2, z); }, 0.65, (q, u) => { if (Math.random() < 0.4) city.blast(q, p.R * 0.6, p.F * 0.8); fx.dust(q.x, 2, q.z, 3, 10); }, q => { B(p, q, p.R * 1.4, p.F, 500); fx.addBolt(q, V(q.x, q.y + 160, q.z), p.col, 0.15, 0, 0.1, 3); }, 'cone', 2); });
  M.stream.homing = strm((p, o, tg) => { const tar = city.randomTarget(tg, 90) || tg; const mid = o.clone().add(V(0, 130, 0)); path(p, u => u < 0.4 ? o.clone().lerp(mid, u / 0.4) : mid.clone().lerp(V(tar.x, tar.y + 4, tar.z), Math.pow((u - 0.4) / 0.6, 1.6)), 0.8, null, q => hitB(p, q), 'cone', 1.6); });
  M.stream.burst = strm((p, o, tg) => { for (let s = 0; s < 4; s++) later(s * 0.06, () => { const e2 = tg.clone().add(V((s - 1.5) * 18, 0, (1.5 - s) * 10)); path(p, u => o.clone().lerp(e2, u), 0.3, null, q => B(p, q, p.R * 0.8, p.F * 0.9, 300), 'shard', 1.2); }); });
  M.stream.sticky = strm((p, o, tg) => { path(p, u => o.clone().lerp(tg, u), 0.3, null, q => { const mk2 = new THREE.Mesh(new THREE.RingGeometry(p.R * 0.5, p.R * 0.65, 24).rotateX(-Math.PI / 2), bas(p.col, 0.9)); mk2.position.set(q.x, q.y + 1, q.z); scene.add(mk2); later(0.7, () => { rm(mk2); B(p, q, p.R * 1.8, p.F * 1.15, 700); fx.addRing(V(q.x, q.y + 2, q.z), p.ring, 100, 0.5); fx.doShake(1); }); }); });
  M.stream.ricochet = strm((p, o, tg) => { const pts = [tg.clone()]; for (let i = 0; i < 3; i++) pts.push(city.randomTarget(pts[i], 70) || pts[i].clone().add(V(40, 0, 40))); let a = o; pts.forEach((q, i) => { const from = a.clone(), to = V(q.x, q.y + 4, q.z); later(i * 0.12, () => path(p, u => from.clone().lerp(to, u), 0.12, null, z => B(p, z, p.R * 0.8, p.F * 0.9, 300), 'ball', 1.3)); a = to; }); });
  const STREAM_MODS = ['pierce', 'bounce', 'split', 'boomerang', 'wave', 'lob', 'twin', 'drill', 'homing', 'burst', 'sticky', 'ricochet'];

  /* rain: how the strikes are laid out and how each one falls */
  const faller = (p, g, kind) => { const m = mk(p.shape, p.col, p.size || 3); scene.add(m); let v = 0, st = 0;
    if (kind === 'rise') { m.position.set(g.x, g.y + 2, g.z); E(dt => { v += 520 * dt; m.position.y += v * dt * 0.9; trail(p.col, 5)(m.position); if (v > 360) { rm(m); B(p, m.position.clone(), p.R * 1.5, p.F, 600); ringAt(p, m.position.x, m.position.y, m.position.z, 70, 0.4); const dwn = m.position.clone(); for (let k = 0; k < 4; k++) { const a = k * 1.57; const s = mk(p.shape, p.col, 1.5); s.position.copy(dwn); scene.add(s); let vv = 0; E(d2 => { vv += 700 * d2; s.position.x += Math.cos(a) * 60 * d2; s.position.z += Math.sin(a) * 60 * d2; s.position.y -= vv * d2; if (s.position.y <= g.y + 3) { rm(s); B(p, s.position.clone(), p.R * 0.7, p.F * 0.8, 300); return true; } }); } return true; } }); return; }
    m.position.set(g.x, g.y + 420, g.z); E(dt => { v += (kind === 'sync' ? 1800 : 760) * dt; m.position.y -= v * dt; m.rotation.x += dt * 5; if (p.tr) trail(p.col, 5)(m.position);
      if (kind === 'cluster' && !st && m.position.y < g.y + 150) { st = 1; rm(m); for (let k = 0; k < 5; k++) { const a = k * 1.256, s = mk(p.shape, p.col, 1.6); s.position.copy(m.position); scene.add(s); let vv = 80; E(d2 => { vv += 700 * d2; s.position.x += Math.cos(a) * 55 * d2; s.position.z += Math.sin(a) * 55 * d2; s.position.y -= vv * d2; if (s.position.y <= g.y + 3) { rm(s); B(p, s.position.clone(), p.R * 0.8, p.F * 0.85, 300); return true; } }); } return true; }
      if (m.position.y <= g.y + 4) { rm(m); B(p, m.position.clone(), p.R, p.F); ringAt(p, g.x, g.y + 2, g.z, 45, 0.35); fx.doShake(0.5); if (kind === 'bounce' && !st) { const m2 = mk(p.shape, p.col, p.size || 3); m2.position.set(g.x, g.y + 4, g.z); scene.add(m2); let vy = 200; E(d2 => { vy -= 600 * d2; m2.position.y += vy * d2; if (vy < 0 && m2.position.y <= g.y + 4) { rm(m2); B(p, m2.position.clone(), p.R * 1.6, p.F * 1.1, 500); return true; } }); } return true; } }); };
  const rainWith = (layout, kind, dur) => p => () => { const c = gaim().clone(), n = p.n || 30; sfx.rumble(3, 1); const pts = layout(p, c, n); pts.forEach((q, i) => { const g = gp(q.x, q.z); if (kind === 'sync') { const mr = new THREE.Mesh(new THREE.RingGeometry(p.R * 0.7, p.R, 20).rotateX(-Math.PI / 2), bas(p.col, 0.7)); mr.position.set(g.x, g.y + 1.2, g.z); scene.add(mr); later(1.4, () => { rm(mr); faller(p, g, 'sync'); }); } else later(i * (dur || 2.4) / n, () => faller(p, g, kind)); }); };
  const disc = (p, c, n) => Array.from({ length: n }, () => { const a = R6(), r = Math.sqrt(Math.random()) * (p.rad || 120); return { x: c.x + Math.cos(a) * r, z: c.z + Math.sin(a) * r }; });
  M.rain.classic = null;
  M.rain.rise = rainWith(disc, 'rise', 1.6);
  M.rain.line = rainWith((p, c, n) => { const f = flat(); return Array.from({ length: n }, (_, i) => ({ x: P.pos.x + f.x * (60 + i * (p.rad || 120) * 2 / n * 1.6) + (Math.random() - .5) * 30, z: P.pos.z + f.z * (60 + i * (p.rad || 120) * 2 / n * 1.6) + (Math.random() - .5) * 30 })); }, 'fall', 1.8);
  M.rain.converge = rainWith((p, c, n) => Array.from({ length: n }, (_, i) => { const a = i * 2.4, r = (p.rad || 120) * (1 - i / n) + 6; return { x: c.x + Math.cos(a) * r, z: c.z + Math.sin(a) * r }; }), 'fall', 2.4);
  M.rain.spiral = rainWith((p, c, n) => Array.from({ length: n }, (_, i) => { const a = i * 0.6, r = 8 + i / n * (p.rad || 120); return { x: c.x + Math.cos(a) * r, z: c.z + Math.sin(a) * r }; }), 'fall', 2.4);
  M.rain.sync = rainWith(disc, 'sync');
  M.rain.bounce = rainWith(disc, 'bounce', 2);
  M.rain.cluster = rainWith(disc, 'cluster', 2);
  M.rain.lock = rainWith((p, c, n) => Array.from({ length: n }, () => city.randomTarget(c, (p.rad || 120) * 1.3) || { x: c.x + (Math.random() - .5) * 200, z: c.z + (Math.random() - .5) * 200 }), 'fall', 1.6);
  const RAIN_MODS = ['rise', 'line', 'converge', 'spiral', 'sync', 'bounce', 'cluster', 'lock', 'classic', 'disc'];
  M.rain.disc = rainWith(disc, 'fall', 2.4);

  /* pillars: layout + style */
  const pillarAt = (p, g, t0, style) => { const mkr = new THREE.Mesh(new THREE.RingGeometry(p.R * 0.8, p.R, 28).rotateX(-Math.PI / 2), bas(p.col, 0.8)); mkr.position.set(g.x, g.y + 1.2, g.z); scene.add(mkr);
    later(t0, () => { rm(mkr); if (style === 'tilt') { const top = V(g.x - 220, g.y + 520, g.z - 120); fx.addBolt(top, g, p.col, 0.3, 0, 0.12, p.R * 0.5); fx.addBolt(top, g, [4, 4, 4], 0.15, 0, 0.06, p.R * 0.2); B(p, g.clone().add(V(0, 8, 0)), p.R * 1.1, p.F, 400); fx.doShake(0.8); return; }
      const hit = () => { const col = cylM(p.col, 0.8); col.scale.set(p.R * 0.9, 440, p.R * 0.9); col.position.set(g.x, g.y + 220, g.z); scene.add(col); B(p, g.clone().add(V(0, 8, 0)), p.R * (style === 'double' ? 1.5 : 1), p.F, 400); fx.doShake(0.8); let h = 0; E(dt => { h += dt; col.material.opacity = 0.8 * Math.max(0, 1 - h / 0.35); if (h > 0.35) { rm(col); return true; } }); };
      hit(); if (style === 'double') later(0.5, hit); if (style === 'geyser') for (let k = 0; k < 6; k++) { const a = k * 1.05; fx.add.emit(g.x, g.y + 4, g.z, Math.cos(a) * 40, 220 + Math.random() * 120, Math.sin(a) * 40, 1.6, 6, 1, p.col, [0.3, 0.3, 0.3], 0.8, 0.2, 90); } }); };
  const pillarsWith = (layout, style) => p => () => { const c = gaim().clone(); sfx.charge(1, 1.2); layout(p, c, p.n || 14).forEach((q, i, a) => { const g = gp(q.x, q.z); pillarAt(p, g, 0.5 + i * (style === 'wave' ? 0.02 : 0.1), style); }); };
  const ringL = k => (p, c, n) => Array.from({ length: n }, (_, i) => { const a = i / n * 6.283, r = (p.rad || 110) * k; return { x: c.x + Math.cos(a) * r, z: c.z + Math.sin(a) * r }; });
  M.pillars.scatter = pillarsWith((p, c, n) => disc(p, c, n), 'plain');
  M.pillars.ring = pillarsWith(ringL(0.8), 'plain');
  M.pillars.line = pillarsWith((p, c, n) => { const f = flat(); return Array.from({ length: n }, (_, i) => ({ x: P.pos.x + f.x * (50 + i * 26), z: P.pos.z + f.z * (50 + i * 26) })); }, 'plain');
  M.pillars.cross = pillarsWith((p, c, n) => Array.from({ length: n }, (_, i) => { const arm = i % 4, r = 14 + Math.floor(i / 4) * 26, a = arm * 1.5708; return { x: c.x + Math.cos(a) * r, z: c.z + Math.sin(a) * r }; }), 'plain');
  M.pillars.converge = pillarsWith((p, c, n) => Array.from({ length: n }, (_, i) => { const a = i * 2.4, r = (p.rad || 110) * (1 - i / n) + 4; return { x: c.x + Math.cos(a) * r, z: c.z + Math.sin(a) * r }; }), 'plain');
  M.pillars.wave = pillarsWith((p, c, n) => { const o = []; for (let k = 1; k <= 4; k++) for (let i = 0; i < n / 3; i++) { const a = i / (n / 3) * 6.283 + k, r = k * 30; o.push({ x: c.x + Math.cos(a) * r, z: c.z + Math.sin(a) * r }); } return o; }, 'wave');
  M.pillars.tilt = pillarsWith(disc, 'tilt');
  M.pillars.double = pillarsWith((p, c, n) => disc(p, c, Math.ceil(n * 0.6)), 'double');
  M.pillars.geyser = pillarsWith(disc, 'geyser');
  const PILLAR_MODS = ['ring', 'line', 'cross', 'converge', 'wave', 'tilt', 'double', 'geyser', 'scatter'];

  /* nova */
  M.nova.implode = p => () => { const c = gaim().clone(); let t = 0; sfx.charge(p.T || 2, 0.8); E(dt => { t += dt; city.pull(c, p.R * 2.2, dt, 2.2, 18, null); for (let k = 0; k < 20; k++) { const a = R6(), r = p.R * 2 * (1 - Math.min(1, t / (p.T || 2))) + 10; fx.add.emit(c.x + Math.cos(a) * r, c.y + 20, c.z + Math.sin(a) * r, -Math.cos(a) * 160, 0, -Math.sin(a) * 160, 0.5, 4, 0.5, p.col, [0.2, 0.2, 0.3], 0.8, 0.2, 0); } fx.doShake(0.5 + t * 0.4); if (done(t, p.T || 2)) { city.snap(c, p.R, 0.9); bx(c.clone(), p.R, 160, p.pal, true, p.R * 40); city.shockBand(c, 0, p.R * 3, p.R * 2, 90); ringAt(p, c.x, 2, c.z, p.R * 4, 1.1); fx.flash(0.9, '#fff'); fx.doShake(5); sfx.boom(7, 1); return true; } }); };
  M.nova.cascade = p => () => { const c = gaim().clone(); sfx.charge(1.4, 1.2); [0.4, 0.7, 1].forEach((k, i) => later(0.4 + i * 0.55, () => { const R = p.R * k; bx(c.clone(), R, 130 + i * 18, p.pal, i === 2, R * 40); city.shockBand(c, R * 0.2, R * 2.2, R * 1.4, 80 + i * 8); ringAt(p, c.x, 2, c.z, R * 3.4, 0.9); fx.flash(0.3 + i * 0.3, '#fff'); fx.doShake(2 + i * 2); sfx.boom(4 + i * 2, 1); })); };
  M.nova.beamup = p => () => { const c = gaim().clone(); sfx.charge(1.2, 1); let t = 0; E(dt => { t += dt; fx.addBolt(V(c.x, c.y + 2, c.z), V(c.x, 900, c.z), p.col, 0.1, 0, 0.03, 10 * Math.min(1, t * 2)); fx.doShake(1); if (done(t, 1.3)) return true; }); later(1.4, () => { for (let i = 0; i < 22; i++) later(i * 0.05, () => { const a = i * 0.9, r = 10 + i * p.R / 20, g = gp(c.x + Math.cos(a) * r, c.z + Math.sin(a) * r); fx.addBolt(V(g.x, 800, g.z), g, p.col, 0.18, 0, 0.06, 3); bx(g.clone().add(V(0, 5, 0)), p.R * 0.45, 125, p.pal, false, 600); }); bx(c.clone(), p.R * 0.7, 160, p.pal, true, p.R * 30); fx.flash(0.8, '#fff'); fx.doShake(5); sfx.boom(7, 1); }); };
  M.nova.countdown = p => () => { const c = gaim().clone(); const s = mk('ball', p.col, 1, 0.5); s.position.copy(c); scene.add(s); let t = 0; sfx.charge(2.4, 1); E(dt => { t += dt; s.scale.setScalar(p.R * 0.25 * (1 + Math.sin(t * 12) * 0.15)); s.material.opacity = 0.4 + Math.sin(t * 12) * 0.2; if (t > 2) { rm(s); return true; } }); [0.6, 1.2, 1.8].forEach((d, i) => later(d, () => { const R = p.R * (0.4 + i * 0.3); bx(c.clone(), R, 120 + i * 20, p.pal, false, R * 30); ringAt(p, c.x, 2, c.z, R * 2.5, 0.5); fx.doShake(2 + i); sfx.boom(3 + i, 1); })); later(2.1, () => { city.snap(c, p.R, 0.9); bx(c.clone(), p.R * 1.3, 165, p.pal, true, p.R * 45); city.shockBand(c, 0, p.R * 3, p.R * 2, 90); ringAt(p, c.x, 2, c.z, p.R * 4.4, 1.2); fx.flash(1, '#fff'); fx.doShake(6); sfx.boom(8, 1); }); };
  M.nova.cracks = p => () => { const c = gaim().clone(); sfx.rumble(4, 1); for (let a = 0; a < 8; a++) for (let s = 1; s <= 12; s++) later(0.1 + s * 0.07 + a * 0.01, () => { const an = a * 0.785 + s * 0.04, r = s * p.R / 5, g = gp(c.x + Math.cos(an) * r, c.z + Math.sin(an) * r); city.blast(V(g.x, g.y + 6, g.z), 20 + s, 100); fx.dust(g.x, 2, g.z, 4, 14); if (s % 3 === 0) fx.addBolt(g, V(g.x, g.y + 70, g.z), p.col, 0.1, 0, 0.1, 1.4); fx.doShake(0.3); }); later(1.2, () => { city.snap(c, p.R * 0.8, 0.9); bx(c.clone(), p.R, 160, p.pal, true, p.R * 40); ringAt(p, c.x, 2, c.z, p.R * 4, 1); fx.flash(0.8, '#fff'); fx.doShake(5); sfx.boom(7, 1); }); };
  M.nova.hollow = p => () => { const c = gaim().clone(); sfx.charge(1, 1); let t = 0, pr = 0; E(dt => { t += dt; const r = t * p.R * 1.7; city.shockBand(c, pr, r + 14, p.R * 1.4, 90); fx.addRing(V(c.x, 2, c.z), p.ring, r, 0.12); fx.doShake(1.4); bossAt(c, r, 120); pr = r - 10; if (r > p.R * 3.2) { sfx.boom(6, 1); return true; } }); };
  M.nova.collide = p => () => { const c = gaim().clone(), f = flat(), sd = V(-f.z, 0, f.x), A1 = c.clone().addScaledVector(sd, p.R * 1.6), B1 = c.clone().addScaledVector(sd, -p.R * 1.6); const a = mk('ball', p.col, p.R * 0.4, 0.7), b = mk('ball', p.col, p.R * 0.4, 0.7); scene.add(a, b); let t = 0; sfx.charge(1.4, 1); E(dt => { t += dt; const u = Math.min(1, t / 1.1); a.position.copy(A1).lerp(c, u * u); b.position.copy(B1).lerp(c, u * u); trail(p.col, 10)(a.position); trail(p.col, 10)(b.position); fx.doShake(0.6); if (u >= 1) { rm(a, b); city.snap(c, p.R, 0.9); bx(c.clone(), p.R * 1.2, 165, p.pal, true, p.R * 45); city.shockBand(c, 0, p.R * 3, p.R * 2, 90); ringAt(p, c.x, 2, c.z, p.R * 4, 1.1); fx.flash(1, '#fff'); fx.doShake(6); sfx.boom(8, 1); return true; } }); };
  const NOVA_MODS = ['implode', 'cascade', 'beamup', 'countdown', 'cracks', 'hollow', 'collide', 'plain'];
  M.nova.plain = null;

  /* vortex */
  const vtx = (opt) => p => () => { const c = gaim().clone(), N = opt.n || 1, R = p.rad || 120, tors = []; for (let k = 0; k < N * 3; k++) { const m = new THREE.Mesh(new THREE.TorusGeometry(1, 0.05, 6, 48).rotateX(Math.PI / 2), bas(p.col, 0.7)); scene.add(m); tors.push(m); } let t = 0, tk = 0; sfx.rumble(5, 1);
    E(dt => { t += dt; tk -= dt; const ctr = []; for (let k = 0; k < N; k++) { const off = opt.travel ? t * 55 : 0, side = N > 1 ? (k ? 1 : -1) * 60 * Math.max(0.2, 1 - t / 4) : 0, f = flat(); ctr.push(V(c.x + f.x * off + (-f.z) * side, c.y, c.z + f.z * off + f.x * side)); }
      ctr.forEach((cc, k) => { for (let i = 0; i < 3; i++) { const m = tors[k * 3 + i]; m.position.set(cc.x, Math.max(0, cc.y) + 2 + i * (opt.tower ? 40 : 14), cc.z); m.scale.setScalar(R * (opt.tower ? 0.5 + i * 0.15 : 1 - i * 0.25) * Math.min(1, t * 2)); m.rotation.y += dt * (4 + i * 2) * (k ? -1 : 1); }
        if (opt.push) { if (tk <= 0) { city.shockBand(cc, 0, R * 1.1, 40, 70); fx.addRing(V(cc.x, 2, cc.z), p.ring, R, 0.4); } } else city.pull(cc, opt.eye ? R : R, dt, opt.eye ? 2.8 : 1.8, 16, null);
        for (let q = 0; q < 22; q++) { const a = R6() + t * 5 * (k ? -1 : 1), r = (opt.eye ? 0.5 * R : 10) + Math.random() * R * (opt.eye ? 0.5 : 1); fx.add.emit(cc.x + Math.cos(a) * r, cc.y + 2 + Math.random() * (opt.tower ? 160 : 30), cc.z + Math.sin(a) * r, -Math.sin(a) * 110 * (opt.push ? -1 : 1), opt.lift ? 120 : 20, Math.cos(a) * 110, 0.6, 3, 0.3, p.col, [p.col[0] * .2, p.col[1] * .2, p.col[2] * .2], 0.7, 0.3, 0); }
        if (opt.tower) fx.addBolt(V(cc.x, cc.y, cc.z), V(cc.x, cc.y + 300, cc.z), p.col, 0.1, 0, 0.05, 2); if (tk <= 0) { city.blast(V(cc.x + (Math.random() - .5) * R, 8, cc.z + (Math.random() - .5) * R), 24, 90); bossAt(cc, R * 0.9, 140); } });
      if (tk <= 0) tk = 0.12; fx.doShake(0.8); if (done(t, p.T || 3.6)) { rm(...tors); ctr.forEach(cc => { bx(cc.clone(), p.R || 70, 145, p.pal, true, 3000); ringAt(p, cc.x, 2, cc.z, 220, 1); }); fx.doShake(3.5); sfx.boom(5, 1); return true; } }); };
  M.vortex.travel = vtx({ travel: 1 }); M.vortex.twin = vtx({ n: 2 }); M.vortex.push = vtx({ push: 1 }); M.vortex.tower = vtx({ tower: 1, lift: 1 }); M.vortex.eye = vtx({ eye: 1 }); M.vortex.plain = null; M.vortex.lift = vtx({ lift: 1, n: 1 });
  const VORTEX_MODS = ['travel', 'twin', 'push', 'tower', 'eye', 'lift', 'plain'];

  /* slam */
  M.slam.diag = p => () => { const c = gaim().clone(), g = gp(c.x, c.z), m = mk(p.shape, p.col, p.size || 40, 0.9); const dir = V(-0.7, 0.7, -0.2).normalize(); m.position.copy(g).addScaledVector(dir, 900); scene.add(m); let t = 0; sfx.charge(1.2, 1); E(dt => { t += dt; if (t < 0.5) return; m.position.addScaledVector(dir, -900 * dt * (1 + t)); trail(p.col, 14)(m.position); fx.doShake(0.6); if (m.position.y <= g.y + (p.size || 40) * 0.6) { rm(m); bx(g.clone().setY(g.y + 6), p.R, p.F || 170, p.pal, true, p.R * 40); city.shockBand(g, 0, p.R * 3, p.R * 2, 85); ringAt(p, g.x, g.y + 3, g.z, p.R * 4, 1.1); fx.flash(0.8, '#fff'); fx.doShake(5); sfx.boom(7, 1); return true; } }); };
  M.slam.triple = p => () => { const c = gaim().clone(); sfx.charge(1, 1); for (let i = 0; i < 3; i++) later(0.3 + i * 0.45, () => { const a = i * 2.1, r = i ? 70 : 0, g = gp(c.x + Math.cos(a) * r, c.z + Math.sin(a) * r), R = p.R * (0.55 + i * 0.1); const m = mk(p.shape, p.col, (p.size || 40) * 0.5, 0.9); m.position.set(g.x, g.y + 600, g.z); scene.add(m); let v = 0; E(dt => { v += 1400 * dt; m.position.y -= v * dt; trail(p.col, 10)(m.position); if (m.position.y <= g.y + 12) { rm(m); bx(g.clone().setY(g.y + 6), R, 150, p.pal, true, R * 30); city.shockBand(g, 0, R * 2.6, R * 1.6, 80); ringAt(p, g.x, g.y + 3, g.z, R * 3, 0.8); fx.doShake(3.5); sfx.boom(6, 1); return true; } }); }); };
  M.slam.shatter = p => () => { const c = gaim().clone(), g = gp(c.x, c.z), m = mk(p.shape, p.col, p.size || 40, 0.9); m.position.set(g.x, g.y + 700, g.z); scene.add(m); let v = 0, t = 0; sfx.charge(1.2, 1); E(dt => { t += dt; if (t < 0.5) return; v += 1000 * dt; m.position.y -= v * dt; trail(p.col, 14)(m.position); if (m.position.y <= g.y + 60) { rm(m); bx(g.clone().setY(g.y + 6), p.R * 0.8, 160, p.pal, true, p.R * 30); fx.doShake(4); sfx.boom(6, 1); for (let k = 0; k < 9; k++) { const a = k * 0.698, f = V(Math.cos(a), 0, Math.sin(a)); const e2 = gp(g.x + f.x * (150 + (k % 3) * 60), g.z + f.z * (150 + (k % 3) * 60)); path(p, u => g.clone().lerp(e2, u).add(V(0, Math.sin(u * 3.14) * 120, 0)), 0.7, null, q => { B(p, q, p.R * 0.55, 130, 600); ringAt(p, q.x, q.y + 2, q.z, 60, 0.4); }, p.shape, 6); } return true; } }); };
  M.slam.bounce = p => () => { const c = gaim().clone(), g = gp(c.x, c.z), m = mk(p.shape, p.col, p.size || 40, 0.9); m.position.set(g.x, g.y + 700, g.z); scene.add(m); let v = 0, t = 0, hop = 0; sfx.charge(1.2, 1); E(dt => { t += dt; if (t < 0.5) return; v += 1100 * dt; m.position.y -= v * dt; trail(p.col, 14)(m.position); if (m.position.y <= g.y + (p.size || 40) * 0.6) { const R = p.R * (hop ? 1.3 : 0.7); bx(g.clone().setY(g.y + 6), R, 150 + hop * 20, p.pal, true, R * 35); city.shockBand(g, 0, R * 2.6, R * 1.6, 82); ringAt(p, g.x, g.y + 3, g.z, R * 3, 0.9); fx.doShake(4 + hop * 2); sfx.boom(6 + hop, 1); if (hop++ === 0) { v = -520; m.position.y = g.y + (p.size || 40) * 0.6 + 1; } else { rm(m); return true; } } }); };
  M.slam.roll = p => () => { const c = gaim().clone(), g = gp(c.x, c.z), f = flat(), m = mk(p.shape, p.col, p.size || 40, 0.9); m.position.set(g.x - f.x * 300, g.y + 700, g.z - f.z * 300); scene.add(m); let v = 0, t = 0, landed = 0, ts = 0; sfx.charge(1.2, 1); E(dt => { t += dt; if (t < 0.5) return; if (!landed) { v += 1100 * dt; m.position.y -= v * dt; if (m.position.y <= g.y + (p.size || 40) * 0.6) { landed = 1; bx(g.clone().add(V(-f.x * 300, 6, -f.z * 300)), p.R * 0.8, 160, p.pal, true, p.R * 30); fx.doShake(4); sfx.boom(6, 1); } return; } ts += dt; m.position.addScaledVector(f, 330 * dt); const gg = gp(m.position.x, m.position.z); m.position.y = gg.y + (p.size || 40) * 0.6; m.rotation.x += dt * 7; city.blast(m.position, p.R * 0.5, 115); fx.explosion(V(m.position.x, m.position.y - 10, m.position.z), 10, p.pal, { noRing: true }); fx.dust(m.position.x, 3, m.position.z, 6, 20); bossAt(m.position, p.R * 0.6, 120); fx.doShake(1); if (ts > 2.2) { rm(m); bx(m.position.clone(), p.R, 160, p.pal, true, p.R * 35); fx.doShake(5); sfx.boom(7, 1); return true; } }); };
  M.slam.beamlock = p => () => { const c = gaim().clone(), g = gp(c.x, c.z), m = mk(p.shape, p.col, p.size || 40, 0.9); m.position.set(g.x, g.y + 800, g.z); scene.add(m); let t = 0; sfx.charge(1.8, 0.7); E(dt => { t += dt; const u = Math.min(1, t / 1.6); fx.addBolt(V(g.x, g.y + 800, g.z), g, p.col, 0.1, 0, 0.03, 4 * u); fx.addRing(V(g.x, g.y + 2, g.z), p.ring, p.R * 2 * (1 - u) + 10, 0.1); if (u >= 1) { let v = 0; rm(m); const m2 = mk(p.shape, p.col, p.size || 40, 0.9); m2.position.set(g.x, g.y + 800, g.z); scene.add(m2); E(d2 => { v += 2400 * d2; m2.position.y -= v * d2; fx.doShake(1); if (m2.position.y <= g.y + 20) { rm(m2); bx(g.clone().setY(g.y + 6), p.R * 1.2, 175, p.pal, true, p.R * 45); city.shockBand(g, 0, p.R * 3.4, p.R * 2.4, 90); ringAt(p, g.x, g.y + 3, g.z, p.R * 4.4, 1.2); fx.flash(1, '#fff'); fx.doShake(6); sfx.boom(8, 1); return true; } }); return true; } }); };
  const SLAM_MODS = ['diag', 'triple', 'shatter', 'bounce', 'roll', 'beamlock', 'plain'];
  M.slam.plain = null;

  /* pulse */
  M.pulse.cone = p => () => { const f = flat(), c = P.pos.clone(); sfx.charge(0.6, 1); for (let i = 0; i < (p.n || 5); i++) later(0.3 + i * 0.35, () => { const R = 90 + i * 80; for (let s = -5; s <= 5; s++) { const a = Math.atan2(f.x, f.z) + s * 0.1, q = gp(c.x + Math.sin(a) * R, c.z + Math.cos(a) * R); city.blast(V(q.x, q.y + 10, q.z), 26 + i * 4, 105); if (s % 2 === 0) fx.explosion(V(q.x, q.y + 6, q.z), 9, p.pal, { noRing: true }); } fx.addRing(V(c.x + f.x * R, 2, c.z + f.z * R), p.ring, R * 0.6, 0.5); fx.doShake(1.4 + i * 0.5); sfx.boom(2 + i, 1); }); };
  M.pulse.inward = p => () => { const c = gaim().clone(); sfx.charge(0.8, 1); const n = p.n || 5; for (let i = 0; i < n; i++) later(0.3 + i * 0.4, () => { const R = (p.R0 || 90) + (n - 1 - i) * (p.step || 60); fx.addRing(V(c.x, 2, c.z), p.ring, R, 0.5); city.shockBand(c, R * 0.7, R, 50 + i * 20, 90 + i * 8); bossAt(c, R, 220); fx.doShake(1.5 + i); sfx.boom(3 + i, 1); }); later(0.3 + n * 0.4, () => { bx(c.clone(), 55, 150, p.pal, true, 1800); fx.flash(0.6, '#fff'); fx.doShake(4); sfx.boom(6, 1); }); };
  M.pulse.walk = p => () => { const f = flat(); sfx.charge(0.6, 1); for (let i = 0; i < (p.n || 5); i++) later(0.25 + i * 0.4, () => { const c = P.pos.clone().addScaledVector(f, 100 + i * 110), R = 110; fx.addRing(V(c.x, 2, c.z), p.ring, R, 0.5); city.shockBand(c, 0, R, 60, 90); bx(c.clone(), 40, 120, p.pal, false, 700); bossAt(c, R, 200); fx.doShake(1.5); sfx.boom(3, 1); }); };
  M.pulse.double = p => () => { const c = (p.atAim ? gaim() : P.pos).clone(); sfx.charge(0.6, 1); for (let i = 0; i < (p.n || 4); i++) for (const s of [0, 1]) later(0.3 + i * 0.4 + s * 0.12, () => { const R = (p.R0 || 90) + i * (p.step || 60) + s * 40; fx.addRing(V(c.x, 2, c.z), p.ring, R, 0.6, !!s); city.shockBand(c, R * 0.6, R, 40 + s * 40, 80); bossAt(c, R, 200); fx.doShake(1); sfx.boom(2 + i, 1); }); };
  M.pulse.spiral = p => () => { const c = P.pos.clone(); sfx.charge(0.6, 1); for (let i = 0; i < 24; i++) later(0.2 + i * 0.07, () => { const a = i * 0.9, R = 60 + i * (p.step || 30) * 0.4; for (let k = 0; k < 3; k++) { const q = gp(c.x + Math.cos(a + k * 2.09) * R, c.z + Math.sin(a + k * 2.09) * R); city.blast(V(q.x, q.y + 8, q.z), 28, 100); fx.explosion(V(q.x, q.y + 6, q.z), 9, p.pal, { noRing: true }); } fx.doShake(0.8); }); later(2, () => { ringAt(p, c.x, 2, c.z, 260, 1); bx(c.clone(), 60, 140, p.pal, true, 1500); sfx.boom(5, 1); }); };
  M.pulse.plain = null; M.pulse.vertical = p => () => { const c = P.pos.clone(); sfx.charge(0.6, 1); for (let i = 0; i < (p.n || 4); i++) later(0.3 + i * 0.4, () => { const R = (p.R0 || 90) + i * 70; fx.addRing(V(c.x, 2 + i * 40, c.z), p.ring, R, 0.6, true); fx.addRing(V(c.x, 30 + i * 40, c.z), p.ring, R * 0.8, 0.5); city.shockBand(c, R * 0.1, R, 120 + i * 40, 90); bx(V(c.x, c.y + i * 30, c.z), 30 + i * 12, 100, p.pal, i === 3, 600); bossAt(c, R, 250); fx.doShake(1.4 + i); sfx.boom(3 + i, 1); }); };
  const PULSE_MODS = ['cone', 'inward', 'walk', 'double', 'spiral', 'vertical', 'plain'];

  /* swarm / mines / wall / orbit: change how the thing moves */
  const swOrig = A.swarm; M.swarm.arc = p => () => { const n = p.n || 14, c = gaim().clone(); sfx.whoosh(1); for (let i = 0; i < n; i++) later(i * 0.08, () => { const o = hand(i % 2).clone(), a = i / n * 6.283, tg = gp(c.x + Math.cos(a) * 60, c.z + Math.sin(a) * 60); path(p, u => o.clone().lerp(V(tg.x, tg.y + 4, tg.z), u).add(V(Math.cos(a) * Math.sin(u * 3.14) * 140, Math.sin(u * 3.14) * 160, Math.sin(a) * Math.sin(u * 3.14) * 140)), 0.9, null, q => hitB(p, q), p.shape, p.size || 2); }); };
  M.swarm.plunge = p => () => { const n = p.n || 14, c = gaim().clone(); sfx.whoosh(1); for (let i = 0; i < n; i++) later(i * 0.09, () => { const tg = city.randomTarget(c, p.rad || 160) || gp(c.x + (Math.random() - .5) * 200, c.z + (Math.random() - .5) * 200), top = V(tg.x + (Math.random() - .5) * 60, tg.y + 380, tg.z + (Math.random() - .5) * 60), o = hand(i % 2).clone(); path(p, u => u < 0.5 ? o.clone().lerp(top, u * 2) : top.clone().lerp(V(tg.x, tg.y + 3, tg.z), Math.pow((u - 0.5) * 2, 2)), 1, null, q => hitB(p, q), p.shape, p.size || 2); }); };
  M.swarm.orbitStrike = p => () => { const n = p.n || 14, c = P.pos.clone(); sfx.whoosh(1); const tgt = gaim().clone(); for (let i = 0; i < n; i++) later(i * 0.05, () => { const a0 = i / n * 6.283, g2 = city.randomTarget(tgt, p.rad || 160) || gp(tgt.x, tgt.z); path(p, u => V(c.x + Math.cos(a0 + u * 9) * 40 * (1 - u) + (g2.x - c.x) * u, c.y + 8 + Math.sin(u * 3.14) * 40, c.z + Math.sin(a0 + u * 9) * 40 * (1 - u) + (g2.z - c.z) * u), 1, null, q => hitB(p, q), p.shape, p.size || 2); }); };
  M.swarm.chaos = null;
  M.swarm.straight = p => () => { const n = p.n || 14, tgt = gaim().clone(); sfx.whoosh(1); for (let i = 0; i < n; i++) later(i * 0.04, () => { const o = hand(i % 2).clone(), tg = gp(tgt.x + (Math.random() - .5) * 140, tgt.z + (Math.random() - .5) * 140); path(p, u => o.clone().lerp(V(tg.x, tg.y + 3, tg.z), u * u), 0.7, null, q => hitB(p, q), p.shape, p.size || 2); }); };
  const SWARM_MODS = ['arc', 'plunge', 'orbitStrike', 'straight', 'chaos'];
  M.mines.chain = p => () => { const c = gaim().clone(), ms = []; for (let i = 0; i < (p.n || 16); i++) { const a = i * 0.8, r = 12 + i * (p.rad || 100) / (p.n || 16), g = gp(c.x + Math.cos(a) * r, c.z + Math.sin(a) * r), m = mk(p.shape, p.col, p.size || 4, 0.9); m.position.set(g.x, g.y + 5, g.z); scene.add(m); ms.push({ m, g }); } sfx.charge(0.8, 1.5); ms.forEach((q, i) => later(1 + i * 0.1, () => { rm(q.m); B(p, V(q.g.x, q.g.y + 6, q.g.z), p.R, p.F, 400); ringAt(p, q.g.x, q.g.y + 3, q.g.z, 55, 0.4); fx.doShake(0.6); })); };
  M.mines.proximity = p => () => { const c = gaim().clone(), ms = []; for (let i = 0; i < (p.n || 16); i++) { const a = R6(), r = Math.sqrt(Math.random()) * (p.rad || 100), g = gp(c.x + Math.cos(a) * r, c.z + Math.sin(a) * r), m = mk(p.shape, p.col, p.size || 4, 0.9); m.position.set(g.x, g.y + 5, g.z); scene.add(m); ms.push({ m, g }); } sfx.charge(0.8, 1.5); let t = 0; E(dt => { t += dt; ms.forEach((q, i) => { if (q.d) return; q.m.position.y = q.g.y + 5 + Math.sin(t * 6 + i) * 2; const near = Math.hypot(P.pos.x - q.g.x, P.pos.z - q.g.z) < 55 && t > 0.8; if (near || t > 6) { q.d = 1; rm(q.m); B(p, V(q.g.x, q.g.y + 6, q.g.z), p.R * 1.5, p.F * 1.1, 600); ringAt(p, q.g.x, q.g.y + 3, q.g.z, 80, 0.5); fx.doShake(1); } }); return t > 6.1; }); };
  M.mines.skyfall = p => () => { const c = gaim().clone(); sfx.charge(0.8, 1.5); for (let i = 0; i < (p.n || 16); i++) { const a = R6(), r = Math.sqrt(Math.random()) * (p.rad || 100), g = gp(c.x + Math.cos(a) * r, c.z + Math.sin(a) * r), m = mk(p.shape, p.col, p.size || 4, 0.9); m.position.set(g.x, g.y + 150 + Math.random() * 100, g.z); scene.add(m); later(1.2 + i * 0.1, () => { rm(m); B(p, V(g.x, g.y + 80, g.z), p.R * 1.2, p.F, 500); fx.addBolt(V(g.x, g.y + 80, g.z), g, p.col, 0.12, 0, 0.1, 2); fx.doShake(0.6); }); const mm = m; E(dt => { mm.rotation.y += dt * 3; return !mm.parent; }); } };
  M.mines.plain = null;
  const MINES_MODS = ['chain', 'proximity', 'skyfall', 'plain', 'plain'];
  M.wall.zigzag = p => () => { const dir = flat(), side = V(-dir.z, 0, dir.x), N = p.n || 6; sfx.rumble(3, 1); for (let n = 0; n < N; n++) { const m = mk(p.shape, p.col, p.size || 14, 0.9); scene.add(m); let t = 0; const off = (n - (N - 1) / 2) * 34; E(dt => { t += dt; const f = t * (p.spd || 260), sw = Math.sin(t * 5 + n) * 70, q = P.pos.clone().addScaledVector(dir, 40 + f).addScaledVector(side, off + sw), g = gp(q.x, q.z); m.position.set(q.x, g.y + 14, q.z); m.rotation.x += dt * 8; city.blast(m.position, 26, 105); if (Math.random() < 0.4) fx.explosion(V(q.x, g.y + 6, q.z), 8, p.pal, { noRing: true }); bossAt(m.position, 22, 100); fx.doShake(0.4); if (t > 3) { rm(m); B(p, m.position.clone(), 36, 118, 700); return true; } }); } };
  M.wall.fanout = p => () => { const dir = flat(), N = p.n || 6; sfx.rumble(3, 1); for (let n = 0; n < N; n++) { const d = dir.clone().applyAxisAngle(V(0, 1, 0), (n - (N - 1) / 2) * 0.28), m = mk(p.shape, p.col, p.size || 14, 0.9); m.position.copy(P.pos).addScaledVector(d, 40); scene.add(m); let t = 0; E(dt => { t += dt; m.position.addScaledVector(d, (p.spd || 260) * 1.1 * dt); const g = gp(m.position.x, m.position.z); m.position.y = g.y + 14; m.rotation.x += dt * 8; city.blast(m.position, 28, 108); fx.explosion(V(m.position.x, 6, m.position.z), 8, p.pal, { noRing: true }); bossAt(m.position, 22, 100); fx.doShake(0.4); if (t > 2.8) { rm(m); B(p, m.position.clone(), 40, 120, 700); return true; } }); } };
  M.wall.pincer = p => () => { const tg = gaim().clone(), f = flat(), side = V(-f.z, 0, f.x), N = p.n || 6; sfx.rumble(3, 1); for (let n = 0; n < N; n++) { const s = n % 2 ? 1 : -1, st = tg.clone().addScaledVector(side, s * 260).addScaledVector(f, (n - N / 2) * 12), m = mk(p.shape, p.col, p.size || 14, 0.9); scene.add(m); let t = 0; E(dt => { t += dt; const u = Math.min(1, t / 1.6), q = st.clone().lerp(tg, u), g = gp(q.x, q.z); m.position.set(q.x, g.y + 14, q.z); m.rotation.x += dt * 8; city.blast(m.position, 26, 105); fx.explosion(V(q.x, g.y + 6, q.z), 8, p.pal, { noRing: true }); fx.doShake(0.4); if (u >= 1) { rm(m); B(p, m.position.clone(), 44, 128, 800); return true; } }); } };
  M.wall.plain = null;
  const WALL_MODS = ['zigzag', 'fanout', 'pincer', 'plain', 'plain'];
  M.orbit.expand = p => () => { const n = p.n || 6, ms = []; for (let i = 0; i < n; i++) { const m = mk(p.shape, p.col, p.size || 5, 0.95); scene.add(m); ms.push(m); } let t = 0, tk = 0; sfx.charge(0.6, 1.4); E(dt => { t += dt; tk -= dt; ms.forEach((m, i) => { const a = t * 3 + i / n * 6.283, r = 30 + t * 55; m.position.set(P.pos.x + Math.cos(a) * r, P.pos.y + 4, P.pos.z + Math.sin(a) * r); if (tk <= 0) { city.blast(m.position, 26, 100); fx.explosion(m.position.clone(), 7, p.pal, { noRing: true }); bossAt(m.position, 22, 110); } }); if (tk <= 0) tk = 0.1; fx.doShake(0.4); if (t > 4) { ms.forEach(m => { rm(m); B(p, m.position.clone(), 40, 125, 700); }); return true; } }); };
  M.orbit.hover = p => () => { const n = p.n || 6, c = gaim().clone(), ms = []; for (let i = 0; i < n; i++) { const m = mk(p.shape, p.col, p.size || 5, 0.95); scene.add(m); ms.push(m); } let t = 0; sfx.charge(0.6, 1.4); E(dt => { t += dt; ms.forEach((m, i) => { const a = t * 2 + i / n * 6.283; m.position.set(c.x + Math.cos(a) * 60, c.y + 90 + Math.sin(t * 3 + i) * 10, c.z + Math.sin(a) * 60); if (Math.random() < 0.35) { const g = gp(m.position.x, m.position.z); fx.addBolt(m.position, g, p.col, 0.12, 0, 0.06, 1.4); B(p, g.clone().add(V(0, 5, 0)), 22, 100, 300); } }); fx.doShake(0.4); if (t > 4.5) { ms.forEach(m => { rm(m); B(p, m.position.clone(), 34, 125, 700); }); return true; } }); };
  M.orbit.shuttle = p => () => { const n = p.n || 6, ms = []; for (let i = 0; i < n; i++) { const m = mk(p.shape, p.col, p.size || 5, 0.95); scene.add(m); ms.push(m); } let t = 0; sfx.charge(0.6, 1.4); const f = flat(); E(dt => { t += dt; ms.forEach((m, i) => { const ph = Math.sin(t * 2.5 + i), a = i / n * 6.283; m.position.set(P.pos.x + f.x * ph * 180 + Math.cos(a) * 30, P.pos.y + 6, P.pos.z + f.z * ph * 180 + Math.sin(a) * 30); city.blast(m.position, 24, 100); if (Math.random() < 0.3) fx.explosion(m.position.clone(), 7, p.pal, { noRing: true }); bossAt(m.position, 22, 110); }); fx.doShake(0.5); if (t > 4.5) { ms.forEach(m => { rm(m); B(p, m.position.clone(), 34, 125, 700); }); return true; } }); };
  M.orbit.plain = null;
  const ORBIT_MODS = ['expand', 'hover', 'shuttle', 'plain', 'plain'];
  const MODLIST = { stream: STREAM_MODS, rain: RAIN_MODS, pillars: PILLAR_MODS, nova: NOVA_MODS, vortex: VORTEX_MODS, slam: SLAM_MODS, pulse: PULSE_MODS, swarm: SWARM_MODS, mines: MINES_MODS, wall: WALL_MODS, orbit: ORBIT_MODS };
  const cnt = {}; const base = Object.assign({}, A);
  for (const a in M) A[a] = ((orig, a) => p => { const f = M[a][p.mod]; return f ? f(p) : orig(p); })(base[a], a);

  /* ---------------- roster ---------------- */
  const H = {
    15: { pal: 'cyan', ring: 0xaee4ff, col: [2.2, 3.4, 4.4], sk: [
      ['stream', 'Gale Darts', 'ลูกดอกลมพายุยิงรัว (กดค้าง)', '➶', 0, { shape: 'shard', R: 20, F: 95 }],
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
    25: { pal: 'gold', ring: 0xe0c0ff, col: [3.4, 2.6, 4.2], sk: [
      ['stream', 'Second Hand', 'เข็มวินาทีกาลเวลายิงรัว (กดค้าง)', '⌛', 0, { shape: 'shard', R: 22, F: 98, spd: 640 }],
      ['clock', 'Grand Clock', 'นาฬิกายักษ์กว้าง 420 ม. เข็มหมุนกวาดทำลายทุกอย่าง (กดค้างเพื่อยืดเวลา)', '🕛', 16, { rad: 420, T: 4.4 }],
      ['ages', 'Age of Ruin', 'กาลเวลาผ่านไปพันปี ตึกทั้งย่าน 480 ม. ผุพังเร่งขึ้นเรื่อยๆ (กดค้าง)', '⏳', 18, { rad: 480, T: 5 }],
      ['stopfield', 'Time Stop', 'หยุดเวลาโลก รัศมี 420 ม. ฟ้าผ่าเมืองในโดมเวลา', '⏸', 20, { rad: 420, T: 5 }],
      ['rewindw', 'Great Rewind', 'ย้อนเวลาเมืองรัศมี 500 ม. ตึกที่พังกลับคืนมา (กดค้าง)', '⏪', 14, { rad: 500, T: 4 }],
      ['echo', 'Temporal Echo', 'ระเบิดอดีต ปัจจุบัน อนาคต 3 ระลอก ขยายกว้างขึ้นเรื่อยๆ', '⏱', 18, { }],
      ['pulse', 'Chrono Shockwaves', 'คลื่นกาลเวลา 6 ระลอก กว้างถึง 600 ม.', '◎', 16, { n: 6, R0: 150, step: 90, h: 70, gap: 0.45 }],
      ['rain', 'Hourglass Sands', 'ทรายนาฬิกาทรายเรืองแสง 50 ก้อนตกทั่วรัศมี 320 ม.', '⌛', 14, { shape: 'disc', n: 50, R: 24, F: 100, rad: 320, size: 5, tr: 1 }],
      ['vortex', 'Time Vortex', 'วังวนกาลเวลาดูดทุกอย่างรัศมี 260 ม. (กดค้าง)', '🌀', 18, { rad: 260, R: 95, T: 3.8 }],
      ['nova', 'End of Time', 'จุดจบของกาลเวลา ระเบิดมหาศาลรัศมี 220 ม. (กดค้าง)', '✺', 34, { R: 220, T: 2.8 }] ] },
  };
  const keyOf = (h, i) => 'x' + h + '_' + i;
  e.GENKITS = {};
  for (const h in H) {
    const d = H[h]; e.GENKITS[h] = [];
    d.sk.forEach(([a, name, th, icon, cd, prm], i) => {
      const p = Object.assign({ pal: d.pal, ring: d.ring, col: d.col, R: 24, F: 100 }, prm);
      const k = keyOf(h, i); if (MODLIST[a]) { const L = MODLIST[a]; p.mod = prm.mod || L[(cnt[a] = (cnt[a] || 0) + 1) - 1 + 0 >= 0 ? (cnt[a] - 1) % L.length : 0]; }
      T[k] = A[a](p);
      e.GENKITS[h].push({ key: k, name, th, icon, cd });
    });
  }
}
