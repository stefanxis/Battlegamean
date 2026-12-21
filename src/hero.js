import * as THREE from 'three';

/* Original character: "Vaelor, the Hollow King" — horned iron visor, violet cloak, obsidian armor */
export class Hero {
  constructor(scene, style = 'king') {
    const mage = style === 'mage';
    this.root = new THREE.Group(); scene.add(this.root);
    this.body = new THREE.Group(); this.root.add(this.body);
    const iron = new THREE.MeshStandardMaterial({ color: 0x2b2d36, metalness: 0.9, roughness: 0.32 });
    const plate = new THREE.MeshStandardMaterial({ color: 0x4a4f5c, metalness: 0.9, roughness: 0.28 });
    const cloth = new THREE.MeshStandardMaterial({ color: 0x3a1c70, roughness: 0.85, side: THREE.DoubleSide });
    const cloth2 = new THREE.MeshStandardMaterial({ color: 0x1d0f3d, roughness: 0.9, side: THREE.DoubleSide });
    const trim = new THREE.MeshStandardMaterial({ color: 0x4fe0d0, emissive: 0x20c0b0, emissiveIntensity: 1.2, metalness: 0.5, roughness: 0.3 });
    this.glow = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.5, 0.8, 3.6) });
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
      if (!mage) { const sp = add(pg, new THREE.ConeGeometry(0.16, 0.9, 6), plate, s * 0.25, 0.45, 0); sp.rotation.z = -s * 0.5; }
      add(pg, new THREE.TorusGeometry(0.42, 0.045, 6, 16), trim, 0, 0.05, 0).rotation.x = HALF();
    }
    // head
    this.head = new THREE.Group(); this.head.position.set(0, 4.55, 0); this.body.add(this.head);
    const hood = add(this.head, new THREE.SphereGeometry(0.62, 16, 12), cloth, 0, 0.1, -0.05); hood.scale.set(1.05, 1.15, 1.05);
    add(this.head, new THREE.ConeGeometry(0.55, 0.9, 12), cloth, 0, 0.9, -0.2).rotation.x = -0.35;
    const face = add(this.head, new THREE.SphereGeometry(0.42, 16, 12), iron, 0, 0.05, 0.22); face.scale.set(0.9, 1.1, 0.9);
    add(this.head, new THREE.BoxGeometry(0.5, 0.28, 0.2), plate, 0, -0.22, 0.43); // jaw guard
    add(this.head, new THREE.BoxGeometry(0.08, 0.5, 0.1), plate, 0, 0.05, 0.6); // nose ridge
    for (const s of [-1, 1]) {
      const eye = add(this.head, new THREE.BoxGeometry(0.2, 0.055, 0.06), this.glow, s * 0.17, 0.12, 0.6); eye.rotation.z = -s * 0.28;
      if (!mage) { const horn = add(this.head, new THREE.ConeGeometry(0.1, 0.9, 6), plate, s * 0.46, 0.65, 0.05); horn.rotation.z = -s * 0.7; horn.rotation.x = -0.2; }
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
