import * as THREE from 'three';

export function makeHammer() {
  const g = new THREE.Group(), stone = new THREE.MeshStandardMaterial({ color: 0x4a5160, metalness: 0.6, roughness: 0.4 }), glow = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.4, 2.6, 4.4) });
  const h = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 2.6, 8), stone); h.position.y = 0.4; g.add(h);
  const head = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 1.5, 14), stone); head.rotation.z = Math.PI / 2; head.position.y = 1.7; g.add(head);
  for (const sx of [-1, 1]) { const c = new THREE.Mesh(new THREE.ConeGeometry(0.4, 0.5, 10), stone); c.rotation.z = -sx * Math.PI / 2; c.position.set(sx * 1.0, 1.7, 0); g.add(c); const r = new THREE.Mesh(new THREE.TorusGeometry(0.57, 0.05, 6, 20), glow); r.rotation.y = Math.PI / 2; r.position.set(sx * 0.5, 1.7, 0); g.add(r); }
  const pom = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 8), glow); pom.position.y = -0.95; g.add(pom);
  return g;
}

const STY = {
  king: { skin: 0xd6a384, hair: null, helm: 'visor', coat: true },
  mage: { skin: 0xd9a47e, hair: 0x2a1a10, hairStyle: 'short', coat: true, eye: 0x2a6a8a },
  storm: { skin: 0xe2b896, hair: 0xe6dcc0, hairStyle: 'long', eye: 0x4a8ad0 },
  witch: { skin: 0xe9c6b2, hair: 0x5a0816, hairStyle: 'long', coat: true, eye: 0x20a060 },
  titan: { skin: 0x9a68ac, hair: null, helm: 'iron', eye: 0xe0a020 },
  tech: { skin: 0xc89a78, helm: 'full', noCape: true },
  void: { skin: 0x2e2e36, hair: null, helm: 'hood', glowEyes: true, coat: true },
  fire: { skin: 0xb87050, hair: 0xff6a10, hairStyle: 'spiky', glowEyes: true },
  nature: { skin: 0xa88458, hair: 0x2f6a24, hairStyle: 'long', coat: true, eye: 0x50b030 },
  trick: { skin: 0xe9d3c4, hair: 0x0a0a0a, hairStyle: 'long', coat: true, eye: 0x30c070 },
  ice: { skin: 0xe6eff7, hair: 0xd4f2ff, hairStyle: 'long', eye: 0x70c8ff, coat: true },
  neon: { skin: 0xd8a890, hair: 0xff40e0, hairStyle: 'spiky', glowEyes: true, noCape: true },
  aqua: { skin: 0x8cc4c8, hair: 0x0a5a8a, hairStyle: 'long', eye: 0x40d0ff },
  mag: { skin: 0xc89a78, hair: 0x808088, hairStyle: 'short', eye: 0x806040 },
  sonic: { skin: 0xb48458, hair: 0x181818, hairStyle: 'mohawk', eye: 0x806020, noCape: true },
};
const GENSTY = {
  15: { skin: 0xe0b898, hair: 0xdfe8ef, hairStyle: 'long', eye: 0x70b0e0, coat: true },
  16: { skin: 0x8a7a90, hair: null, helm: 'hood', glowEyes: true, coat: true },
  17: { skin: 0xd8a070, hair: 0xffd060, hairStyle: 'spiky', glowEyes: true, noCape: true },
  18: { skin: 0x8a9a50, hair: 0x3a4a1a, hairStyle: 'mohawk', eye: 0xc0e030 },
  19: { skin: 0xe8d8d8, hair: 0x1a0508, hairStyle: 'long', glowEyes: true, coat: true },
  20: { skin: 0x9a8aa8, hair: null, eye: 0xa080ff, coat: true },
  21: { skin: 0xcfcab0, hair: null, glowEyes: true, coat: true },
  22: { skin: 0xb48050, hair: 0x1a1008, hairStyle: 'short', helm: 'hood', coat: true },
  23: { skin: 0xc8b0e8, hair: 0x3a3aff, hairStyle: 'long', glowEyes: true },
  25: { skin: 0xd8b898, hair: 0xe8e8f0, hairStyle: 'long', glowEyes: true, coat: true },
  24: { skin: 0xe0c0a0, hair: 0x101010, hairStyle: 'mohawk', eye: 0x202020, noCape: true },
};
const GEN = {
  15: [0x5a7a8a, 0xdfe8ef, 0x4a6a8a, 0x22344a, 0xaee8ff, [2.2, 3.4, 4.4], 'wings'],
  16: [0x121018, 0x2a2438, 0x1a1424, 0x08060e, 0x9a60ff, [1.6, 0.5, 3.6], 'hood'],
  17: [0xb89a50, 0xf0d070, 0xe8b040, 0x8a5a20, 0xfff0a0, [4, 3.4, 1], 'halo'],
  18: [0x4a4a30, 0x7a6a40, 0x5a6a24, 0x2a3010, 0xa0e040, [1.6, 3.4, 0.5], 'spikes'],
  19: [0x2a0a12, 0x5a1020, 0x7a0a1a, 0x30050c, 0xff2040, [4, 0.3, 0.7], 'wings'],
  20: [0x303848, 0x6a7a98, 0x2a2a50, 0x14143a, 0xa080ff, [2, 1.4, 4.4], 'orbs'],
  21: [0xc8c4b0, 0x8a8a78, 0x2a3a2a, 0x10180e, 0x60ffa0, [0.6, 3.6, 1.6], 'horns'],
  22: [0x9a7a4a, 0xd8b878, 0xb8844a, 0x6a4a28, 0xffd070, [3.6, 2.6, 0.8], 'hood'],
  23: [0x1a1a3a, 0x3a3a7a, 0x20206a, 0x0a0a2a, 0xffe0ff, [3.6, 2.8, 4.4], 'crown'],
  25: [0x2a1a40, 0xd8b868, 0x3a2a6a, 0x180e38, 0xffe8a0, [3.4, 2.6, 4.2], 'halo'],
  24: [0x2a2c30, 0xaab0b8, 0x7a1a1a, 0x2a0a0a, 0xffffff, [3.4, 3.4, 4], 'spikes'],
};
/* Original character: "Vaelor, the Hollow King" — horned iron visor, violet cloak, obsidian armor */
export class Hero {
  constructor(scene, style = 'king') {
    const mage = style === 'mage', storm = style === 'storm', witch = style === 'witch', titan = style === 'titan', tech = style === 'tech', voidh = style === 'void', fire = style === 'fire', nature = style === 'nature', trick = style === 'trick', ice = style === 'ice', neon = style === 'neon', aqua = style === 'aqua', mag = style === 'mag', sonic = style === 'sonic', gen = /^g\d+$/.test(style), plain = gen || mage || storm || witch || titan || tech || voidh || fire || nature || trick || ice || neon || aqua || mag || sonic;
    this.root = new THREE.Group(); scene.add(this.root);
    this.body = null;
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
    if (gen) { const G = GEN[+style.slice(1)]; iron.color.set(G[0]); plate.color.set(G[1]); cloth.color.set(G[2]); cloth2.color.set(G[3]); trim.color.set(G[4]); trim.emissive.set(G[4]); this.glow.color.setRGB(...G[5]);
    }
    if (mage) { iron.color.set(0xcdb880); plate.color.set(0xf1e4bd); cloth.color.set(0xefe6d2); cloth2.color.set(0x2c7c86); trim.color.set(0xffc850); trim.emissive.set(0xffa020); this.glow.color.setRGB(3.4, 2.4, 0.7); }
    const add = (p, g, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); p.add(o); return o; };

