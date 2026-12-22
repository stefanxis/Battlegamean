import * as THREE from 'three';

/* Generic skill archetypes used for skills 7-10 of every hero. Each factory returns a cast() function and
   registers an updater into C.ups. All explosions go through C.explode so boss / dummies / far city react. */
export function makeSkills(C) {
  const { fx, city, sfx, P, look, scene, explode, later, vol, gaim, gboss, aimBoss, bossPoint, groundPoint, hand, setInv } = C;
  const V = (x, y, z) => new THREE.Vector3(x, y, z), ups = C.ups, add = f => ups.push(f);
  const bossHit = (p, r, d) => { const b = gboss(); if (b && b.alive && b.contains(p, r)) b.damage(d, p); };
  const flat = () => { const d = V(look.x, 0, look.z); if (d.lengthSq() < 1e-4) d.set(0, 0, -1); return d.normalize(); };
  const hdr = (c, k = 1) => new THREE.Color(c[0] * k, c[1] * k, c[2] * k);
  const cyl = (c, r, o = 0.9) => new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 20, 1, true), new THREE.MeshBasicMaterial({ color: hdr(c), transparent: true, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
  const T = {};

  T.pillar = o => () => {
    const c = gaim().clone(), onB = aimBoss(), col = cyl(o.col, 1); col.scale.set(1, 800, 1); col.position.set(c.x, c.y + 400, c.z); col.visible = false; scene.add(col);
    const mark = new THREE.Mesh(new THREE.RingGeometry(o.R * 0.7, o.R * 0.78, 48).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: hdr(o.col, 0.6), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); mark.position.set(c.x, Math.max(c.y, 0) + 1, c.z); scene.add(mark);
    let t = 0, done = false; sfx.charge(o.chg, 1);
    add(dt => {
      t += dt;
      if (!done) {
        mark.material.opacity = 0.5 + Math.sin(t * 18) * 0.4; mark.rotation.y += dt; fx.doShake(0.2 + 0.7 * t / o.chg);
        for (let n = 0; n < 2; n++) { const a = Math.random() * 6.28, r = Math.random() * o.R * 2; fx.addBolt(V(c.x + Math.cos(a) * r, 380, c.z + Math.sin(a) * r), V(c.x + Math.cos(a) * r * 0.6, c.y + 220, c.z + Math.sin(a) * r * 0.6), o.col, 0.12, 0, 0.12, 0.8); }
        if (t >= o.chg) {
          done = true; t = 0; col.visible = true; scene.remove(mark); explode(c.clone(), o.R, o.F, o.pal, true); fx.addRing(V(c.x, 1, c.z), o.hex, o.R * 3, 1.2); fx.addRing(V(c.x, 40, c.z), 0xffffff, o.R * 2, 0.9); fx.flash(1, '#fff'); fx.doShake(3.5); sfx.boom(6, 1);
          if (onB) bossHit(gboss().pos, 9999, o.dmg);
          for (let n = 0; n < 14; n++) { const nx = city.randomTarget(c, o.R * 2.4) || groundPoint(c.x + (Math.random() - .5) * o.R * 4, c.z + (Math.random() - .5) * o.R * 4); fx.addBolt(c.clone().setY(c.y + 6), nx, o.col, 0.4, n * 0.05, 0.12, 1.4); later(n * 0.05, () => explode(nx.clone(), 12, 45, o.pal, false)); }
        }
      } else { const k = t / 1.1; col.scale.x = col.scale.z = Math.max(1, o.R * 0.55 * (1 - k * 0.7)); col.material.opacity = Math.max(0, 0.95 - k); if (k >= 1) { scene.remove(col); return true; } }
    });
  };

  T.vortex = o => () => {
    const c = gaim().clone(); let t = 0, lt = 0; fx.addRing(V(c.x, 2, c.z), o.hex, o.R, 0.8); sfx.charge(1, 0.9); sfx.rumble(o.dur, 0.7);
    add(dt => {
      t += dt; lt -= dt; city.pull(c, o.R, dt, o.str, 12); if (lt <= 0) { lt = 0.5; city.fold(c, o.R * 0.5); fx.addRing(V(c.x, 2, c.z), o.hex, o.R, 0.6); }
      for (let n = 0; n < 14; n++) { const a = Math.random() * 6.28 + t * 3, r = Math.random() * o.R, y = Math.random() * o.R * 1.6; fx.add.emit(c.x + Math.cos(a) * r, c.y + y, c.z + Math.sin(a) * r, -Math.sin(a) * 90 - Math.cos(a) * 25, 30 + y * 0.3, Math.cos(a) * 90 - Math.sin(a) * 25, 0.8, 3.5, 0.3, o.col, [0.2, 0.1, 0.4], 0.9, 0.3, 0); }
      fx.doShake(0.4 + t / o.dur * 0.6); fx.flashLight(V(c.x, c.y + 30, c.z), o.hex, 200, 0.1);
      if (t >= o.dur) { explode(c.clone(), o.R * 0.6, 105, o.pal, true); fx.addRing(V(c.x, 2, c.z), 0xffffff, o.R * 1.6, 1); fx.flash(0.6, '#fff'); fx.doShake(3); sfx.boom(5, 1); bossHit(c, o.R, 1800); return true; }
    });
  };

  T.dash = o => () => {
    const dir = look.clone().normalize(); let t = 0; setInv(o.dur + 0.3); sfx.whoosh(1); sfx.zap(0.8); fx.flash(0.3, '#fff'); let bh = false;
    add(dt => {
      t += dt; const prev = P.pos.clone(); P.pos.addScaledVector(dir, o.spd * dt); P.pos.y = Math.max(3, P.pos.y); P.vel.copy(dir).multiplyScalar(60);
      fx.addBolt(prev, P.pos.clone(), o.col, 0.35, 0, 0.1, 1.6); const at = P.pos.clone(); at.y = Math.max(at.y - 6, 4); explode(at, o.R, o.F, o.pal, false); fx.doShake(0.9);
      if (!bh && gboss() && gboss().alive && gboss().contains(P.pos, 10)) { bh = true; bossHit(P.pos, 99999, o.dmg); }
      if (t >= o.dur) return true;
    });
  };

  T.line = o => () => {
    const dir = flat(), c0 = V(P.pos.x, 0, P.pos.z).addScaledVector(dir, 28); sfx.rumble(2, 0.9); let hit = false;
    for (let n = 0; n < o.n; n++) {
      const pt = groundPoint(c0.x + dir.x * n * o.gap, c0.z + dir.z * n * o.gap);
      later(n * 0.045, () => { fx.addBolt(V(pt.x, pt.y + 120, pt.z), pt, o.col, 0.35, 0, 0.03, 3); explode(pt.clone(), o.R, o.F, o.pal, n % 5 === 4); fx.addRing(V(pt.x, pt.y + 2, pt.z), o.hex, o.R * 1.3, 0.5); if (!hit && gboss() && gboss().alive && gboss().contains(pt, 30)) { hit = true; bossHit(pt, 999, o.dmg); } });
    }
  };

  T.rain = o => () => {
    const c = gaim().clone(); sfx.whoosh(0.8);
    for (let n = 0; n < o.n; n++) {
      const pt = (aimBoss() && gboss() && gboss().alive && n % 3 === 0) ? bossPoint() : groundPoint(c.x + (Math.random() - .5) * o.rad * 2, c.z + (Math.random() - .5) * o.rad * 2), top = V(pt.x + 50, pt.y + 420, pt.z + 30);
      later(n * o.dur / o.n, () => fx.addBolt(top, pt, o.col, 0.3, 0, 0.03, 2.2)); later(n * o.dur / o.n + 0.26, () => { explode(pt.clone(), o.R, o.F, o.pal, false); bossHit(pt, 10, o.dmg); });
    }
  };

  T.seekers = o => () => {
    const c = gaim().clone(), onB = aimBoss(), list = [];
    for (let n = 0; n < o.n; n++) later(n * 0.06, () => {
      const tgt = (onB && gboss() && gboss().alive) ? bossPoint() : groundPoint(c.x + (Math.random() - .5) * 160, c.z + (Math.random() - .5) * 160), s = n % 2 ? 1 : -1;
      list.push({ p: hand(n % 2).add(V(0, 3, 0)), tgt, v: V(s * 70 + (Math.random() - .5) * 40, 120 + Math.random() * 60, (Math.random() - .5) * 70), t: 0 }); sfx.whoosh(0.25);
    });
    let age = 0;
    add(dt => {
      age += dt;
      for (let i = list.length - 1; i >= 0; i--) {
        const f = list[i]; f.t += dt; const want = f.tgt.clone().sub(f.p), d = want.length(); want.normalize().multiplyScalar(o.spd); f.v.lerp(want, Math.min(1, dt * (1.5 + f.t * 5))); f.p.addScaledVector(f.v, dt);
        for (let k = 0; k < 3; k++) fx.add.emit(f.p.x, f.p.y, f.p.z, (Math.random() - .5) * 6, (Math.random() - .5) * 6, (Math.random() - .5) * 6, 0.35, 3, 0.2, o.col, [0.3, 0.1, 0.4], 0.9, 1, 0);
        if (d < 9 || f.t > 4) { explode(f.p.clone(), o.R, o.F, o.pal, false); bossHit(f.p, 9, o.dmg); list.splice(i, 1); }
      }
      return age > 0.5 + o.n * 0.06 && list.length === 0;
    });
  };

  T.nova = o => () => {
    const c = P.pos.clone(); let t = 0, R = 0, hit = false; fx.addRing(V(c.x, 1, c.z), o.hex, o.maxR, o.dur); fx.addRing(V(c.x, 1, c.z), 0xffffff, o.maxR * 0.7, o.dur * 0.8); fx.explosion(c.clone(), 12, o.pal); fx.flash(0.6, '#fff'); fx.doShake(2.4); sfx.boom(4, 1); sfx.zap(1);
    add(dt => {
      t += dt; const prev = R; R = o.maxR * (1 - (1 - Math.min(1, t / o.dur)) ** 2); city.shockBand(c, prev - 3, R + 4, 600, o.F);
      for (let n = 0; n < 70; n++) { const a = Math.random() * 6.28; fx.add.emit(c.x + Math.cos(a) * R, Math.random() * 130, c.z + Math.sin(a) * R, Math.cos(a) * 30, 6, Math.sin(a) * 30, 0.4, 5, 0.4, o.col, [0.2, 0.2, 0.6], 0.7, 1, 0); }
      const b = gboss(); if (b && b.alive && !hit && Math.abs(Math.hypot(b.pos.x - c.x, b.pos.z - c.z) - R) < b.R) { hit = true; b.damage(o.dmg, b.pos); }
      fx.doShake(0.7 * (1 - t / o.dur) + 0.1); return t >= o.dur;
    });
  };

  T.orbit = o => () => {
    const orbs = []; for (let n = 0; n < o.n; n++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1.4, 12, 10), new THREE.MeshBasicMaterial({ color: hdr(o.col) })); scene.add(m); orbs.push({ m, a: n / o.n * 6.28, tick: Math.random() * 0.4 }); }
    let t = 0; const c0 = gaim().clone(), onB = aimBoss(); fx.addRing(P.pos.clone(), o.hex, 40, 0.6); sfx.charge(0.8, 0.8);
    add(dt => {
      t += dt;
      for (const d of orbs) {
        d.a += dt * 2; d.m.position.set(P.pos.x + Math.cos(d.a) * o.rad, P.pos.y + 7 + Math.sin(d.a * 2) * 3, P.pos.z + Math.sin(d.a) * o.rad); fx.add.emit(d.m.position.x, d.m.position.y, d.m.position.z, 0, 0, 0, 0.3, 3, 0.3, o.col, [0.2, 0.2, 0.5], 0.9, 0, 0); d.tick -= dt;
        if (d.tick <= 0 && t < o.dur - 0.5) { d.tick = o.period; const pt = (onB && gboss() && gboss().alive) ? bossPoint() : groundPoint(c0.x + (Math.random() - .5) * 170, c0.z + (Math.random() - .5) * 170); fx.addBolt(d.m.position.clone(), pt, o.col, 0.12, 0, 0.05, 1.4); explode(pt.clone(), o.R, o.F, o.pal, false); bossHit(pt, 12, o.dmg); }
      }
      if (t >= o.dur) { for (const d of orbs) { scene.remove(d.m); fx.burst(d.m.position, 10, 30, o.pal, 1); } return true; }
    });
  };

  T.sweep = o => () => {
    const a = cyl(o.col, 1, 0.95), b = cyl(o.col, 0.4, 0.35); a.visible = b.visible = false; scene.add(a, b); let t = 0, tick = 0; const onB = aimBoss(); sfx.charge(o.chg, 1);
    add(dt => {
      t += dt; const og = hand(2).add(V(0, 1.2, 0));
      if (t < o.chg) { fx.add.emit(og.x + (Math.random() - .5) * 8, og.y + (Math.random() - .5) * 8, og.z + (Math.random() - .5) * 8, 0, 0, 0, 0.3, 4, 0.5, o.col, [0.2, 0.2, 0.6], 0.9, 0, 0); fx.doShake(0.2); return; }
      const end = (onB && gboss() && gboss().alive) ? gboss().pos.clone() : gaim().clone(), dir = end.clone().sub(og), len = dir.length(); dir.normalize();
      for (const [m, w] of [[a, o.w], [b, o.w * 2.3]]) { m.visible = true; m.position.copy(og).addScaledVector(dir, len / 2); m.scale.set(w * (1 + Math.sin(t * 50) * 0.1), len, w * (1 + Math.sin(t * 50) * 0.1)); m.quaternion.setFromUnitVectors(V(0, 1, 0), dir); }
      tick -= dt; if (tick <= 0) { tick = 0.05; explode(end.clone(), o.R, o.F, o.pal, false); fx.flashLight(end, o.hex, 300, 0.1); bossHit(end, o.R, o.dmg); }
      fx.doShake(0.9); if (t >= o.chg + o.dur) { scene.remove(a, b); return true; }
    });
  };

  T.chain = o => () => {
    let prev = gaim().clone(), onB = aimBoss(); sfx.zap(1);
    for (let n = 0; n < o.hops; n++) {
      let nx = (onB && gboss() && gboss().alive && n % 4 === 3) ? bossPoint() : (city.randomTarget(prev, o.rad) || groundPoint(prev.x + (Math.random() - .5) * o.rad * 1.4, prev.z + (Math.random() - .5) * o.rad * 1.4)); const a = prev.clone(), b = nx.clone();
      later(n * 0.08, () => { fx.addBolt(a, b, o.col, 0.35, 0, 0.14, 1.4); explode(b.clone(), o.R, o.F, o.pal, false); bossHit(b, 12, o.dmg); sfx.zap(0.35 * vol(b)); }); prev = nx;
    }
  };

  T.comet = o => () => {
    const c = gaim().clone(), m = new THREE.Mesh(new THREE.IcosahedronGeometry(o.size, 2), new THREE.MeshStandardMaterial({ color: 0x333038, roughness: 1, emissive: new THREE.Color(o.col[0] * 0.3, o.col[1] * 0.3, o.col[2] * 0.3) }));
    m.position.set(c.x - 150, Math.max(c.y, 0) + 520, c.z - 80); scene.add(m); const v = c.clone().sub(m.position).normalize().multiplyScalar(o.spd); sfx.rumble(3, 0.8); sfx.whoosh(1);
    add(dt => {
      const p = m.position; p.addScaledVector(v, dt); m.rotation.x += dt; m.rotation.y += dt * 0.7;
      for (let k = 0; k < 8; k++) fx.add.emit(p.x + (Math.random() - .5) * o.size, p.y + (Math.random() - .5) * o.size, p.z + (Math.random() - .5) * o.size, -v.x * 0.2, -v.y * 0.2, -v.z * 0.2, 0.7, o.size * 0.7, 2, [o.col[0] * 1.2, o.col[1] * 1.2, o.col[2] * 1.2], [0.3, 0.1, 0.3], 0.9, 0.5, 0);
      fx.flashLight(p, o.hex, 400, 0.1);
      const b = gboss();
      if (p.y <= 5 || city.solidAt(p.x, p.y, p.z) !== null || (b && b.alive && b.contains(p, 4))) { const at = p.clone(); scene.remove(m); explode(at, o.R, o.F, o.pal, true); fx.addRing(V(at.x, 2, at.z), o.hex, o.R * 3, 1.3); fx.addRing(V(at.x, 2, at.z), 0xffffff, o.R * 1.8, 0.9); fx.flash(1, '#fff'); fx.doShake(4); sfx.boom(6, 1); return true; }
    });
  };

  T.cone = o => () => {
    const dir = flat(), o0 = P.pos.clone(); sfx.boom(3, 1); sfx.whoosh(1); fx.flash(0.35, '#fff');
    for (let r = 28; r <= o.len; r += 24) for (let k = -2; k <= 2; k++) {
      const a = k * o.half / 2, dx = dir.x * Math.cos(a) - dir.z * Math.sin(a), dz = dir.x * Math.sin(a) + dir.z * Math.cos(a), pt = groundPoint(o0.x + dx * r, o0.z + dz * r);
      later(r * 0.0016, () => { city.blast(V(pt.x, pt.y + 12, pt.z), o.R + r * 0.05, o.F); if (k % 2 === 0) { fx.explosion(pt.clone(), 7 + r * 0.02, o.pal, { noRing: true }); fx.flashLight(pt, o.hex, 150, 0.15); } fx.doShake(0.4); bossHit(pt, 14, o.dmg); });
    }
    fx.addBolt(o0.clone().setY(o0.y + 3), o0.clone().addScaledVector(dir, o.len).setY(o0.y), o.col, 0.4, 0, 0.1, 3);
  };

  return T;
}
