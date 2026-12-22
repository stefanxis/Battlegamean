import * as THREE from 'three';

export function makeHammer() {
  const g = new THREE.Group(), stone = new THREE.MeshStandardMaterial({ color: 0x4a5160, metalness: 0.6, roughness: 0.4 }), glow = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.4, 2.6, 4.4) });
  const h = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 2.6, 8), stone); h.position.y = 0.4; g.add(h);
  const head = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 1.5, 14), stone); head.rotation.z = Math.PI / 2; head.position.y = 1.7; g.add(head);
  for (const sx of [-1, 1]) { const c = new THREE.Mesh(new THREE.ConeGeometry(0.4, 0.5, 10), stone); c.rotation.z = -sx * Math.PI / 2; c.position.set(sx * 1.0, 1.7, 0); g.add(c); const r = new THREE.Mesh(new THREE.TorusGeometry(0.57, 0.05, 6, 20), glow); r.rotation.y = Math.PI / 2; r.position.set(sx * 0.5, 1.7, 0); g.add(r); }
  const pom = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 8), glow); pom.position.y = -0.95; g.add(pom);
  return g;
}

/* Original character: "Vaelor, the Hollow King" — horned iron visor, violet cloak, obsidian armor */
export class Hero {
  constructor(scene, style = 'king') {
    const mage = style === 'mage', storm = style === 'storm', witch = style === 'witch', titan = style === 'titan', tech = style === 'tech', voidh = style === 'void', fire = style === 'fire', nature = style === 'nature', trick = style === 'trick', ice = style === 'ice', neon = style === 'neon', aqua = style === 'aqua', mag = style === 'mag', sonic = style === 'sonic', plain = mage || storm || witch || titan || tech || voidh || fire || nature || trick || ice || neon || aqua || mag || sonic;
    this.root = new THREE.Group(); scene.add(this.root);
    this.body = new THREE.Group(); this.root.add(this.body);
    const iron = new THREE.MeshStandardMaterial({ color: 0x2b2d36, metalness: 0.9, roughness: 0.32 });
    const plate = new THREE.MeshStandardMaterial({ color: 0x4a4f5c, metalness: 0.9, roughness: 0.28 });
    const cloth = new THREE.MeshStandardMaterial({ color: 0x3a1c70, roughness: 0.85, side: THREE.DoubleSide });
    const cloth2 = new THREE.MeshStandardMaterial({ color: 0x1d0f3d, roughness: 0.9, side: THREE.DoubleSide });
    const trim = new THREE.MeshStandardMaterial({ color: 0x4fe0d0, emissive: 0x20c0b0, emissiveIntensity: 1.2, metalness: 0.5, roughness: 0.3 });
    this.glow = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.5, 0.8, 3.6) });
    const hoodMat = witch ? new THREE.MeshStandardMaterial({ color: 0x2a0710, roughness: 0.8 }) : titan ? iron : storm ? new THREE.MeshStandardMaterial({ color: 0xdfe3ea, roughness: 0.9 }) : cloth;
    if (storm) { iron.color.set(0x59647a); plate.color.set(0x8a94aa); cloth.color.set(0x24304e); cloth2.color.set(0x151c32); trim.color.set(0x66ccff); trim.emissive.set(0x2a9aff); this.glow.color.setRGB(1.3, 2.6, 4.4); }
    if (witch) { iron.color.set(0x5a0f1c); plate.color.set(0x9a1c30); cloth.color.set(0xb01030); cloth2.color.set(0x4a0614); trim.color.set(0xff5a7a); trim.emissive.set(0xff1040); this.glow.color.setRGB(3.6, 0.4, 0.9); }
    if (titan) { iron.color.set(0x6a4a96); plate.color.set(0xc9a23a); cloth.color.set(0x3a2a5a); cloth2.color.set(0x241540); trim.color.set(0xffd24a); trim.emissive.set(0xffa010); this.glow.color.setRGB(3.4, 1.0, 3.6); this.root.scale.setScalar(1.3); }
    if (tech) { iron.color.set(0x2a3a52); plate.color.set(0xdfe7f2); plate.metalness = 1; plate.roughness = 0.18; cloth.color.set(0x1d4f9a); cloth2.color.set(0x12284a); trim.color.set(0x6ee8ff); trim.emissive.set(0x20b8ff); this.glow.color.setRGB(1.5, 3.4, 4.6); }
    if (voidh) { iron.color.set(0x050508); plate.color.set(0x16161e); iron.metalness = 0.3; plate.metalness = 0.4; cloth.color.set(0x07070b); cloth2.color.set(0x030305); trim.color.set(0xffffff); trim.emissive.set(0xc8c0ff); trim.emissiveIntensity = 1.6; this.glow.color.setRGB(3.6, 3.4, 4.4); }
    if (fire) { iron.color.set(0x1a0d08); plate.color.set(0x3a1a10); cloth.color.set(0x8a1c05); cloth2.color.set(0x3a0a02); trim.color.set(0xff8a20); trim.emissive.set(0xff5a00); trim.emissiveIntensity = 1.6; this.glow.color.setRGB(4, 1.5, 0.3); }
    if (nature) { iron.color.set(0x3a2a1a); plate.color.set(0x5a7a3a); cloth.color.set(0x2a6a2a); cloth2.color.set(0x123a14); trim.color.set(0x9aff60); trim.emissive.set(0x40d020); this.glow.color.setRGB(1.4, 3.6, 0.9); }
    if (trick) { iron.color.set(0x0e2a1a); plate.color.set(0x1d4a2c); cloth.color.set(0x0f4a2a); cloth2.color.set(0x07261a); trim.color.set(0xc8a24a); trim.emissive.set(0x40ff90); trim.emissiveIntensity = 0.9; this.glow.color.setRGB(0.8, 4, 1.6); }
    if (ice) { iron.color.set(0x7fa8c8); plate.color.set(0xe8f6ff); plate.metalness = 0.3; cloth.color.set(0x9ad0f0); cloth2.color.set(0x4a7aa8); trim.color.set(0xffffff); trim.emissive.set(0x80d0ff); this.glow.color.setRGB(2.4, 3.6, 4.6); }
    if (neon) { iron.color.set(0x14081e); plate.color.set(0x2a1440); cloth.color.set(0x1a0a2e); cloth2.color.set(0x0a0414); trim.color.set(0xff40e0); trim.emissive.set(0xff20d0); trim.emissiveIntensity = 1.8; this.glow.color.setRGB(3.6, 0.8, 3.4); }
    if (aqua) { iron.color.set(0x0a3a58); plate.color.set(0x2a8ab0); cloth.color.set(0x0a5a8a); cloth2.color.set(0x053048); trim.color.set(0x80e8ff); trim.emissive.set(0x20b0ff); this.glow.color.setRGB(0.8, 3.2, 4.4); }
    if (mag) { iron.color.set(0x4a4a52); plate.color.set(0x9a9aa8); plate.metalness = 1; cloth.color.set(0x7a1818); cloth2.color.set(0x3a0a0a); trim.color.set(0xff6a30); trim.emissive.set(0xff4010); this.glow.color.setRGB(3.4, 1.6, 0.6); }
    if (sonic) { iron.color.set(0x2a2a10); plate.color.set(0xd8d040); cloth.color.set(0x1a1a1a); cloth2.color.set(0x0a0a0a); trim.color.set(0xfff040); trim.emissive.set(0xffe010); this.glow.color.setRGB(3.8, 3.6, 0.7); }
    if (mage) { iron.color.set(0xcdb880); plate.color.set(0xf1e4bd); cloth.color.set(0xefe6d2); cloth2.color.set(0x2c7c86); trim.color.set(0xffc850); trim.emissive.set(0xffa020); this.glow.color.setRGB(3.4, 2.4, 0.7); }
    const add = (p, g, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); p.add(o); return o; };

    // robe skirt (floating)
    const prof = [[0.0, 0], [0.95, 0.0], [1.15, 0.5], [0.95, 1.4], [0.7, 2.0], [0.55, 2.5]].map(([r, y]) => new THREE.Vector2(r, y));
    const robe = add(this.body, new THREE.LatheGeometry(prof, 14), cloth, 0, 0.1, 0); robe.scale.set(1, 1, 0.8);
    add(this.body, new THREE.CylinderGeometry(0.62, 0.55, 0.28, 12), iron, 0, 2.55, 0).scale.z = 0.8; // belt
    add(this.body, new THREE.BoxGeometry(0.34, 0.3, 0.12), trim, 0, 2.55, 0.5);
    // torso
    const torso = add(this.body, new THREE.CylinderGeometry(0.78, 0.6, 1.5, 10), plate, 0, 3.3, 0); torso.scale.z = 0.7;
    add(this.body, new THREE.BoxGeometry(0.5, 1.0, 0.12), trim, 0, 3.35, 0.5).material = trim;
    add(this.body, new THREE.TorusGeometry(0.72, 0.06, 6, 18), iron, 0, 3.95, 0).rotation.x = HALF();
    // pauldrons with spikes
    for (const s of [-1, 1]) {
      const pg = new THREE.Group(); pg.position.set(s * 0.98, 3.95, 0); this.body.add(pg);
      add(pg, new THREE.SphereGeometry(0.5, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.6), iron).scale.set(1.15, 1, 1);
      if (storm) { const fur = add(pg, new THREE.SphereGeometry(0.62, 10, 8), new THREE.MeshStandardMaterial({ color: 0xc9ced8, roughness: 1 }), 0, 0.1, 0); fur.scale.set(1.2, 0.8, 1.1); }
      if (!plain) { const sp = add(pg, new THREE.ConeGeometry(0.16, 0.9, 6), plate, s * 0.25, 0.45, 0); sp.rotation.z = -s * 0.5; }
      add(pg, new THREE.TorusGeometry(0.42, 0.045, 6, 16), trim, 0, 0.05, 0).rotation.x = HALF();
    }
    // head
    this.head = new THREE.Group(); this.head.position.set(0, 4.55, 0); this.body.add(this.head);
    const hood = add(this.head, new THREE.SphereGeometry(0.62, 16, 12), hoodMat, 0, 0.1, -0.05); hood.scale.set(1.05, 1.15, 1.05);
    if (!storm && !witch && !titan && !tech) add(this.head, new THREE.ConeGeometry(0.55, 0.9, 12), cloth, 0, 0.9, -0.2).rotation.x = -0.35;
    const face = add(this.head, new THREE.SphereGeometry(0.42, 16, 12), witch ? new THREE.MeshStandardMaterial({ color: 0xe9c6b2, roughness: 0.7 }) : iron, 0, 0.05, 0.22); face.scale.set(0.9, 1.1, 0.9);
    add(this.head, new THREE.BoxGeometry(0.5, 0.28, 0.2), plate, 0, -0.22, 0.43); // jaw guard
    add(this.head, new THREE.BoxGeometry(0.08, 0.5, 0.1), plate, 0, 0.05, 0.6); // nose ridge
    for (const s of [-1, 1]) {
      const eye = add(this.head, new THREE.BoxGeometry(0.2, 0.055, 0.06), this.glow, s * 0.17, 0.12, 0.6); eye.rotation.z = -s * 0.28;
      if (!plain) { const horn = add(this.head, new THREE.ConeGeometry(0.1, 0.9, 6), plate, s * 0.46, 0.65, 0.05); horn.rotation.z = -s * 0.7; horn.rotation.x = -0.2; }
    }
    add(this.head, new THREE.TorusGeometry(0.46, 0.04, 6, 16), trim, 0, 0.5, 0.2).rotation.x = HALF() - 0.2;
    // arms
    this.arms = [];
    for (const s of [-1, 1]) {
      const sh = new THREE.Group(); sh.position.set(s * 1.0, 3.9, 0); this.body.add(sh);
      const up = add(sh, new THREE.CylinderGeometry(0.2, 0.17, 0.95, 8), cloth, 0, -0.45, 0);
      const el = new THREE.Group(); el.position.set(0, -0.95, 0); sh.add(el);
      add(el, new THREE.CylinderGeometry(0.2, 0.15, 0.9, 8), plate, 0, -0.42, 0);
      add(el, new THREE.SphereGeometry(0.2, 8, 6), iron, 0, 0.0, 0);
      const hand = new THREE.Group(); hand.position.set(0, -0.95, 0); el.add(hand);
      add(hand, new THREE.BoxGeometry(0.3, 0.34, 0.2), iron, 0, -0.12, 0);
      for (let f = 0; f < 4; f++) add(hand, new THREE.BoxGeometry(0.055, 0.26, 0.06), plate, -0.1 + f * 0.067, -0.38, 0);
      const orb = add(hand, new THREE.SphereGeometry(0.14, 8, 8), this.glow, 0, -0.2, 0.14); orb.name = 'orb';
      this.arms.push({ sh, el, hand, s, up });
    }
    // cape
    const cg = new THREE.PlaneGeometry(2.2, 3.7, 8, 12); cg.translate(0, -1.85, 0);
    this.cape = new THREE.Mesh(cg, cloth2); this.cape.position.set(0, 4.15, -0.5); this.body.add(this.cape);
    this.capeBase = cg.attributes.position.array.slice();
    if (storm) {
      const beard = add(this.head, new THREE.ConeGeometry(0.36, 0.95, 8), hoodMat, 0, -0.6, 0.38); beard.rotation.x = Math.PI - 0.15;
      for (const sx of [-1, 1]) { const br = add(this.head, new THREE.ConeGeometry(0.2, 1.5, 6), hoodMat, sx * 0.25, -0.85, -0.5); br.rotation.x = Math.PI; }
      add(this.head, new THREE.TorusGeometry(0.5, 0.05, 6, 20), trim, 0, 0.45, 0.15).rotation.x = Math.PI / 2;
      this.hammer = makeHammer(); this.hammer.scale.setScalar(0.85); const hh = this.arms[1].hand; hh.add(this.hammer); this.hammer.position.set(0, -0.2, 0.05); this.hammer.rotation.set(Math.PI / 2 + 0.3, 0, 0);
    }
    if (tech) {
      robe.visible = false; this.cape.visible = false; hood.visible = false; face.visible = false;
      for (const sx of [-1, 1]) {
        add(this.body, new THREE.CylinderGeometry(0.34, 0.26, 1.3, 10), plate, sx * 0.38, 1.85, 0); add(this.body, new THREE.CylinderGeometry(0.26, 0.22, 1.2, 10), iron, sx * 0.38, 0.65, 0);
        add(this.body, new THREE.BoxGeometry(0.5, 0.3, 0.85), plate, sx * 0.38, 0.1, 0.12); add(this.body, new THREE.SphereGeometry(0.27, 8, 8), trim, sx * 0.38, 1.2, 0.1);
        const th = add(this.body, new THREE.ConeGeometry(0.12, 0.5, 8), this.glow, sx * 0.38, -0.2, 0); th.rotation.x = Math.PI;
      }
      const rc = add(this.body, new THREE.CylinderGeometry(0.34, 0.34, 0.12, 20), this.glow, 0, 3.55, 0.5); rc.rotation.x = Math.PI / 2; rc.scale.set(1, 1, 1);
      add(this.body, new THREE.TorusGeometry(0.4, 0.06, 8, 24), plate, 0, 3.55, 0.52);
      for (let i = 0; i < 3; i++) add(this.body, new THREE.BoxGeometry(0.14, 0.7, 0.1), plate, (i - 1) * 0.3, 3.0, 0.52).rotation.z = (i - 1) * 0.2;
      add(this.head, new THREE.BoxGeometry(0.86, 0.9, 0.9), plate, 0, 0.05, 0.05); add(this.head, new THREE.BoxGeometry(0.62, 0.62, 0.1), iron, 0, 0.12, 0.52);
      add(this.head, new THREE.BoxGeometry(0.4, 0.5, 0.1), plate, 0, -0.15, 0.55);
      for (const sx of [-1, 1]) { add(this.head, new THREE.BoxGeometry(0.2, 0.07, 0.06), this.glow, sx * 0.17, 0.2, 0.585); add(this.head, new THREE.BoxGeometry(0.09, 0.8, 0.85), plate, sx * 0.47, 0.05, 0.05); }
      for (const a of this.arms) { const o = a.hand.getObjectByName('orb'); if (o) { o.scale.setScalar(2.2); } add(a.hand, new THREE.CylinderGeometry(0.17, 0.2, 0.1, 12), this.glow, 0, -0.52, 0.0); }
    }
    if (voidh) {
      this.halo = new THREE.Group(); this.halo.position.set(0, 4.3, -1.6); this.body.add(this.halo);
      const dk = new THREE.MeshStandardMaterial({ color: 0x030306, roughness: 0.3, metalness: 0.6 });
      for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2, r = 2.3 + (i % 3) * 0.5, sh = add(this.halo, new THREE.ConeGeometry(0.22, 1.5 + (i % 4) * 0.35, 5), dk, Math.cos(a) * r, Math.sin(a) * r, (i % 2) * 0.4); sh.rotation.z = a - Math.PI / 2; }
      add(this.halo, new THREE.TorusGeometry(2.0, 0.05, 6, 64), this.glow);
      add(this.head, new THREE.SphereGeometry(0.2, 8, 8), this.glow, 0, 0.42, 0.52);
      add(this.body, new THREE.TorusGeometry(0.7, 0.08, 6, 18), this.glow, 0, 3.0, 0).rotation.x = Math.PI / 2;
    }
    if (fire) {
      for (let i = 0; i < 7; i++) { const a = (i - 3) * 0.32, c = add(this.head, new THREE.ConeGeometry(0.1, 0.8 + (3 - Math.abs(i - 3)) * 0.3, 6), this.glow, Math.sin(a) * 0.55, 0.55 + Math.cos(a) * 0.25, 0.0); c.rotation.z = -a; }
      for (const sx of [-1, 1]) { const pg = add(this.body, new THREE.SphereGeometry(0.62, 10, 8), trim, sx * 1.0, 4.1, 0); pg.scale.set(1.1, 0.8, 1); }
      add(this.body, new THREE.TorusGeometry(0.8, 0.09, 6, 20), this.glow, 0, 3.0, 0).rotation.x = Math.PI / 2;
    }
    if (nature) {
      for (const sx of [-1, 1]) for (let k = 0; k < 3; k++) { const an = add(this.head, new THREE.ConeGeometry(0.07, 0.9 - k * 0.15, 5), plate, sx * (0.3 + k * 0.12), 0.6 + k * 0.28, 0); an.rotation.z = -sx * (0.5 + k * 0.35); }
      for (let i = 0; i < 9; i++) { const l = add(this.body, new THREE.SphereGeometry(0.3, 8, 6), trim, Math.cos(i / 9 * 6.28) * 0.85, 4.05, Math.sin(i / 9 * 6.28) * 0.5); l.scale.set(1, 0.3, 1.6); l.rotation.y = i; }
      add(this.body, new THREE.TorusGeometry(0.75, 0.08, 6, 20), this.glow, 0, 3.0, 0).rotation.x = Math.PI / 2;
    }
    if (trick) {
      const hornM = new THREE.MeshStandardMaterial({ color: 0x120e08, metalness: 0.9, roughness: 0.25, emissive: 0x6a5010, emissiveIntensity: 0.5 });
      for (const sx of [-1, 1]) { const h = add(this.head, new THREE.TorusGeometry(1.1, 0.07, 6, 24, 2.3), hornM, sx * 0.5, 0.5, 0); h.rotation.z = sx > 0 ? 0.05 : Math.PI - 0.05 - 2.3 + 0.05; h.rotation.y = 0; h.scale.set(0.8, 1.35, 1); }
      add(this.head, new THREE.TorusGeometry(0.6, 0.08, 6, 20), hornM, 0, 0.5, 0).rotation.x = HALF();
      for (let i = 0; i < 6; i++) { const r = add(this.body, new THREE.PlaneGeometry(0.25, 2.2 + (i % 3) * 0.7), this.glow, Math.cos(i / 6 * 6.28) * 1.5, 2.6, Math.sin(i / 6 * 6.28) * 0.9); r.rotation.y = i; r.material = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.6, 3, 1.2), transparent: true, opacity: 0.45, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false }); }
    }
    if (ice) { for (let i = 0; i < 7; i++) { const a = (i - 3) * 0.38, c = add(this.head, new THREE.ConeGeometry(0.1, 0.7 + (3 - Math.abs(i - 3)) * 0.35, 5), plate, Math.sin(a) * 0.55, 0.55 + Math.cos(a) * 0.2, 0); c.rotation.z = -a; } for (const sx of [-1, 1]) add(this.body, new THREE.ConeGeometry(0.25, 1.3, 5), plate, sx * 1.1, 4.5, 0).rotation.z = -sx * 0.4; }
    if (neon) { add(this.head, new THREE.BoxGeometry(0.9, 0.22, 0.2), this.glow, 0, 0.12, 0.6); for (let i = 0; i < 5; i++) add(this.body, new THREE.BoxGeometry(0.45, 0.45, 0.45), this.glow, Math.cos(i * 1.26) * 1.7, 3 + (i % 3) * 0.7, Math.sin(i * 1.26) * 0.9).rotation.set(i, i * 2, 0); }
    if (aqua) { for (let i = -2; i <= 2; i++) { const f = add(this.head, new THREE.ConeGeometry(0.14, 0.9 - Math.abs(i) * 0.15, 4), plate, 0, 0.7 - Math.abs(i) * 0.1, -0.35 + i * 0.0); f.rotation.z = i * 0.35; f.rotation.x = -0.4; } for (const sx of [-1, 1]) add(this.body, new THREE.ConeGeometry(0.3, 1.5, 4), trim, sx * 1.3, 3.7, -0.2).rotation.z = -sx * 1.2; }
    if (mag) { const mg = new THREE.Group(); mg.position.set(0, 5.4, 0); this.head.add(mg); for (const sx of [-1, 1]) add(mg, new THREE.BoxGeometry(0.28, 1.1, 0.4), sx > 0 ? trim : plate, sx * 0.5, 0, 0); add(mg, new THREE.TorusGeometry(0.5, 0.14, 6, 14, Math.PI), plate, 0, 0.55, 0); for (const sx of [-1, 1]) add(this.body, new THREE.BoxGeometry(0.9, 0.5, 0.9), plate, sx * 1.1, 4.25, 0); }
    if (sonic) { for (const sx of [-1, 1]) { const sp = add(this.body, new THREE.BoxGeometry(0.9, 0.9, 0.5), iron, sx * 1.2, 4.1, 0.2); add(sp, new THREE.CircleGeometry(0.32, 14), this.glow, 0, 0, 0.26); } add(this.head, new THREE.TorusGeometry(0.5, 0.08, 6, 16, Math.PI), plate, 0, 0.2, 0).rotation.y = Math.PI / 2; }
    if (witch) {
      for (const sx of [-1, 1]) { const sp = add(this.head, new THREE.ConeGeometry(0.1, 1.1, 6), trim, sx * 0.4, 0.8, 0.05); sp.rotation.z = -sx * 0.55; const sp2 = add(this.head, new THREE.ConeGeometry(0.08, 0.7, 6), trim, sx * 0.18, 0.9, 0.1); sp2.rotation.z = -sx * 0.25; }
      add(this.head, new THREE.ConeGeometry(0.1, 0.9, 6), trim, 0, 0.95, 0.1);
      const hr = add(this.head, new THREE.SphereGeometry(0.6, 12, 10), hoodMat, 0, 0.0, -0.25); hr.scale.set(1.05, 1.4, 1);
      for (const sx of [-1, 1]) { const lk = add(this.head, new THREE.ConeGeometry(0.22, 1.7, 6), hoodMat, sx * 0.45, -0.6, -0.1); lk.rotation.x = Math.PI; }
      const gem = add(this.head, new THREE.SphereGeometry(0.09, 8, 8), this.glow, 0, 0.45, 0.5);
      for (const a of this.arms) { const o = a.hand.getObjectByName('orb'); if (o) o.scale.setScalar(1.8); }
    }
    if (titan) {
      add(this.head, new THREE.BoxGeometry(0.75, 0.55, 0.5), iron, 0, -0.25, 0.3);
      for (const sx of [-1, 1]) { const f = add(this.head, new THREE.BoxGeometry(0.12, 0.5, 0.1), plate, sx * 0.3, 0.45, 0.45); f.rotation.z = sx * 0.4; }
      add(this.head, new THREE.CylinderGeometry(0.55, 0.62, 0.35, 12), plate, 0, 0.55, -0.05);
      const gl = this.arms[0].hand; add(gl, new THREE.BoxGeometry(0.46, 0.5, 0.34), plate, 0, -0.2, 0);
      const gc = [0xff2a40, 0xffe030, 0x40ff60, 0x40a0ff, 0xff8030, 0xb040ff];
      gc.forEach((c, i) => add(gl, new THREE.SphereGeometry(0.07, 8, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(2.2) }), -0.17 + (i % 3) * 0.17, -0.05 - Math.floor(i / 3) * 0.17, 0.19));
    }
    if (mage) {
      add(this.head, new THREE.SphereGeometry(0.09, 10, 8), this.glow, 0, 0.42, 0.58);
      this.halo = new THREE.Group(); this.halo.position.set(0, 4.3, -1.3); this.body.add(this.halo);
      for (const [r, tb] of [[2.7, 0.08], [2.05, 0.05]]) add(this.halo, new THREE.TorusGeometry(r, tb, 8, 64), trim);
      for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, b = add(this.halo, new THREE.BoxGeometry(0.26, 0.5, 0.08), this.glow, Math.cos(a) * 2.4, Math.sin(a) * 2.4, 0); b.rotation.z = a; }
      add(this.body, new THREE.TorusGeometry(0.66, 0.1, 6, 18), trim, 0, 3.0, 0).rotation.x = Math.PI / 2;
    }
    this.t = 0; this.cast = 0; this.castTarget = 0; this.lean = new THREE.Vector2();
    this.vel = new THREE.Vector3(); this.aimDir = new THREE.Vector3(0, 0, -1);
    this._v = new THREE.Vector3();
    this.light = new THREE.PointLight(0xaa55ff, 0, 30, 2); this.body.add(this.light); this.light.position.set(0, 3.5, 1.5);
  }
  setCasting(on, color) { this.castTarget = on ? 1 : 0; if (color) { this.glow.color.setRGB(...color); this.light.color.setRGB(color[0] / 3, color[1] / 3, color[2] / 3); } }
  handPos(i = 2) {
    if (i === 2) { const a = this.handPos(0), b = this.handPos(1); return a.add(b).multiplyScalar(0.5); }
    const h = this.arms[i].hand; h.updateWorldMatrix(true, false); return h.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, 0, 0));
  }
  update(dt, yaw, moveVel, aimPoint) {
    this.t += dt; this.cast += (this.castTarget - this.cast) * Math.min(1, dt * 10);
    // face yaw: toward camera yaw
    let dy = yaw - this.root.rotation.y; dy = Math.atan2(Math.sin(dy), Math.cos(dy));
    this.root.rotation.y += dy * Math.min(1, dt * 9);
    this.body.position.y = Math.sin(this.t * 2) * 0.18;
    // lean with velocity (local)
    const cy = Math.cos(-this.root.rotation.y), sy = Math.sin(-this.root.rotation.y);
    const lx = moveVel.x * cy - moveVel.z * sy, lz = moveVel.x * sy + moveVel.z * cy;
    this.lean.x += ((-lz / 90) - this.lean.x) * Math.min(1, dt * 6); this.lean.y += ((-lx / 90) - this.lean.y) * Math.min(1, dt * 6);
    this.body.rotation.x = this.lean.x * 0.9 + 0.0; this.body.rotation.z = this.lean.y * 0.9;
    // arms
    const c = this.cast;
    for (const a of this.arms) {
      const idle = Math.sin(this.t * 2 + a.s) * 0.06;
      a.sh.rotation.z = THREE.MathUtils.lerp(a.s * 0.25 + idle, a.s * 0.12, c);
      a.sh.rotation.x = THREE.MathUtils.lerp(0.1, -1.45, c);
      a.el.rotation.x = THREE.MathUtils.lerp(-0.25, -0.15, c);
    }
    // cape wave
    const pos = this.cape.geometry.attributes.position, base = this.capeBase;
    const speed = Math.min(1, moveVel.length() / 60);
    for (let i = 0; i < pos.count; i++) {
      const x = base[i * 3], y = base[i * 3 + 1]; const k = Math.min(1, -y / 3.7);
      pos.array[i * 3 + 2] = base[i * 3 + 2] + k * (0.35 + speed * 1.4) + Math.sin(this.t * 3 + y * 1.6 + x) * 0.16 * k;
      pos.array[i * 3] = x + Math.sin(this.t * 2 + y) * 0.08 * k;
    }
    pos.needsUpdate = true; this.cape.geometry.computeVertexNormals();
    this.light.intensity = this.cast * 40; if (this.halo) { this.halo.rotation.z += dt * (0.5 + this.cast * 2.5); }
  }
}
function HALF() { return Math.PI / 2; }