    /* ================= realistic human skeleton (metres, 1.8 m tall) ================= */
    const ST = STY[style] || (gen ? GENSTY[+style.slice(1)] : STY.king);
    const skin = new THREE.MeshStandardMaterial({ color: ST.skin, roughness: 0.62, metalness: 0 });
    const hairM = new THREE.MeshStandardMaterial({ color: ST.hair || 0x222222, roughness: 0.55, metalness: 0.1 });
    const suit = cloth, eyeW = new THREE.MeshStandardMaterial({ color: 0xf4f0ea, roughness: 0.3 });
    const eyeI = ST.glowEyes ? this.glow : new THREE.MeshStandardMaterial({ color: ST.eye || 0x3a2a1a, roughness: 0.25 });
    const caps = (r, len, mat, parent, y = 0) => { const m = new THREE.Mesh(new THREE.CapsuleGeometry(r, Math.max(0.001, len - 2 * r), 6, 14), mat); m.position.y = y; parent.add(m); return m; };
    const G = (parent, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; };
    this.pelvis = G(this.root, 0, 0.95, 0); this.spine = G(this.pelvis, 0, 0.1, 0); this.chest = G(this.spine, 0, 0.2, 0); this.neck = G(this.chest, 0, 0.25, 0); this.headG = G(this.neck, 0, 0.12, 0);
    // pelvis + hips
    { const pv = new THREE.Mesh(new THREE.SphereGeometry(0.17, 18, 12), suit); pv.scale.set(1.05, 0.62, 0.7); pv.position.y = -0.04; this.pelvis.add(pv); const belt = new THREE.Mesh(new THREE.TorusGeometry(0.155, 0.022, 8, 24), iron); belt.rotation.x = Math.PI / 2; belt.scale.set(1.05, 0.72, 1); belt.position.y = 0.06; this.pelvis.add(belt); const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.05, 0.02), trim); buckle.position.set(0, 0.06, 0.115); this.pelvis.add(buckle); }
    // abdomen + chest
    { const ab = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.15, 0.24, 18), suit); ab.scale.z = 0.68; ab.position.y = -0.06; this.spine.add(ab);
      const prof = [[0.145, -0.19], [0.155, -0.1], [0.178, 0.03], [0.192, 0.14], [0.178, 0.23], [0.1, 0.285], [0.055, 0.3]].map(([r, y]) => new THREE.Vector2(r, y));
      const rib = new THREE.Mesh(new THREE.LatheGeometry(prof, 22), suit); rib.scale.set(1.12, 1, 0.66); this.chest.add(rib);
      const cp = new THREE.Mesh(new THREE.SphereGeometry(0.205, 22, 14, Math.PI / 2 - 1.15, 2.3, 0.45, 1.25), plate); cp.scale.set(1.1, 1.05, 0.7); cp.position.set(0, -0.02, 0.01); this.chest.add(cp);
      const em = new THREE.Mesh(new THREE.CircleGeometry(0.03, 14), trim); em.position.set(0, 0.07, 0.151); this.chest.add(em);
      for (const sx of [-1, 1]) { const tr = new THREE.Mesh(new THREE.SphereGeometry(0.09, 14, 10), suit); tr.scale.set(1.2, 0.8, 0.8); tr.position.set(sx * 0.11, 0.255, -0.01); this.chest.add(tr); } }
    // neck + head
    { const nk = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.056, 0.16, 12), skin); nk.position.y = -0.04; this.neck.add(nk);
      this.skull = new THREE.Group(); this.headG.add(this.skull);
      const sk = new THREE.Mesh(new THREE.SphereGeometry(0.1, 24, 18), skin); sk.scale.set(0.94, 1.17, 1.05); sk.position.set(0, 0.02, -0.005); this.skull.add(sk);
      const jaw = new THREE.Mesh(new THREE.SphereGeometry(0.075, 18, 12), skin); jaw.scale.set(1.0, 0.85, 1.0); jaw.position.set(0, -0.065, 0.025); this.skull.add(jaw);
      const chin = new THREE.Mesh(new THREE.SphereGeometry(0.03, 12, 8), skin); chin.position.set(0, -0.115, 0.06); this.skull.add(chin);
      const nose = new THREE.Mesh(new THREE.ConeGeometry(0.017, 0.05, 8), skin); nose.rotation.x = Math.PI / 2 + 0.25; nose.position.set(0, -0.012, 0.108); this.skull.add(nose);
      for (const sx of [-1, 1]) {
        const ear = new THREE.Mesh(new THREE.SphereGeometry(0.026, 10, 8), skin); ear.scale.set(0.35, 1, 0.7); ear.position.set(sx * 0.094, 0.0, -0.005); this.skull.add(ear);
        const ew = new THREE.Mesh(new THREE.SphereGeometry(0.0155, 10, 8), eyeW); ew.scale.set(1.15, 0.78, 0.6); ew.position.set(sx * 0.037, 0.022, 0.095); this.skull.add(ew);
        const ir = new THREE.Mesh(new THREE.SphereGeometry(0.0085, 10, 8), eyeI); ir.position.set(sx * 0.037, 0.022, 0.1); this.skull.add(ir);
        const br = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.007, 0.012), hairM); br.position.set(sx * 0.037, 0.048, 0.098); br.rotation.z = -sx * 0.18; this.skull.add(br);
      }
      const mouth = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.005, 0.01), new THREE.MeshStandardMaterial({ color: 0x8a4a48, roughness: 0.5 })); mouth.position.set(0, -0.06, 0.098); this.skull.add(mouth);
      const hs = ST.hairStyle;
      if (hs && hs !== 'bald') { const cap = new THREE.Mesh(new THREE.SphereGeometry(0.106, 22, 14, 0, Math.PI * 2, 0, Math.PI * 0.52), hairM); cap.scale.set(0.97, 1.2, 1.09); cap.position.set(0, 0.025, -0.012); cap.rotation.x = -0.18; this.skull.add(cap); }
      if (hs === 'long') { const back = new THREE.Mesh(new THREE.CapsuleGeometry(0.075, 0.22, 6, 12), hairM); back.scale.set(1.15, 1, 0.55); back.position.set(0, -0.1, -0.08); this.skull.add(back); this.hairTail = back; }
      if (hs === 'spiky') for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283, c = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.12, 5), hairM); c.position.set(Math.cos(a) * 0.065, 0.135, Math.sin(a) * 0.065 - 0.01); c.rotation.set(Math.sin(a) * 0.6, 0, -Math.cos(a) * 0.6); this.skull.add(c); }
      if (hs === 'mohawk') for (let i = 0; i < 6; i++) { const c = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.1, 5), hairM); c.position.set(0, 0.14, 0.07 - i * 0.027); c.rotation.x = -0.1 - i * 0.07; this.skull.add(c); }
      if (ST.helm === 'visor') { const sh = new THREE.Mesh(new THREE.SphereGeometry(0.112, 22, 14, 0, Math.PI * 2, 0, Math.PI * 0.62), iron); sh.scale.set(0.99, 1.2, 1.1); sh.position.set(0, 0.022, -0.008); this.skull.add(sh); const fp = new THREE.Mesh(new THREE.SphereGeometry(0.108, 18, 12, Math.PI / 2 - 0.95, 1.9, 1.0, 0.85), iron); fp.scale.set(0.97, 1.2, 1.1); fp.position.set(0, 0.022, -0.004); this.skull.add(fp); for (const sx of [-1, 1]) { const sl = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.011, 0.012), this.glow); sl.position.set(sx * 0.04, 0.026, 0.112); sl.rotation.z = -sx * 0.25; this.skull.add(sl); } }
      if (ST.helm === 'hood') { const hd = new THREE.Mesh(new THREE.SphereGeometry(0.118, 22, 16, 0, Math.PI * 2, 0, Math.PI * 0.78), cloth2); hd.scale.set(1.0, 1.28, 1.12); hd.position.set(0, 0.0, -0.03); hd.rotation.x = -0.2; this.skull.add(hd); const pk = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.2, 10), cloth2); pk.position.set(0, 0.005, -0.15); pk.rotation.x = -1.9; this.skull.add(pk); }
      if (ST.helm === 'iron') { const sh = new THREE.Mesh(new THREE.SphereGeometry(0.113, 22, 14, 0, Math.PI * 2, 0, Math.PI * 0.6), iron); sh.scale.set(1, 1.2, 1.1); sh.position.set(0, 0.022, -0.008); this.skull.add(sh); }
      if (ST.helm === 'full') this.skull.visible = false;
    }
    // legacy-scale mount points so style-specific accessories keep their layout
    this.head = new THREE.Group(); this.head.scale.setScalar(0.22); this.headG.add(this.head);
    this.body = new THREE.Group(); this.body.scale.setScalar(0.3); this.body.position.y = -1.0; this.chest.add(this.body);
    const robe = { visible: true }, hood = { visible: true }, face = { visible: true };
    // limbs
    this.arms = []; this.legs = [];
    for (const s of [-1, 1]) {
      const sh = G(this.chest, s * 0.205, 0.17, 0), up = caps(0.05, 0.31, suit, sh, -0.155);
      const sd = new THREE.Mesh(new THREE.SphereGeometry(0.075, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.62), plate); sd.scale.set(1.15, 0.9, 1.05); sd.position.set(s * 0.025, 0.03, 0); sh.add(sd);
      const el = G(sh, 0, -0.31, 0); const ej = new THREE.Mesh(new THREE.SphereGeometry(0.043, 12, 10), suit); el.add(ej);
      const fa = caps(0.041, 0.27, skin, el, -0.135); const br = caps(0.047, 0.17, plate, el, -0.15);
      const hand = G(el, 0, -0.27, 0), hl = G(hand); hl.scale.setScalar(0.3);
      const palm = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.09, 0.034), skin); palm.position.y = -0.05; hand.add(palm);
      const fingers = [];
      for (let f = 0; f < 4; f++) { const f1 = G(hand, -0.032 + f * 0.0215, -0.095, 0); caps(0.0095, 0.045, skin, f1, -0.0225); const f2 = G(f1, 0, -0.045, 0); caps(0.0085, 0.036, skin, f2, -0.018); fingers.push([f1, f2]); }
      const th = G(hand, -s * 0.045, -0.03, 0.005); th.rotation.z = s * 0.6; caps(0.011, 0.05, skin, th, -0.025); const th2 = G(th, 0, -0.05, 0); caps(0.0095, 0.035, skin, th2, -0.017); fingers.push([th, th2]);
      const orb = new THREE.Mesh(new THREE.SphereGeometry(0.035, 10, 8), this.glow); orb.position.set(0, -0.11, 0.045); orb.name = 'orb'; hand.add(orb);
      const tip = G(hand, 0, -0.11, 0.0);
      this.arms.push({ sh, el, hand, hl, s, up, fingers, tip, q: new THREE.Quaternion() });
      const hip = G(this.pelvis, s * 0.092, -0.03, 0); caps(0.078, 0.46, suit, hip, -0.23);
      const kn = G(hip, 0, -0.46, 0); const kj = new THREE.Mesh(new THREE.SphereGeometry(0.058, 12, 10), suit); kn.add(kj);
      caps(0.057, 0.45, iron, kn, -0.225); const gd = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.16, 0.05), plate); gd.position.set(0, -0.1, 0.045); kn.add(gd);
      const an = G(kn, 0, -0.45, 0); const ft = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.07, 0.25), iron); ft.position.set(0, -0.0, 0.06); an.add(ft); const toe = new THREE.Mesh(new THREE.SphereGeometry(0.05, 12, 8), iron); toe.scale.set(1, 0.7, 1); toe.position.set(0, -0.005, 0.175); an.add(toe);
      this.legs.push({ hip, kn, an, s });
    }
    this.hipsY = 0.95;
    // coat tails / robe for caster styles
    if (ST.coat) { const prof = [[0.18, 0], [0.22, -0.2], [0.27, -0.42], [0.31, -0.6]].map(([r, y]) => new THREE.Vector2(r, y)); const co = new THREE.Mesh(new THREE.LatheGeometry(prof, 18), cloth); co.scale.set(1, 1, 0.78); co.position.y = 0.02; this.pelvis.add(co); this.coat = co; }
    // cape (cloth simulation, hangs in world space)
    this.capeLen = ST.noCape ? 0 : 1.05;
    const cg = new THREE.PlaneGeometry(0.62, 1, 6, 12); cg.translate(0, -0.5, 0);
    this.cape = new THREE.Mesh(cg, cloth2); this.cape.position.set(0, 0.2, -0.11); this.cape.visible = !ST.noCape; this.chest.add(this.cape);
    this.capeBase = cg.attributes.position.array.slice();
    if (storm) {
      const beard = add(this.head, new THREE.ConeGeometry(0.36, 0.95, 8), hoodMat, 0, -0.6, 0.38); beard.rotation.x = Math.PI - 0.15;
      for (const sx of [-1, 1]) { const br = add(this.head, new THREE.ConeGeometry(0.2, 1.5, 6), hoodMat, sx * 0.25, -0.85, -0.5); br.rotation.x = Math.PI; }
      add(this.head, new THREE.TorusGeometry(0.5, 0.05, 6, 20), trim, 0, 0.45, 0.15).rotation.x = Math.PI / 2;
      this.hammer = makeHammer(); this.hammer.scale.setScalar(0.85); const hh = this.arms[1].hl; hh.add(this.hammer); this.hammer.position.set(0, -0.2, 0.05); this.hammer.rotation.set(Math.PI / 2 + 0.3, 0, 0);
    }
    if (tech) {
      robe.visible = false; this.cape.visible = false; hood.visible = false; face.visible = false;
      for (const L of this.legs) { const th = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.12, 8), this.glow); th.rotation.x = Math.PI; th.position.set(0, -0.05, -0.02); L.an.add(th); }
      const rc = add(this.body, new THREE.CylinderGeometry(0.34, 0.34, 0.12, 20), this.glow, 0, 3.55, 0.5); rc.rotation.x = Math.PI / 2; rc.scale.set(1, 1, 1);
      add(this.body, new THREE.TorusGeometry(0.4, 0.06, 8, 24), plate, 0, 3.55, 0.52);
      for (let i = 0; i < 3; i++) add(this.body, new THREE.BoxGeometry(0.14, 0.7, 0.1), plate, (i - 1) * 0.3, 3.0, 0.52).rotation.z = (i - 1) * 0.2;
      add(this.head, new THREE.BoxGeometry(0.86, 0.9, 0.9), plate, 0, 0.05, 0.05); add(this.head, new THREE.BoxGeometry(0.62, 0.62, 0.1), iron, 0, 0.12, 0.52);
      add(this.head, new THREE.BoxGeometry(0.4, 0.5, 0.1), plate, 0, -0.15, 0.55);
      for (const sx of [-1, 1]) { add(this.head, new THREE.BoxGeometry(0.2, 0.07, 0.06), this.glow, sx * 0.17, 0.2, 0.585); add(this.head, new THREE.BoxGeometry(0.09, 0.8, 0.85), plate, sx * 0.47, 0.05, 0.05); }
      for (const a of this.arms) { const o = a.hand.getObjectByName('orb'); if (o) { o.scale.setScalar(2.2); } add(a.hl, new THREE.CylinderGeometry(0.17, 0.2, 0.1, 12), this.glow, 0, -0.45, 0.0); }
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
    if (gen) { const G = GEN[+style.slice(1)], k = G[6];
      if (k === 'halo') { add(this.head, new THREE.TorusGeometry(0.9, 0.08, 6, 24), this.glow, 0, 0.9, -0.2).rotation.x = Math.PI / 2; for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283; add(this.head, new THREE.ConeGeometry(0.08, 0.5, 4), this.glow, Math.cos(a) * 1.1, 0.9, Math.sin(a) * 1.1 - 0.2).rotation.set(Math.sin(a) * 1.57, 0, -Math.cos(a) * 1.57); } }
      if (k === 'hood') { add(this.head, new THREE.ConeGeometry(0.95, 1.6, 8), cloth2, 0, 0.55, -0.15); for (let i = 0; i < 5; i++) add(this.body, new THREE.ConeGeometry(0.16, 1.8 + i * 0.2, 4), cloth2, (i - 2) * 0.55, 2.6, -0.8).rotation.x = Math.PI; }
      if (k === 'horns') { for (const sx of [-1, 1]) { add(this.head, new THREE.ConeGeometry(0.2, 1.6, 6), plate, sx * 0.55, 0.9, 0).rotation.z = -sx * 0.5; add(this.body, new THREE.ConeGeometry(0.3, 1.2, 5), plate, sx * 1.15, 4.4, 0).rotation.z = -sx * 0.9; } }
      if (k === 'crown') { for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283, c = add(this.head, new THREE.ConeGeometry(0.1, 0.55 + (i % 2) * 0.35, 4), trim, Math.cos(a) * 0.55, 0.7, Math.sin(a) * 0.55); } }
      if (k === 'wings') { for (const sx of [-1, 1]) for (let i = 0; i < 4; i++) { const w = add(this.body, new THREE.BoxGeometry(0.2, 0.15, 2.6 - i * 0.4), cloth, sx * (1.0 + i * 0.5), 3.9 - i * 0.35, -0.9); w.rotation.set(0.5, sx * (0.4 + i * 0.2), sx * (0.5 + i * 0.1)); } }
      if (k === 'spikes') { for (let i = 0; i < 6; i++) { const a = -1.2 + i * 0.48; add(this.body, new THREE.ConeGeometry(0.16, 1.0 + (i % 2) * 0.5, 5), plate, Math.sin(a) * 1.3, 4.5 + Math.cos(a) * 0.4, -0.35).rotation.z = -a; } }
      if (k === 'orbs') { for (let i = 0; i < 4; i++) { const a = i * 1.57; add(this.body, new THREE.SphereGeometry(0.3, 10, 8), this.glow, Math.cos(a) * 1.6, 3.2 + Math.sin(a) * 0.6, Math.sin(a) * 1.0); } add(this.head, new THREE.BoxGeometry(0.9, 0.18, 0.2), this.glow, 0, 0.1, 0.6); }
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
      const gl = this.arms[0].hl; add(gl, new THREE.BoxGeometry(0.46, 0.5, 0.34), plate, 0, -0.2, 0);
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
    const h = this.arms[i].tip; h.updateWorldMatrix(true, false); return h.getWorldPosition(new THREE.Vector3());
  }
  update(dt, yaw, moveVel, aimPoint) {
    const M = THREE.MathUtils, t = (this.t += dt), k = f => Math.min(1, dt * f);
    const prevT = this._castPrev || 0; if (this.castTarget > 0.5 && prevT <= 0.5) this.kick = 1; this._castPrev = this.castTarget; this.kick = Math.max(0, (this.kick || 0) - dt * 4);
    this.cast += (this.castTarget - this.cast) * k(9); const c = this.cast;
    // face the camera heading
    let dy = yaw - this.root.rotation.y; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); this.root.rotation.y += dy * k(10);
    const ry = this.root.rotation.y, fx = Math.sin(ry), fz = Math.cos(ry);
    const fv = moveVel.x * fx + moveVel.z * fz, sv = moveVel.x * fz - moveVel.z * fx, vy = moveVel.y, sp = Math.hypot(moveVel.x, moveVel.z);
    const air = this.air === undefined ? 5 : this.air, onG = air < 0.45 ? 1 : 0; this.gw = (this.gw ?? onG) + (onG - (this.gw ?? onG)) * k(8); const gw = this.gw, fw = 1 - gw;
    this.sm = this.sm || { fv: 0, sv: 0, vy: 0, sp: 0 }; for (const q of ['fv', 'sv', 'vy', 'sp']) this.sm[q] += ((q === 'fv' ? fv : q === 'sv' ? sv : q === 'vy' ? vy : sp) - this.sm[q]) * k(5);
    const S = this.sm, run = M.clamp((S.sp - 3) / 9, 0, 1), amp = M.clamp(S.sp / 3, 0, 1) * gw;
    this.ph = (this.ph || 0) + dt * Math.PI * 2 * (1.5 + Math.min(S.sp, 14) * 0.12) * (amp > 0.02 ? 1 : 0.2);
    const ph = this.ph, br = Math.sin(t * 1.9);
    // ---- body pose: ground gait vs. flight ----
    const fast = M.clamp(S.fv / 80, -0.4, 1), pitch = fw * (fast > 0 ? fast * 1.25 : fast * 0.5) + fw * M.clamp(-S.vy / 120, -0.25, 0.25) * 0 + gw * (run * 0.28 + amp * 0.05);
    const roll = -fw * M.clamp(S.sv / 70, -1, 1) * 0.55 + gw * M.clamp(-S.sv / 20, -1, 1) * 0.1;
    this.land = Math.max(0, (this.land || 0) - dt * 3); if (this._wasAir && onG) this.land = 1; this._wasAir = !onG;
    const hover = Math.sin(t * 1.7) * 0.035 * fw;
    this.pelvis.position.y = this.hipsY + hover - gw * (amp * (0.012 + 0.03 * run) * (1 - Math.abs(Math.cos(ph))) * 2 + this.land * 0.12) + gw * (-0.04 * (1 - amp));
    this.pelvis.position.x = gw * (1 - amp) * Math.sin(t * 0.5) * 0.012;
    this.pelvis.rotation.set(pitch, gw * Math.sin(ph) * 0.12 * amp, roll + gw * (1 - amp) * Math.sin(t * 0.5) * 0.02);
    this.spine.rotation.set(-pitch * 0.18 + 0.02 * br + this.land * 0.1, -gw * Math.sin(ph) * 0.16 * amp, 0);
    // legs
    for (const L of this.legs) {
      const i = L.s > 0 ? 1 : 0, pl = ph + Math.PI * i, s = Math.sin(pl), cs = Math.cos(pl);
      const gh = -s * (0.32 + 0.55 * run) * amp - (1 - amp) * 0.03, gk = amp * (0.12 + (0.55 + 0.85 * run) * Math.max(0, cs)) + (1 - amp) * (0.06 + this.land * 0.5) + this.land * 0.25, ga = amp * (s * 0.2) * 0.8 + 0.0;
      const fh = 0.12 - M.clamp(S.fv / 60, 0, 1) * 0.1 + Math.sin(t * 1.3 + i * 2) * 0.05 * (1 - Math.min(1, Math.abs(fast) * 2)), fk = 0.22 + (1 - Math.min(1, Math.abs(fast))) * 0.28 + Math.sin(t * 1.6 + i) * 0.05, fa = 0.55;
      L.hip.rotation.x += ((gw * gh + fw * fh) - L.hip.rotation.x) * k(14); L.hip.rotation.z += ((L.s * (0.03 + fw * 0.05 + gw * 0.02 * (1 - amp))) - L.hip.rotation.z) * k(10);
      L.kn.rotation.x += ((gw * gk + fw * fk) - L.kn.rotation.x) * k(14); L.an.rotation.x += ((gw * (ga - gk * 0.35 + 0.05) + fw * fa) - L.an.rotation.x) * k(12);
    }
    // aim vectors in chest space
    this.chest.updateWorldMatrix(true, false); const inv = this._inv || (this._inv = new THREE.Matrix4()); inv.copy(this.chest.matrixWorld).invert();
    const aimL = aimPoint ? this._v.copy(aimPoint).applyMatrix4(inv) : this._v.set(0, 0, 5);
    const ay = Math.atan2(aimL.x, aimL.z), horiz = Math.hypot(aimL.x, aimL.z) || 1, ap = Math.atan2(aimL.y, horiz);
    this.chest.rotation.set(0.03 * br - this.kick * 0.1 * c, M.clamp(ay, -0.9, 0.9) * 0.35 * c + gw * Math.sin(ph) * 0.1 * amp * 0, M.clamp(-ay, -0.5, 0.5) * 0.05 * c);
    // head look
    const hy = M.clamp(ay * (0.45 + 0.35 * c), -1, 1), hp = M.clamp(-ap * 0.6 + pitch * 0.5, -0.6, 0.7);
    this.neck.rotation.set(-pitch * 0.55 + hp * 0.5 + 0.02, hy * 0.5, 0); this.headG.rotation.set(hp * 0.5 - pitch * 0.1, hy * 0.5 + Math.sin(t * 0.35) * 0.04 * (1 - c), Math.sin(t * 0.6) * 0.015);
    if (this.hairTail) this.hairTail.rotation.x = 0.12 + M.clamp(S.fv / 60, 0, 1) * 0.9 * fw + Math.sin(t * 2) * 0.05;
    // arms
    for (const a of this.arms) {
      const i = a.s > 0 ? 1 : 0, pl = ph + Math.PI * i, s = Math.sin(pl);
      // relaxed / gait / flight rest pose
      const rest = new THREE.Euler(gw * (s * (0.28 + 0.6 * run) * amp + 0.05) + fw * (0.18 + M.clamp(S.fv / 90, 0, 1) * 0.35) + 0.02 * br, 0, a.s * (0.1 + fw * 0.16 + gw * 0.03 * (1 - amp) + Math.sin(t * 1.6 + i) * 0.03));
      a.q.setFromEuler(rest);
      // aiming pose: point the arm's -Y axis at the target
      const hp0 = this._h0 || (this._h0 = new THREE.Vector3()); a.sh.getWorldPosition(hp0); hp0.applyMatrix4(inv);
      const dir = this._d || (this._d = new THREE.Vector3()); dir.copy(aimL).sub(hp0); if (dir.lengthSq() < 1e-4) dir.set(0, 0, 1); dir.normalize(); dir.y += 0.0; dir.x += a.s * 0.05 * (1 - Math.abs(dir.z)); dir.normalize();
      const aq = this._aq || (this._aq = new THREE.Quaternion()); aq.setFromUnitVectors(this._down || (this._down = new THREE.Vector3(0, -1, 0)), dir);
      const wq = this._wq || (this._wq = new THREE.Quaternion()); wq.copy(a.q).slerp(aq, c);
      a.sh.quaternion.slerp(wq, k(16));
      const elT = gw * ((0.25 + 1.0 * run) * amp + (1 - amp) * 0.12) * (1 - c) + fw * (0.28 + Math.sin(t * 3 + i) * 0.04) * (1 - c) + c * (0.12 + this.kick * 0.5);
      a.el.rotation.x += (-elT - a.el.rotation.x) * k(16);
      const curl = M.lerp(0.35 + Math.sin(t * 1.4 + i) * 0.04 + run * 0.5 * gw, 0.04, c);
      a.fingers.forEach(([f1, f2], fi) => { f1.rotation.x += (-curl * (fi === 4 ? 0.5 : 1) - f1.rotation.x) * k(14); f2.rotation.x += (-curl * 1.15 - f2.rotation.x) * k(14); if (fi < 4) f1.rotation.z = (fi - 1.5) * 0.12 * c * -1; });
      a.hand.rotation.x += (-0.1 - c * 0.1 - a.hand.rotation.x) * k(10);
    }
    // cape: hangs in world space when slow, streams behind with speed
    if (this.capeLen > 0) {
      const cq = this._cq || (this._cq = new THREE.Quaternion()); this.chest.getWorldQuaternion(cq); cq.invert();
      const down = this._cd || (this._cd = new THREE.Vector3()), wv = this._cw || (this._cw = new THREE.Vector3());
      down.set(0, -1, 0).applyQuaternion(cq); wv.copy(moveVel).multiplyScalar(-1 / 60).applyQuaternion(cq); const w = M.clamp(wv.length(), 0, 1.4), str = M.clamp(w * 1.1, 0, 1);
      const pos = this.cape.geometry.attributes.position, base = this.capeBase, L = this.capeLen;
      for (let n = 0; n < pos.count; n++) {
        const bx = base[n * 3], kk = Math.min(1, -base[n * 3 + 1]); const fl = Math.sin(t * (5 + w * 6) + kk * 6 + bx * 5) * (0.03 + str * 0.08) * kk;
        const dx = down.x * (1 - str) + wv.x * str, dyy = down.y * (1 - str) + wv.y * str, dz = down.z * (1 - str) + wv.z * str + 0.0, dl = Math.hypot(dx, dyy, dz) || 1;
        pos.array[n * 3] = bx + dx / dl * kk * L * 0.97 * (kk * 0.5 + 0.5) * 0.4 * 0 + dx / dl * kk * L + fl * 0.6;
        pos.array[n * 3 + 1] = dyy / dl * kk * L;
        pos.array[n * 3 + 2] = dz / dl * kk * L + Math.max(0, dz / dl) * 0 + fl - kk * 0.03 - Math.abs(bx) * 0.12 * kk * (0.3 + str);
      }
      pos.needsUpdate = true; this.cape.geometry.computeVertexNormals();
    }
    if (this.coat) { const sw = M.clamp(S.fv / 60, 0, 1.3); this.coat.rotation.x = -(pitch) * 0.0 + sw * 0.0; this.coat.scale.set(1 + amp * run * 0.2, 1 - Math.min(0.35, fw * Math.abs(fast) * 0.4), 0.78 + amp * 0.08); }
    this.light.intensity = c * 40; if (this.halo) this.halo.rotation.z += dt * (0.5 + c * 2.5);
  }
}
function HALF() { return Math.PI / 2; }
