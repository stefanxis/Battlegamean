import * as THREE from 'three';

/* Bespoke skills. Every function here has its own mechanic + visual signature; none is reused by another hero. */
export function makePowers(C) {
  const { fx, city, sfx, P, look, scene, explode, later, vol, gaim, gboss, aimBoss, bossPoint, groundPoint, hand, setInv, ups, setSlow, heal, getHero, setDist, held } = C;
  const done = (t, base) => t >= base && (!held() || t >= base * 3); // hold the button to keep a sustained skill going (up to 3x)
  const V = (x, y, z) => new THREE.Vector3(x, y, z), E = f => ups.push(f), R6 = () => Math.random() * 6.283;
  const bossAt = (p, r, d) => { const b = gboss(); if (b && b.alive && b.contains(p, r)) b.damage(d, p); };
  const flat = () => { const d = V(look.x, 0, look.z); if (d.lengthSq() < 1e-4) d.set(0, 0, -1); return d.normalize(); };
  const hdr = (c, k = 1) => new THREE.Color(c[0] * k, c[1] * k, c[2] * k);
  const bas = (c, o = 1, add = true) => new THREE.MeshBasicMaterial({ color: hdr(c), transparent: o < 1 || add, opacity: o, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending, depthWrite: false, side: THREE.DoubleSide });
  const std = (hex, em, ei = 0.5) => new THREE.MeshStandardMaterial({ color: hex, metalness: 0.7, roughness: 0.35, emissive: em, emissiveIntensity: ei });
  const cylM = (c, o = 0.9) => new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 24, 1, true), bas(c, o));
  const rm = (...m) => m.forEach(x => scene.remove(x));
  const sm = (p, n, size, g = 0.04, tint = [1, 1, 1]) => { for (let k = 0; k < n; k++) fx.smoke.emit(p.x + (Math.random() - .5) * 8, p.y + (Math.random() - .5) * 8, p.z + (Math.random() - .5) * 8, (Math.random() - .5) * 12, 3 + Math.random() * 8, (Math.random() - .5) * 12, 2, size * .4, size, [g * tint[0], g * tint[1], g * tint[2]], [0, 0, 0], 0.8, 0.5, 0); };
  const spk = (p, n, col, sp = 20, life = 0.5, s = 3) => { for (let k = 0; k < n; k++) fx.add.emit(p.x, p.y, p.z, (Math.random() - .5) * sp, (Math.random() - .5) * sp, (Math.random() - .5) * sp, life, s, 0.2, col, [col[0] * .2, col[1] * .2, col[2] * .2], 0.9, 1, 0); };
  const wp = (m, o) => { for (const k in o) { if (k === 'position') m.position.copy(o[k]); else m[k] = o[k]; } return m; };
  const T = {};

  /* ---------------- HOLLOW KING (armored sorcerer-scientist tyrant) ---------------- */
  // Walking automaton legion (Doombot-style decoys) that march and fire
  T.legion = () => {
    const dir = flat(), bots = [], mat = std(0x3a3f4a, 0x40ff90, 0.4);
    for (let n = 0; n < 5; n++) {
      const g = new THREE.Group(); const body = new THREE.Mesh(new THREE.BoxGeometry(2.2, 3, 1.4), mat), hd = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.4, 1.4), mat), eye = new THREE.Mesh(new THREE.BoxGeometry(1, 0.2, 0.2), bas([1.2, 3.4, 1.8])); hd.position.y = 2.4; eye.position.set(0, 2.5, 0.75); g.add(body, hd, eye); g.scale.setScalar(3.2);
      const side = V(-dir.z, 0, dir.x), p = P.pos.clone().addScaledVector(dir, 25).addScaledVector(side, (n - 2) * 15); p.y = 6; g.position.copy(p); scene.add(g); bots.push({ g, tick: Math.random() * .4 });
    }
    let t = 0; sfx.charge(0.8, 0.9);
    E(dt => { t += dt; for (const b of bots) { b.g.position.addScaledVector(dir, 40 * dt); b.g.position.y = 6 + Math.abs(Math.sin(t * 7)) * 1.2; b.g.rotation.y = Math.atan2(dir.x, dir.z); b.tick -= dt; if (b.tick <= 0) { b.tick = 0.4; const pt = city.randomTarget(b.g.position, 150) || groundPoint(b.g.position.x + dir.x * 90 + (Math.random() - .5) * 90, b.g.position.z + dir.z * 90 + (Math.random() - .5) * 90); fx.addBolt(b.g.position.clone().add(V(0, 8, 0)), pt, [1.2, 3.4, 1.8], 0.12, 0, 0.04, 1.6); explode(pt.clone(), 12, 48, 'cyan', false); bossAt(pt, 12, 120); } }
      if (t >= 6.5) { for (const b of bots) { explode(b.g.position.clone(), 24, 85, 'fire', false); rm(b.g); } return true; } });
  };
  // Giant armored gauntlet crashing from the sky
  T.gauntlet = () => {
    const c = gaim().clone(), g = new THREE.Group(), m = std(0x2a2d38, 0x8040ff, 0.6);
    const palm = new THREE.Mesh(new THREE.BoxGeometry(22, 9, 24), m); g.add(palm); for (let i = 0; i < 4; i++) { const f = new THREE.Mesh(new THREE.BoxGeometry(4.6, 5, 17), m); f.position.set(-8.4 + i * 5.6, 0, 20); g.add(f); } const th = new THREE.Mesh(new THREE.BoxGeometry(5, 5, 14), m); th.position.set(14, 0, 4); th.rotation.y = 0.7; g.add(th);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(13, 0.8, 8, 24), bas([2.6, 0.8, 3.6])); rim.rotation.x = Math.PI / 2; rim.position.y = -5; g.add(rim); g.scale.setScalar(1.8); g.position.set(c.x, Math.max(c.y, 0) + 420, c.z); scene.add(g); let v = 60, t = 0, hit = false; sfx.rumble(2, 0.9); sfx.whoosh(1);
    E(dt => { if (!hit) { v += 700 * dt; g.position.y -= v * dt; sm(g.position, 2, 18, 0.03); if (g.position.y <= c.y + 8) { hit = true; g.position.y = c.y + 8; explode(c.clone(), 55, 135, 'violet', true); fx.addRing(V(c.x, 2, c.z), 0xb060ff, 220, 1.1); fx.addRing(V(c.x, 2, c.z), 0xffffff, 120, 0.7); city.shockBand(c, 0, 130, 60, 75); fx.flash(0.8, '#fff'); fx.doShake(3.5); sfx.boom(5, 1); bossAt(c, 70, 3500); } } else { t += dt; g.position.y += dt * 4; if (t > 1.2) { rm(g); return true; } } });
  };
  // Time dilation platform
  T.timeplat = () => {
    const disc = new THREE.Mesh(new THREE.CircleGeometry(1, 48).rotateX(-Math.PI / 2), bas([0.6, 0.3, 1.4], 0.55)); disc.position.set(P.pos.x, 1, P.pos.z); scene.add(disc); let t = 0; setSlow(true); sfx.charge(0.7, 1); fx.flash(0.4, '#c8a0ff'); fx.addRing(P.pos.clone(), 0xb060ff, 180, 1.2);
    E(dt => { t += dt / Math.max(0.2, C.timeScale()); disc.scale.setScalar(Math.min(150, t * 400)); disc.material.opacity = 0.55 * Math.max(0, 1 - t / 5) + 0.05; disc.rotation.y += dt; if (t > 5) { setSlow(false); rm(disc); return true; } });
  };
  // Light-pillar cage that closes in
  T.prison = () => {
    const c = gaim().clone(), ps = []; for (let n = 0; n < 8; n++) { const a = n / 8 * 6.283, m = cylM([2.4, 0.8, 3.6], 0.8); m.scale.set(4, 1, 4); m.userData.a = a; scene.add(m); ps.push(m); } let t = 0; sfx.charge(1.4, 1);
    E(dt => { t += dt; const rise = Math.min(1, t / 0.8), close = t < 1.4 ? 0 : Math.min(1, (t - 1.4) / 0.5), r = 90 * (1 - close * 0.95);
      for (const m of ps) { m.scale.y = 260 * rise; m.position.set(c.x + Math.cos(m.userData.a) * r, c.y + 130 * rise, c.z + Math.sin(m.userData.a) * r); }
      if (t < 0.9) for (const m of ps) city.blast(V(m.position.x, 5, m.position.z), 14, 40); fx.doShake(0.3 + close);
      if (t >= 1.9) { explode(c.clone(), 72, 135, 'violet', true); fx.addRing(V(c.x, 2, c.z), 0xb060ff, 200, 1); fx.flash(0.8, '#e0c8ff'); fx.doShake(3.5); sfx.boom(5, 1); bossAt(c, 80, 3800); rm(...ps); return true; } });
  };
  // Proximity mines with chain detonation
  T.mines = () => {
    const c = gaim().clone(), list = []; for (let n = 0; n < 8; n++) { const a = R6(), r = 22 + Math.random() * 75, pt = groundPoint(c.x + Math.cos(a) * r, c.z + Math.sin(a) * r), m = new THREE.Mesh(new THREE.IcosahedronGeometry(2.6, 0), bas([3.6, 0.6, 0.4], 1, false)); m.position.set(pt.x, pt.y + 2.6, pt.z); scene.add(m); list.push({ m, pt, at: 1.3 + n * 0.22 }); } let t = 0; sfx.small(0.6);
    E(dt => { t += dt; let alive = 0; for (const l of list) { if (l.done) continue; alive++; l.m.scale.setScalar(1 + Math.sin(t * 22) * 0.2); if (t >= l.at) { l.done = true; rm(l.m); explode(l.pt.clone(), 30, 92, 'fire', false); fx.addRing(V(l.pt.x, l.pt.y + 2, l.pt.z), 0xff6040, 70, 0.6); bossAt(l.pt, 30, 700); } } return alive === 0; });
  };
  // Slow, huge plasma sphere
  T.cannon = () => {
    const o = hand(2), tgt = gaim().clone(), dir = tgt.clone().sub(o).normalize(), m = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), bas([2.6, 0.8, 3.6], 0.9)); m.position.copy(o); scene.add(m); let t = 0; sfx.charge(0.8, 1);
    E(dt => { t += dt; m.position.addScaledVector(dir, 210 * dt); m.scale.setScalar(5 + t * 9); const p = m.position; for (let k = 0; k < 6; k++) fx.add.emit(p.x + (Math.random() - .5) * m.scale.x, p.y + (Math.random() - .5) * m.scale.x, p.z + (Math.random() - .5) * m.scale.x, 0, 0, 0, 0.4, 6, 0.5, [2.6, 0.8, 3.6], [0.3, 0.1, 0.5], 0.8, 0.5, 0); fx.flashLight(p, 0xb060ff, 350, 0.1); fx.doShake(0.3);
      const b = gboss(); if (p.y <= 4 || city.solidAt(p.x, p.y, p.z) !== null || (b && b.alive && b.contains(p, 4)) || t > 6) { const at = p.clone(); rm(m); explode(at, 100, 150, 'violet', true); fx.addRing(V(at.x, 2, at.z), 0xb060ff, 300, 1.4); fx.addRing(V(at.x, 2, at.z), 0xffffff, 170, 1); fx.flash(1, '#fff'); fx.doShake(4); sfx.boom(6, 1); city.shockBand(at, 0, 180, 120, 80); return true; } });
  };
  // Expanding rings of hellfire columns with lingering flames
  T.hellfire = () => {
    const c = gaim().clone(); sfx.rumble(2, 1);
    [[40, 12, 0], [90, 20, 0.45], [150, 28, 0.9]].forEach(([r, n, d]) => { for (let k = 0; k < n; k++) { const a = k / n * 6.283 + r, pt = groundPoint(c.x + Math.cos(a) * r, c.z + Math.sin(a) * r);
      later(d + k * 0.01, () => { const col = cylM([4, 1.4, 0.3], 0.85); col.scale.set(6, 1, 6); col.position.set(pt.x, pt.y, pt.z); scene.add(col); explode(pt.clone(), 15, 58, 'fire', false); fx.addFire(V(pt.x, pt.y, pt.z), 12); bossAt(pt, 15, 250); let h = 0; E(dt => { h += dt; col.scale.y = 110 * Math.min(1, h * 5); col.position.y = pt.y + col.scale.y / 2; col.material.opacity = 0.85 * Math.max(0, 1 - h / 0.9); if (h > 0.9) { rm(col); return true; } }); }); } fx.addRing(V(c.x, 2, c.z), 0xff6020, r, 0.5); });
  };

  /* ---------------- AURELIS (sorcerer supreme) ---------------- */
  // Contracting stack of binding bands
  T.bands = () => {
    const c = gaim().clone(), rs = []; for (let n = 0; n < 5; n++) { const m = new THREE.Mesh(new THREE.TorusGeometry(1, 0.03, 8, 64), bas([3.4, 1.8, 0.4])); m.rotation.x = Math.PI / 2; scene.add(m); rs.push(m); } let t = 0; sfx.charge(1.5, 1);
    E(dt => { t += dt; const k = Math.min(1, t / 1.7), R = 70 * (1 - k * 0.92); rs.forEach((m, i) => { m.scale.set(R, R, R * 0.04 + 0.1); m.scale.set(R, R, 1); m.position.set(c.x, c.y + 8 + i * 16 + Math.sin(t * 4 + i) * 3, c.z); m.rotation.z += dt * (i % 2 ? 4 : -4); m.geometry.dispose; });
      if (t < 1.7 && Math.random() < 0.4) city.blast(V(c.x, c.y + 20, c.z), R * 0.9, 40); fx.doShake(0.3 + k);
      if (t >= 1.9) { explode(c.clone(), 48, 115, 'gold', true); fx.addRing(V(c.x, 2, c.z), 0xffc850, 160, 0.9); fx.flash(0.6, '#ffe0a0'); fx.doShake(3); sfx.boom(4, 1); bossAt(c, 60, 3000); rm(...rs); return true; } });
  };
  // Astral self leaves the body and detonates at the target
  T.astral = () => {
    const start = P.pos.clone().add(V(0, 3, 0)), tgt = gaim().clone().add(V(0, 8, 0)), dir = tgt.clone().sub(start), len = dir.length(); dir.normalize();
    const g = new THREE.Group(); g.add(new THREE.Mesh(new THREE.CapsuleGeometry(1.1, 3, 4, 10), bas([2.4, 2, 0.8], 0.5)), wp(new THREE.Mesh(new THREE.SphereGeometry(1, 12, 10), bas([3, 2.6, 1.2], 0.55)), { position: V(0, 3.2, 0) })); g.scale.setScalar(2.4); g.position.copy(start); scene.add(g); let d = 0; sfx.whoosh(1); sfx.charge(0.6, 0.8);
    E(dt => { d += 330 * dt; g.position.copy(start).addScaledVector(dir, d); g.rotation.y = Math.atan2(dir.x, dir.z); for (let k = 0; k < 6; k++) fx.add.emit(g.position.x + (Math.random() - .5) * 4, g.position.y + Math.random() * 6, g.position.z + (Math.random() - .5) * 4, 0, 6, 0, 0.7, 4, 0.3, [3, 2.2, 0.8], [0.4, 0.2, 0.1], 0.7, 0.5, 0);
      if (d >= len) { rm(g); for (let n = 0; n < 3; n++) later(n * 0.18, () => { explode(tgt.clone(), 26 + n * 14, 90 + n * 15, 'gold', n === 2); fx.addRing(V(tgt.x, tgt.y, tgt.z), 0xffd070, 100 + n * 40, 0.6); }); bossAt(tgt, 40, 2200); return true; } });
  };
  // Orbiting crescent blades (cloak)
  T.cloak = () => {
    const bl = []; for (let n = 0; n < 6; n++) { const m = new THREE.Mesh(new THREE.TorusGeometry(4, 0.6, 6, 14, 2.4), bas([3.4, 2.2, 0.6])); scene.add(m); bl.push({ m, a: n / 6 * 6.283 }); } let t = 0; sfx.whoosh(1);
    E(dt => { t += dt; for (const b of bl) { b.a += dt * 6; b.m.position.set(P.pos.x + Math.cos(b.a) * 22, P.pos.y + Math.sin(t * 3 + b.a) * 5, P.pos.z + Math.sin(b.a) * 22); b.m.rotation.set(Math.PI / 2, b.a, t * 8); if (Math.random() < 0.5) city.blast(b.m.position, 9, 55); if (Math.random() < 0.2) fx.explosion(b.m.position.clone(), 4, 'gold', { noRing: true }); if (Math.random() < .2) bossAt(b.m.position, 6, 80); }
      if (done(t, 7)) { rm(...bl.map(b => b.m)); return true; } });
  };
  // Sustained gale
  T.gale = () => {
    const dir = flat(); let t = 0, tk = 0; sfx.whoosh(1); sfx.rumble(2.6, 0.7);
    E(dt => { t += dt; tk -= dt; const o = P.pos;
      for (let k = 0; k < 40; k++) { const s = 20 + Math.random() * 200, l = (Math.random() - .5) * s * 0.9, side = V(-dir.z, 0, dir.x); fx.add.emit(o.x + dir.x * s + side.x * l, o.y + (Math.random() - .3) * 30, o.z + dir.z * s + side.z * l, dir.x * 220, 10, dir.z * 220, 0.5, 1.8, 0.2, [2.6, 2.8, 3], [0.6, 0.7, 0.8], 0.6, 0.3, 0); }
      if (tk <= 0) { tk = 0.07; const s = 40 + Math.random() * 230, l = (Math.random() - .5) * s * 0.8, side = V(-dir.z, 0, dir.x), pt = V(o.x + dir.x * s + side.x * l, 12, o.z + dir.z * s + side.z * l); city.blast(pt, 24, 48); bossAt(pt, 20, 60); }
      fx.doShake(0.5); if (done(t, 2.6)) return true; });
  };

  /* ---------------- TORVYN (thunder god) ---------------- */
  // Bifrost transport column
  T.bifrost = () => {
    const c = gaim().clone(), cols = [[3, .4, .4], [3, 2, .3], [.4, 3, .4], [.4, 1.6, 3], [2, .5, 3]].map((col, i) => { const m = cylM(col, 0.8); m.scale.set(8 - i * 1.4, 1, 8 - i * 1.4); m.position.set(c.x, c.y + 350, c.z); m.visible = true; scene.add(m); return m; }); let t = 0, done = false; sfx.charge(1, 1); sfx.zap(1);
    E(dt => { t += dt; const g = Math.min(1, t / 0.5); cols.forEach(m => { m.scale.y = 700 * g; m.position.y = c.y + 350 * g; m.rotation.y += dt * 3; });
      if (!done && t > 0.95) { done = true; P.pos.set(c.x, c.y + 12, c.z); P.vel.set(0, 0, 0); explode(c.clone(), 42, 105, 'bolt', true); for (let n = 0; n < 5; n++) fx.addRing(V(c.x, 2 + n * 6, c.z), [0xff5050, 0xffc040, 0x60ff60, 0x60a0ff, 0xb060ff][n], 90 + n * 18, 0.8); fx.flash(0.8, '#fff'); fx.doShake(3); sfx.boom(4, 1); bossAt(c, 50, 2500); }
      if (t > 1.8) { cols.forEach(m => m.material.opacity = Math.max(0, 0.8 - (t - 1.8) * 2)); } if (t > 2.4) { rm(...cols); return true; } });
  };
  // Branching lightning web
  T.web = () => {
    const root = gaim().clone(); sfx.zap(1); let level = [{ p: root, d: 0 }];
    for (let d = 0; d < 4; d++) { const next = []; for (const n of level) for (let k = 0; k < (d === 0 ? 3 : 2); k++) { const q = city.randomTarget(n.p, 110) || groundPoint(n.p.x + (Math.random() - .5) * 150, n.p.z + (Math.random() - .5) * 150), a = n.p.clone(), b = q.clone(); later(d * 0.2 + k * 0.03, () => { fx.addBolt(a, b, [1.6, 2.6, 4.4], 0.4, 0, 0.18, 1.4); explode(b.clone(), 12, 50, 'bolt', false); bossAt(b, 12, 160); sfx.zap(0.3 * vol(b)); }); next.push({ p: q, d: d + 1 }); } level = next; }
  };
  // Travelling tornado
  T.twister = () => {
    const dir = flat(), pos = P.pos.clone().addScaledVector(dir, 40), segs = []; for (let n = 0; n < 7; n++) { const m = new THREE.Mesh(new THREE.CylinderGeometry(6 + n * 3, 4 + n * 2.6, 16, 14, 1, true), bas([1.4, 1.6, 1.9], 0.35)); scene.add(m); segs.push(m); } let t = 0, tk = 0; sfx.rumble(6, 1);
    E(dt => { t += dt; pos.addScaledVector(dir, 55 * dt); const g = groundPoint(pos.x, pos.z); segs.forEach((m, i) => { m.position.set(pos.x + Math.sin(t * 3 + i * 0.7) * 4, g.y + 8 + i * 15, pos.z + Math.cos(t * 3 + i * 0.7) * 4); m.rotation.y += dt * (8 - i); });
      for (let k = 0; k < 12; k++) { const a = R6(), y = Math.random() * 100; fx.add.emit(pos.x + Math.cos(a) * (8 + y * 0.35), g.y + y, pos.z + Math.sin(a) * (8 + y * 0.35), -Math.sin(a) * 70, 18, Math.cos(a) * 70, 0.6, 3, 0.3, [1.8, 2, 2.3], [0.5, 0.5, 0.6], 0.6, 0.3, 0); }
      tk -= dt; if (tk <= 0) { tk = 0.1; city.pull(V(pos.x, g.y + 10, pos.z), 80, 0.1, 1.6, 8); city.blast(V(pos.x, g.y + 14, pos.z), 28, 62); bossAt(pos, 30, 160); }
      fx.doShake(0.4); if (done(t, 6.5)) { rm(...segs); return true; } });
  };
  // Lightning-powered flight
  T.flight = () => {
    let t = 0, tk = 0; setInv(6.2); sfx.zap(1); sfx.whoosh(1);
    E(dt => { t += dt; tk -= dt; const dir = look.clone().normalize(); const prev = P.pos.clone(); P.pos.addScaledVector(dir, 290 * dt); P.pos.y = Math.max(4, P.pos.y); P.vel.copy(dir).multiplyScalar(90);
      fx.addBolt(prev, P.pos.clone().addScaledVector(dir, -30), [1.6, 2.6, 4.4], 0.25, 0, 0.3, 1.2); spk(P.pos, 4, [1.6, 2.6, 4.4], 40, 0.4, 3);
      if (tk <= 0) { tk = 0.06; const at = P.pos.clone().add(V(0, -8, 0)); city.blast(at, 22, 62); fx.explosion(at, 6, 'bolt', { noRing: true }); bossAt(P.pos, 20, 140); } fx.doShake(0.5); if (done(t, 6)) return true; });
  };
  // Standing static field
  T.field = () => {
    const c = P.pos.clone(), r = 85, ring = new THREE.Mesh(new THREE.RingGeometry(r - 2, r, 64).rotateX(-Math.PI / 2), bas([1.6, 2.6, 4.4], 0.8)), disc = new THREE.Mesh(new THREE.CircleGeometry(r, 48).rotateX(-Math.PI / 2), bas([0.3, 0.6, 1.2], 0.25)); ring.position.set(c.x, 1.2, c.z); disc.position.set(c.x, 1, c.z); scene.add(ring, disc); let t = 0, tk = 0; sfx.rumble(8, 0.6);
    E(dt => { t += dt; tk -= dt; disc.material.opacity = 0.2 + Math.sin(t * 20) * 0.08; if (tk <= 0) { tk = 0.07; for (let n = 0; n < 2; n++) { const a = R6(), rr = Math.random() * r, a2 = R6(), r2 = Math.random() * r, p1 = V(c.x + Math.cos(a) * rr, 2, c.z + Math.sin(a) * rr), p2 = V(c.x + Math.cos(a2) * r2, 22 + Math.random() * 20, c.z + Math.sin(a2) * r2); fx.addBolt(p1, p2, [1.6, 2.6, 4.4], 0.14, 0, 0.2, 1.1); city.blast(p1, 11, 44); explode(p1.clone(), 5, 20, 'bolt', false); } bossAt(c, r, 90); } if (done(t, 8)) { rm(ring, disc); return true; } });
  };
  // Advancing wall of lightning
  T.curtain = () => {
    const dir = flat(), side = V(-dir.z, 0, dir.x), pos = P.pos.clone().addScaledVector(dir, 30), wall = new THREE.Mesh(new THREE.PlaneGeometry(520, 240), bas([0.8, 1.6, 3.4], 0.4)); wall.rotation.y = Math.atan2(dir.x, dir.z); scene.add(wall); let t = 0, tk = 0, hit = false; sfx.rumble(4, 1); sfx.zap(1);
    E(dt => { t += dt; pos.addScaledVector(dir, 115 * dt); wall.position.set(pos.x, 120 + Math.max(0, P.pos.y - 100) * 0, pos.z); wall.material.opacity = 0.35 + Math.sin(t * 40) * 0.08; tk -= dt;
      for (let n = 0; n < 4; n++) { const l = (Math.random() - .5) * 500, p = V(pos.x + side.x * l, 0, pos.z + side.z * l); fx.addBolt(V(p.x, 220, p.z), V(p.x, 2, p.z), [1.8, 3, 4.6], 0.1, 0, 0.12, 1); }
      if (tk <= 0) { tk = 0.06; for (let k = -5; k <= 5; k++) { const p = V(pos.x + side.x * k * 46, 14, pos.z + side.z * k * 46); city.blast(p, 30, 75); if (Math.random() < 0.15) fx.explosion(V(p.x, 8, p.z), 8, 'bolt', { noRing: true }); } const b = gboss(); if (b && b.alive && !hit && Math.abs((b.pos.x - pos.x) * dir.x + (b.pos.z - pos.z) * dir.z) < b.R) { hit = true; b.damage(3200, b.pos); } }
      fx.doShake(0.6); if (done(t, 4)) { rm(wall); return true; } });
  };

  /* ---------------- VESHA (chaos witch) ---------------- */
  const S = () => city.chunks;
  // Gravity inversion: chunks fall upward into the sky
  T.flip = () => {
    const c = gaim().clone(); city.fold(c, 150); fx.addRing(V(c.x, 2, c.z), 0xff3060, 150, 1); sfx.charge(1, 1); let t = 0;
    E(dt => { t += dt; const s = S(); for (const i of s.active) { if (s.state[i] !== 1) continue; const k = i * 3; if (Math.hypot(s.p[k] - c.x, s.p[k + 2] - c.z) > 170) continue; if (t > 0.4) { s.v[k + 1] = Math.min(s.v[k + 1] + 260 * dt, 120); if (s.p[k + 1] > 420) s.kill(i); } }
      for (let n = 0; n < 8; n++) { const a = R6(), r = Math.random() * 150; fx.add.emit(c.x + Math.cos(a) * r, 5, c.z + Math.sin(a) * r, 0, 110, 0, 1.2, 3, 0.3, [3.6, 0.5, 1.1], [0.4, 0, 0.1], 0.8, 0.2, 0); } fx.doShake(0.5); if (t > 3.2) return true; });
  };
  // Probability roulette
  T.roulette = () => {
    const c = gaim().clone(); let t = 0, tk = 0; sfx.charge(0.6, 0.8);
    E(dt => { t += dt; tk -= dt; if (tk <= 0) { tk = 0.2; const a = R6(), r = Math.random() * 140, pt = groundPoint(c.x + Math.cos(a) * r, c.z + Math.sin(a) * r), k = (Math.random() * 6) | 0;
      if (k === 0) explode(pt.clone(), 22, 80, 'crimson', false); else if (k === 1) { fx.addBolt(V(pt.x, 260, pt.z), pt, [3.6, 0.5, 1.1], 0.3, 0, 0.1, 2); explode(pt.clone(), 16, 70, 'bolt', false); } else if (k === 2) { fx.addRing(V(pt.x, 3, pt.z), 0xff3060, 90, 0.6); city.shockBand(pt, 0, 60, 90, 50); } else if (k === 3) { fx.addFire(V(pt.x, pt.y, pt.z), 12); city.blast(pt, 24, 60); } else if (k === 4) { city.fold(pt, 50); fx.burst(V(pt.x, pt.y + 4, pt.z), 18, 60, 'violet', 1.5); } else { for (let m = 0; m < 5; m++) later(m * 0.05, () => explode(V(pt.x + (Math.random() - .5) * 50, pt.y, pt.z + (Math.random() - .5) * 50), 9, 50, 'gold', false)); }
      bossAt(pt, 20, 180); sfx.zap(0.25); } fx.flashLight(c.clone().setY(40), 0xff3060, 150, 0.1); if (t > 6) return true; });
  };
  // Telekinetic grab-and-hurl
  T.hurl = () => {
    const c = gaim().clone(), dir = flat(); city.fold(c, 115); for (let n = 0; n < 8; n++) fx.addBolt(hand(n % 2), V(c.x + (Math.random() - .5) * 90, c.y + 30 + Math.random() * 40, c.z + (Math.random() - .5) * 90), [3.6, 0.5, 1.1], 0.8, n * 0.05, 0.2, 1.2); sfx.charge(1, 1);
    later(1, () => { const s = S(); let n = 0; const t0 = (aimBoss() && gboss() && gboss().alive) ? gboss().pos.clone() : c.clone().addScaledVector(dir, 220); for (const i of s.active) { if (s.state[i] !== 1) continue; const k = i * 3; if (Math.hypot(s.p[k] - c.x, s.p[k + 2] - c.z) > 190) continue; const d = t0.clone().sub(V(s.p[k], s.p[k + 1], s.p[k + 2])).normalize(); s.v[k] = d.x * 300 + (Math.random() - .5) * 30; s.v[k + 1] = d.y * 200 + 30; s.v[k + 2] = d.z * 300 + (Math.random() - .5) * 30; n++; }
      fx.flash(0.4, '#ffb0c0'); fx.doShake(2); sfx.boom(3, 1); fx.addRing(V(c.x, c.y + 20, c.z), 0xff3060, 120, 0.6); bossAt(t0, 120, 1500); });
  };
  // Drifting crimson mist
  T.mist = () => {
    const dir = flat(), pos = gaim().clone(); let t = 0, tk = 0; sfx.rumble(7, 0.6);
    E(dt => { t += dt; tk -= dt; pos.addScaledVector(dir, 34 * dt); const R = 50 + t * 5; for (let k = 0; k < 16; k++) { const a = R6(), r = Math.sqrt(Math.random()) * R; fx.smoke.emit(pos.x + Math.cos(a) * r, pos.y + 6 + Math.random() * 40, pos.z + Math.sin(a) * r, dir.x * 10, 5, dir.z * 10, 2.4, 22, 48, [0.45, 0.04, 0.1], [0.1, 0, 0.03], 0.55, 0.3, 0); }
      if (tk <= 0) { tk = 0.1; const a = R6(), r = Math.sqrt(Math.random()) * R, pt = groundPoint(pos.x + Math.cos(a) * r, pos.z + Math.sin(a) * r); city.blast(V(pt.x, pt.y + 8, pt.z), 13, 42); if (Math.random() < 0.3) fx.explosion(pt, 5, 'crimson', { noRing: true }); bossAt(pos, R, 90); } if (done(t, 7)) return true; });
  };
  // Mirror-shard burst
  T.shatter = () => {
    const c = gaim().clone().add(V(0, 55, 0)), sh = [], mat = new THREE.MeshStandardMaterial({ color: 0xffd0d8, metalness: 1, roughness: 0.05, emissive: 0xff2050, emissiveIntensity: 0.5, side: THREE.DoubleSide });
    for (let n = 0; n < 26; n++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(7, 11), mat); m.position.copy(c).add(V((Math.random() - .5) * 36, (Math.random() - .5) * 36, (Math.random() - .5) * 36)); m.rotation.set(R6(), R6(), R6()); scene.add(m); sh.push({ m, v: m.position.clone().sub(c).normalize().multiplyScalar(240), alive: true }); } let t = 0; sfx.charge(0.8, 0.9); fx.flashLight(c, 0xff3060, 500, 0.7);
    E(dt => { t += dt; let n = 0; for (const s of sh) { if (!s.alive) continue; n++; if (t < 0.8) { s.m.rotation.x += dt * 5; s.m.rotation.y += dt * 4; continue; } s.v.y -= 120 * dt; s.m.position.addScaledVector(s.v, dt); s.m.rotation.x += dt * 9; const p = s.m.position; fx.add.emit(p.x, p.y, p.z, 0, 0, 0, 0.2, 2, 0.2, [3.6, 0.6, 1.2], [0.4, 0, 0.1], 0.9, 0, 0); if (p.y < 2 || city.solidAt(p.x, p.y, p.z) !== null) { s.alive = false; rm(s.m); explode(p.clone(), 11, 55, 'crimson', false); bossAt(p, 10, 160); } } return n === 0 || t > 5; });
  };
  // Phoenix dive
  T.phoenix = () => {
    const start = P.pos.clone().add(V(0, 6, 0)), tgt = gaim().clone(), dir = tgt.clone().sub(start), len = dir.length(); dir.normalize(); const g = new THREE.Group(), wing = new THREE.PlaneGeometry(14, 6), m1 = bas([4, 1.4, 0.3], 0.8);
    const wl = new THREE.Mesh(wing, m1), wr = new THREE.Mesh(wing, m1); wl.position.x = -8; wr.position.x = 8; g.add(wl, wr, new THREE.Mesh(new THREE.ConeGeometry(2, 9, 8).rotateX(Math.PI / 2), bas([4, 2, 0.5])), wp(new THREE.Mesh(new THREE.ConeGeometry(1.5, 12, 6).rotateX(-Math.PI / 2), bas([3, 0.5, 0.2], 0.7)), { position: V(0, 0, -9) })); g.scale.setScalar(1.8); scene.add(g); let d = 0, t = 0; sfx.whoosh(1);
    E(dt => { t += dt; d += 300 * dt; const p = start.clone().addScaledVector(dir, d); p.y += Math.sin(d * 0.03) * 14; g.position.copy(p); g.rotation.y = Math.atan2(dir.x, dir.z); wl.rotation.z = Math.sin(t * 18) * 0.7; wr.rotation.z = -Math.sin(t * 18) * 0.7; for (let k = 0; k < 8; k++) fx.add.emit(p.x + (Math.random() - .5) * 10, p.y + (Math.random() - .5) * 6, p.z + (Math.random() - .5) * 10, 0, -6, 0, 0.8, 4, 0.3, [4, 1.5, 0.3], [0.5, 0.1, 0], 0.8, 0.3, 0);
      if (d >= len) { rm(g); explode(tgt.clone(), 80, 140, 'crimson', true); fx.addRing(V(tgt.x, 2, tgt.z), 0xff6030, 220, 1.1); for (let n = 0; n < 8; n++) { const a = n / 8 * 6.283; later(0.1 + n * 0.04, () => { const q = groundPoint(tgt.x + Math.cos(a) * 60, tgt.z + Math.sin(a) * 60); explode(q, 14, 60, 'fire', false); fx.addFire(V(q.x, q.y, q.z), 10); }); } fx.flash(0.8, '#ffd0a0'); fx.doShake(3); sfx.boom(5, 1); bossAt(tgt, 80, 3400); return true; } });
  };
  // Galactic spiral
  T.spiral = () => {
    const c = gaim().clone(); sfx.rumble(2, 0.8);
    for (let arm = 0; arm < 3; arm++) for (let k = 0; k < 16; k++) { const a = arm * 2.094 + k * 0.42, r = 10 + k * 11, pt = groundPoint(c.x + Math.cos(a) * r, c.z + Math.sin(a) * r); later(k * 0.07, () => { explode(pt.clone(), 14, 60, 'crimson', false); fx.addBolt(c.clone().setY(c.y + 40), V(pt.x, pt.y + 20, pt.z), [3.6, 0.5, 1.1], 0.2, 0, 0.1, 1); bossAt(pt, 14, 140); }); }
    later(1.2, () => { explode(c.clone(), 40, 100, 'crimson', true); fx.addRing(V(c.x, 2, c.z), 0xff3060, 200, 0.9); fx.doShake(2); });
  };
  // Stationary conjured sentinels (hex eyes)
  T.sentinels = () => {
    const c = gaim().clone(), eyes = []; for (let n = 0; n < 4; n++) { const g = new THREE.Group(), a = n / 4 * 6.283; g.add(new THREE.Mesh(new THREE.SphereGeometry(3.2, 14, 12), bas([3.4, 0.4, 0.9], 0.9, false)), wp(new THREE.Mesh(new THREE.SphereGeometry(1.5, 10, 8), bas([0.1, 0, 0.05], 1, false)), { position: V(0, 0, 2.6) }), wp(new THREE.Mesh(new THREE.TorusGeometry(5, 0.3, 6, 24), bas([3.6, 0.8, 1.2])), {})); g.position.set(c.x + Math.cos(a) * 60, c.y + 38, c.z + Math.sin(a) * 60); scene.add(g); eyes.push({ g, tick: n * 0.12 }); fx.burst(g.position, 14, 50, 'crimson', 1.5); } let t = 0; sfx.charge(0.8, 1);
    E(dt => { t += dt; for (const e of eyes) { e.g.position.y += Math.sin(t * 3) * 0.05; e.g.children[2].rotation.x += dt * 2; e.tick -= dt; if (e.tick <= 0 && t < 8) { e.tick = 0.45; const pt = (aimBoss() && gboss() && gboss().alive) ? bossPoint() : groundPoint(c.x + (Math.random() - .5) * 150, c.z + (Math.random() - .5) * 150); fx.addBolt(e.g.position.clone(), pt, [3.6, 0.5, 1.1], 0.18, 0, 0.08, 2); explode(pt.clone(), 14, 56, 'crimson', false); bossAt(pt, 12, 180); } }
      if (t >= 8.4) { for (const e of eyes) { rm(e.g); explode(e.g.position.clone(), 20, 70, 'crimson', false); } return true; } });
  };
  // Reality scatter (random-velocity chaos)
  T.scatter = () => {
    const c = P.pos.clone(); fx.flash(0.8, '#ff2050'); sfx.charge(1.2, 1); sfx.rumble(3, 1); fx.addRing(V(c.x, 2, c.z), 0xff3060, 340, 1.2);
    later(1, () => { const list = city.snap(c, 340, 0.55); for (const [s, i] of list) { const k = i * 3; s.v[k] = (Math.random() - .5) * 220; s.v[k + 1] = Math.random() * 160 + 20; s.v[k + 2] = (Math.random() - .5) * 220; } fx.flash(1, '#ff6080'); fx.doShake(3.5); sfx.boom(6, 1); fx.explosion(c.clone().setY(c.y + 5), 30, 'crimson'); bossAt(c, 340, 4500); });
  };

  /* ---------------- MAGRUS (titan with the six stones) ---------------- */
  // Ground fissure
  T.fissure = () => {
    const dir = flat(), o = V(P.pos.x, 0, P.pos.z).addScaledVector(dir, 25), len = 430, m = new THREE.Mesh(new THREE.BoxGeometry(7, 0.6, 1), bas([0.05, 0.02, 0.06], 1, false)), g = new THREE.Mesh(new THREE.BoxGeometry(3, 0.7, 1), bas([3.4, 1.2, 0.4], 0.9)); scene.add(m, g); let t = 0; sfx.rumble(2.5, 1); sfx.boom(3, 1);
    E(dt => { t += dt; const L = len * Math.min(1, t / 0.9); for (const q of [m, g]) { q.scale.z = L; q.position.copy(o).addScaledVector(dir, L / 2).setY(1.2); q.rotation.y = Math.atan2(dir.x, dir.z); } const p = o.clone().addScaledVector(dir, L); city.blast(V(p.x, 6, p.z), 30, 75); fx.explosion(V(p.x, 3, p.z), 8, 'violet', { noRing: true }); fx.doShake(0.8); bossAt(p, 25, 220);
      if (t > 3) { m.material.opacity = Math.max(0, 1 - (t - 3)); if (t > 4) { rm(m, g); return true; } } });
  };
  // Soul harvest: city souls streaming into the titan
  T.harvest = () => {
    const souls = []; for (let n = 0; n < 36; n++) { const src = city.randomTarget(P.pos, 190) || groundPoint(P.pos.x + (Math.random() - .5) * 280, P.pos.z + (Math.random() - .5) * 280); later(n * 0.05, () => { city.blast(src, 12, 46); souls.push({ p: src.clone().setY(src.y + 4), t: 0, a: R6() }); sfx.zap(0.2 * vol(src)); }); }
    sfx.charge(2.2, 0.9); fx.flash(0.2, '#d8a8ff'); let age = 0;
    E(dt => { age += dt; for (let i = souls.length - 1; i >= 0; i--) { const s = souls[i]; s.t += dt; const to = P.pos.clone().add(V(0, 5, 0)).sub(s.p), d = to.length(); to.normalize(); const sw = V(-to.z, 0, to.x).multiplyScalar(Math.sin(s.t * 6 + s.a) * 30); s.p.addScaledVector(to, (120 + s.t * 160) * dt).addScaledVector(sw, dt);
      for (let k = 0; k < 3; k++) fx.add.emit(s.p.x, s.p.y, s.p.z, 0, 0, 0, 0.5, 2.6, 0.2, [3.2, 1.2, 3.6], [0.5, 0.2, 0.6], 0.9, 0, 0); if (d < 6) { heal(8); fx.burst(P.pos, 3, 20, 'violet', 0.8); souls.splice(i, 1); } } return age > 2.5 && souls.length === 0 || age > 6; });
  };
  // Chitauri-style attack swarm
  T.swarm = () => {
    const tg = gaim().clone(), dir = flat(), ships = []; sfx.whoosh(1);
    for (let n = 0; n < 34; n++) later(n * 0.05, () => { const g = new THREE.Group(); g.add(new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.9, 5), std(0x254a52, 0x40e0d0, 0.8)), wp(new THREE.Mesh(new THREE.BoxGeometry(5.4, 0.3, 1.6), std(0x1a3238, 0x40e0d0, 0.6)), { position: V(0, 0, 1) })); g.scale.setScalar(1.7); g.position.copy(P.pos).add(V((Math.random() - .5) * 20, 4 + Math.random() * 14, (Math.random() - .5) * 20)); scene.add(g); ships.push({ g, tgt: groundPoint(tg.x + (Math.random() - .5) * 190, tg.z + (Math.random() - .5) * 190), v: dir.clone().multiplyScalar(90).add(V(0, 40, 0)), t: 0 }); });
    let age = 0; E(dt => { age += dt; for (let i = ships.length - 1; i >= 0; i--) { const s = ships[i]; s.t += dt; const want = s.tgt.clone().add(V(0, 6, 0)).sub(s.g.position).normalize().multiplyScalar(250); s.v.lerp(want, Math.min(1, dt * 1.6)); s.g.position.addScaledVector(s.v, dt); s.g.lookAt(s.g.position.clone().add(s.v)); fx.add.emit(s.g.position.x, s.g.position.y, s.g.position.z, 0, 0, 0, 0.3, 2.4, 0.3, [1, 3.2, 3], [0.1, 0.4, 0.4], 0.9, 0, 0); if (s.g.position.distanceTo(s.tgt) < 10 || s.t > 5) { explode(s.tgt.clone(), 13, 58, 'cyan', false); bossAt(s.tgt, 12, 150); rm(s.g); ships.splice(i, 1); } } return age > 1.8 && ships.length === 0; });
  };
  // Six gems converge
  T.gems = () => {
    const c = gaim().clone(), cols = [[3.6, .4, .4], [3.6, 3, .4], [.4, 3.4, .5], [.5, 1.6, 3.8], [3.6, 1.6, .3], [2.6, .6, 3.6]], orbs = cols.map((col, n) => { const m = new THREE.Mesh(new THREE.SphereGeometry(2.4, 12, 10), bas(col, 1, false)); const a = n / 6 * 6.283; m.userData = { a, col }; scene.add(m); return m; }); let t = 0; sfx.charge(1.6, 1);
    E(dt => { t += dt; const k = Math.min(1, t / 2.2); orbs.forEach(m => { const a = m.userData.a + k * 3.2, r = 95 * Math.sin(k * Math.PI) + 4, h = 20 + k * 40; m.position.set(c.x + Math.cos(a) * r, c.y + h, c.z + Math.sin(a) * r); fx.add.emit(m.position.x, m.position.y, m.position.z, 0, 0, 0, 0.6, 4, 0.3, m.userData.col, [0.2, 0.1, 0.3], 0.9, 0, 0); if (Math.random() < 0.2) fx.addBolt(m.position.clone(), c.clone().setY(c.y + 30), m.userData.col, 0.1, 0, 0.1, 1); });
      if (k >= 1) { rm(...orbs); explode(c.clone(), 64, 128, 'gold', true); cols.forEach((col, n) => fx.addRing(V(c.x, 2 + n * 3, c.z), new THREE.Color(Math.min(1, col[0] / 3.6), Math.min(1, col[1] / 3.6), Math.min(1, col[2] / 3.6)).getHex(), 90 + n * 25, 0.8)); fx.flash(0.9, '#fff'); fx.doShake(3.5); sfx.boom(5, 1); bossAt(c, 70, 3600); return true; } });
  };
  // Thrown spears that stick then detonate
  T.spears = () => {
    const c = gaim().clone(), list = []; for (let n = 0; n < 6; n++) { const a = n / 6 * 6.283, r = 25 + Math.random() * 55, pt = groundPoint(c.x + Math.cos(a) * r, c.z + Math.sin(a) * r), g = new THREE.Group(); g.add(new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 26, 8), std(0x3a2a5a, 0xa040ff, 0.6)), wp(new THREE.Mesh(new THREE.ConeGeometry(1.6, 7, 8), std(0xc9a23a, 0xffc040, 0.8)), { position: V(0, -16, 0) })); g.rotation.z = 0.35; g.position.set(pt.x + 90, pt.y + 400, pt.z); scene.add(g); list.push({ g, pt, st: 0, landed: false, t: 0, n }); } sfx.whoosh(1);
    E(dt => { let done = 0; for (const s of list) { if (s.dead) { done++; continue; } s.t += dt; if (!s.landed) { s.g.position.y -= 520 * dt; s.g.position.x -= 120 * dt; if (s.g.position.y <= s.pt.y + 10) { s.landed = true; s.g.position.set(s.pt.x, s.pt.y + 10, s.pt.z); fx.dust(s.pt.x, s.pt.y + 3, s.pt.z, 6, 14); fx.doShake(0.6); s.t = 0; } } else { s.g.children[1].material.emissiveIntensity = 0.8 + Math.sin(s.t * 20) * 0.6; if (s.t > 1.2 + s.n * 0.15) { s.dead = true; rm(s.g); explode(s.pt.clone(), 32, 98, 'violet', false); fx.addRing(V(s.pt.x, s.pt.y + 2, s.pt.z), 0xc060ff, 80, 0.6); bossAt(s.pt, 30, 800); } } } return done === list.length; });
  };
  // Molten reality field
  T.lava = () => {
    const c = gaim().clone(), r = 90, disc = new THREE.Mesh(new THREE.CircleGeometry(r, 48).rotateX(-Math.PI / 2), bas([3, 0.7, 0.1], 0.75)); disc.position.set(c.x, Math.max(c.y, 0) + 0.8, c.z); scene.add(disc); city.blast(c, r, 55); fx.addRing(V(c.x, 2, c.z), 0xff6020, r + 20, 0.8); sfx.rumble(8, 1); let t = 0, tk = 0;
    E(dt => { t += dt; tk -= dt; disc.material.opacity = 0.55 + Math.sin(t * 5) * 0.2; sm(V(c.x + (Math.random() - .5) * r, 8, c.z + (Math.random() - .5) * r), 2, 24, 0.05, [1, 0.8, 0.7]);
      if (tk <= 0) { tk = 0.22; const a = R6(), q = Math.sqrt(Math.random()) * r, p = groundPoint(c.x + Math.cos(a) * q, c.z + Math.sin(a) * q); explode(p.clone(), 13, 58, 'fire', false); fx.addFire(V(p.x, p.y, p.z), 10); fx.add.emit(p.x, p.y, p.z, 0, 90, 0, 1, 5, 0.5, [4, 1.4, 0.3], [0.5, 0.1, 0], 0.9, 0.2, -60); bossAt(c, r, 120); } if (done(t, 8)) { rm(disc); return true; } });
  };
  // Time stasis: freeze falling debris, release outward
  T.stasis = () => {
    const c = P.pos.clone(); let t = 0; sfx.charge(1, 1); fx.addRing(V(c.x, 2, c.z), 0x40ff80, 400, 1.2); fx.flash(0.4, '#b0ffd0');
    E(dt => { t += dt; const s = S(); if (t < 3.6) { for (const i of s.active) { if (s.state[i] !== 1) continue; const k = i * 3; if (Math.hypot(s.p[k] - c.x, s.p[k + 2] - c.z) > 420) continue; s.v[k] = s.v[k + 1] = s.v[k + 2] = 0; s.w[k] = s.w[k + 1] = s.w[k + 2] = 0.2; } for (let n = 0; n < 3; n++) { const a = R6(), r = Math.random() * 300; fx.add.emit(c.x + Math.cos(a) * r, 20 + Math.random() * 120, c.z + Math.sin(a) * r, 0, 0, 0, 1, 3, 0.4, [0.8, 3.2, 1.4], [0.1, 0.5, 0.2], 0.7, 0, 0); } if (Math.random() < 0.2) fx.addRing(V(c.x, 2, c.z), 0x40ff80, 300, 0.5); }
      else { for (const i of s.active) { if (s.state[i] !== 1) continue; const k = i * 3, dx = s.p[k] - c.x, dz = s.p[k + 2] - c.z, d = Math.hypot(dx, dz) + 1; if (d > 420) continue; s.v[k] = dx / d * 120 + (Math.random() - .5) * 20; s.v[k + 1] = 10 + Math.random() * 40; s.v[k + 2] = dz / d * 120 + (Math.random() - .5) * 20; } fx.flash(0.5, '#fff'); fx.doShake(2.5); sfx.boom(4, 1); bossAt(c, 420, 1500); return true; } });
  };

  /* ---------------- ARCLIGHT (powered armor) ---------------- */
  // Heavy-armor mode: giant stomping suit
  T.hulk = () => {
    const h = getHero(), base = h.root.scale.x; let t = 0, tk = 0; setInv(8.5); setDist(46); sfx.charge(1, 1); fx.flash(0.4, '#aef'); fx.addRing(P.pos.clone(), 0x66ddff, 120, 0.8);
    E(dt => { t += dt; const g = Math.min(1, t / 0.6); h.root.scale.setScalar(base * (1 + 2.4 * g)); tk -= dt; if (tk <= 0 && t > 0.6) { tk = 0.75; const c = P.pos.clone(); c.y = 3; explode(c, 34, 95, 'cyan', false); fx.addRing(V(c.x, 2, c.z), 0x66ddff, 110, 0.5); city.shockBand(c, 0, 90, 40, 60); fx.doShake(1.6); sfx.boom(3, 0.9); bossAt(c, 90, 700); }
      if (t >= 8) { h.root.scale.setScalar(base); setDist(17); return true; } });
  };
  // Target lock: reticles then simultaneous sky beams
  T.lockon = () => {
    const c = gaim().clone(), pts = []; for (let n = 0; n < 9; n++) pts.push((n === 0 && aimBoss() && gboss() && gboss().alive) ? bossPoint() : (city.randomTarget(c, 210) || groundPoint(c.x + (Math.random() - .5) * 300, c.z + (Math.random() - .5) * 300)));
    const ms = pts.map(p => { const m = new THREE.Mesh(new THREE.RingGeometry(0.85, 1, 32).rotateX(-Math.PI / 2), bas([3.6, 0.4, 0.4], 0.9)); m.position.set(p.x, p.y + 1.5, p.z); scene.add(m); return m; }); let t = 0; sfx.charge(1.3, 0.9);
    E(dt => { t += dt; ms.forEach((m, i) => { const s = 30 * Math.max(0.3, 1 - t / 1.4) + 5; m.scale.set(s, 1, s); m.rotation.y += dt * 5; m.material.opacity = 0.5 + Math.sin(t * 30 + i) * 0.4; });
      if (t >= 1.4) { rm(...ms); pts.forEach((p, i) => { fx.addBolt(V(p.x, p.y + 420, p.z), p, [1.5, 3.4, 4.6], 0.4, 0, 0.02, 3.2); explode(p.clone(), 24, 82, 'cyan', false); bossAt(p, 14, 650); }); sfx.boom(3, 1); fx.doShake(2); return true; } });
  };
  // Rocket ascent + diving crash
  T.plunge = () => {
    const tgt = gaim().clone(); let ph = 0, t = 0; setInv(3); sfx.charge(0.6, 1); sfx.whoosh(1);
    E(dt => { t += dt; if (ph === 0) { P.pos.y += 520 * dt; spk(P.pos, 4, [1.5, 3.4, 4.6], 30, 0.4, 4); fx.addBolt(P.pos.clone(), P.pos.clone().add(V(0, -40, 0)), [1.5, 3.4, 4.6], 0.15, 0, 0.1, 2); if (t > 0.55) { ph = 1; t = 0; } } else if (ph === 1 && t < 0.25) { P.vel.set(0, 0, 0); } else { ph = 2; const d = tgt.clone().add(V(0, 10, 0)).sub(P.pos), L = d.length(); d.normalize(); P.pos.addScaledVector(d, Math.min(L, 900 * dt)); fx.addBolt(P.pos.clone(), P.pos.clone().addScaledVector(d, -40), [1.5, 3.4, 4.6], 0.15, 0, 0.1, 2); fx.doShake(0.6);
      if (L < 14 || t > 3) { explode(tgt.clone(), 58, 135, 'cyan', true); fx.addRing(V(tgt.x, 2, tgt.z), 0x66ddff, 200, 1); city.shockBand(tgt, 0, 140, 80, 80); fx.flash(0.8, '#fff'); fx.doShake(3.5); sfx.boom(5, 1); bossAt(tgt, 60, 3300); return true; } } });
  };
  // Flame jet
  T.flame = () => {
    let t = 0, tk = 0; sfx.rumble(2.8, 1);
    E(dt => { t += dt; tk -= dt; const o = hand(2), d = look.clone().normalize(); for (let k = 0; k < 40; k++) { const sp = 160 + Math.random() * 90; fx.add.emit(o.x, o.y, o.z, d.x * sp + (Math.random() - .5) * 36, d.y * sp + (Math.random() - .5) * 36, d.z * sp + (Math.random() - .5) * 36, 0.6, 3, 9, [4, 1.8, 0.4], [0.6, 0.1, 0], 0.8, 0.8, -8); } sm(o.clone().addScaledVector(d, 90), 2, 24, 0.05);
      if (tk <= 0) { tk = 0.06; const p = o.clone().addScaledVector(d, 60 + Math.random() * 100); if (p.y < 4) p.y = 4; city.blast(p, 22, 44); if (Math.random() < 0.25) fx.addFire(V(p.x, Math.max(0, p.y - 3), p.z), 9); bossAt(p, 20, 90); } fx.doShake(0.3); if (done(t, 2.8)) return true; });
  };
  // Tactical nuke with mushroom cloud
  T.nuke = () => {
    const c = gaim().clone(), siren = new THREE.Mesh(new THREE.RingGeometry(40, 44, 48).rotateX(-Math.PI / 2), bas([3.6, 0.3, 0.3], 0.9)); siren.position.set(c.x, Math.max(c.y, 0) + 1, c.z); scene.add(siren); let t = 0, boom = false, stem, cap; sfx.charge(1.6, 1);
    E(dt => { t += dt; if (!boom) { siren.material.opacity = 0.4 + Math.sin(t * 24) * 0.5; siren.scale.setScalar(1 + (t % 0.4) * 2); if (t >= 1.6) { boom = true; t = 0; rm(siren); explode(c.clone(), 120, 170, 'fire', true); city.shockBand(c, 0, 280, 400, 85); fx.addRing(V(c.x, 2, c.z), 0xffffff, 340, 1.4); fx.flash(1, '#fff'); fx.doShake(5); sfx.boom(8, 1); bossAt(c, 130, 6000);
        stem = new THREE.Mesh(new THREE.CylinderGeometry(1, 1.6, 1, 18, 1, true), bas([3.4, 1.4, 0.4], 0.7)); cap = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), bas([3.6, 1.6, 0.5], 0.65)); scene.add(stem, cap); } }
      else { const k = Math.min(1, t / 2.6); stem.scale.set(22, 220 * k, 22); stem.position.set(c.x, c.y + 110 * k, c.z); cap.scale.set(70 * k + 8, 40 * k + 6, 70 * k + 8); cap.position.set(c.x, c.y + 220 * k + 10, c.z); sm(V(c.x, c.y + 220 * k, c.z), 6, 60, 0.12, [1, 0.8, 0.6]); stem.material.opacity = cap.material.opacity = 0.7 * (1 - Math.max(0, (t - 2.2) / 1.2)); if (t > 3.4) { rm(stem, cap); return true; } } });
  };

  /* ---------------- VOIDBORN (shadow entity) ---------------- */
  // Writhing shadow tentacles
  T.tentacles = () => {
    const c = gaim().clone(), list = [], mat = std(0x070709, 0x6030c0, 0.5); for (let n = 0; n < 7; n++) { const a = n / 7 * 6.283, r = 10 + Math.random() * 40, pt = groundPoint(c.x + Math.cos(a) * r, c.z + Math.sin(a) * r), segs = []; for (let k = 0; k < 12; k++) { const m = new THREE.Mesh(new THREE.SphereGeometry(3.4 - k * 0.2, 8, 6), mat); scene.add(m); segs.push(m); } list.push({ pt, segs, ph: Math.random() * 6, tick: 0.3 + n * 0.1 }); } let t = 0; sfx.rumble(5, 1); sfx.charge(0.8, 0.8);
    E(dt => { t += dt; const g = Math.min(1, t / 0.8) * (t > 5 ? Math.max(0, 1 - (t - 5) * 2) : 1);
      for (const L of list) { L.segs.forEach((m, k) => { const h = k * 7 * g; m.position.set(L.pt.x + Math.sin(t * 3 + L.ph + k * 0.5) * (4 + k * 2.2), L.pt.y + h, L.pt.z + Math.cos(t * 2.4 + L.ph + k * 0.5) * (4 + k * 2.2)); m.scale.setScalar(Math.max(0.01, g)); }); const tip = L.segs[11].position; L.tick -= dt; if (L.tick <= 0 && t < 5) { L.tick = 0.3; const gp = groundPoint(tip.x, tip.z); fx.addBolt(tip.clone(), gp, [1.2, 0.6, 2.6], 0.12, 0, 0.2, 1.5); explode(gp.clone(), 14, 55, 'violet', false); sm(gp, 3, 20, 0.02); bossAt(gp, 14, 160); } }
      if (t > 5.6) { for (const L of list) rm(...L.segs); return true; } });
  };
  // Dark regeneration: full heal + brief invulnerability + repelling pulse
  T.rebirth = () => {
    heal(9999); setInv(3.5); fx.flash(0.7, '#1a0830'); fx.addRing(P.pos.clone(), 0xb0a0ff, 140, 0.9); fx.addRing(P.pos.clone(), 0x301060, 90, 0.7, true); sfx.charge(1, 1); sfx.boom(3, 0.9); fx.burst(P.pos.clone().add(V(0, 4, 0)), 40, 80, 'violet', 2); city.shockBand(V(P.pos.x, 2, P.pos.z), 0, 70, 60, 50); sm(P.pos, 14, 30, 0.02); bossAt(P.pos, 60, 800);
    let t = 0; E(dt => { t += dt; sm(P.pos.clone().add(V(0, 3, 0)), 2, 16, 0.02); spk(P.pos, 2, [2.4, 2, 3.6], 20, 0.5, 2); return t > 3; });
  };
  // Shadow hounds
  T.hounds = () => {
    const dir = flat(), hs = [], mat = std(0x050507, 0x8060ff, 0.6); for (let n = 0; n < 5; n++) { const g = new THREE.Group(); g.add(new THREE.Mesh(new THREE.BoxGeometry(2, 2, 5), mat), wp(new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.6, 2.2), mat), { position: V(0, 0.6, 3.4) }), wp(new THREE.Mesh(new THREE.ConeGeometry(0.5, 3, 5).rotateX(-Math.PI / 2), mat), { position: V(0, 0.8, -3.6) }), wp(new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.2, 0.2), bas([3, 3, 4.6])), { position: V(0, 1.1, 4.4) })); g.scale.setScalar(2.2); const side = V(-dir.z, 0, dir.x); g.position.copy(P.pos).addScaledVector(dir, 14).addScaledVector(side, (n - 2) * 12); g.position.y = Math.max(2.5, g.position.y - 3); g.rotation.y = Math.atan2(dir.x, dir.z); scene.add(g); hs.push({ g, d: 0, bite: 0, off: (Math.random() - .5) * 0.6 }); } let t = 0; sfx.whoosh(1); sfx.rumble(2, 0.8);
    E(dt => { t += dt; for (const h of hs) { const step = 115 * dt; h.g.position.addScaledVector(dir, step); h.g.position.x += Math.sin(t * 5 + h.off * 9) * 0.6; h.d += step; h.g.position.y = 2.6 + Math.abs(Math.sin(t * 12 + h.off * 5)) * 1.6; sm(h.g.position, 2, 18, 0.02); h.bite -= step; if (h.bite <= 0) { h.bite = 22; const p = V(h.g.position.x, 4, h.g.position.z); explode(p, 13, 55, 'violet', false); bossAt(p, 14, 150); } }
      if (t >= 3.2) { for (const h of hs) { fx.burst(h.g.position, 16, 60, 'violet', 1.6); sm(h.g.position, 8, 26, 0.02); rm(h.g); } return true; } });
  };
  // Sky collapse: a dark disc pancakes the district
  T.collapse = () => {
    const c = gaim().clone(), disc = new THREE.Group(); disc.add(new THREE.Mesh(new THREE.CylinderGeometry(260, 260, 14, 48), new THREE.MeshBasicMaterial({ color: 0x000000 })), wp(new THREE.Mesh(new THREE.TorusGeometry(262, 2.4, 8, 64).rotateX(Math.PI / 2), bas([2.6, 2.2, 4.2])), { position: V(0, 7, 0) })); disc.position.set(c.x, Math.max(c.y, 0) + 520, c.z); scene.add(disc); let v = 40, t = 0, hit = false; sfx.rumble(3.5, 1); sfx.charge(2, 1); fx.flash(0.3, '#100020');
    E(dt => { if (!hit) { v += 520 * dt; disc.position.y -= v * dt; fx.doShake(0.6); if (disc.position.y <= c.y + 10) { hit = true; disc.position.y = c.y + 10; explode(c.clone(), 90, 150, 'violet', true); city.shockBand(c, 0, 320, 600, 95); city.blast(c, 160, 120); fx.addRing(V(c.x, 2, c.z), 0xb0a0ff, 380, 1.3); fx.addRing(V(c.x, 2, c.z), 0xffffff, 220, 0.9); fx.flash(1, '#fff'); fx.doShake(5); sfx.boom(8, 1); sm(c, 30, 80, 0.03); bossAt(c, 260, 6000); } } else { t += dt; disc.children[0].material.opacity = 1; if (t > 1.1) { rm(disc); return true; } } });
  };

  // Multiplicity: golden duplicates of the caster flank the field and each throws its own spell
  T.clones = () => {
    const cl = [], mat = bas([3.2, 2.4, 0.8], 0.6); for (let n = 0; n < 4; n++) { const g = new THREE.Group(); g.add(new THREE.Mesh(new THREE.CapsuleGeometry(1.2, 3.4, 4, 10), mat), wp(new THREE.Mesh(new THREE.SphereGeometry(1.2, 12, 10), mat), { position: V(0, 3.3, 0) }), wp(new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.12, 6, 28), bas([3.6, 2.8, 1])), { position: V(0, 1.5, 1.2) })); g.scale.setScalar(2.6); const a = n / 4 * 6.283 + 0.78; g.position.set(P.pos.x + Math.cos(a) * 34, P.pos.y + 2, P.pos.z + Math.sin(a) * 34); scene.add(g); cl.push({ g, a, tick: 0.5 + n * 0.25, k: n }); fx.burst(g.position, 14, 40, 'gold', 1.4); } let t = 0; sfx.charge(0.8, 1.1);
    E(dt => { t += dt; for (const c of cl) { c.a += dt * 0.7; c.g.position.set(P.pos.x + Math.cos(c.a) * 34, P.pos.y + 2 + Math.sin(t * 3 + c.k) * 1.5, P.pos.z + Math.sin(c.a) * 34); c.g.rotation.y = -c.a; c.g.children[2].rotation.z += dt * 3; c.tick -= dt;
        if (c.tick <= 0 && t < 6.5) { c.tick = 0.9; const pt = city.randomTarget(P.pos, 230) || groundPoint(P.pos.x + (Math.random() - .5) * 300, P.pos.z + (Math.random() - .5) * 300), o = c.g.position.clone().add(V(0, 5, 0));
          if (c.k % 2 === 0) { fx.addBolt(o, pt, [3.4, 2.4, 0.7], 0.25, 0, 0.06, 2.2); explode(pt.clone(), 20, 72, 'gold', false); } else { fx.addRing(V(pt.x, pt.y + 2, pt.z), 0xffc850, 50, 0.5); for (let m = 0; m < 3; m++) later(m * 0.12, () => explode(V(pt.x + (Math.random() - .5) * 30, pt.y, pt.z + (Math.random() - .5) * 30), 12, 55, 'gold', false)); } bossAt(pt, 20, 260); sfx.zap(0.3 * vol(pt)); } }
      if (t >= 7.2) { for (const c of cl) { fx.burst(c.g.position, 20, 50, 'gold', 1.5); rm(c.g); } return true; } });
  };

  return T;
}
