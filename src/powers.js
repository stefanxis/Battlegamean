import * as THREE from 'three';
import { addGen } from './gen.js';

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

  /* ---------------- AURELIS: rewind ring that follows you while held ---------------- */
  T.rewind = () => {
    const R = 120, ring = new THREE.Mesh(new THREE.TorusGeometry(R, 1.6, 8, 72).rotateX(Math.PI / 2), bas([3.4, 2.6, 0.9])), disc = new THREE.Mesh(new THREE.CircleGeometry(R, 48).rotateX(-Math.PI / 2), bas([1.4, 1.1, 0.4], 0.18)),
      hand1 = new THREE.Mesh(new THREE.BoxGeometry(2, 0.6, R * 0.9).translate(0, 0, -R * 0.45), bas([3.6, 3, 1.2])), hand2 = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.6, R * 0.6).translate(0, 0, -R * 0.3), bas([3.6, 3, 1.2]));
    const g = new THREE.Group(); g.add(ring, disc, hand1, hand2); scene.add(g); let t = 0, tk = 0, lists = []; sfx.charge(1.2, 0.8); fx.flash(0.3, '#ffe9a0'); heal(200);
    E(dt => { t += dt; tk -= dt; const gp = groundPoint(P.pos.x, P.pos.z); g.position.set(P.pos.x, Math.max(gp.y, 0) + 1.5, P.pos.z); ring.rotation.y -= dt * 0.8; hand1.rotation.y += dt * 3.2; hand2.rotation.y += dt * 0.5; disc.material.opacity = 0.14 + Math.sin(t * 6) * 0.05;
      if (tk <= 0) { tk = 0.18; const l = city.rewind(V(P.pos.x, 0, P.pos.z), R); if (l.length) lists.push(l.length > 300 ? l.filter((_, k) => k % Math.ceil(l.length / 300) === 0) : l); heal(6); if (lists.length > 12) lists.shift(); }
      for (const l of lists) for (let k = 0; k < 6 && l.length; k++) { const [set, id] = l[(Math.random() * l.length) | 0], q = id * 3; if (set.state[id] === 4) fx.add.emit(set.p[q], set.p[q + 1], set.p[q + 2], 0, 5, 0, 0.5, 2.6, 0.2, [3.4, 2.6, 0.9], [1, 0.4, 0.05], 0.8, 0, 0); }
      if (done(t, 3)) { rm(g); return true; } });
  };

  /* ---------------- PYRRAX (magma lord) ---------------- */
  let hk = 0;
  T.g1 = dt => { hk -= dt; if (hk > 0) return; hk = 0.11; const c = gaim(), a = R6(), r = Math.random() * 32, pt = groundPoint(c.x + Math.cos(a) * r, c.z + Math.sin(a) * r), col = cylM([4, 1.5, 0.3], 0.85); col.scale.set(7, 1, 7); col.position.set(pt.x, pt.y, pt.z); scene.add(col); explode(pt.clone(), 24, 100, 'fire', false); fx.addFire(V(pt.x, pt.y, pt.z), 9); bossAt(pt, 22, 260); sfx.boom(1, 0.5 * vol(pt)); for (let k = 0; k < 14; k++) fx.add.emit(pt.x, pt.y + 2, pt.z, (Math.random() - .5) * 60, 90 + Math.random() * 90, (Math.random() - .5) * 60, 1.1, 5, 1, [4, 1.6, 0.3], [0.6, 0.1, 0], 0.9, 0.2, -90); let h = 0; E(d2 => { h += d2; col.scale.y = 90 * Math.min(1, h * 7); col.position.y = pt.y + col.scale.y / 2; col.material.opacity = 0.85 * Math.max(0, 1 - h / 0.5); if (h > 0.5) { rm(col); return true; } }); };
  T.volcano = () => {
    const c = groundPoint(gaim().x, gaim().z), mat = std(0x2a1008, 0xff3a00, 0.7), cone = new THREE.Mesh(new THREE.ConeGeometry(1, 1, 18, 1, true), mat), bombs = []; cone.position.set(c.x, c.y, c.z); scene.add(cone); city.blast(c.clone().setY(5), 70, 130); fx.addRing(V(c.x, 2, c.z), 0xff6020, 200, 1); sfx.rumble(6, 1); fx.doShake(2); let t = 0, tk = 0;
    E(dt => { t += dt; const g = Math.min(1, t / 1.5); cone.scale.set(110 * g, 90 * g, 110 * g); cone.position.y = c.y + 45 * g; tk -= dt;
      if (t > 1.2 && t < 7.2 && tk <= 0) { tk = 0.12; const a = R6(), sp = 90 + Math.random() * 130, m = new THREE.Mesh(new THREE.SphereGeometry(3 + Math.random() * 3, 8, 6), bas([4, 1.6, 0.3], 1, false)); m.position.set(c.x, c.y + 95, c.z); scene.add(m); bombs.push({ m, v: V(Math.cos(a) * sp, 150 + Math.random() * 120, Math.sin(a) * sp) }); fx.burst(V(c.x, c.y + 95, c.z), 10, 70, 'fire', 1.2); }
      for (let i = bombs.length - 1; i >= 0; i--) { const b = bombs[i]; b.v.y -= 120 * dt; b.m.position.addScaledVector(b.v, dt); fx.add.emit(b.m.position.x, b.m.position.y, b.m.position.z, 0, 0, 0, 0.5, 4, 0.5, [4, 1.5, 0.3], [0.5, 0.1, 0], 0.8, 0.5, 0); const p = b.m.position; if (p.y < 3 || city.solidAt(p.x, p.y, p.z) !== null) { explode(p.clone(), 30, 105, 'fire', false); fx.addFire(V(p.x, 2, p.z), 10); bossAt(p, 30, 600); rm(b.m); bombs.splice(i, 1); } }
      sm(V(c.x, c.y + 95, c.z), 2, 40, 0.05, [1, .7, .6]); fx.flashLight(V(c.x, c.y + 100, c.z), 0xff5020, 500, 0.1); if (t > 8) { rm(cone); for (const b of bombs) rm(b.m); return true; } });
  };
  T.pyro = () => {
    const c = V(P.pos.x, 0, P.pos.z), ring = new THREE.Mesh(new THREE.TorusGeometry(1, 0.05, 8, 64).rotateX(Math.PI / 2), bas([4, 1.4, 0.3], 0.7)); ring.position.copy(c).setY(10); scene.add(ring); let t = 0, prev = 0; sfx.rumble(4, 1); sfx.boom(4, 1); fx.flash(0.5, '#ff9040');
    E(dt => { t += dt; const r = Math.min(300, t * 190); ring.scale.set(r, r * 0.3, r); ring.material.opacity = 0.7 * (1 - r / 340); city.shockBand(c, prev, r + 12, 200, 85); city.blast(V(c.x + Math.cos(t * 9) * r, 15, c.z + Math.sin(t * 9) * r), 24, 70);
      for (let k = 0; k < 18; k++) { const a = R6(); fx.smoke.emit(c.x + Math.cos(a) * r, 6 + Math.random() * 40, c.z + Math.sin(a) * r, Math.cos(a) * 60, 10, Math.sin(a) * 60, 2, 20, 50, [0.15, 0.1, 0.08], [0.05, 0.03, 0.02], 0.7, 0.3, 0); fx.add.emit(c.x + Math.cos(a) * r, 5 + Math.random() * 20, c.z + Math.sin(a) * r, Math.cos(a) * 80, 12, Math.sin(a) * 80, 0.6, 12, 2, [4, 1.5, 0.3], [0.5, 0.1, 0], 0.8, 0.5, 0); }
      bossAt(c, r, 90); prev = r - 10; fx.doShake(1); if (r >= 300) { rm(ring); return true; } });
  };
  T.dome = () => {
    const c = gaim().clone(), dome = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 14, 0, 6.283, 0, 1.5708), bas([4, 1.3, 0.2], 0.35)); dome.position.set(c.x, Math.max(c.y, 0), c.z); scene.add(dome); sfx.charge(1, 0.8); let t = 0, tk = 0;
    E(dt => { t += dt; tk -= dt; const g = t < 0.6 ? t / 0.6 : t > 4.2 ? Math.max(0, 1 - (t - 4.2) / 0.4) : 1, R = 115; dome.scale.setScalar(R * g + 0.01); dome.rotation.y += dt;
      if (t > 0.6 && t < 4.2 && tk <= 0) { tk = 0.045; for (let n = 0; n < 2; n++) { const a = R6(), r = Math.sqrt(Math.random()) * R * 0.95, pt = groundPoint(c.x + Math.cos(a) * r, c.z + Math.sin(a) * r), top = V(pt.x, pt.y + 140 + Math.random() * 60, pt.z); fx.addBolt(top, pt, [4, 1.5, 0.3], 0.12, 0, 0.08, 1.8); explode(pt.clone(), 17, 80, 'fire', false); } bossAt(c, R, 90); }
      if (t >= 4.6) { rm(dome); explode(c.clone(), 80, 150, 'fire', true); city.shockBand(c, 0, 150, 100, 80); fx.addRing(V(c.x, 2, c.z), 0xff6020, 240, 1); fx.flash(0.7, '#ffb060'); fx.doShake(3.5); sfx.boom(5, 1); bossAt(c, 100, 3000); return true; } });
  };
  T.dragon = () => {
    const dir = flat(), side = V(-dir.z, 0, dir.x), N = 26, segs = [], hist = [], mat = bas([4, 1.4, 0.3], 0.85); for (let i = 0; i < N; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 8), mat); m.scale.setScalar(Math.max(2, 7 - i * 0.18)); scene.add(m); segs.push(m); }
    const head = new THREE.Group(); head.add(wp(new THREE.Mesh(new THREE.ConeGeometry(4, 12, 8).rotateX(Math.PI / 2), bas([4.4, 2, 0.5])), {}), wp(new THREE.Mesh(new THREE.ConeGeometry(1.2, 8, 6), bas([4, 1.6, 0.4])), { position: V(3, 4, -2) }), wp(new THREE.Mesh(new THREE.ConeGeometry(1.2, 8, 6), bas([4, 1.6, 0.4])), { position: V(-3, 4, -2) })); scene.add(head);
    const pos = P.pos.clone().addScaledVector(dir, 30).add(V(0, 45, 0)); let t = 0, tk = 0, d = 0; sfx.rumble(3, 1); sfx.whoosh(1);
    E(dt => { t += dt; d += 210 * dt; const lat = Math.sin(t * 2.2) * 90, hgt = 55 + Math.sin(t * 3.1) * 25; pos.copy(P.pos).addScaledVector(dir, 30 + d).addScaledVector(side, lat); pos.y = hgt; hist.unshift(pos.clone()); if (hist.length > 400) hist.pop(); head.position.copy(pos); const nx = hist[Math.min(hist.length - 1, 4)]; head.lookAt(pos.clone().add(pos.clone().sub(nx).add(dir)));
      segs.forEach((m, i) => { const h = hist[Math.min(hist.length - 1, 5 + i * 5)]; m.position.copy(h); if (i % 2 === 0) fx.add.emit(h.x, h.y, h.z, 0, -6, 0, 0.7, 6, 0.5, [4, 1.5, 0.3], [0.5, 0.1, 0], 0.8, 0.3, 0); });
      tk -= dt; if (tk <= 0) { tk = 0.07; const f = pos.clone().addScaledVector(dir, 50); const g = groundPoint(f.x, f.z); fx.addBolt(pos.clone(), g, [4, 1.6, 0.4], 0.12, 0, 0.3, 2.4); explode(g.clone(), 26, 95, 'fire', false); fx.addFire(V(g.x, g.y, g.z), 9); bossAt(g, 26, 300); } fx.doShake(0.4);
      if (t >= 5.2) { rm(head, ...segs); fx.burst(pos, 40, 100, 'fire', 2); return true; } });
  };
  T.fists = () => {
    const dir = flat(), o = V(P.pos.x, 0, P.pos.z); sfx.rumble(2.5, 1);
    for (let i = 0; i < 8; i++) { const pt = groundPoint(o.x + dir.x * (30 + i * 34), o.z + dir.z * (30 + i * 34)), R = 26 + i * 3.5;
      later(i * 0.26, () => { const f = new THREE.Mesh(new THREE.BoxGeometry(1, 0.8, 1), std(0x3a1408, 0xff4a00, 0.9)); f.scale.set(R * 0.9, R * 0.7, R * 0.9); f.position.set(pt.x, pt.y + 140, pt.z); scene.add(f); let h = 0; E(dt => { h += dt; if (h < 0.14) f.position.y = pt.y + 140 - (h / 0.14) * (140 - R * 0.35); else if (h < 0.15) { f.position.y = pt.y + R * 0.35; explode(pt.clone(), R, 100 + i * 7, 'fire', true); fx.addRing(V(pt.x, 2, pt.z), 0xff6020, R * 3, 0.7); fx.doShake(1.5); sfx.boom(3, 1); city.shockBand(pt, 0, R * 1.6, 40, 55); bossAt(pt, R, 700); fx.flash(0.2, '#ff9040'); } if (h > 0.7) { rm(f); return true; } }); }); }
  };
  T.napalm = () => {
    const c = gaim().clone(), cans = []; for (let n = 0; n < 3; n++) { const a = n / 3 * 6.283 + 0.4, r = n === 0 ? 0 : 55, tg = groundPoint(c.x + Math.cos(a) * r, c.z + Math.sin(a) * r), o = hand(n % 2), m = new THREE.Mesh(new THREE.CylinderGeometry(2, 2, 6, 10), std(0x333333, 0xff5a00, 0.8)); m.position.copy(o); scene.add(m); const T0 = 1.1, v = tg.clone().sub(o).multiplyScalar(1 / T0); v.y = (tg.y - o.y) / T0 + 0.5 * 90 * T0; cans.push({ m, v, tg }); } sfx.whoosh(1);
    E(dt => { let live = 0; for (const k of cans) { if (k.done) continue; live++; k.v.y -= 90 * dt; k.m.position.addScaledVector(k.v, dt); k.m.rotation.x += dt * 8; fx.add.emit(k.m.position.x, k.m.position.y, k.m.position.z, 0, 0, 0, 0.4, 3, 0.4, [4, 1.5, 0.3], [0.4, 0.1, 0], 0.8, 0.5, 0);
        if (k.m.position.y <= k.tg.y + 3) { k.done = true; rm(k.m); explode(k.tg.clone(), 36, 110, 'fire', true); const pool = new THREE.Mesh(new THREE.CircleGeometry(48, 32).rotateX(-Math.PI / 2), bas([4, 1.2, 0.2], 0.6)); pool.position.set(k.tg.x, k.tg.y + 0.8, k.tg.z); scene.add(pool); let h = 0, tk2 = 0; E(d2 => { h += d2; tk2 -= d2; pool.material.opacity = 0.5 + Math.sin(h * 9) * 0.15; if (tk2 <= 0 && h < 5) { tk2 = 0.2; const a = R6(), r = Math.sqrt(Math.random()) * 46, p = groundPoint(k.tg.x + Math.cos(a) * r, k.tg.z + Math.sin(a) * r); explode(p.clone(), 16, 75, 'fire', false); fx.addFire(V(p.x, p.y, p.z), 10); bossAt(p, 16, 120); } if (h > 5.5) { rm(pool); return true; } }); } } return live === 0; });
  };
  T.star = () => {
    const o = P.pos.clone(), heads = []; for (let k = 0; k < 8; k++) heads.push({ a: k * 0.7854 + 0.2, d: 0 }); let t = 0; sfx.charge(0.5, 1.2); sfx.boom(3, 1); fx.flash(0.4, '#ff9040'); fx.addRing(V(o.x, 2, o.z), 0xff6020, 120, 0.6);
    E(dt => { t += dt; for (const h of heads) { h.d += 360 * dt; const p = groundPoint(o.x + Math.cos(h.a) * h.d, o.z + Math.sin(h.a) * h.d); fx.addBolt(V(o.x, o.y, o.z), V(p.x, p.y + 6, p.z), [4, 1.5, 0.3], 0.07, 0, 0.12, 3); city.blast(V(p.x, p.y + 8, p.z), 26, 100); fx.explosion(V(p.x, p.y + 3, p.z), 9, 'fire', { noRing: true }); bossAt(p, 24, 110); } fx.doShake(1); if (t >= 1.4) { fx.addRing(V(o.x, 2, o.z), 0xff6020, 520, 0.6); return true; } });
  };
  T.golem = () => {
    const dir = flat(), mat = std(0x3a1006, 0xff4a00, 0.9), g = new THREE.Group(), mk = (w, h, d, x, y, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); g.add(m); return m; };
    mk(9, 13, 6, 0, 14, 0); mk(6, 6, 6, 0, 23, 0); mk(3.6, 17, 3.6, -6.4, 13, 0); const armR = mk(3.6, 17, 3.6, 6.4, 13, 0), legL = mk(4, 12, 4, -2.6, 6, 0), legR = mk(4, 12, 4, 2.6, 6, 0); wp(new THREE.Mesh(new THREE.BoxGeometry(5, 0.8, 0.5), bas([4, 2, 0.5])), { position: V(0, 23.5, 3.1) }); g.add(wp(new THREE.Mesh(new THREE.BoxGeometry(5, 0.8, 0.5), bas([4, 2, 0.5])), { position: V(0, 23.5, 3.1) })); g.scale.setScalar(3.2); g.position.copy(P.pos).addScaledVector(dir, 70).setY(0); g.rotation.y = Math.atan2(dir.x, dir.z); scene.add(g); let t = 0, st = 0, pu = 0.9; sfx.rumble(5, 1); fx.burst(g.position.clone().setY(20), 40, 80, 'fire', 2);
    E(dt => { t += dt; g.position.addScaledVector(dir, 26 * dt); const w = Math.sin(t * 5); legL.rotation.x = w * 0.5; legR.rotation.x = -w * 0.5; st -= dt; pu -= dt; sm(g.position.clone().setY(60), 1, 30, 0.05, [1, .7, .6]); fx.add.emit(g.position.x, 60 + Math.random() * 30, g.position.z, 0, 20, 0, 0.8, 8, 1, [4, 1.5, 0.3], [0.5, 0.1, 0], 0.7, 0.3, 0);
      if (st <= 0) { st = 0.62; const f = g.position.clone().setY(2); explode(f, 32, 105, 'fire', false); fx.doShake(1.2); city.shockBand(f, 0, 70, 30, 40); bossAt(f, 40, 300); }
      if (pu <= 0 && t < 7.4) { pu = 1.5; armR.rotation.x = -2.2; const f = g.position.clone().addScaledVector(dir, 55).setY(14); later(0.2, () => { armR.rotation.x = 0; explode(f, 40, 135, 'fire', true); fx.addRing(V(f.x, 2, f.z), 0xff6020, 110, 0.6); bossAt(f, 45, 900); }); }
      if (t >= 8) { const at = g.position.clone().setY(15); rm(g); explode(at, 70, 150, 'fire', true); fx.addRing(V(at.x, 2, at.z), 0xff6020, 200, 0.9); fx.doShake(3); return true; } });
  };
  T.sun = () => {
    const c = gaim().clone(), sunM = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 20), bas([5, 3, 1], 1, false)), halo = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), bas([4, 1.4, 0.2], 0.3)); sunM.position.set(c.x, Math.max(c.y, 0) + 620, c.z); scene.add(sunM, halo); let t = 0, tk = 0; sfx.charge(5, 0.6); fx.flash(0.3, '#ffe0a0');
    E(dt => { t += dt; tk -= dt; const k = Math.min(1, t / 5), y = 620 - k * 500, r = 22 + k * 48; sunM.position.y = c.y + y; sunM.scale.setScalar(r); halo.position.copy(sunM.position); halo.scale.setScalar(r * 1.7 + Math.sin(t * 9) * 4); fx.flashLight(sunM.position, 0xffa050, 2000, 0.1); fx.doShake(0.3 + k * 1.4);
      if (tk <= 0 && k < 1) { tk = 0.08 - k * 0.04; for (let n = 0; n < 2; n++) { const a = R6(), rr = Math.random() * 180, pt = groundPoint(c.x + Math.cos(a) * rr, c.z + Math.sin(a) * rr); city.blast(V(pt.x, pt.y + 10, pt.z), 18 + k * 12, 60 + k * 40); fx.addFire(V(pt.x, pt.y, pt.z), 9); fx.explosion(V(pt.x, pt.y + 3, pt.z), 6, 'fire', { noRing: true }); } }
      if (k >= 1) { rm(sunM, halo); explode(c.clone(), 140, 175, 'fire', true); city.shockBand(c, 0, 360, 520, 92); city.blast(c, 190, 150); fx.addRing(V(c.x, 2, c.z), 0xffffff, 420, 1.4); fx.addRing(V(c.x, 2, c.z), 0xff8030, 300, 1); fx.flash(1, '#fff'); fx.doShake(5); sfx.boom(8, 1); bossAt(c, 200, 6500); return true; } });
  };

  /* ---------------- VERDALUNE (nature goddess) ---------------- */
  let vk = 0;
  T.g2 = dt => { vk -= dt; if (vk > 0) return; vk = 0.17; const c = gaim().clone(), a = R6(), r = Math.random() * 20, pt = groundPoint(c.x + Math.cos(a) * r, c.z + Math.sin(a) * r), o = hand(1); fx.addBolt(o, V(pt.x, pt.y + 4, pt.z), [1.2, 3.4, 0.7], 0.2, 0, 0.55, 3.2); fx.addBolt(o, V(pt.x, pt.y + 4, pt.z), [2, 3.6, 1.2], 0.14, 0.03, 0.25, 1.6); explode(pt.clone(), 22, 95, 'green', false); fx.addRing(V(pt.x, pt.y + 2, pt.z), 0x70ff60, 55, 0.4); for (let k = 0; k < 10; k++) fx.add.emit(pt.x, pt.y + 3, pt.z, (Math.random() - .5) * 80, 20 + Math.random() * 50, (Math.random() - .5) * 80, 0.8, 4, 0.5, [1.4, 3.6, 0.8], [0.2, 0.6, 0.1], 0.8, 0.5, -50); bossAt(pt, 22, 260); sfx.zap(0.3 * vol(pt)); };
  T.roots = () => {
    const c = gaim().clone(), rts = [], mat = std(0x4a2f18, 0x205a10, 0.5); for (let n = 0; n < 14; n++) { const a = n / 14 * 6.283 + Math.random() * 0.4, r = 8 + Math.random() * 75, pt = groundPoint(c.x + Math.cos(a) * r, c.z + Math.sin(a) * r), m = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 6.5, 1, 9).translate(0, 0.5, 0), mat); m.position.set(pt.x, pt.y, pt.z); m.rotation.set((Math.random() - .5) * 0.7, 0, (Math.random() - .5) * 0.7); scene.add(m); rts.push({ m, pt, d: n * 0.07 }); } let t = 0; sfx.rumble(3, 1); sfx.boom(3, 1);
    E(dt => { t += dt; for (const r of rts) { const u = Math.max(0, Math.min(1, (t - r.d) / 0.5)); r.m.scale.set(1, 150 * u, 1); r.m.rotation.y += dt * 2; if (u > 0 && !r.hit) { r.hit = true; city.blast(V(r.pt.x, r.pt.y + 6, r.pt.z), 30, 125); explode(r.pt.clone(), 24, 105, 'green', false); fx.dust(r.pt.x, r.pt.y + 2, r.pt.z, 8, 20); } if (u > 0 && u < 1) city.blast(V(r.pt.x, r.pt.y + 150 * u, r.pt.z), 20, 70); if (t > 2.6) r.m.scale.y = Math.max(0.01, 150 * (1 - (t - 2.6) / 0.6)); }
      if (t % 0.4 < dt) bossAt(c, 90, 500); fx.doShake(0.8); if (t > 3.2) { for (const r of rts) rm(r.m); return true; } });
  };
  T.worldtree = () => {
    const c = groundPoint(gaim().x, gaim().z), trunk = new THREE.Mesh(new THREE.CylinderGeometry(7, 11, 1, 12).translate(0, 0.5, 0), std(0x4a2f18, 0x205a10, 0.4)), can = []; trunk.position.set(c.x, c.y, c.z); scene.add(trunk); for (let n = 0; n < 7; n++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 10), std(0x2a8a2a, 0x40d020, 0.5)); m.userData = { a: n / 7 * 6.283, r: n === 0 ? 0 : 36 }; scene.add(m); can.push(m); } let t = 0, boom = false; sfx.rumble(5, 1);
    E(dt => { t += dt; const g = Math.min(1, t / 1.8), H = 260 * g; trunk.scale.set(1, H, 1); can.forEach(m => { m.scale.setScalar(Math.max(0.1, 34 * g)); m.position.set(c.x + Math.cos(m.userData.a) * m.userData.r * g, c.y + H + 6 * (m.userData.r ? 0 : 1) - (m.userData.r ? 10 : 0), c.z + Math.sin(m.userData.a) * m.userData.r * g); });
      if (t < 2) { city.blast(V(c.x, 12, c.z), 70 * g + 20, 120); fx.doShake(1.5); } if (!boom && t >= 3.3) { boom = true; const top = V(c.x, c.y + H, c.z); rm(...can); for (let n = 0; n < 26; n++) { const a = n / 26 * 6.283, sp = 90 + Math.random() * 90, m = new THREE.Mesh(new THREE.SphereGeometry(3, 8, 6), bas([1.4, 3.6, 0.8], 1, false)); m.position.copy(top); scene.add(m); const v = V(Math.cos(a) * sp, 20 + Math.random() * 80, Math.sin(a) * sp); E(d2 => { v.y -= 90 * d2; m.position.addScaledVector(v, d2); fx.add.emit(m.position.x, m.position.y, m.position.z, 0, 0, 0, 0.5, 3, 0.4, [1.4, 3.6, 0.8], [0.2, 0.5, 0.1], 0.8, 0.5, 0); if (m.position.y < 3 || city.solidAt(m.position.x, m.position.y, m.position.z) !== null) { explode(m.position.clone(), 26, 100, 'green', false); bossAt(m.position, 26, 500); rm(m); return true; } }); } explode(top, 50, 110, 'green', true); fx.flash(0.5, '#c0ffa0'); }
      if (boom) { trunk.scale.y = Math.max(0.01, trunk.scale.y - dt * 400); if (t > 3.9) { explode(c.clone(), 90, 150, 'green', true); city.shockBand(c, 0, 150, 120, 80); fx.addRing(V(c.x, 2, c.z), 0x70ff60, 240, 1); fx.doShake(3.5); sfx.boom(5, 1); bossAt(c, 100, 3200); rm(trunk); return true; } } });
  };
  T.sink = () => {
    const c = gaim().clone(), R = 120, pit = new THREE.Mesh(new THREE.CircleGeometry(R, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x020a02 })), rim = new THREE.Mesh(new THREE.RingGeometry(R - 4, R, 48).rotateX(-Math.PI / 2), bas([1.2, 3.4, 0.7], 0.8)); pit.position.set(c.x, Math.max(c.y, 0) + 0.6, c.z); rim.position.copy(pit.position).setY(pit.position.y + 0.2); scene.add(pit, rim); let t = 0, tk = 0; sfx.rumble(4, 1);
    E(dt => { t += dt; tk -= dt; pit.scale.setScalar(Math.min(1, t * 3)); rim.scale.copy(pit.scale); rim.rotation.y += dt; city.slam(c, R, 70); if (tk <= 0) { tk = 0.1; city.shockBand(c, 0, R, 35, 30); city.blast(V(c.x + (Math.random() - .5) * R, 6, c.z + (Math.random() - .5) * R), 28, 80); fx.dust(c.x + (Math.random() - .5) * R, 2, c.z + (Math.random() - .5) * R, 6, 24); bossAt(c, R, 120); } fx.doShake(1);
      if (t > 3) { explode(c.clone(), 70, 120, 'green', true); fx.addRing(V(c.x, 2, c.z), 0x70ff60, 200, 0.9); fx.doShake(3); sfx.boom(4, 1); rm(pit, rim); return true; } });
  };
  T.stampede = () => {
    const dir = flat(), side = V(-dir.z, 0, dir.x), ms = [], mat = std(0x6a8a5a, 0x40d020, 0.5); for (let n = 0; n < 3; n++) { const g = new THREE.Group(), mk = (geo, x, y, z) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); g.add(m); return m; }; mk(new THREE.SphereGeometry(1, 12, 10), 0, 3.4, 0).scale.set(2.2, 1.7, 3.2); mk(new THREE.SphereGeometry(1.5, 10, 8), 0, 3.8, 4.2); for (const sx of [-1, 1]) { const tk = mk(new THREE.ConeGeometry(0.4, 4, 6), sx * 1.2, 2.2, 6.2); tk.rotation.x = Math.PI / 2 - 0.4; tk.material = bas([3.4, 3.4, 2.4]); } const legs = []; for (const lx of [-1.4, 1.4]) for (const lz of [-2, 2]) legs.push(mk(new THREE.CylinderGeometry(0.6, 0.7, 3.2, 8), lx, 1.6, lz)); g.userData.legs = legs; g.scale.setScalar(4.4); g.position.copy(P.pos).addScaledVector(dir, 30).addScaledVector(side, (n - 1) * 48).setY(0); g.rotation.y = Math.atan2(dir.x, dir.z); scene.add(g); ms.push({ g, tk: n * 0.08 }); fx.burst(g.position.clone().setY(8), 18, 60, 'green', 1.6); } let t = 0; sfx.rumble(4.5, 1);
    E(dt => { t += dt; for (const m of ms) { m.g.position.addScaledVector(dir, 95 * dt); m.g.userData.legs.forEach((l, i) => l.rotation.x = Math.sin(t * 11 + i * 1.6) * 0.6); m.g.position.y = Math.abs(Math.sin(t * 11)) * 1.4; m.tk -= dt; if (m.tk <= 0) { m.tk = 0.22; const f = m.g.position.clone().setY(3), a = f.clone().addScaledVector(dir, 40); explode(f, 24, 100, 'green', false); city.blast(V(a.x, 12, a.z), 30, 110); fx.doShake(0.8); bossAt(f, 30, 260); } }
      if (t >= 4.2) { for (const m of ms) { fx.burst(m.g.position.clone().setY(8), 24, 70, 'green', 2); rm(m.g); } return true; } });
  };
  T.thorns = () => {
    const dir = flat(), side = V(-dir.z, 0, dir.x), o = V(P.pos.x, 0, P.pos.z), list = []; sfx.rumble(3, 1);
    for (let i = 0; i < 7; i++) for (let k = -3; k <= 3; k++) { const x = o.x + dir.x * (32 + i * 30) + side.x * (k * 30 + (Math.random() - .5) * 12), z = o.z + dir.z * (32 + i * 30) + side.z * (k * 30 + (Math.random() - .5) * 12), pt = groundPoint(x, z), m = new THREE.Mesh(new THREE.ConeGeometry(1, 1, 8).translate(0, 0.5, 0), std(0x4a6a24, 0x60d020, 0.5)); m.position.set(pt.x, pt.y, pt.z); m.rotation.set((Math.random() - .5) * 0.3, 0, (Math.random() - .5) * 0.3); scene.add(m); list.push({ m, pt, d: i * 0.17 + Math.random() * 0.05 }); }
    let t = 0; E(dt => { t += dt; for (const s of list) { const u = Math.max(0, Math.min(1, (t - s.d) / 0.22)); const fall = t > 2.2 ? Math.max(0, 1 - (t - 2.2) / 0.5) : 1; s.m.scale.set(7 * u, 95 * u * fall + 0.01, 7 * u); if (u > 0 && !s.hit) { s.hit = true; city.blast(V(s.pt.x, s.pt.y + 20, s.pt.z), 24, 110); explode(s.pt.clone(), 18, 90, 'green', false); bossAt(s.pt, 16, 260); } } fx.doShake(0.6); if (t > 2.8) { for (const s of list) rm(s.m); return true; } });
  };
  T.earthwave = () => {
    const dir = flat(), side = V(-dir.z, 0, dir.x), pos = V(P.pos.x, 0, P.pos.z).addScaledVector(dir, 25), ridge = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), std(0x5a4a2a, 0x205010, 0.3)); ridge.scale.set(210, 26, 26); ridge.rotation.y = Math.atan2(dir.x, dir.z); scene.add(ridge); let t = 0, tk = 0; sfx.rumble(4, 1); sfx.boom(3, 1);
    E(dt => { t += dt; pos.addScaledVector(dir, 175 * dt); const g = groundPoint(pos.x, pos.z); ridge.position.set(pos.x, g.y + 6 + Math.sin(t * 8) * 4, pos.z); ridge.scale.y = 26 + Math.sin(t * 10) * 6; tk -= dt;
      if (tk <= 0) { tk = 0.05; for (let k = -3; k <= 3; k++) { const p = V(pos.x + side.x * k * 32, 10, pos.z + side.z * k * 32); city.blast(p, 30, 100); if (Math.random() < 0.3) { fx.dust(p.x, 4, p.z, 6, 26); fx.explosion(V(p.x, 5, p.z), 8, 'green', { noRing: true }); } } bossAt(pos, 80, 220); } fx.doShake(1);
      if (t > 2.6) { rm(ridge); return true; } });
  };
  T.lens = () => {
    const c = gaim().clone(), rings = [0, 1, 2].map(i => { const m = new THREE.Mesh(new THREE.TorusGeometry(1, 0.05, 8, 48).rotateX(Math.PI / 2), bas([1.6, 3.6, 1.2])); m.scale.setScalar(70 - i * 14); m.position.set(c.x, 200 + i * 38, c.z); scene.add(m); return m; }); let t = 0, a = 0; sfx.charge(1.2, 1);
    E(dt => { t += dt; rings.forEach((m, i) => { m.rotation.y += dt * (3 - i); m.scale.setScalar((70 - i * 14) * (1 + Math.sin(t * 6 + i) * 0.04)); });
      if (t > 1.1 && t < 4.4) { const u = (t - 1.1) / 3.3; a += dt * 6; const r = u * 150, pt = groundPoint(c.x + Math.cos(a) * r, c.z + Math.sin(a) * r), top = V(c.x, 290, c.z); for (let n = 0; n < 2; n++) fx.addBolt(top, V(pt.x, pt.y + 2, pt.z), [2.6, 4, 1.6], 0.08, 0, 0.02, n ? 5 : 2); city.blast(V(pt.x, pt.y + 8, pt.z), 26, 105); fx.explosion(V(pt.x, pt.y + 3, pt.z), 12, 'green', { noRing: true }); fx.addFire(V(pt.x, pt.y, pt.z), 6); bossAt(pt, 20, 160); fx.doShake(0.8); }
      if (t > 4.8) { rm(...rings); return true; } });
  };
  T.bloom = () => {
    const c = groundPoint(gaim().x, gaim().z), stem = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 2.5, 1, 8).translate(0, 0.5, 0), std(0x2a6a2a, 0x40d020, 0.4)), pet = []; stem.position.set(c.x, c.y, c.z); scene.add(stem); for (let n = 0; n < 8; n++) { const g = new THREE.Group(), m = new THREE.Mesh(new THREE.PlaneGeometry(14, 44).translate(0, 22, 0), bas([3.4, 1.2, 2.4], 0.9)); m.rotation.x = -Math.PI / 2 + 0.3; g.add(m); g.rotation.y = n / 8 * 6.283; scene.add(g); pet.push({ g, a: n / 8 * 6.283, m, d: 0 }); } let t = 0, launched = false; sfx.charge(1.6, 1.1);
    E(dt => { t += dt; const g = Math.min(1, t / 1.2), top = c.y + 70 * g; stem.scale.set(1, 70 * g, 1); for (const p of pet) { if (!launched) { p.g.position.set(c.x, top, c.z); p.m.rotation.x = -Math.PI / 2 + 0.3 + g * 1.0; } else { p.d += 330 * dt; p.g.position.set(c.x + Math.cos(p.a) * p.d, 16 + Math.sin(p.d * 0.1) * 6, c.z + Math.sin(p.a) * p.d); p.g.rotation.y += dt * 14; const q = p.g.position; if (Math.random() < 0.7) { city.blast(V(q.x, 12, q.z), 20, 95); fx.explosion(V(q.x, 6, q.z), 7, 'green', { noRing: true }); } bossAt(q, 14, 40); } }
      if (!launched && t > 1.7) { launched = true; explode(V(c.x, top, c.z), 60, 125, 'green', true); fx.flash(0.5, '#e0ffd0'); fx.addRing(V(c.x, 2, c.z), 0x70ff60, 160, 0.8); sfx.boom(4, 1); fx.doShake(3); }
      if (launched) { stem.scale.y = Math.max(0.01, stem.scale.y - dt * 150); if (t > 3.2) { rm(stem, ...pet.map(p => p.g)); return true; } } });
  };
  T.overgrowth = () => {
    const c = gaim().clone(), vines = [], mat = std(0x2a6a1a, 0x40d020, 0.5); for (let n = 0; n < 14; n++) { const segs = []; for (let k = 0; k < 11; k++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 6), mat); m.scale.setScalar(5.5 - k * 0.3); scene.add(m); segs.push(m); } vines.push({ a: n / 14 * 6.283, segs }); } let t = 0, tk = 0; sfx.rumble(6, 1);
    E(dt => { t += dt; tk -= dt; const g = Math.min(1, t / 2), sq = t > 2 ? Math.min(1, (t - 2) / 1.2) : 0, R = 150 * (1 - sq * 0.85);
      for (const v of vines) v.segs.forEach((m, k) => { const s = k / 10 * g, rr = R * (1 - s * 0.75) , h = 190 * Math.sin(s * 1.5708) * (1 - sq * 0.4), tw = v.a + s * 1.8 + t * 0.4; m.position.set(c.x + Math.cos(tw) * rr, c.y + h, c.z + Math.sin(tw) * rr); });
      if (tk <= 0) { tk = 0.1; for (let n = 0; n < 3; n++) { const a = R6(), pt = V(c.x + Math.cos(a) * R, 10, c.z + Math.sin(a) * R); city.blast(pt, 30, 90 + sq * 50); fx.explosion(V(pt.x, 6, pt.z), 7, 'green', { noRing: true }); } if (sq > 0) { city.shockBand(c, R - 20, R + 10, 120, 55); bossAt(c, 160, 200); } } fx.doShake(0.6 + sq);
      if (t > 3.6) { rm(...vines.flatMap(v => v.segs)); explode(c.clone(), 110, 160, 'green', true); city.shockBand(c, 0, 170, 160, 85); fx.addRing(V(c.x, 2, c.z), 0x70ff60, 300, 1.1); fx.flash(0.8, '#d0ffb0'); fx.doShake(4.5); sfx.boom(6, 1); bossAt(c, 140, 4800); return true; } });
  };

  /* ---------------- SYLTHAR (original trickster-sorcerer, emerald magic) ---------------- */
  const EM = [0.7, 3.6, 1.4];
  let rk = 0;
  T.g3 = dt => { rk -= dt; if (rk > 0) return; rk = 0.13; const c = gaim().clone(); for (let n = 0; n < 5; n++) { const a = R6(), r = 8 + Math.random() * 48, pt = groundPoint(c.x + Math.cos(a) * r, c.z + Math.sin(a) * r), o = hand(n % 2); fx.addBolt(o, V(pt.x, pt.y + 5, pt.z), EM, 0.3, n * 0.02, 0.9, 1.1); if (n < 3) { explode(pt.clone(), 17, 88, 'green', false); bossAt(pt, 18, 150); } } sfx.zap(0.3); };
  T.blink = () => {
    const c = gaim().clone(), hops = []; for (let n = 0; n < 6; n++) { const a = n / 6 * 6.283 + Math.random() * 0.5, r = 70 + Math.random() * 50, p = groundPoint(c.x + Math.cos(a) * r, c.z + Math.sin(a) * r); hops.push(V(p.x, p.y + 12, p.z)); } let n = 0, last = P.pos.clone(); setInv(2.4); sfx.whoosh(1);
    const go = () => { if (n >= hops.length) { const f = c.clone(); P.pos.set(f.x, f.y + 14, f.z); explode(f, 70, 140, 'green', true); fx.addRing(V(f.x, 2, f.z), 0x60ff90, 220, 0.9); fx.flash(0.6, '#c0ffd8'); fx.doShake(3); bossAt(f, 80, 2600); return; } const h = hops[n++]; fx.addBolt(last.clone(), h.clone(), EM, 0.3, 0, 0.2, 2); fx.burst(last, 14, 60, 'green', 1.5); P.pos.copy(h); P.vel.set(0, 0, 0); const g = new THREE.Mesh(new THREE.CapsuleGeometry(1.4, 3, 4, 8), bas(EM, 0.5)); g.position.copy(h).add(V(0, 1, 0)); g.scale.setScalar(2.4); scene.add(g); let t = 0; E(dt => { t += dt; g.material.opacity = 0.5 * Math.max(0, 1 - t * 1.5); if (t > 0.7) { rm(g); return true; } });
      const tg = V(c.x, 4, c.z); fx.addBolt(h.clone(), tg, EM, 0.15, 0, 0.1, 2.2); explode(tg.clone().add(V((Math.random() - .5) * 70, 0, (Math.random() - .5) * 70)), 28, 100, 'green', false); last = h; later(0.22, go); }; go();
  };
  T.daggers = () => {
    const ds = [], mat = bas([1.4, 4, 2.2], 0.95); const c = gaim().clone(); for (let n = 0; n < 44; n++) { const m = new THREE.Mesh(new THREE.ConeGeometry(0.9, 9, 4).rotateX(Math.PI / 2), mat); scene.add(m); ds.push({ m, a: n / 44 * 6.283, h: Math.random() * 18, tg: city.randomTarget(c, 220) || groundPoint(c.x + (Math.random() - .5) * 260, c.z + (Math.random() - .5) * 260), go: false, v: V() }); } let t = 0; sfx.charge(1.2, 1.3);
    E(dt => { t += dt; let live = 0; for (const d of ds) { if (d.dead) continue; live++; if (t < 1.4 + d.a * 0.2) { const a = d.a + t * 2; d.m.position.set(P.pos.x + Math.cos(a) * 20, P.pos.y + 6 + d.h + Math.sin(t * 4 + d.a) * 2, P.pos.z + Math.sin(a) * 20); d.m.lookAt(d.m.position.clone().add(V(Math.cos(a + 1.57), 0, Math.sin(a + 1.57)))); } else { if (!d.go) { d.go = true; d.v.copy(d.tg).sub(d.m.position).normalize().multiplyScalar(340); } d.m.position.addScaledVector(d.v, dt); d.m.lookAt(d.m.position.clone().add(d.v)); fx.add.emit(d.m.position.x, d.m.position.y, d.m.position.z, 0, 0, 0, 0.3, 2.4, 0.2, [1.4, 4, 2], [0.2, 0.6, 0.3], 0.9, 0, 0); if (d.m.position.distanceTo(d.tg) < 14 || d.m.position.y < 2) { d.dead = true; rm(d.m); explode(d.tg.clone(), 22, 92, 'green', false); bossAt(d.tg, 20, 260); } } } return live === 0 || t > 8; });
  };
  T.spear = () => {
    const o = hand(1).clone(), dir = look.clone().normalize(), g = new THREE.Group(); g.add(new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 40, 8).rotateX(Math.PI / 2), bas([1.2, 4, 2])), wp(new THREE.Mesh(new THREE.ConeGeometry(2.6, 10, 8).rotateX(Math.PI / 2), bas([2, 4.4, 2.6])), { position: V(0, 0, 24) })); g.position.copy(o); g.lookAt(o.clone().add(dir)); scene.add(g); let d = 0; sfx.charge(0.6, 1.4); sfx.whoosh(1);
    E(dt => { d += 760 * dt; const p = o.clone().addScaledVector(dir, d); g.position.copy(p); fx.addBolt(p.clone().addScaledVector(dir, -120), p, EM, 0.2, 0, 0.1, 2); for (let k = 0; k < 8; k++) fx.add.emit(p.x, p.y, p.z, (Math.random() - .5) * 40, (Math.random() - .5) * 40, (Math.random() - .5) * 40, 0.5, 4, 0.3, [1.2, 4, 2], [0.2, 0.6, 0.3], 0.8, 0.5, 0);
      city.blast(p, 24, 100); const b = gboss(); if (b && b.alive && b.contains(p, 6)) { b.damage(500, p); } if (p.y < 3) p.y = 3; if (Math.random() < 0.5) fx.explosion(p.clone(), 9, 'green', { noRing: true });
      if (d > 1500 || p.y <= 2 || city.solidAt(p.x, p.y, p.z) !== null && d > 1300) { rm(g); explode(p.clone(), 70, 145, 'green', true); fx.addRing(V(p.x, 2, p.z), 0x60ff90, 240, 1); fx.doShake(3); sfx.boom(5, 1); bossAt(p, 80, 3000); return true; } });
  };
  T.throne = () => {
    const c = P.pos.clone(), th = new THREE.Group(), gold = std(0x6a5010, 0xc8a020, 0.5); th.add(wp(new THREE.Mesh(new THREE.BoxGeometry(9, 3, 9), gold), { position: V(0, 1.5, 0) }), wp(new THREE.Mesh(new THREE.BoxGeometry(9, 16, 2), gold), { position: V(0, 9, -4) })); for (const s of [-1, 1]) th.add(wp(new THREE.Mesh(new THREE.TorusGeometry(7, 0.5, 6, 24, 3), gold), { position: V(s * 3, 21, -4) })); th.scale.setScalar(1.6); const gp = groundPoint(c.x, c.z); th.position.set(c.x, gp.y, c.z); scene.add(th); P.pos.y = gp.y + 12; let t = 0, tk = 0; sfx.charge(1.2, 1); sfx.rumble(5, 0.8);
    E(dt => { t += dt; tk -= dt; th.rotation.y = P.yaw; th.position.set(P.pos.x, groundPoint(P.pos.x, P.pos.z).y, P.pos.z);
      if (tk <= 0) { tk = 0.1; for (let n = 0; n < 8; n++) { const a = R6(), r = 40 + Math.random() * 220, pt = groundPoint(P.pos.x + Math.cos(a) * r, P.pos.z + Math.sin(a) * r); fx.addBolt(hand(n % 2), V(pt.x, pt.y + 4, pt.z), EM, 0.25, 0, 1, 1.4); if (n < 3) { explode(pt.clone(), 20, 95, 'green', false); bossAt(pt, 20, 130); } } }
      fx.doShake(0.6); if (done(t, 3.5)) { rm(th); return true; } });
  };
  T.echo = () => { C.echoOn(5.5); fx.flash(0.5, '#c0ffd8'); fx.addRing(P.pos.clone(), 0x60ff90, 160, 0.8); fx.addRing(P.pos.clone(), 0xc0ffd8, 100, 1.2, true); sfx.charge(1, 1.5); let t = 0; const r = new THREE.Mesh(new THREE.TorusGeometry(10, 0.25, 6, 40), bas(EM, 0.8)); scene.add(r); E(dt => { t += dt; r.position.copy(P.pos).add(V(0, 8, 0)); r.rotation.x += dt * 3; r.rotation.y += dt * 2; r.scale.setScalar(1 + Math.sin(t * 8) * 0.12); if (t > 5.5) { rm(r); return true; } }); };
  T.serpents = () => {
    const dir = flat(), side = V(-dir.z, 0, dir.x), sn = []; for (let n = 0; n < 16; n++) { const segs = [], m = bas([1, 3.6, 1.4], 0.95); for (let k = 0; k < 9; k++) { const q = new THREE.Mesh(new THREE.SphereGeometry(1, 6, 5), m); q.scale.setScalar(Math.max(0.8, 2.2 - k * 0.15)); scene.add(q); segs.push(q); } sn.push({ segs, hist: [], p: P.pos.clone().addScaledVector(dir, 20).setY(0), a: (n - 7.5) * 0.09, ph: Math.random() * 6, d: 0, dead: false }); } sfx.whoosh(1); let t = 0;
    E(dt => { t += dt; let live = 0; for (const s of sn) { if (s.dead) continue; live++; s.d += 150 * dt; const ang = Math.atan2(dir.z, dir.x) + s.a, sw = Math.sin(s.d * 0.06 + s.ph) * 0.9; const mv = V(Math.cos(ang + sw * 0.4), 0, Math.sin(ang + sw * 0.4)); s.p.addScaledVector(mv, 150 * dt); const g = groundPoint(s.p.x, s.p.z); s.p.y = g.y + 1.5; s.hist.unshift(s.p.clone()); if (s.hist.length > 60) s.hist.pop(); s.segs.forEach((q, k) => q.position.copy(s.hist[Math.min(s.hist.length - 1, k * 3)])); if (Math.random() < 0.35) { explode(V(s.p.x, s.p.y + 2, s.p.z), 15, 78, 'green', false); bossAt(s.p, 16, 90); } if (city.solidAt(s.p.x + mv.x * 6, 3, s.p.z + mv.z * 6) !== null || s.d > 520) { s.dead = true; s.segs.forEach(q => rm(q)); explode(s.p.clone(), 36, 115, 'green', true); fx.addRing(V(s.p.x, 2, s.p.z), 0x60ff90, 90, 0.5); bossAt(s.p, 36, 500); } } void side; return live === 0 || t > 6; });
  };
  T.shell = () => {
    const c = gaim().clone(), side = V(-look.z, 0, look.x).normalize(), cups = [], real = (Math.random() * 3) | 0; for (let n = 0; n < 3; n++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 10, 0, 6.283, 0, 1.5708), bas(EM, 0.55)); m.scale.setScalar(26); scene.add(m); cups.push({ m, slot: n }); } let t = 0, rev = false; sfx.charge(1.6, 1.2); fx.addRing(V(c.x, 2, c.z), 0x60ff90, 90, 0.7);
    const slotPos = k => { const p = c.clone().addScaledVector(side, (k - 1) * 70), g = groundPoint(p.x, p.z); return V(p.x, g.y, p.z); };
    E(dt => { t += dt; const sw = t * 3.2; cups.forEach((q, i) => { const a = (i - 1) * 70 + Math.sin(sw + i * 2.1) * 70 * (t < 2.4 ? 1 : 0), p = c.clone().addScaledVector(side, a), g = groundPoint(p.x, p.z); q.m.position.set(p.x, g.y, p.z); q.m.position.z += Math.cos(sw + i * 2.1) * 18 * (t < 2.4 ? 1 : 0); });
      if (!rev && t > 3.2) { rev = true; cups.forEach((q, i) => { const p = q.m.position.clone(); rm(q.m); if (i === real) { explode(p, 85, 150, 'green', true); fx.addRing(V(p.x, 2, p.z), 0x60ff90, 280, 1); fx.flash(0.7, '#c0ffd8'); fx.doShake(3.5); sfx.boom(5, 1); bossAt(p, 90, 3400); city.shockBand(p, 0, 160, 90, 75); } else { fx.burst(p.clone().add(V(0, 8, 0)), 30, 80, 'green', 2); explode(p, 26, 90, 'green', false); } }); return true; } });
  };
  T.timedoor = () => {
    const dir = flat(), o = P.pos.clone().addScaledVector(dir, 24), frame = new THREE.Group(), gold = bas([3.6, 2.8, 1]); frame.add(wp(new THREE.Mesh(new THREE.BoxGeometry(2, 40, 1), gold), { position: V(-11, 20, 0) }), wp(new THREE.Mesh(new THREE.BoxGeometry(2, 40, 1), gold), { position: V(11, 20, 0) }), wp(new THREE.Mesh(new THREE.BoxGeometry(24, 2, 1), gold), { position: V(0, 41, 0) }), wp(new THREE.Mesh(new THREE.PlaneGeometry(22, 40), bas(EM, 0.35)), { position: V(0, 20, 0) })); frame.position.copy(o).setY(Math.max(0, o.y - 6)); frame.lookAt(frame.position.clone().add(dir)); frame.scale.setScalar(1.6); scene.add(frame); const rings = []; let t = 0, tk = 0, n = 0; sfx.charge(0.8, 1.2);
    E(dt => { t += dt; tk -= dt; if (t > 0.5 && n < 16 && tk <= 0) { tk = 0.12; n++; const r = new THREE.Mesh(new THREE.TorusGeometry(1, 0.04, 8, 36), bas(EM, 0.9)); r.scale.setScalar(26); r.position.copy(frame.position).add(V(0, 32, 0)); r.lookAt(r.position.clone().add(dir)); scene.add(r); rings.push({ r, d: 0 }); sfx.zap(0.4); }
      for (let i = rings.length - 1; i >= 0; i--) { const g = rings[i]; g.d += 430 * dt; g.r.position.addScaledVector(dir, 430 * dt); g.r.scale.setScalar(26 + g.d * 0.05); g.r.position.y += (24 - g.r.position.y) * 0.02; const p = g.r.position.clone(); city.blast(V(p.x, Math.max(10, p.y - 12), p.z), 36, 105); if (Math.random() < 0.6) fx.explosion(V(p.x, 8, p.z), 11, 'green', { noRing: true }); bossAt(p, 38, 140); if (g.d > 900) { rm(g.r); rings.splice(i, 1); } } fx.doShake(0.8);
      if (t > 2.8 && rings.length === 0) { rm(frame); return true; } });
  };
  T.apocalypse = () => {
    const c = gaim().clone(), ph = []; sfx.charge(4, 0.8); sfx.rumble(5, 1); fx.flash(0.3, '#80ffb0'); const ring = new THREE.Mesh(new THREE.RingGeometry(300, 306, 64).rotateX(-Math.PI / 2), bas(EM, 0.7)); ring.position.set(c.x, Math.max(c.y, 0) + 1.5, c.z); scene.add(ring);
    for (let n = 0; n < 50; n++) { const a = R6(), r = Math.random() * 280, p = groundPoint(c.x + Math.cos(a) * r, c.z + Math.sin(a) * r), m = new THREE.Mesh(new THREE.SphereGeometry(10 + Math.random() * 14, 10, 8), bas([0.8, 3, 1.4], 0.35)); m.position.set(p.x + 200, 700 + Math.random() * 500, p.z); scene.add(m); ph.push({ m, p, at: Math.random() * 3.2 }); } let t = 0, done2 = false;
    E(dt => { t += dt; ring.rotation.y += dt; for (const q of ph) { if (t > q.at) { q.m.position.lerp(q.p, Math.min(1, dt * 1.4)); } q.m.material.opacity = 0.35 + Math.sin(t * 20 + q.at) * 0.15; fx.add.emit(q.m.position.x, q.m.position.y, q.m.position.z, 0, 0, 0, 0.4, 7, 0.5, [0.8, 3, 1.4], [0.1, 0.5, 0.2], 0.6, 0.5, 0); } fx.doShake(0.4 + t * 0.2);
      if (!done2 && t > 4.2) { done2 = true; rm(ring); ph.forEach(q => rm(q.m)); fx.flash(1, '#e0ffe8'); for (let n = 0; n < 44; n++) { const a = R6(), r = Math.sqrt(Math.random()) * 300, p = groundPoint(c.x + Math.cos(a) * r, c.z + Math.sin(a) * r); later(Math.random() * 0.9, () => { explode(p.clone(), 36, 120, 'green', true); bossAt(p, 36, 400); }); } explode(c.clone(), 110, 165, 'green', true); city.shockBand(c, 0, 330, 300, 90); fx.addRing(V(c.x, 2, c.z), 0x60ff90, 420, 1.4); fx.doShake(5); sfx.boom(8, 1); bossAt(c, 220, 6000); return true; } });
  };

  /* ===================== five more heroes ===================== */
  const bx = (p, R, F, pal, big, d) => { explode(p, R, F, pal, big); bossAt(p, R, d || R * 9); };
  const gp = (x, z) => groundPoint(x, z);
  const proj = (mesh, from, to, spd, onHit, o = {}) => { mesh.position.copy(from); scene.add(mesh); const d = to.clone().sub(from), L = d.length(); d.normalize(); let s = 0; E(dt => { s += spd * dt; mesh.position.copy(from).addScaledVector(d, Math.min(s, L)); if (o.trail) o.trail(mesh.position); if (o.spin) mesh.rotation.x += dt * o.spin; if (s >= L) { rm(mesh); onHit(to); return true; } }); };
  const IC = [2.4, 3.6, 4.6], NE = [3.6, 0.8, 3.4], AQ = [0.6, 2.8, 4.4], MG = [3.4, 1.8, 1], RS = [3.8, 3.6, 0.7];
  const iceM = () => new THREE.MeshStandardMaterial({ color: 0xb8e8ff, emissive: 0x4090ff, emissiveIntensity: 0.5, metalness: 0.2, roughness: 0.1, transparent: true, opacity: 0.85, flatShading: true });
  const trailAdd = (c, s = 3) => p => fx.add.emit(p.x, p.y, p.z, 0, 0, 0, 0.4, s, 0.3, c, [c[0] * .2, c[1] * .2, c[2] * .2], 0.8, 0, 0);

  /* ---------- GLACYRA (ice) ---------- */
  const ic = { m: [], last: -1, on: false, fire: 0, t: 0 };
  T.g4 = dt => { ic.last = performance.now(); ic.fire -= dt;
    if (!ic.on) { ic.on = true; E(d2 => { ic.t += d2; if (performance.now() - ic.last > 450) { ic.m.forEach(m => rm(m)); ic.m = []; ic.on = false; return true; } if (ic.m.length < 8 && Math.random() < d2 * 14) { const m = new THREE.Mesh(new THREE.ConeGeometry(1.4, 8, 5).rotateX(Math.PI / 2), iceM()); scene.add(m); ic.m.push(m); } ic.m.forEach((m, i) => { const a = ic.t * 3 + i / Math.max(1, ic.m.length) * 6.283; m.position.set(P.pos.x + Math.cos(a) * 26, P.pos.y + 6 + Math.sin(ic.t * 2 + i) * 4, P.pos.z + Math.sin(a) * 26); m.lookAt(m.position.clone().add(V(-Math.sin(a), 0, Math.cos(a)))); }); }); }
    if (ic.fire <= 0 && ic.m.length) { ic.fire = 0.13; const m = ic.m.shift(), c = gaim(), tg = gp(c.x + (Math.random() - .5) * 36, c.z + (Math.random() - .5) * 36), mm = new THREE.Mesh(new THREE.ConeGeometry(2.2, 14, 5).rotateX(Math.PI / 2), iceM()); rm(m); mm.lookAt(tg.clone().sub(m.position)); proj(mm, m.position.clone(), tg, 520, p => bx(p, 22, 98, 'ice', false, 170), { trail: trailAdd(IC) }); mm.lookAt(tg); } };
  T.glacier = () => {
    const c = gaim().clone(), dir = flat(), g = new THREE.Mesh(new THREE.BoxGeometry(60, 50, 90), iceM()); g.rotation.y = Math.atan2(dir.x, dir.z); g.position.set(c.x - dir.x * 200, 520, c.z - dir.z * 200); scene.add(g); let t = 0, st = 0, land = false, v = 0; sfx.rumble(4, 1);
    E(dt => { t += dt; if (!land) { v += 800 * dt; g.position.y -= v * dt; g.position.x += dir.x * 140 * dt; g.position.z += dir.z * 140 * dt; if (g.position.y <= 26) { land = true; g.position.y = 26; t = 0; bx(g.position.clone().setY(8), 70, 140, 'ice', true, 2800); fx.addRing(V(g.position.x, 2, g.position.z), 0xaee4ff, 220, 0.8); fx.doShake(3); sfx.boom(5, 1); } } else { const sp = 300 * Math.max(0, 1 - t / 2.8); g.position.addScaledVector(dir, sp * dt); g.position.y = 26 + Math.sin(t * 30) * 0.4; st -= dt; if (st <= 0) { st = 0.045; const p = g.position.clone().setY(14); city.blast(p, 44, 120); fx.explosion(V(p.x, 4, p.z), 12, 'ice', { noRing: true }); bossAt(p, 50, 150); } fx.dust(g.position.x, 4, g.position.z, 6, 24); fx.doShake(0.8); if (t > 2.8) { rm(g); return true; } } });
  };
  T.flash = () => {
    const c = gaim().clone(), R = 75, sph = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), bas([1.4, 2.8, 4], 0.4)); sph.position.copy(c); scene.add(sph); let t = 0; sfx.charge(1.8, 1.6);
    E(dt => { t += dt; sph.scale.setScalar(R * Math.min(1, t / 0.5)); sph.material.opacity = 0.35 + Math.sin(t * 24) * 0.1; for (let k = 0; k < 5; k++) { const a = R6(), b = R6(), r = Math.random() * R; fx.addBolt(V(c.x + Math.cos(a) * r, c.y + Math.random() * 40, c.z + Math.sin(a) * r), V(c.x + Math.cos(b) * r, c.y + Math.random() * 40, c.z + Math.sin(b) * r), [2.6, 3.6, 4.6], 0.12, 0, 0.1, 0.8); } fx.doShake(0.4 + t * 0.4);
      if (t >= 1.9) { rm(sph); city.snap(c, R, 0.9); bx(c.clone(), R, 150, 'ice', true, 3000); fx.addRing(V(c.x, 2, c.z), 0xaee4ff, 250, 0.9); fx.flash(0.7, '#e0f4ff'); fx.doShake(3.5); sfx.boom(5, 1); for (let k = 0; k < 40; k++) fx.add.emit(c.x, c.y + 10, c.z, (Math.random() - .5) * 240, Math.random() * 160, (Math.random() - .5) * 240, 1.4, 4, 0.5, [2.6, 3.8, 4.6], [0.5, 0.8, 1], 0.9, 0.4, -90); return true; } });
  };
  T.skate = () => {
    let t = 0, tk = 0; setInv(4.4); sfx.whoosh(1); sfx.charge(0.5, 1.8); const d0 = flat(); let dir = d0.clone();
    E(dt => { t += dt; tk -= dt; const lk = flat(); dir.lerp(lk, Math.min(1, dt * 2.5)).normalize(); P.pos.addScaledVector(dir, 250 * dt); P.pos.y += (16 - P.pos.y) * Math.min(1, dt * 5); P.vel.copy(dir).multiplyScalar(60);
      if (tk <= 0) { tk = 0.05; const g = gp(P.pos.x, P.pos.z), sp = new THREE.Mesh(new THREE.ConeGeometry(5, 1, 5).translate(0, 0.5, 0), iceM()); sp.position.set(g.x, g.y, g.z); sp.scale.set(1, 1, 1); scene.add(sp); city.blast(V(g.x, g.y + 8, g.z), 28, 105); bossAt(g, 28, 120); let h = 0; E(d2 => { h += d2; sp.scale.y = 50 * Math.min(1, h * 8) * Math.max(0.01, 1 - Math.max(0, h - 0.9) * 3); if (h > 1.2) { rm(sp); return true; } }); }
      for (let k = 0; k < 6; k++) fx.add.emit(P.pos.x, P.pos.y - 8, P.pos.z, (Math.random() - .5) * 50, Math.random() * 30, (Math.random() - .5) * 50, 0.7, 3, 0.3, [2.6, 3.8, 4.6], [0.4, 0.7, 1], 0.8, 0.4, 0); fx.doShake(0.4); if (t >= 4) return true; });
  };
  T.hail = () => {
    const c = gaim().clone(), st = []; let t = 0, tk = 0; sfx.rumble(4, 0.8); const ring = new THREE.Mesh(new THREE.RingGeometry(178, 184, 64).rotateX(-Math.PI / 2), bas(IC, 0.7)); ring.position.set(c.x, Math.max(0, c.y) + 1.5, c.z); scene.add(ring);
    E(dt => { t += dt; tk -= dt; ring.rotation.y += dt; if (t < 3.8 && tk <= 0) { tk = 0.05; for (let n = 0; n < 2; n++) { const a = R6(), r = Math.sqrt(Math.random()) * 180, p = gp(c.x + Math.cos(a) * r, c.z + Math.sin(a) * r), m = new THREE.Mesh(new THREE.IcosahedronGeometry(2.5 + Math.random() * 3, 0), iceM()); m.position.set(p.x + 40, 420, p.z); scene.add(m); st.push({ m, p, v: V(-40, -380, 0) }); } }
      for (let i = st.length - 1; i >= 0; i--) { const s = st[i]; s.m.position.addScaledVector(s.v, dt); s.m.rotation.x += dt * 6; if (s.m.position.y <= s.p.y + 3 || city.solidAt(s.m.position.x, s.m.position.y, s.m.position.z) !== null) { rm(s.m); bx(s.m.position.clone(), 17, 88, 'ice', false, 140); st.splice(i, 1); } }
      if (t > 4.4 && st.length === 0) { rm(ring); return true; } });
  };
  T.forest = () => {
    const c = gaim().clone(), cr = []; for (let n = 0; n < 36; n++) { const a = R6(), r = Math.sqrt(Math.random()) * 160, p = gp(c.x + Math.cos(a) * r, c.z + Math.sin(a) * r), m = new THREE.Mesh(new THREE.OctahedronGeometry(1, 0), iceM()); m.position.set(p.x, p.y, p.z); m.scale.set(0.01, 0.01, 0.01); m.rotation.y = R6(); scene.add(m); cr.push({ m, p, h: 40 + Math.random() * 60, at: n * 0.06, ex: 2.4 + n * 0.07 }); } let t = 0; sfx.rumble(3, 1);
    E(dt => { t += dt; let live = 0; for (const q of cr) { if (q.dead) continue; live++; const g = Math.min(1, Math.max(0, (t - q.at) / 0.5)), pulse = t > q.ex - 0.5 ? 1 + Math.sin(t * 40) * 0.15 : 1; q.m.scale.set(9 * g * pulse, q.h * g * pulse, 9 * g * pulse); q.m.position.y = q.p.y + q.h * g * 0.9; if (t >= q.ex) { q.dead = true; rm(q.m); bx(V(q.p.x, q.p.y + 20, q.p.z), 26, 105, 'ice', false, 240); fx.addRing(V(q.p.x, q.p.y + 3, q.p.z), 0xaee4ff, 70, 0.5); } } return live === 0; });
  };
  T.bowling = () => {
    const dir = flat(), side = V(-dir.z, 0, dir.x), bl = []; for (let n = 0; n < 5; n++) { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(14, 1), iceM()); const o = P.pos.clone().addScaledVector(dir, 40).addScaledVector(side, (n - 2) * 34); o.y = 14; m.position.copy(o); scene.add(m); const ang = (n - 2) * 0.1, d = dir.clone().applyAxisAngle(V(0, 1, 0), ang); bl.push({ m, d }); } let t = 0; sfx.rumble(3, 1);
    E(dt => { t += dt; for (const b of bl) { b.m.position.addScaledVector(b.d, 270 * dt); const g = gp(b.m.position.x, b.m.position.z); b.m.position.y = g.y + 14 + Math.abs(Math.sin(t * 7 + b.d.x * 4)) * 8; b.m.rotation.x += dt * 12; if (Math.random() < 0.5) { city.blast(b.m.position, 26, 105); fx.explosion(V(b.m.position.x, 6, b.m.position.z), 9, 'ice', { noRing: true }); } fx.dust(b.m.position.x, 3, b.m.position.z, 4, 18); bossAt(b.m.position, 20, 100); }
      fx.doShake(0.6); if (t >= 3.4) { for (const b of bl) { rm(b.m); bx(b.m.position.clone(), 40, 120, 'ice', true, 700); } return true; } });
  };
  T.prism = () => {
    const c = gaim().clone(), pr = new THREE.Mesh(new THREE.OctahedronGeometry(14, 0), iceM()), top = V(c.x, c.y + 280, c.z); pr.position.copy(top); pr.scale.set(1, 1.7, 1); scene.add(pr); let t = 0, tk = 0; sfx.charge(1.4, 1.4); const cols = [[4, .3, .3], [4, 1.6, .2], [3.6, 3.4, .3], [.4, 3.6, .5], [.4, 2.4, 4.4], [.8, .6, 4.4], [2.8, .5, 4]];
    E(dt => { t += dt; tk -= dt; pr.rotation.y += dt * 2; fx.flashLight(top, 0xffffff, 800, 0.1); if (t < 0.9) { fx.addBolt(V(top.x, top.y + 400, top.z), top, [4, 4, 4], 0.1, 0, 0.02, 4); } else { const u = (t - 0.9) / 3.6; cols.forEach((col, i) => { const a = u * 7 + i / 7 * 6.283, r = 40 + u * 140, p = gp(c.x + Math.cos(a) * r, c.z + Math.sin(a) * r); fx.addBolt(top, V(p.x, p.y + 2, p.z), col, 0.07, 0, 0.02, 2.6); if (tk <= 0) { city.blast(V(p.x, p.y + 8, p.z), 24, 100); fx.explosion(V(p.x, p.y + 3, p.z), 10, 'ice', { noRing: true }); bossAt(p, 22, 120); } }); if (tk <= 0) tk = 0.07; fx.doShake(0.7); if (t > 4.5) { rm(pr); bx(c.clone(), 70, 135, 'ice', true, 2500); return true; } } });
  };
  T.iceage = () => {
    const c = gaim().clone(), R = 400; let t = 0, tk = 0; sfx.rumble(6, 1); sfx.charge(2, 0.7); fx.flash(0.3, '#d8f0ff'); fx.addRing(V(c.x, 2, c.z), 0xaee4ff, R, 2); const disc = new THREE.Mesh(new THREE.CircleGeometry(R, 48).rotateX(-Math.PI / 2), bas([1.6, 2.6, 3.4], 0.2)); disc.position.set(c.x, Math.max(0, c.y) + 0.8, c.z); scene.add(disc);
    E(dt => { t += dt; tk -= dt; disc.scale.setScalar(Math.min(1, t / 1.5)); for (let k = 0; k < 40; k++) { const a = R6(), r = Math.sqrt(Math.random()) * R; fx.smoke.emit(c.x + Math.cos(a) * r, 120 + Math.random() * 120, c.z + Math.sin(a) * r, (Math.random() - .5) * 20, -70, (Math.random() - .5) * 20, 2.4, 3, 3, [0.9, 0.95, 1], [0.8, 0.9, 1], 0.8, 0.2, 0); }
      if (tk <= 0) { tk = 0.14; city.snap(c, R, 0.05); const a = R6(), r = Math.sqrt(Math.random()) * R, p = gp(c.x + Math.cos(a) * r, c.z + Math.sin(a) * r); bx(p, 26, 100, 'ice', false, 150); } fx.doShake(0.5); if (done(t, 6)) { rm(disc); city.shockBand(c, 0, R, 150, 75); bx(c.clone(), 90, 150, 'ice', true, 3500); fx.addRing(V(c.x, 2, c.z), 0xffffff, R, 1); fx.doShake(4); sfx.boom(6, 1); return true; } });
  };
  T.shard = () => {
    const c = gaim().clone(), dir = flat(), g = new THREE.Mesh(new THREE.ConeGeometry(22, 130, 6).rotateX(Math.PI / 2), iceM()), from = V(c.x - dir.x * 700, c.y + 760, c.z - dir.z * 700); g.position.copy(from); g.lookAt(c); scene.add(g); let t = 0; sfx.charge(1.6, 1.2); sfx.whoosh(1);
    E(dt => { t += dt; const u = Math.min(1, t / 1.7), p = from.clone().lerp(c, u * u); g.position.copy(p); for (let k = 0; k < 14; k++) fx.add.emit(p.x + (Math.random() - .5) * 26, p.y + (Math.random() - .5) * 26, p.z + (Math.random() - .5) * 26, 0, 0, 0, 0.8, 10, 0.5, [2.6, 3.8, 4.6], [0.4, 0.7, 1], 0.8, 0.3, 0); fx.addBolt(p.clone().addScaledVector(dir, -180).add(V(0, 160, 0)), p, IC, 0.1, 0, 0.1, 5); fx.doShake(0.5 + u);
      if (u >= 1) { rm(g); bx(c.clone(), 125, 175, 'ice', true, 6000); city.shockBand(c, 0, 310, 300, 92); fx.addRing(V(c.x, 2, c.z), 0xaee4ff, 420, 1.3); fx.addRing(V(c.x, 2, c.z), 0xffffff, 240, 1); fx.flash(1, '#fff'); fx.doShake(5); sfx.boom(8, 1); return true; } });
  };

  /* ---------- NEONYX (glitch) ---------- */
  let nk = 0;
  T.g5 = dt => { nk -= dt; if (nk > 0) return; nk = 0.12; const c = gaim(); for (let n = 0; n < 3; n++) { const gx = Math.round((c.x + (Math.random() - .5) * 90) / 36) * 36, gz = Math.round((c.z + (Math.random() - .5) * 90) / 36) * 36, p = gp(gx, gz), col = Math.random() < 0.5 ? NE : [0.5, 3.4, 4]; const m = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), bas(col, 0.85)); m.scale.set(34, 34, 34); m.position.set(p.x, p.y + 17, p.z); scene.add(m); later(n * 0.03, () => { bx(V(p.x, p.y + 10, p.z), 24, 100, 'neon', false, 180); }); let h = 0; E(d2 => { h += d2; m.visible = Math.sin(h * 90) > -0.3; m.scale.setScalar(34 * Math.max(0.01, 1 - h * 3)); if (h > 0.34) { rm(m); return true; } }); } sfx.zap(0.3); };
  T.wipe = () => {
    const fwd = flat(), side = V(-fwd.z, 0, fwd.x), base = P.pos.clone().addScaledVector(fwd, 60), bar = new THREE.Mesh(new THREE.BoxGeometry(8, 320, 520), bas([3.6, 0.8, 3.4], 0.55)); bar.rotation.y = Math.atan2(fwd.x, fwd.z) + Math.PI / 2 * 0; scene.add(bar); let t = 0, tk = 0; sfx.charge(0.6, 1.6); const dirS = Math.random() < 0.5 ? 1 : -1;
    E(dt => { t += dt; tk -= dt; const off = (t / 1.6 - 0.5) * 700 * dirS, c = base.clone().addScaledVector(side, off).addScaledVector(fwd, 220); bar.position.set(c.x, 140, c.z); bar.rotation.y = Math.atan2(fwd.x, fwd.z); bar.material.opacity = 0.45 + Math.sin(t * 60) * 0.15; if (tk <= 0) { tk = 0.03; for (let k = -6; k <= 6; k++) { const p = base.clone().addScaledVector(side, off).addScaledVector(fwd, 220 + k * 40); city.blast(V(p.x, 14, p.z), 30, 100); if (Math.random() < 0.15) fx.explosion(V(p.x, 8, p.z), 8, 'neon', { noRing: true }); } bossAt(c, 140, 160); } fx.doShake(0.8); if (t > 1.6) { rm(bar); return true; } });
  };
  T.fork = () => {
    const c = gaim().clone(); sfx.charge(0.8, 1.6); const go = (p, depth, size) => { bx(p.clone(), size, 95 + size, 'neon', depth === 0, size * 12); fx.addRing(V(p.x, p.y + 2, p.z), 0xff70f0, size * 3, 0.4); if (depth >= 5) return; for (let k = 0; k < 2; k++) { const a = R6(), d = size * 2.3, q = gp(p.x + Math.cos(a) * d, p.z + Math.sin(a) * d); fx.addBolt(V(p.x, p.y + 6, p.z), V(q.x, q.y + 6, q.z), k ? [0.5, 3.4, 4] : NE, 0.3, 0, 0.1, 1.4); later(0.2, () => go(q, depth + 1, size * 0.88)); } };
    go(c, 0, 38);
  };
  T.grid = () => {
    const c = gaim().clone(), lines = [], S = 52; for (let i = -3; i <= 3; i++) for (const ax of [0, 1]) { const m = new THREE.Mesh(new THREE.BoxGeometry(ax ? 3 : 340, 1, ax ? 340 : 3), bas([0.5, 3.4, 4], 0.1)); m.position.set(c.x + (ax ? i * S : 0), Math.max(0, c.y) + 1.5, c.z + (ax ? 0 : i * S)); scene.add(m); lines.push(m); } let t = 0; sfx.charge(1.5, 1.8);
    E(dt => { t += dt; lines.forEach((m, i) => { m.material.opacity = Math.min(0.9, t / 1.4) * (0.7 + Math.sin(t * 30 + i) * 0.3); }); fx.doShake(0.3 + t * 0.3);
      if (t >= 1.5) { lines.forEach(m => rm(m)); for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) { const p = gp(c.x + i * S, c.z + j * S); bx(p, 26, 105, 'neon', false, 220); fx.addBolt(V(p.x, p.y + 300, p.z), p, [0.5, 3.4, 4], 0.2, 0, 0.05, 2); } fx.flash(0.5, '#ff80f0'); fx.doShake(3); sfx.boom(5, 1); return true; } });
  };
  T.cubedel = () => {
    const c = gaim().clone(), box = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1)), new THREE.LineBasicMaterial({ color: new THREE.Color(3.6, 0.8, 3.4) })), fill = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), bas(NE, 0.15)); box.position.copy(c); fill.position.copy(c); scene.add(box, fill); let t = 0; sfx.charge(1.3, 1.5);
    E(dt => { t += dt; const s = 300 - 190 * Math.min(1, t / 1.1); box.scale.setScalar(s); fill.scale.setScalar(s); fill.material.opacity = 0.1 + (t * 0.4) % 0.3; box.rotation.y += dt * 0.5; fill.rotation.y = box.rotation.y;
      if (t >= 1.3) { rm(box, fill); city.snap(c, 115, 1); bx(c.clone(), 115, 170, 'neon', true, 5000); fx.addRing(V(c.x, 2, c.z), 0xff70f0, 300, 1); fx.flash(0.9, '#ffc0ff'); fx.doShake(4.5); sfx.boom(6, 1); return true; } });
  };
  T.rubber = () => {
    const s0 = P.pos.clone(), d = look.clone().normalize(), L = 330; let t = 0, ph = 0, tk = 0; setInv(1.6); sfx.whoosh(1); const ghost = new THREE.Mesh(new THREE.CapsuleGeometry(1.4, 3, 4, 8), bas(NE, 0.5)); ghost.scale.setScalar(2.4); ghost.position.copy(s0); scene.add(ghost);
    E(dt => { t += dt; tk -= dt; let u; if (ph === 0) { u = Math.min(1, t / 0.28); P.pos.copy(s0).addScaledVector(d, L * u); if (u >= 1) { ph = 1; t = 0; fx.flash(0.4, '#ff80f0'); bx(P.pos.clone(), 50, 130, 'neon', true, 1500); } } else if (ph === 1) { if (t > 0.4) { ph = 2; t = 0; } } else { u = Math.min(1, t / 0.28); P.pos.copy(s0).addScaledVector(d, L * (1 - u)); if (u >= 1) { rm(ghost); bx(s0.clone(), 50, 130, 'neon', true, 1500); return true; } } P.vel.set(0, 0, 0);
      if (ph !== 1 && tk <= 0) { tk = 0.02; city.blast(P.pos, 30, 105); fx.explosion(P.pos.clone(), 9, 'neon', { noRing: true }); fx.addBolt(s0, P.pos.clone(), NE, 0.1, 0, 0.1, 1.6); bossAt(P.pos, 26, 90); } });
  };
  T.blockdrop = () => {
    const c = gaim().clone(), shapes = [[[0, 0], [1, 0], [2, 0], [1, 1]], [[0, 0], [0, 1], [0, 2], [1, 2]], [[0, 0], [1, 0], [1, 1], [2, 1]], [[0, 0], [1, 0], [2, 0], [3, 0]], [[0, 0], [1, 0], [0, 1], [1, 1]], [[1, 0], [1, 1], [1, 2], [0, 2]]], cols = [[3.6, .6, 3.4], [.4, 3.4, 4], [3.6, 3, .3], [.5, 3.6, .8], [4, 1, .3], [.8, .6, 4.4]], ps = []; let t = 0; sfx.rumble(3, 1);
    shapes.forEach((sh, i) => { const a = i / 6 * 6.283, r = 60 + Math.random() * 90, p = gp(c.x + Math.cos(a) * r, c.z + Math.sin(a) * r), g = new THREE.Group(); sh.forEach(([x, z]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(22, 22, 22), bas(cols[i], 0.9)); m.position.set(x * 24, 0, z * 24); g.add(m); }); g.rotation.y = Math.floor(Math.random() * 4) * 1.5708; g.position.set(p.x, 560 + i * 60, p.z); scene.add(g); ps.push({ g, p, sh, at: i * 0.22, v: 0 }); });
    E(dt => { t += dt; let live = 0; for (const q of ps) { if (q.dead) continue; live++; if (t < q.at) continue; q.v += 500 * dt; q.g.position.y -= q.v * dt; if (q.g.position.y <= q.p.y + 14) { q.dead = true; rm(q.g); q.g.children.forEach(m => { const w = m.getWorldPosition(V()); w.y = q.p.y + 8; bx(w, 26, 110, 'neon', false, 280); }); fx.doShake(1.5); } } return live === 0; });
  };
  T.overflow = () => {
    const c = gaim().clone(), cube = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), bas([3.6, 0.8, 3.4], 0.35)); cube.position.set(c.x, Math.max(0, c.y) + 6, c.z); scene.add(cube); let t = 0, tk = 0; sfx.charge(1.4, 1.8);
    E(dt => { t += dt; tk -= dt; const s = Math.min(210, 12 * Math.pow(2, t / 0.26)); cube.scale.set(s * (1 + (Math.random() - .5) * 0.06), s, s * (1 + (Math.random() - .5) * 0.06)); cube.position.y = Math.max(0, c.y) + s / 2; cube.rotation.y += dt * 2; if (tk <= 0) { tk = 0.05; city.blast(V(c.x, s / 2, c.z), s * 0.75, 105); for (let k = 0; k < 3; k++) fx.explosion(V(c.x + (Math.random() - .5) * s, Math.random() * s, c.z + (Math.random() - .5) * s), 8, 'neon', { noRing: true }); bossAt(c, s, 150); } fx.doShake(0.5 + s / 150);
      if (t > 1.9) { rm(cube); bx(c.clone(), 140, 170, 'neon', true, 5000); fx.addRing(V(c.x, 2, c.z), 0xff70f0, 300, 1); fx.flash(0.8, '#ffc0ff'); fx.doShake(4.5); sfx.boom(6, 1); return true; } });
  };
  T.aimbot = () => {
    const c = P.pos.clone(), pts = []; for (let n = 0; n < 14; n++) pts.push((n === 0 && aimBoss() && gboss() && gboss().alive) ? bossPoint() : (city.randomTarget(c, 280) || gp(c.x + (Math.random() - .5) * 400, c.z + (Math.random() - .5) * 400))); const ms = pts.map((p, i) => { const g = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1)), new THREE.LineBasicMaterial({ color: new THREE.Color(3.6, 0.6, 3) })); g.position.set(p.x, p.y + 4, p.z); g.scale.setScalar(0.01); scene.add(g); return g; }); let t = 0; sfx.charge(1.3, 1.8);
    E(dt => { t += dt; ms.forEach((m, i) => { const u = Math.min(1, Math.max(0, (t - i * 0.06) / 0.2)); m.scale.setScalar(40 * u * (1 + Math.sin(t * 20) * 0.1)); m.rotation.y += dt * 4; });
      if (t >= 1.4) { ms.forEach(m => rm(m)); pts.forEach((p, i) => { later(i * 0.02, () => { fx.addBolt(hand(i % 2), V(p.x, p.y + 4, p.z), NE, 0.12, 0, 0.03, 2.2); bx(p.clone(), 24, 108, 'neon', false, 900); }); }); fx.doShake(2); sfx.boom(3, 1); return true; } });
  };
  T.crash = () => {
    const c = gaim().clone(), fwd = flat(), side = V(-fwd.z, 0, fwd.x); sfx.charge(1.6, 0.6); fx.flash(0.8, '#2040ff'); sfx.rumble(5, 1);
    for (let k = -9; k <= 9; k++) later(0.5 + (k + 9) * 0.07, () => { const off = k * 36, dirS = k % 2 ? 1 : -1, g = new THREE.Mesh(new THREE.BoxGeometry(34, 4, 700), bas(k % 3 ? NE : [0.5, 3.4, 4], 0.55)); const b0 = c.clone().addScaledVector(side, off); g.position.set(b0.x, Math.max(0, c.y) + 10 + Math.random() * 20, b0.z); g.rotation.y = Math.atan2(fwd.x, fwd.z); scene.add(g); for (let j = -6; j <= 6; j++) { const p = b0.clone().addScaledVector(fwd, j * 46 + dirS * 20), q = gp(p.x, p.z); city.blast(V(q.x, 12, q.z), 32, 110); if (Math.random() < 0.4) fx.explosion(V(q.x, 8, q.z), 9, 'neon', { noRing: true }); } fx.doShake(1); let h = 0; E(dt => { h += dt; g.position.addScaledVector(fwd, dirS * 300 * dt); g.visible = Math.sin(h * 80) > -0.4; if (h > 0.5) { rm(g); return true; } }); });
    later(2.4, () => { bx(c.clone(), 120, 170, 'neon', true, 4500); city.shockBand(c, 0, 330, 250, 88); fx.addRing(V(c.x, 2, c.z), 0xff70f0, 400, 1.2); fx.flash(1, '#fff'); fx.doShake(5); sfx.boom(7, 1); });
  };

  /* ---------- AQUARION (water) ---------- */
  let bk = 0;
  T.g6 = dt => { bk -= dt; if (bk > 0) return; bk = 0.17; const c = gaim().clone(), o = hand(Math.random() < .5 ? 1 : 0), tg = gp(c.x + (Math.random() - .5) * 34, c.z + (Math.random() - .5) * 34), m = new THREE.Mesh(new THREE.SphereGeometry(6 + Math.random() * 4, 14, 10), new THREE.MeshStandardMaterial({ color: 0x80d8ff, transparent: true, opacity: 0.45, emissive: 0x2090ff, emissiveIntensity: 0.6, roughness: 0.05 })); let ph = Math.random() * 6; const L = o.distanceTo(tg), d = tg.clone().sub(o).normalize(); m.position.copy(o); scene.add(m); let s = 0; E(d2 => { s += 170 * d2; ph += d2 * 8; m.position.copy(o).addScaledVector(d, s).add(V(Math.sin(ph) * 3, Math.cos(ph) * 3, 0)); m.scale.set(1 + Math.sin(ph * 2) * 0.1, 1 - Math.sin(ph * 2) * 0.1, 1); if (s >= L) { rm(m); bx(tg.clone().add(V(0, 4, 0)), 23, 95, 'aqua', false, 190); fx.addRing(V(tg.x, tg.y + 2, tg.z), 0x60c8ff, 60, 0.4); for (let k = 0; k < 12; k++) fx.add.emit(tg.x, tg.y + 4, tg.z, (Math.random() - .5) * 70, 30 + Math.random() * 60, (Math.random() - .5) * 70, 0.9, 3, 0.4, [1, 3, 4.4], [0.2, 0.6, 1], 0.8, 0.5, -70); return true; } }); sfx.zap(0.2); };
  T.tsunami = () => {
    const dir = flat(), side = V(-dir.z, 0, dir.x), pos = P.pos.clone().addScaledVector(dir, 40).setY(0), wave = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 460, 18, 1, true, 0, 3.4).rotateZ(Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x40b0ff, transparent: true, opacity: 0.55, emissive: 0x1070d0, emissiveIntensity: 0.5, side: THREE.DoubleSide, roughness: 0.1 })); wave.scale.set(1, 95, 95); wave.rotation.y = Math.atan2(dir.x, dir.z) + 0; scene.add(wave); let t = 0, tk = 0; sfx.rumble(5, 1); sfx.boom(3, 1);
    E(dt => { t += dt; tk -= dt; pos.addScaledVector(dir, 190 * dt); const g = gp(pos.x, pos.z); wave.position.set(pos.x, g.y + 40, pos.z); wave.rotation.set(0, Math.atan2(dir.x, dir.z) + Math.PI / 2, 0); wave.rotation.z = 0; wave.quaternion.setFromEuler(new THREE.Euler(0, Math.atan2(dir.x, dir.z), 0)).multiply(new THREE.Quaternion().setFromAxisAngle(V(0, 0, 1), Math.PI / 2 * 0)); wave.rotateOnAxis(V(0, 0, 1), 0);
      for (let k = 0; k < 30; k++) { const l = (Math.random() - .5) * 440; fx.add.emit(pos.x + side.x * l, 20 + Math.random() * 90, pos.z + side.z * l, dir.x * 120, 30 + Math.random() * 40, dir.z * 120, 0.8, 5, 0.4, [1, 2.6, 3.6], [0.3, 0.6, 0.9], 0.6, 0.3, -30); }
      if (tk <= 0) { tk = 0.05; for (let k = -5; k <= 5; k++) { const p = V(pos.x + side.x * k * 42, 16, pos.z + side.z * k * 42); city.blast(p, 36, 112); if (Math.random() < 0.15) fx.explosion(V(p.x, 8, p.z), 9, 'aqua', { noRing: true }); } bossAt(pos, 120, 220); } fx.doShake(1); if (t > 3.6) { rm(wave); return true; } });
  };
  T.whirl = () => {
    const c = gaim().clone(), rs = [0, 1, 2].map(i => { const m = new THREE.Mesh(new THREE.TorusGeometry(1, 0.05, 6, 48).rotateX(Math.PI / 2), bas(AQ, 0.7)); scene.add(m); return m; }); let t = 0, tk = 0; sfx.rumble(5, 1);
    E(dt => { t += dt; tk -= dt; rs.forEach((m, i) => { m.position.set(c.x, Math.max(0, c.y) + 2 + i * 12, c.z); m.scale.setScalar((110 - i * 28) * Math.min(1, t * 2)); m.rotation.y += dt * (5 + i * 2); }); city.pull(c, 120, dt, 1.7, 16, null); for (let k = 0; k < 24; k++) { const a = R6() + t * 5, r = 10 + Math.random() * 110; fx.add.emit(c.x + Math.cos(a) * r, c.y + 2 + Math.random() * 30, c.z + Math.sin(a) * r, -Math.sin(a) * 110, 20, Math.cos(a) * 110, 0.6, 3, 0.3, [1, 3, 4.4], [0.2, 0.6, 1], 0.7, 0.3, 0); }
      if (tk <= 0) { tk = 0.12; city.blast(V(c.x + (Math.random() - .5) * 90, 8, c.z + (Math.random() - .5) * 90), 24, 90); bossAt(c, 110, 150); } fx.doShake(0.8); if (t > 4.2) { rm(...rs); bx(c.clone(), 70, 145, 'aqua', true, 3000); fx.addRing(V(c.x, 2, c.z), 0x60c8ff, 220, 1); fx.doShake(3.5); sfx.boom(5, 1); return true; } });
  };
  T.flood = () => {
    const c = gaim().clone(), R = 380, w = new THREE.Mesh(new THREE.CircleGeometry(R, 48).rotateX(-Math.PI / 2), bas([0.3, 1.6, 3], 0.4)); w.position.set(c.x, 1, c.z); scene.add(w); let t = 0, tk = 0; sfx.rumble(6, 1);
    E(dt => { t += dt; tk -= dt; const u = Math.min(1, t / 2.6), rec = t > 4.2 ? Math.max(0, 1 - (t - 4.2) / 0.8) : 1; w.position.y = Math.max(0, c.y) + 1 + 58 * u * rec; w.scale.setScalar(Math.min(1, t * 1.2)); w.material.opacity = 0.35 + Math.sin(t * 6) * 0.05; if (tk <= 0 && t < 4.2) { tk = 0.1; city.shockBand(c, 0, R, 40 + 45 * u, 28); const a = R6(), r = Math.sqrt(Math.random()) * R, p = gp(c.x + Math.cos(a) * r, c.z + Math.sin(a) * r); city.blast(V(p.x, 10 + 40 * u, p.z), 32, 90); fx.dust(p.x, 4, p.z, 5, 24); bossAt(c, R, 90); } fx.doShake(0.6); if (t > 5) { rm(w); return true; } });
  };
  T.whale = () => {
    const dir = flat(), c = gaim().clone(), g = new THREE.Group(), mat = new THREE.MeshStandardMaterial({ color: 0x3a5a78, roughness: 0.4, emissive: 0x103050, emissiveIntensity: 0.4 }); const body = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), mat); body.scale.set(18, 20, 60); g.add(body); const tail = new THREE.Mesh(new THREE.BoxGeometry(46, 3, 16), mat); tail.position.z = -66; g.add(tail); for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.SphereGeometry(2.4, 8, 8), bas([3, 3, 3], 1, false)); e.position.set(s * 14, 4, 42); g.add(e); const f = new THREE.Mesh(new THREE.BoxGeometry(26, 2, 10), mat); f.position.set(s * 24, -8, 10); f.rotation.z = s * 0.5; g.add(f); } g.scale.setScalar(1.3); scene.add(g); const from = c.clone().addScaledVector(dir, -380).setY(10), to = c.clone(); let t = 0; sfx.rumble(4, 1); sfx.whoosh(1);
    E(dt => { t += dt; const u = Math.min(1, t / 2.2), p = from.clone().lerp(to, u); p.y = 6 + Math.sin(u * Math.PI) * 330; g.position.copy(p); const nx = from.clone().lerp(to, Math.min(1, u + 0.02)); nx.y = 6 + Math.sin(Math.min(1, u + 0.02) * Math.PI) * 330; g.lookAt(nx); for (let k = 0; k < 10; k++) fx.add.emit(p.x + (Math.random() - .5) * 40, p.y - 10, p.z + (Math.random() - .5) * 40, 0, -20, 0, 0.9, 5, 0.4, [1, 3, 4.4], [0.2, 0.6, 1], 0.7, 0.3, -50);
      if (u > 0.5 && Math.random() < dt * 8) city.blast(V(p.x, 8, p.z), 40, 70); if (u >= 1) { rm(g); bx(to.clone().setY(8), 85, 150, 'aqua', true, 3400); fx.addRing(V(to.x, 2, to.z), 0x60c8ff, 300, 1.1); fx.addRing(V(to.x, 2, to.z), 0xffffff, 170, 0.8); city.shockBand(to, 0, 170, 90, 70); fx.flash(0.6, '#c0e8ff'); fx.doShake(4); sfx.boom(6, 1); return true; } });
  };
  T.steam = () => {
    const c = gaim().clone(), dome = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 12, 0, 6.283, 0, 1.5708), bas([2, 2.2, 2.4], 0.3)); dome.position.set(c.x, Math.max(0, c.y), c.z); scene.add(dome); let t = 0, n = 0; sfx.charge(1, 1.2);
    E(dt => { t += dt; dome.scale.setScalar(Math.min(150, 10 + t * 130)); dome.material.opacity = 0.3 * Math.max(0, 1 - t / 2.6); sm(V(c.x + (Math.random() - .5) * 120, 12 + Math.random() * 40, c.z + (Math.random() - .5) * 120), 4, 40, 0.12, [1, 1, 1]); if (n < 3 && t > 0.5 + n * 0.4) { n++; bx(c.clone(), 40 + n * 22, 110 + n * 12, 'aqua', n === 3, 900); fx.addRing(V(c.x, 2, c.z), 0xffffff, 80 + n * 60, 0.5); fx.doShake(1.5); } if (t > 2 && Math.random() < dt * 9) { const a = R6(), r = Math.random() * 130, p = gp(c.x + Math.cos(a) * r, c.z + Math.sin(a) * r); bx(p, 20, 80, 'aqua', false, 100); } fx.doShake(0.4); if (t > 2.8) { rm(dome); return true; } });
  };
  T.torpedo = () => {
    const tg = []; for (let n = 0; n < 10; n++) tg.push(city.randomTarget(P.pos, 300) || gp(gaim().x + (Math.random() - .5) * 200, gaim().z + (Math.random() - .5) * 200)); sfx.whoosh(1);
    tg.forEach((p, n) => later(n * 0.09, () => { const m = new THREE.Mesh(new THREE.CapsuleGeometry(1.6, 8, 4, 8).rotateX(Math.PI / 2), std(0x305878, 0x40b0ff, 0.8)), pos = hand(n % 2).clone(), v = V(look.x, 0, look.z).normalize().multiplyScalar(130).add(V((Math.random() - .5) * 120, 0, (Math.random() - .5) * 120)); m.position.copy(pos); scene.add(m); let t = 0; E(dt => { t += dt; const want = V(p.x, 8 + Math.sin(t * 6) * 3, p.z).sub(m.position).normalize().multiplyScalar(300); v.lerp(want, Math.min(1, dt * 2.4)); m.position.addScaledVector(v, dt); m.position.y = Math.max(m.position.y, gp(m.position.x, m.position.z).y + 5); m.lookAt(m.position.clone().add(v)); for (let k = 0; k < 3; k++) fx.add.emit(m.position.x, m.position.y, m.position.z, (Math.random() - .5) * 10, 2, (Math.random() - .5) * 10, 0.7, 4, 0.4, [1.6, 3.4, 4.4], [0.3, 0.6, 1], 0.7, 0.4, 0); if (m.position.distanceTo(p) < 12 || t > 4 || city.solidAt(m.position.x, m.position.y, m.position.z) !== null) { rm(m); bx(m.position.clone(), 28, 105, 'aqua', false, 600); return true; } }); }));
  };
  T.drill = () => {
    const d = look.clone().normalize(), s0 = P.pos.clone(), g = new THREE.Group(), cone = new THREE.Mesh(new THREE.ConeGeometry(9, 40, 14, 1, true).rotateX(Math.PI / 2), bas(AQ, 0.7)); g.add(cone); for (let i = 0; i < 3; i++) { const h = new THREE.Mesh(new THREE.TorusGeometry(10 + i * 4, 0.6, 6, 30, 5).rotateY(0), bas([1.4, 3.4, 4.4], 0.9)); h.position.z = -8 - i * 8; h.userData.i = i; g.add(h); } scene.add(g); let t = 0, tk = 0; setInv(1.6); sfx.charge(0.5, 1.5); sfx.whoosh(1);
    E(dt => { t += dt; tk -= dt; const u = Math.min(1, t / 0.9); P.pos.copy(s0).addScaledVector(d, 640 * u); P.vel.set(0, 0, 0); g.position.copy(P.pos).addScaledVector(d, 28); g.lookAt(g.position.clone().add(d)); g.children.forEach((m, i) => { if (i) m.rotation.z += dt * 18 * (i % 2 ? 1 : -1); }); if (tk <= 0) { tk = 0.02; city.blast(g.position, 34, 115); fx.explosion(g.position.clone(), 11, 'aqua', { noRing: true }); bossAt(g.position, 32, 110); } fx.doShake(1); if (u >= 1) { rm(g); bx(P.pos.clone(), 60, 140, 'aqua', true, 1800); fx.addRing(P.pos.clone(), 0x60c8ff, 220, 0.8); return true; } });
  };
  T.slice = () => {
    const c = P.pos.clone(), y0 = 52, ln = new THREE.Mesh(new THREE.BoxGeometry(3, 2.4, 1), bas([1.6, 3.6, 4.6], 0.95)); scene.add(ln); const a0 = Math.atan2(look.x, look.z) - 0.8; let t = 0, tk = 0; sfx.charge(0.6, 1.8); sfx.whoosh(1);
    E(dt => { t += dt; tk -= dt; const a = a0 + Math.min(1, t / 1.3) * 1.6, d = V(Math.sin(a), 0, Math.cos(a)), L = 560, mid = c.clone().addScaledVector(d, L / 2).setY(y0); ln.position.copy(mid); ln.scale.z = L; ln.rotation.y = a; if (tk <= 0) { tk = 0.03; for (let k = 1; k <= 14; k++) { const p = c.clone().addScaledVector(d, k * 40).setY(y0); city.blast(p, 24, 88); if (Math.random() < 0.2) fx.explosion(p.clone(), 8, 'aqua', { noRing: true }); } bossAt(c.clone().addScaledVector(d, 200).setY(y0), 120, 160); } for (let k = 0; k < 20; k++) fx.add.emit(c.x + d.x * Math.random() * L, y0, c.z + d.z * Math.random() * L, 0, 5, 0, 0.4, 3, 0.3, [1.6, 3.6, 4.6], [0.3, 0.6, 1], 0.8, 0.3, 0); fx.doShake(0.8); if (t > 1.5) { rm(ln); return true; } });
  };
  T.deluge = () => {
    const c = gaim().clone(); let t = 0, tk = 0; sfx.rumble(6, 1); sfx.charge(1.5, 0.9); const ring = new THREE.Mesh(new THREE.RingGeometry(370, 378, 64).rotateX(-Math.PI / 2), bas(AQ, 0.6)); ring.position.set(c.x, Math.max(0, c.y) + 1.5, c.z); scene.add(ring);
    E(dt => { t += dt; tk -= dt; ring.rotation.y += dt; for (let k = 0; k < 60; k++) { const a = R6(), r = Math.sqrt(Math.random()) * 380; fx.add.emit(c.x + Math.cos(a) * r, 380, c.z + Math.sin(a) * r, 0, -520, 0, 0.7, 1.6, 0.4, [1.2, 2.8, 4], [0.3, 0.6, 1], 0.5, 0, 0); } if (tk <= 0) { tk = 0.07; const a = R6(), r = Math.sqrt(Math.random()) * 370, p = gp(c.x + Math.cos(a) * r, c.z + Math.sin(a) * r), col = cylM([1.2, 3, 4.4], 0.7); col.scale.set(14, 1, 14); col.position.set(p.x, p.y + 200, p.z); scene.add(col); col.scale.y = 400; bx(p, 22, 92, 'aqua', false, 160); let h = 0; E(d2 => { h += d2; col.material.opacity = 0.7 * Math.max(0, 1 - h / 0.3); if (h > 0.3) { rm(col); return true; } }); } fx.doShake(0.5); if (done(t, 6)) { rm(ring); bx(c.clone(), 100, 150, 'aqua', true, 3500); city.shockBand(c, 0, 380, 120, 70); fx.addRing(V(c.x, 2, c.z), 0x60c8ff, 380, 1.2); fx.doShake(4); sfx.boom(6, 1); return true; } });
  };

  /* ---------- MAGNAR (magnetism) ---------- */
  let mk2 = 0;
  T.g7 = dt => { mk2 -= dt; if (mk2 > 0) return; mk2 = 0.09; const S = city.chunks, c = gaim(); let n = 0; for (const i of S.active) { if (S.state[i] !== 1) continue; const k = i * 3, dx = S.p[k] - P.pos.x, dz = S.p[k + 2] - P.pos.z; if (dx * dx + dz * dz > 170 * 170) continue; const d = c.clone().sub(V(S.p[k], S.p[k + 1], S.p[k + 2])).normalize(); S.v[k] = d.x * 360; S.v[k + 1] = d.y * 360 + 20; S.v[k + 2] = d.z * 360; fx.addBolt(P.pos.clone().add(V(0, 4, 0)), V(S.p[k], S.p[k + 1], S.p[k + 2]), MG, 0.1, 0, 0.3, 0.9); if (++n >= 3) break; }
    for (let q = n; q < 3; q++) { const o = hand(q % 2), tg = gp(c.x + (Math.random() - .5) * 30, c.z + (Math.random() - .5) * 30), m = new THREE.Mesh(new THREE.BoxGeometry(3, 3, 10), std(0x707078, 0xff5a20, 0.7)); proj(m, o.clone(), tg, 520, p => bx(p, 21, 98, 'steel', false, 170), { trail: trailAdd(MG, 2.4), spin: 6 }); } sfx.zap(0.2); };
  T.press = () => {
    const c = gaim().clone(), side = V(-look.z, 0, look.x).normalize(), pl = [-1, 1].map(s => { const m = new THREE.Mesh(new THREE.BoxGeometry(70, 160, 170), std(0x707078, 0xff5a20, 0.5)); m.rotation.y = Math.atan2(side.x, side.z) + Math.PI / 2 * 0; m.position.copy(c).addScaledVector(side, s * 240).setY(Math.max(0, c.y) + 80); m.userData.s = s; scene.add(m); return m; }); let t = 0, hit = false; sfx.charge(1.2, 0.8); sfx.rumble(3, 1);
    E(dt => { t += dt; const u = Math.min(1, Math.max(0, (t - 0.5) / 0.8)), e = u * u, off = 240 - (240 - 36) * e; pl.forEach(m => { m.position.copy(c).addScaledVector(side, m.userData.s * off).setY(Math.max(0, c.y) + 80); m.lookAt(m.position.clone().add(V(side.x, 0, side.z))); if (u > 0 && u < 1) { const f = m.position.clone().addScaledVector(side, -m.userData.s * 36); city.blast(V(f.x, 40, f.z), 46, 125); fx.explosion(V(f.x, 20, f.z), 12, 'steel', { noRing: true }); } }); fx.doShake(0.4 + u);
      if (!hit && u >= 1) { hit = true; bx(c.clone().setY(30), 80, 160, 'steel', true, 3200); city.shockBand(c, 0, 150, 90, 75); fx.addRing(V(c.x, 2, c.z), 0xffc090, 260, 1); fx.flash(0.6, '#ffd8b0'); fx.doShake(4); sfx.boom(5, 1); } if (t > 2.8) { pl.forEach(m => rm(m)); return true; } });
  };
  T.rail = () => {
    const o = hand(1).clone(), d = look.clone().normalize(), coils = []; for (let i = 0; i < 5; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(1, 0.06, 6, 28), bas(MG, 0.9)); r.scale.setScalar(9 - i * 1.1); r.position.copy(o).addScaledVector(d, 14 + i * 12); r.lookAt(r.position.clone().add(d)); scene.add(r); coils.push(r); } let t = 0, fired = false; sfx.charge(1, 1.8);
    E(dt => { t += dt; coils.forEach((r, i) => { r.rotation.z += dt * 10; r.position.copy(hand(1)).addScaledVector(d, 14 + i * 12); r.scale.setScalar((9 - i * 1.1) * (1 + Math.sin(t * 30 - i) * 0.1)); }); fx.doShake(0.3 + t * 0.4); fx.flashLight(hand(1), 0xffa060, 300 * t, 0.1);
      if (!fired && t >= 1) { fired = true; const hit = city.raycast(o, d, 1800, 3), E2 = hit ? hit.point : o.clone().addScaledVector(d, 1800), len = o.distanceTo(E2); fx.addBolt(o, E2, [4, 3.4, 2.6], 0.4, 0, 0.02, 4); fx.addBolt(o, E2, MG, 0.5, 0, 0.1, 9); for (let s = 30; s < len; s += 30) { const p = o.clone().addScaledVector(d, s); city.blast(p, 26, 115); if (s % 90 === 0) { fx.addRing(p, 0xffc090, 40, 0.4); fx.explosion(p.clone(), 8, 'steel', { noRing: true }); } } const b = gboss(); if (b && b.alive) { const tt = b.rayHit(o, d); if (tt) b.damage(5200, o.clone().addScaledVector(d, tt)); } bx(E2.clone(), 60, 140, 'steel', true, 1500); fx.flash(0.5, '#fff0d0'); fx.doShake(3); sfx.boom(5, 1); } if (t > 1.5) { rm(...coils); return true; } });
  };
  T.carrain = () => {
    const c = gaim().clone(), S = city.cars; let n = 0; sfx.charge(0.8, 1.2); fx.addRing(P.pos.clone(), 0xffc090, 300, 0.7);
    for (let i = 0; i < S.n && n < 28; i++) { if (S.state[i] !== 0) continue; const k = i * 3; if (Math.hypot(S.p[k] - P.pos.x, S.p[k + 2] - P.pos.z) > 520) continue; n++; const tg = gp(c.x + (Math.random() - .5) * 130, c.z + (Math.random() - .5) * 130), T0 = 1.8 + Math.random() * 0.4, ox = S.p[k], oy = S.p[k + 1], oz = S.p[k + 2]; S.detach(i, (tg.x - ox) / T0, (tg.y - oy) / T0 + 0.5 * 32 * T0 + 30, (tg.z - oz) / T0, 1.5); later(T0, () => { bx(tg.clone(), 26, 108, 'steel', false, 500); fx.addRing(V(tg.x, tg.y + 2, tg.z), 0xffc090, 60, 0.4); }); }
    if (n < 10) for (let q = 0; q < 14; q++) { const a = R6(), o = P.pos.clone().add(V(Math.cos(a) * 30, 6, Math.sin(a) * 30)), tg = gp(c.x + (Math.random() - .5) * 120, c.z + (Math.random() - .5) * 120), m = new THREE.Mesh(new THREE.BoxGeometry(5, 3, 9), std(0x9a2020, 0x601010, 0.4)); later(q * 0.05, () => proj(m, o, tg, 360, p => bx(p, 26, 108, 'steel', false, 500), { spin: 8 })); }
    fx.doShake(1.5); sfx.whoosh(1);
  };
  T.polarity = () => {
    const c = gaim().clone(), n = new THREE.Mesh(new THREE.SphereGeometry(8, 14, 10), bas([4, 0.6, 0.4], 1, false)), s = new THREE.Mesh(new THREE.SphereGeometry(8, 14, 10), bas([0.5, 0.8, 4.4], 1, false)); scene.add(n, s); let t = 0, ph = 0; sfx.charge(1.6, 0.9);
    E(dt => { t += dt; n.position.set(c.x, c.y + 70 + Math.sin(t * 6) * 4, c.z); s.position.set(c.x, Math.max(0, c.y) + 6, c.z); if (ph === 0) { city.pull(c, 280, dt, 2.2, 14, null); const pts = 6; for (let k = 0; k < pts; k++) { const a = R6(), r = 60 + Math.random() * 220; const q = V(c.x + Math.cos(a) * r, c.y + 10 + Math.random() * 90, c.z + Math.sin(a) * r); fx.addBolt(q, n.position.clone(), k % 2 ? [4, .6, .4] : [.5, .8, 4.4], 0.1, 0, 0.3, 0.8); } fx.doShake(0.7); if (t > 1.7) { ph = 1; t = 0; } }
      else { if (t < 0.05) { fx.flash(0.8, '#ffe0c0'); bx(c.clone(), 90, 165, 'steel', true, 4000); city.shockBand(c, 0, 290, 200, 92); fx.addRing(V(c.x, 2, c.z), 0xff8040, 380, 1.1); fx.addRing(V(c.x, 2, c.z), 0x6090ff, 250, 0.9); fx.doShake(5); sfx.boom(7, 1); } if (t > 0.5) { rm(n, s); return true; } } });
  };
  T.anvil = () => {
    const c = gaim().clone(); sfx.rumble(3, 1);
    for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283 + Math.random() * 0.5, r = i === 0 ? 0 : 40 + Math.random() * 110, p = gp(c.x + Math.cos(a) * r, c.z + Math.sin(a) * r); later(i * 0.22, () => { const g = new THREE.Group(), m = std(0x303034, 0xff5a20, 0.3); g.add(wp(new THREE.Mesh(new THREE.BoxGeometry(24, 6, 14), m), { position: V(0, -9, 0) }), wp(new THREE.Mesh(new THREE.BoxGeometry(12, 10, 10), m), { position: V(0, -2, 0) }), wp(new THREE.Mesh(new THREE.BoxGeometry(34, 8, 16), m), { position: V(0, 5, 0) }), wp(new THREE.Mesh(new THREE.ConeGeometry(5, 14, 6).rotateZ(-Math.PI / 2), m), { position: V(23, 5, 0) })); g.scale.setScalar(2.2); g.position.set(p.x, p.y + 560, p.z); scene.add(g); let v = 0; E(dt => { v += 700 * dt; g.position.y -= v * dt; g.rotation.y += dt; if (g.position.y <= p.y + 14) { rm(g); bx(V(p.x, p.y + 6, p.z), 40, 125, 'steel', true, 900); fx.addRing(V(p.x, p.y + 3, p.z), 0xffc090, 120, 0.6); fx.doShake(1.5); sfx.boom(3, 1); return true; } }); }); }
  };
  T.wreck = () => {
    const ball = new THREE.Mesh(new THREE.SphereGeometry(12, 16, 12), std(0x303034, 0xff5a20, 0.8)); for (let i = 0; i < 12; i++) { const sp = new THREE.Mesh(new THREE.ConeGeometry(2.4, 7, 5), std(0x505058, 0xff5a20, 0.5)); const d = V(Math.random() - .5, Math.random() - .5, Math.random() - .5).normalize(); sp.position.copy(d).multiplyScalar(13); sp.lookAt(d.clone().multiplyScalar(30)); ball.add(sp); } scene.add(ball); const links = []; for (let i = 0; i < 14; i++) { const l = new THREE.Mesh(new THREE.BoxGeometry(2, 2, 5), std(0x707078, 0x000000, 0)); scene.add(l); links.push(l); } let t = 0, tk = 0; sfx.rumble(5, 1); sfx.whoosh(1);
    E(dt => { t += dt; tk -= dt; const a = t * 4.2, r = 85, o = P.pos.clone().add(V(0, 8, 0)), bp = o.clone().add(V(Math.cos(a) * r, Math.sin(t * 3) * 14 - 6, Math.sin(a) * r)); const gy = gp(bp.x, bp.z).y + 12; bp.y = Math.max(bp.y, gy); ball.position.copy(bp); ball.rotation.x += dt * 5; links.forEach((l, i) => { const u = (i + 1) / (links.length + 1); l.position.copy(o).lerp(bp, u); l.lookAt(bp); }); if (tk <= 0) { tk = 0.035; city.blast(bp, 32, 125); fx.explosion(bp.clone(), 10, 'steel', { noRing: true }); bossAt(bp, 26, 140); if (bp.y < gy + 3) { fx.dust(bp.x, 3, bp.z, 6, 24); fx.doShake(0.6); } } if (done(t, 5)) { rm(ball, ...links); bx(bp.clone(), 60, 140, 'steel', true, 1600); return true; } });
  };
  T.pylons = () => {
    const c = gaim().clone(), py = [], S = 62; for (let n = 0; n < 4; n++) { const a = n * 1.5708 + 0.785, p = gp(c.x + Math.cos(a) * S, c.z + Math.sin(a) * S), m = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 4, 1, 8).translate(0, 0.5, 0), std(0x505058, 0xff8040, 0.6)); m.position.set(p.x, p.y, p.z); const tip = new THREE.Mesh(new THREE.SphereGeometry(4, 10, 8), bas([4, 2, 0.8], 1, false)); scene.add(m, tip); py.push({ m, tip, p }); } let t = 0, tk = 0; sfx.rumble(3, 1); sfx.charge(1, 1.4);
    E(dt => { t += dt; tk -= dt; const g = Math.min(1, t / 0.6), out = t > 5.2 ? Math.max(0, 1 - (t - 5.2) / 0.4) : 1; py.forEach(q => { q.m.scale.set(1, 70 * g * out + 0.01, 1); q.tip.position.set(q.p.x, q.p.y + 72 * g * out, q.p.z); });
      if (tk <= 0 && t > 0.6) { tk = 0.05; for (let i = 0; i < 4; i++) { const a = py[i].tip.position, b = py[(i + 1) % 4].tip.position, d = py[(i + 2) % 4].tip.position; fx.addBolt(a, b, MG, 0.12, 0, 0.5, 1.4); if (i < 2) fx.addBolt(a, d, [3.4, 3, 2.4], 0.1, 0, 0.5, 1); } if (Math.random() < 0.5) { const q = gp(c.x + (Math.random() - .5) * S * 1.6, c.z + (Math.random() - .5) * S * 1.6); fx.addBolt(py[(Math.random() * 4) | 0].tip.position, V(q.x, q.y + 3, q.z), [3.4, 3, 2.4], 0.1, 0, 0.3, 1.5); bx(q, 20, 95, 'steel', false, 170); } if (Math.random() < 0.25) city.blast(V(c.x + (Math.random() - .5) * 140, 20, c.z + (Math.random() - .5) * 140), 34, 100); } fx.doShake(0.5);
      if (t > 5.6) { py.forEach(q => rm(q.m, q.tip)); bx(c.clone(), 90, 150, 'steel', true, 3000); fx.addRing(V(c.x, 2, c.z), 0xffc090, 230, 1); fx.doShake(3.5); sfx.boom(5, 1); return true; } });
  };
  T.train = () => {
    const dir = flat(), cars = [], mat = std(0xb0b0c0, 0xff6a20, 0.4), start = V(P.pos.x, 0, P.pos.z).addScaledVector(dir, -700); for (let i = 0; i < 14; i++) { const g = new THREE.Group(); g.add(new THREE.Mesh(new THREE.BoxGeometry(18, 16, 46), i === 0 ? std(0xd0d0e0, 0xff4010, 0.7) : mat)); if (i === 0) g.add(wp(new THREE.Mesh(new THREE.ConeGeometry(9, 22, 8).rotateX(Math.PI / 2), mat), { position: V(0, 0, 33) })); g.add(wp(new THREE.Mesh(new THREE.BoxGeometry(16, 3, 40), bas([4, 1.6, 0.4], 0.9)), { position: V(0, -9, 0) })); g.rotation.y = Math.atan2(dir.x, dir.z); scene.add(g); cars.push(g); } let t = 0; sfx.rumble(4, 1); sfx.whoosh(1); fx.addRing(V(start.x, 2, start.z), 0xffc090, 80, 0.6);
    E(dt => { t += dt; const head = start.clone().addScaledVector(dir, t * 560); cars.forEach((g, i) => { const p = head.clone().addScaledVector(dir, -i * 52); const gy = gp(p.x, p.z).y; g.position.set(p.x, gy + 11, p.z); }); const hp = cars[0].position; for (let i = 0; i < cars.length; i += 2) { const p = cars[i].position; city.blast(V(p.x, 10, p.z), 32, 120); if (Math.random() < 0.2) fx.explosion(V(p.x, 8, p.z), 9, 'steel', { noRing: true }); fx.add.emit(p.x, p.y - 8, p.z, (Math.random() - .5) * 60, 30, (Math.random() - .5) * 60, 0.5, 3, 0.3, [4, 2.4, 0.8], [0.5, 0.2, 0], 0.9, 0.5, 0); } bossAt(hp, 60, 220); fx.doShake(1); if (t > 3.2) { cars.forEach(g => { rm(g); }); bx(V(hp.x, 8, hp.z), 70, 145, 'steel', true, 1800); return true; } });
  };
  T.magnetar = () => {
    const c = gaim().clone(), top = V(c.x, Math.max(0, c.y) + 380, c.z), sp = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), bas([3.6, 3.8, 4.6], 1, false)), rs = [0, 1, 2].map(i => { const m = new THREE.Mesh(new THREE.TorusGeometry(1, 0.04, 6, 40), bas([0.8, 1.6, 4.4], 0.8)); scene.add(m); return m; }); sp.position.copy(top); scene.add(sp); let t = 0, tk = 0, ph = 0; sfx.charge(3.4, 0.7);
    E(dt => { t += dt; tk -= dt; rs.forEach((m, i) => { m.position.copy(top); m.scale.setScalar(50 + i * 22 + Math.sin(t * 4 + i) * 4); m.rotation.set(t * (1 + i * 0.7), t * (0.8 - i * 0.2), i); }); sp.scale.setScalar(24 + Math.sin(t * 8) * 2);
      if (ph === 0) { fx.doShake(0.6); if (tk <= 0) { tk = 0.1; city.blast(V(c.x + (Math.random() - .5) * 360, 8, c.z + (Math.random() - .5) * 360), 30, 70); }
        const S = city.chunks; for (const i of S.active) { if (S.state[i] !== 1) continue; const k = i * 3; if (Math.hypot(S.p[k] - c.x, S.p[k + 2] - c.z) > 460) continue; S.v[k + 1] = Math.min(S.v[k + 1] + 210 * dt, 150); S.v[k] += (c.x - S.p[k]) * 0.4 * dt; S.v[k + 2] += (c.z - S.p[k + 2]) * 0.4 * dt; if (Math.random() < 0.02) fx.addBolt(V(S.p[k], S.p[k + 1], S.p[k + 2]), top, [0.8, 1.6, 4.4], 0.08, 0, 0.3, 0.8); }
        for (let i = 0; i < city.cars.n && Math.random() < 0.02; i++) { if (city.cars.state[i] === 0) { const k = i * 3; if (Math.hypot(city.cars.p[k] - c.x, city.cars.p[k + 2] - c.z) < 460) city.cars.detach(i, 0, 90, 0, 1.2); } }
        if (t > 3.6) { ph = 1; t = 0; } }
      else { if (t < 0.05) { city.slam(c, 480, 260); fx.flash(0.9, '#e0e8ff'); } const S = city.chunks; for (const i of S.active) { if (S.state[i] !== 1) continue; const k = i * 3; if (Math.hypot(S.p[k] - c.x, S.p[k + 2] - c.z) > 480) continue; S.v[k + 1] = Math.min(S.v[k + 1], -200 - Math.random() * 120); } fx.doShake(2); if (t > 0.45 && !ph2) { ph2 = true; bx(c.clone(), 130, 175, 'steel', true, 6000); city.shockBand(c, 0, 340, 300, 92); fx.addRing(V(c.x, 2, c.z), 0xffc090, 440, 1.4); fx.addRing(V(c.x, 2, c.z), 0x6090ff, 300, 1.1); fx.doShake(5); sfx.boom(8, 1); } if (t > 1.2) { rm(sp, ...rs); return true; } } });
    var ph2 = false;
  };

  /* ---------- RESONA (sonic) ---------- */
  let sk = 0;
  T.g8 = dt => { sk -= dt; if (sk > 0) return; sk = 0.15; const o = hand(1).clone(), c = gaim().clone(), d = c.clone().sub(o).normalize(), L = o.distanceTo(c), r = new THREE.Mesh(new THREE.TorusGeometry(1, 0.07, 6, 32), bas(RS, 0.9)); r.position.copy(o); r.lookAt(o.clone().add(d)); scene.add(r); let s = 0; sfx.zap(0.2);
    E(d2 => { s += 560 * d2; const p = o.clone().addScaledVector(d, Math.min(s, L)); r.position.copy(p); r.scale.setScalar(6 + s * 0.12); if (Math.random() < 0.7) city.blast(p, 22, 95); bossAt(p, 14, 20); if (s >= L) { rm(r); bx(c.clone(), 26, 100, 'sonic', false, 220); fx.addRing(V(c.x, c.y + 2, c.z), 0xfff880, 80, 0.4); return true; } }); };
  T.resonance = () => {
    const c = gaim().clone(), mk = new THREE.Mesh(new THREE.RingGeometry(46, 52, 40).rotateX(-Math.PI / 2), bas(RS, 0.8)); mk.position.set(c.x, Math.max(0, c.y) + 1.5, c.z); scene.add(mk); let t = 0, tk = 0; sfx.charge(2.2, 1.1);
    E(dt => { t += dt; tk -= dt; mk.rotation.y += dt * (2 + t * 6); mk.scale.setScalar(1 + (t % 0.35) * 1.4); mk.material.opacity = 0.9 - (t % 0.35) * 2; fx.doShake(0.2 + t * 0.7); if (tk <= 0) { tk = 0.07; city.blast(c, 20 + t * 8, 25 + t * 14); fx.dust(c.x + (Math.random() - .5) * 60, 4, c.z + (Math.random() - .5) * 60, 5, 18); fx.addRing(V(c.x, c.y + 2, c.z), 0xfff880, 30 + t * 40, 0.3); }
      if (t >= 2.3) { rm(mk); city.snap(c, 75, 0.9); bx(c.clone(), 75, 150, 'sonic', true, 3200); fx.addRing(V(c.x, 2, c.z), 0xfff880, 260, 0.9); fx.flash(0.6, '#fffbd0'); fx.doShake(4); sfx.boom(5, 1); return true; } });
  };
  T.mach = () => {
    const d = look.clone().normalize(), s0 = P.pos.clone(), cone = new THREE.Mesh(new THREE.ConeGeometry(14, 60, 14, 1, true).rotateX(-Math.PI / 2), bas([3, 3, 2.4], 0.5)); scene.add(cone); let t = 0, tk = 0, rg = 0; setInv(1.4); sfx.charge(0.5, 2); sfx.whoosh(1);
    E(dt => { t += dt; tk -= dt; const u = Math.min(1, t / 0.7); P.pos.copy(s0).addScaledVector(d, 560 * u); P.vel.set(0, 0, 0); cone.position.copy(P.pos).addScaledVector(d, -34); cone.lookAt(P.pos.clone().add(d)); if (u * 560 > rg) { rg += 40; fx.addRing(P.pos.clone(), 0xfff880, 70, 0.4, true); } if (tk <= 0) { tk = 0.02; city.blast(P.pos, 28, 100); fx.explosion(P.pos.clone(), 8, 'sonic', { noRing: true }); bossAt(P.pos, 26, 100); } fx.doShake(0.8); if (u >= 1) { rm(cone); bx(P.pos.clone(), 60, 145, 'sonic', true, 1800); fx.addRing(P.pos.clone(), 0xffffff, 260, 0.8); fx.flash(0.5, '#fff'); fx.doShake(3); sfx.boom(4, 1); return true; } });
  };
  T.speakers = () => {
    const fwd = flat(), side = V(-fwd.z, 0, fwd.x), c = P.pos.clone().addScaledVector(fwd, 100), sp = []; for (let i = -1; i <= 1; i++) for (let j = 0; j < 3; j++) { const g = new THREE.Group(); g.add(new THREE.Mesh(new THREE.BoxGeometry(32, 32, 16), std(0x202020, 0xffe010, 0.3))); const cn = new THREE.Mesh(new THREE.CircleGeometry(11, 20), bas(RS, 0.9)); cn.position.z = 8.3; g.add(cn); g.position.copy(c).addScaledVector(side, i * 36); g.position.y = Math.max(0, c.y) + 20 + j * 34 - 40; g.lookAt(g.position.clone().add(fwd)); g.userData.cn = cn; scene.add(g); sp.push(g); } let t = 0, vol2 = 0; sfx.charge(1.6, 0.8); sfx.rumble(3, 1);
    E(dt => { t += dt; sp.forEach((g, i) => { const u = Math.min(1, t / 0.5); g.scale.setScalar(Math.max(0.01, u)); g.userData.cn.scale.setScalar(1 + Math.sin(t * 40 + i) * 0.18); });
      if (t > 1.3 && vol2 < 3 && t > 1.3 + vol2 * 0.35) { vol2++; sp.forEach(g => { fx.addRing(g.position.clone(), 0xfff880, 60, 0.4); for (let s = 40; s < 700; s += 55) { const p = g.position.clone().addScaledVector(fwd, s); city.blast(V(p.x, Math.max(10, p.y), p.z), 24, 105); if (s % 165 === 0) fx.explosion(p.clone(), 8, 'sonic', { noRing: true }); } }); fx.doShake(2.5); sfx.boom(4, 1); bossAt(c.clone().addScaledVector(fwd, 300), 220, 1100); }
      if (t > 3.2) { sp.forEach(g => rm(g)); return true; } });
  };
  T.tuning = () => {
    const c = gaim().clone(), g = new THREE.Group(), m = std(0xc0c0c8, 0xfff040, 0.5); const prongs = [-1, 1].map(s => { const p = new THREE.Mesh(new THREE.BoxGeometry(6, 130, 6), m); p.position.set(s * 11, 80, 0); g.add(p); return p; }); g.add(wp(new THREE.Mesh(new THREE.CylinderGeometry(4, 4, 70, 8), m), { position: V(0, 10, 0) }), wp(new THREE.Mesh(new THREE.TorusGeometry(11, 3, 6, 14, Math.PI).rotateZ(Math.PI), m), { position: V(0, 14, 0) })); const gpnt = gp(c.x, c.z); g.position.set(gpnt.x, gpnt.y + 520, gpnt.z); g.rotation.y = R6(); scene.add(g); let t = 0, tk = 0, n = 0, landed = false, v = 0; sfx.whoosh(1);
    E(dt => { if (!landed) { v += 900 * dt; g.position.y -= v * dt; if (g.position.y <= gpnt.y + 20) { landed = true; g.position.y = gpnt.y + 20; t = 0; bx(V(gpnt.x, gpnt.y + 4, gpnt.z), 50, 135, 'sonic', true, 1400); fx.doShake(3); sfx.boom(4, 1); } return; } t += dt; tk -= dt; prongs.forEach((p, i) => { p.position.x = (i ? 1 : -1) * (11 + Math.sin(t * 50) * 2.4); }); sm(V(gpnt.x, gpnt.y + 90, gpnt.z), 1, 8, 0.01); fx.addRing(V(gpnt.x, gpnt.y + 100, gpnt.z), 0xfff880, 30 + (t % 0.3) * 90, 0.3, true);
      if (tk <= 0 && t < 3) { tk = 0.36; n++; const R2 = 270; fx.addRing(V(gpnt.x, 3, gpnt.z), 0xfff880, R2, 0.7); city.shockBand(gpnt, 0, R2, n % 2 ? 40 : 110, n % 2 ? 40 : 75); bossAt(gpnt, R2, 120); fx.doShake(1.5); sfx.boom(2, 0.8); }
      if (t > 3.3) { rm(g); bx(V(gpnt.x, gpnt.y + 6, gpnt.z), 100, 160, 'sonic', true, 3600); city.shockBand(gpnt, 0, 320, 160, 85); fx.addRing(V(gpnt.x, 3, gpnt.z), 0xffffff, 340, 1); fx.doShake(4.5); sfx.boom(6, 1); return true; } });
  };
  T.bassdrop = () => {
    const c = P.pos.clone(); sfx.charge(2, 0.5); const pulse = (i, R) => { fx.addRing(V(c.x, 2, c.z), 0xfff880, R, 0.5); fx.addRing(V(c.x, 2, c.z), 0xffffff, R * 0.7, 0.4, true); city.shockBand(c, R * 0.15, R, 40 + i * 40, 45 + i * 20); bx(V(c.x, c.y - 3, c.z), 24 + i * 14, 80 + i * 20, 'sonic', i === 3, 300 + i * 600); fx.doShake(1 + i); sfx.boom(2 + i, 1); fx.flash(0.15 + i * 0.1, '#fffbd0'); };
    [[0.4, 90], [0.95, 140], [1.5, 200], [2.4, 360]].forEach(([d, R], i) => later(d, () => pulse(i, R)));
  };
  T.drums = () => {
    const c = gaim().clone(), dr = []; for (let n = 0; n < 6; n++) { const a = n / 6 * 6.283, p = gp(c.x + Math.cos(a) * 95, c.z + Math.sin(a) * 95), m = new THREE.Mesh(new THREE.CylinderGeometry(18, 18, 24, 20), std(0x201808, 0xffe010, 0.4)); const top = new THREE.Mesh(new THREE.CircleGeometry(17, 20).rotateX(-Math.PI / 2), bas(RS, 0.8)); top.position.y = 12.2; m.add(top); m.position.set(p.x, p.y - 20, p.z); scene.add(m); dr.push({ m, p, top }); } let t = 0, hits = 0; sfx.rumble(3, 1);
    E(dt => { t += dt; const g = Math.min(1, t / 0.5); dr.forEach((q, i) => { q.m.position.y = q.p.y + 12 * g - 20 * (1 - g); q.top.material.opacity = 0.5 + Math.max(0, Math.sin(t * 20)) * 0.4; });
      const nHit = Math.floor((t - 0.7) / 0.28); while (hits <= nHit && hits < 14 && t > 0.7) { const q = dr[hits % 6]; hits++; bx(V(q.p.x, q.p.y + 8, q.p.z), 30, 108, 'sonic', false, 330); fx.addRing(V(q.p.x, q.p.y + 4, q.p.z), 0xfff880, 90, 0.4); city.shockBand(q.p, 0, 70, 60, 50); fx.doShake(1); sfx.boom(1.5, 1); q.m.scale.setScalar(1.2); later(0.1, () => q.m.scale.setScalar(1)); }
      if (hits >= 14 && t > 0.7 + 14 * 0.28 + 0.2) { dr.forEach(q => rm(q.m)); bx(c.clone(), 90, 160, 'sonic', true, 3400); city.shockBand(c, 0, 200, 100, 80); fx.addRing(V(c.x, 2, c.z), 0xffffff, 280, 1); fx.doShake(4); sfx.boom(5, 1); return true; } });
  };
  T.glassbreak = () => {
    const c = gaim().clone(); sfx.charge(1, 2.2); fx.flash(0.3, '#fffbd0'); let pass = 0;
    const run = () => { fx.addRing(V(c.x, 70 + pass * 40, c.z), 0xfff880, 280, 0.7, true); for (let k = 0; k < 26; k++) { const a = R6(), r = Math.sqrt(Math.random()) * 260, y = 60 + Math.random() * 160, p = V(c.x + Math.cos(a) * r, y, c.z + Math.sin(a) * r); later(Math.random() * 0.6, () => { city.blast(p, 42, 70); for (let s = 0; s < 6; s++) fx.add.emit(p.x, p.y, p.z, (Math.random() - .5) * 90, (Math.random() - .5) * 60, (Math.random() - .5) * 90, 1.4, 2, 0.3, [3.6, 3.8, 4], [0.8, 0.9, 1], 0.9, 0.4, -70); if (Math.random() < 0.3) fx.explosion(p.clone(), 9, 'sonic', { noRing: true }); }); } bossAt(c, 260, 600); fx.doShake(2); sfx.boom(3, 1); };
    later(0.5, () => { run(); pass++; }); later(1.2, () => { run(); pass++; }); later(1.9, () => { run(); city.shockBand(c, 0, 260, 160, 60); bx(c.clone(), 70, 130, 'sonic', true, 2200); });
  };
  T.sonar = () => {
    const c = P.pos.clone(), R = 380, ring = new THREE.Mesh(new THREE.RingGeometry(0.97, 1, 64).rotateX(-Math.PI / 2), bas(RS, 0.8)); ring.position.set(c.x, 6, c.z); scene.add(ring); const bl = city.buildings.filter(b => b.alive > 0 && Math.hypot(b.cx - c.x, b.cz - c.z) < R).sort(() => Math.random() - 0.5).slice(0, 46).map(b => ({ b, d: Math.hypot(b.cx - c.x, b.cz - c.z), mk: null, done: false })); bl.sort((a, z) => a.d - z.d); let t = 0, ph = 0; sfx.charge(1.4, 1.7);
    E(dt => { t += dt; const r = Math.min(R, t * 300); ring.scale.set(r, 1, r); ring.material.opacity = 0.8 * (1 - r / (R * 1.1)); for (const q of bl) if (!q.mk && q.d <= r) { q.mk = new THREE.Mesh(new THREE.RingGeometry(10, 13, 24).rotateX(-Math.PI / 2), bas([3.8, 1, 0.4], 0.9)); q.mk.position.set(q.b.cx, q.b.h + 3, q.b.cz); scene.add(q.mk); sfx.zap(0.1); }
      bl.forEach(q => { if (q.mk) { q.mk.scale.setScalar(1 + Math.sin(t * 20) * 0.2); } });
      if (r >= R && ph === 0) { ph = 1; t = 0; ring.visible = false; } if (ph === 1 && t > 0.7) { ph = 2; t = 0; } if (ph === 2) { const n = Math.floor(t / 0.05); bl.forEach((q, i) => { if (!q.done && i <= n) { q.done = true; rm(q.mk); bx(V(q.b.cx, q.b.h * 0.5, q.b.cz), 34, 112, 'sonic', false, 400); fx.addBolt(V(q.b.cx, q.b.h + 100, q.b.cz), V(q.b.cx, q.b.h, q.b.cz), RS, 0.15, 0, 0.1, 1.6); } }); if (n >= bl.length) { rm(ring); fx.doShake(3); return true; } } });
  };
  T.symphony = () => {
    const c = gaim().clone(); sfx.charge(5, 0.7); fx.flash(0.3, '#fffbd0'); const ring = new THREE.Mesh(new THREE.RingGeometry(298, 304, 64).rotateX(-Math.PI / 2), bas(RS, 0.6)); ring.position.set(c.x, Math.max(0, c.y) + 1.5, c.z); scene.add(ring); E(dt => { ring.rotation.y += dt; ring.material.opacity = 0.4 + Math.sin(Date.now() * 0.01) * 0.2; return false; }); const rr = ring; later(6.6, () => rm(rr));
    later(0.4, () => { for (let k = 0; k < 14; k++) { const a = k / 14 * 6.283, p = gp(c.x + Math.cos(a) * 240, c.z + Math.sin(a) * 240); later(k * 0.06, () => { fx.addBolt(V(p.x, p.y + 300, p.z), c.clone(), RS, 0.3, 0, 0.1, 1.6); city.blast(V(p.x * 0.5 + c.x * 0.5, 14, p.z * 0.5 + c.z * 0.5), 34, 100); }); } sfx.zap(1); });
    later(1.9, () => { for (let k = 0; k < 12; k++) { const a = k / 12 * 6.283, p = gp(c.x + Math.cos(a) * 110, c.z + Math.sin(a) * 110); later(k * 0.05, () => bx(p, 32, 115, 'sonic', true, 500)); } fx.doShake(2); });
    later(3.4, () => { for (let k = 0; k < 3; k++) later(k * 0.35, () => { fx.addRing(V(c.x, 2, c.z), 0xfff880, 340, 0.6); city.shockBand(c, 0, 320, 100 + k * 60, 55 + k * 15); fx.doShake(2.5); sfx.boom(4, 1); }); });
    later(5.2, () => { bx(c.clone(), 130, 175, 'sonic', true, 6000); city.shockBand(c, 0, 340, 300, 95); fx.addRing(V(c.x, 2, c.z), 0xffffff, 440, 1.3); fx.flash(1, '#fff'); fx.doShake(5); sfx.boom(8, 1); });
  };

  { const env = { THREE, V, E, R6, bossAt, flat, bas, std, rm, later, gaim, hand, setInv, fx, city, sfx, P, look, scene, bx, gp, done, wp, cylM }; addGen(T, env); T.GENKITS = env.GENKITS; }
  return T;
}
