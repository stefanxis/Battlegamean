import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { City, buildSky } from './city.js';
import { FX, PAL, QF } from './fx.js';
import { Hero, makeHammer } from './hero.js';
import { Boss } from './boss.js';
const WORLD_HALF = 1500;
import { makePowers } from './powers.js';
import { Emberwyrm, Stonewarden } from './bosses2.js';
import { Glacieron, Tempestor } from './bosses3.js';
import { initAudio, sfx, beamHum } from './audio.js';

const $ = id => document.getElementById(id);
const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' });
const IS_TOUCH = matchMedia('(pointer:coarse)').matches || 'ontouchstart' in window;
if (IS_TOUCH) document.body.classList.add('touch');
const QP = [
  { name: 'ต่ำ', pr: 0.7, bloom: 0, keep: 0.35, F: 1, lite: true, fog: 2600 },
  { name: 'กลาง', pr: 1, bloom: 0.6, keep: 0.65, F: 1, lite: false, fog: 3400 },
  { name: 'สูง', pr: Math.min(window.devicePixelRatio, 1.5), bloom: 1, keep: 1, F: 2, lite: false, fog: 4200 },
];
let QL = +localStorage.getItem('hk_q'); if (!(QL >= 0 && QL <= 2) || localStorage.getItem('hk_q') === null) QL = IS_TOUCH ? 0 : 2;
const Q0 = QP[QL];
renderer.setPixelRatio(Q0.pr);
renderer.setSize(innerWidth, innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.95;
$('game').appendChild(renderer.domElement);

const scene = new THREE.Scene();
const SUN = new THREE.Vector3(0.5, 0.2, -0.85).normalize();
scene.fog = new THREE.Fog(0xe9a273, 300, 4200);
const camera = new THREE.PerspectiveCamera(66, innerWidth / innerHeight, 1, 9000);
const pm = new THREE.PMREMGenerator(renderer);
scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.35;
const sky = buildSky(scene);
const sun = new THREE.DirectionalLight(0xffb070, 2.8); sun.position.copy(SUN).multiplyScalar(600); scene.add(sun);
const hemi = new THREE.HemisphereLight(0x8aa0d8, 0x40302c, 1.0); scene.add(hemi);

const city = new City(scene, undefined, { lite: Q0.lite, F: Q0.F });
const fx = new FX(scene, camera, renderer);
const heroes = [new Hero(scene, 'king'), new Hero(scene, 'mage'), new Hero(scene, 'storm'), new Hero(scene, 'witch'), new Hero(scene, 'titan'), new Hero(scene, 'tech'), new Hero(scene, 'void'), new Hero(scene, 'fire'), new Hero(scene, 'nature'), new Hero(scene, 'trick'), new Hero(scene, 'ice'), new Hero(scene, 'neon'), new Hero(scene, 'aqua'), new Hero(scene, 'mag'), new Hero(scene, 'sonic'), new Hero(scene, 'g15'), new Hero(scene, 'g16'), new Hero(scene, 'g17'), new Hero(scene, 'g18'), new Hero(scene, 'g19'), new Hero(scene, 'g20'), new Hero(scene, 'g21'), new Hero(scene, 'g22'), new Hero(scene, 'g23'), new Hero(scene, 'g24'), new Hero(scene, 'g25')]; heroes.forEach((h, k) => { h.root.visible = k === 0; }); let hero = heroes[0]; let heroIdx = 0, selectedHero = 0;

const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth / 2, innerHeight / 2), 0.85, 0.65, 0.94);
const bloomOut = new OutputPass();
composer.addPass(bloom); composer.addPass(bloomOut);
addEventListener('resize', () => {
  renderer.setSize(innerWidth, innerHeight); composer.setSize(innerWidth, innerHeight);
  camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); fx.resize(renderer);
});

/* ---------- state ---------- */
var frameN = 0;
const P = { pos: new THREE.Vector3(0, 110, 60), vel: new THREE.Vector3(), yaw: 0, pitch: -0.18, dist: 6.5 };
let holdT = 0, holdT0 = 0, noGrow = false; const GK = () => noGrow ? 1 : 1 + Math.min(holdT, 5) * 0.3; /* longer hold = wider radius, up to 2.5x */
const keys = {}; let mouseDown = false, started = false, locked = false, timeScale = 1, camShake = new THREE.Vector3();
const look = new THREE.Vector3(), camTarget = new THREE.Vector3();
let aim = new THREE.Vector3(), aimHit = false; let boss = null;
const timers = []; const later = (t, fn) => timers.push({ t, fn });

const HEROES = [
  { name: 'HOLLOW KING', powers: [
    { name: 'Void Lance', th: 'ลำแสงว่างเปล่า (กดค้าง)', icon: '✦', cd: 0, col: [2.6, 0.8, 3.6], hold: true },
    { name: 'Meteor Storm', th: 'ฝนอุกกาบาต', icon: '☄', cd: 5, col: [3.4, 1.4, 0.3] },
    { name: 'Quake Nova', th: 'คลื่นกระแทกพื้นดิน', icon: '◎', cd: 4, col: [0.8, 2.6, 3.6] },
    { name: 'Storm Chain', th: 'สายฟ้าลูกโซ่', icon: 'ϟ', cd: 2.2, col: [1.6, 2.4, 4] },
    { name: 'Singularity', th: 'หลุมดำดูดเมือง', icon: '●', cd: 9, col: [2.4, 0.5, 3.4] },
    { name: 'Cataclysm Rune', th: 'รูนมหาวิบัติ', icon: '✸', cd: 12, col: [3.6, 0.7, 0.5] } ] },
  { name: 'AURELIS', powers: [
    { name: 'Sigil Barrage', th: 'วงเวทเปิดตรงหน้า ยิงลูกบอลแสงออกมารัว (กดค้าง)', icon: '✧', cd: 0, col: [3.4, 2.4, 0.7], hold: true },
    { name: 'Gate Strike', th: 'ประตูมิติ — เปิดประตูบนฟ้าปล่อยลำพลังลงมา', icon: '⛩', cd: 6, col: [3.4, 2.4, 0.7] },
    { name: 'Mirror Fold', th: 'พับมิติกระจก — ยกเมืองลอยแล้วบดอัดลงมา', icon: '◈', cd: 8, col: [1.6, 3, 3.4] },
    { name: 'Hourglass Rewind', th: 'ย้อนเวลา — ฟื้นอาคารที่พังและรักษาตัวเอง', icon: '⧖', cd: 10, col: [3.4, 2.8, 1.2] },
    { name: 'Aegis Mandala', th: 'โล่มณฑล — อมตะชั่วคราว สะท้อนลูกพลังบอส', icon: '❂', cd: 14, col: [3.4, 2.4, 0.7] },
    { name: 'Eclipse Ring', th: 'วงแหวนสุริยุปราคา — เสาแสงถล่มจากฟ้า', icon: '☀', cd: 16, col: [3.6, 2.6, 0.8] } ] },
  { name: 'TORVYN', powers: [
    { name: 'Bolt Volley', th: 'ฟ้าผ่ารัว — กดค้างเรียกสายฟ้าลงตรงเป้า', icon: '⚡', cd: 0, col: [1.6, 2.6, 4.4], hold: true },
    { name: 'Hammer Throw', th: 'ขว้างค้อนศึก — ระเบิดฟ้าผ่าแล้วค้อนบินกลับ', icon: '🔨', cd: 3.5, col: [1.6, 2.6, 4.4] },
    { name: 'Tempest', th: 'เมฆพายุ — ฟ้าผ่ากระหน่ำทั้งย่าน', icon: '⛈', cd: 9, col: [1.2, 2, 3.6] },
    { name: 'Thunderclap', th: 'เสียงฟ้าร้อง — คลื่นเสียงผลักเมืองทุกระดับความสูง', icon: '◉', cd: 6, col: [2.4, 3.2, 4.4] },
    { name: 'Storm Dash', th: 'พุ่งสายฟ้า — ทะลุอาคารเป็นแนวยาว อมตะชั่วขณะ', icon: '➤', cd: 4.5, col: [2.4, 3.2, 4.4] },
    { name: "Heaven's Wrath", th: 'พิพากษาจากฟ้า — เสาสายฟ้ามหึมาและลูกโซ่', icon: '☄', cd: 15, col: [2.8, 3.4, 4.4] } ] },
  { name: 'VESHA', powers: [
    { name: 'Hex Wisps', th: 'วิสป์แดงเกลียวหมุน — กดค้างปล่อยทีละ 3 ดวง', icon: '✦', cd: 0, col: [3.6, 0.5, 1], hold: true },
    { name: 'Gravity Hex', th: 'ทรงกลมสาปดูดตึกเข้าหาแล้วระเบิด', icon: '◍', cd: 6, col: [3.6, 0.5, 1] },
    { name: 'Scarlet Orbs', th: 'ลูกพลังแดงนำวิถีพุ่งถล่มรัว', icon: '❂', cd: 8, col: [3.6, 0.5, 1] },
    { name: 'Telekinetic Slam', th: 'ยกทั้งย่านขึ้นฟ้าแล้วทุ่มลงมา', icon: '✋', cd: 7, col: [3.6, 0.5, 1] },
    { name: 'Chaos Ward', th: 'โล่เคออส — กันดาเมจและสะท้อนกระสุนบอส', icon: '⬡', cd: 12, col: [3.6, 0.5, 1] },
    { name: 'Reality Break', th: 'ทลายความจริง — คลื่นแดงยักษ์กวาดทั้งเมือง', icon: '☾', cd: 18, col: [3.6, 0.5, 1] } ] },
  { name: 'MAGRUS', powers: [
    { name: 'Crystal Shards', th: 'ลูกซองเศษคริสตัล — กดค้างยิงพุ่งเป็นพัด 7 เล่ม', icon: '◆', cd: 0, col: [3.4, 1, 3.6], hold: true },
    { name: 'Moonfall', th: 'เรียกดวงจันทร์ย่อมๆ ตกใส่เป้าหมาย', icon: '●', cd: 7, col: [3.4, 1, 3.6] },
    { name: 'Titan Quake', th: 'กระแทกพื้นสะท้านทั้งย่าน', icon: '▼', cd: 6, col: [3.4, 1, 3.6] },
    { name: 'Soul Siphon', th: 'ดูดวิญญาณเมืองรอบตัว เพิ่มพลังชีวิต', icon: '☥', cd: 10, col: [3.4, 1, 3.6] },
    { name: 'Stone Barrage', th: 'ฝนหินอัญมณีถล่มจากฟ้า', icon: '▲', cd: 6, col: [3.4, 1, 3.6] },
    { name: 'The Snap', th: 'ดีดนิ้ว — ครึ่งหนึ่งของเมืองสลายเป็นผุยผง', icon: '✺', cd: 22, col: [3.4, 1, 3.6] } ] },
  { name: 'ARCLIGHT', powers: [
    { name: 'Gatling Rounds', th: 'ปืนกลพลาสมาสองมือ — กดค้างยิงรัวเร็วจัด', icon: '⁞', cd: 0, col: [1.5, 3.4, 4.6], hold: true },
    { name: 'Micro-Missiles', th: 'ขีปนาวุธจิ๋วนำวิถี 14 ลูกจากไหล่', icon: '➶', cd: 6, col: [1.5, 3.4, 4.6] },
    { name: 'Orbital Lance', th: 'เลเซอร์จากดาวเทียมกวาดเป็นแนวยาว', icon: '⌁', cd: 9, col: [1.5, 3.4, 4.6] },
    { name: 'Drone Squad', th: 'โดรน 5 ตัวบินวนยิงเป้าอัตโนมัติ 9 วินาที', icon: '✇', cd: 12, col: [1.5, 3.4, 4.6] },
    { name: 'Carpet Bombs', th: 'ทิ้งระเบิดปูพรมเป็นแนวตรงตามทิศที่มอง', icon: '⇊', cd: 8, col: [1.5, 3.4, 4.6] },
    { name: 'Proton Cannon', th: 'ปืนใหญ่โปรตอนจากเครื่องปฏิกรณ์กลางอก กวาดเมือง', icon: '◎', cd: 20, col: [1.5, 3.4, 4.6] } ] },
  { name: 'VOIDBORN', powers: [
    { name: 'Void Ripples', th: 'คลื่นเงากระเพื่อมจากจุดเล็ง — กดค้างซ้ำๆ', icon: '❋', cd: 0, col: [2.4, 2.2, 3.6], hold: true },
    { name: 'Reality Cut', th: 'ฟันฉีกความจริงเป็นเส้นยาว ตึกขาดเป็นสองท่อน', icon: '╱', cd: 5, col: [2.4, 2.2, 3.6] },
    { name: 'Entropy', th: 'ความเสื่อมสลายแผ่ออกจากตัว ตึกผุพังทั้งย่าน', icon: '☠', cd: 9, col: [2.4, 2.2, 3.6] },
    { name: 'Phase Shift', th: 'กลายเป็นเงา — ทะลุตึกได้ อมตะ 4.5 วินาที', icon: '◌', cd: 10, col: [2.4, 2.2, 3.6] },
    { name: 'Black Sun', th: 'ดวงอาทิตย์ดำลอยฟ้า ยิงลำแสงมืดลงมากระหน่ำ', icon: '☀', cd: 12, col: [2.4, 2.2, 3.6] },
    { name: 'Oblivion', th: 'ความว่างเปล่ากลืนกินทุกอย่างในวงกว้าง', icon: '⬤', cd: 24, col: [2.4, 2.2, 3.6] } ] },
  { name: 'PYRRAX', powers: [] },
  { name: 'VERDALUNE', powers: [] },
  { name: 'SYLTHAR', powers: [] },
  { name: 'GLACYRA', powers: [] }, { name: 'NEONYX', powers: [] }, { name: 'AQUARION', powers: [] }, { name: 'MAGNAR', powers: [] }, { name: 'RESONA', powers: [] },
  { name: 'TEMPESTRA', powers: [] }, { name: 'UMBRAX', powers: [] }, { name: 'HELIARCH', powers: [] }, { name: 'RUSTBANE', powers: [] }, { name: 'BLOODMOON', powers: [] }, { name: 'GRAVITAS', powers: [] }, { name: 'CRYPTARCH', powers: [] }, { name: 'SANDWRAITH', powers: [] }, { name: 'COSMARA', powers: [] }, { name: 'BLADEMAW', powers: [] }, { name: 'AEONIS · THE TIME', powers: [] },
];
let POWERS = HEROES[0].powers;
let sel = 0; const cdT = new Array(10).fill(0);
const bar = $('powers');
function buildSlots() {
  bar.innerHTML = '';
  POWERS.forEach((p, i) => {
    const d = document.createElement('div'); d.className = 'slot'; d.id = 'slot' + i;
    d.innerHTML = `<div class="cdm"></div><b>${i + 1}</b><span class="ic">${p.icon}</span><small>${p.name}</small>`;
    d.onclick = () => select(i); bar.appendChild(d);
  });
}
function select(i) { sel = i; document.querySelectorAll('.slot').forEach((e, k) => e.classList.toggle('on', k === i)); $('ptip').textContent = POWERS[i].th; sfx.select(); }
function setHero(i) {
  heroIdx = i; heroes.forEach((h, k) => { h.root.visible = k === i; }); hero = heroes[i]; POWERS = HEROES[i].powers; cdT.fill(0); beam.on = false; mouseDown = false;
  buildSlots(); select(0); $('heroName').textContent = HEROES[i].name; shield = 0;
}
buildSlots(); select(0);
$('dumBtn').onmousedown = e => e.stopPropagation(); $('dumBtn').onclick = e => { e.stopPropagation(); if (started) spawnDummies(6); $('dumBtn').blur(); };
document.querySelectorAll('.hc').forEach(e => { e.onclick = () => { selectedHero = +e.dataset.h; document.querySelectorAll('.hc').forEach(x => x.classList.toggle('on', x === e)); }; });

/* ---------- time of day ---------- */
const lamps = fx.makeGlow(city.lamps, [2.4, 1.6, 0.8], 3.2, 0.8);
const TIMES = [
  { name: 'พระอาทิตย์ตก', sun: [0.5, 0.2, -0.85], sunCol: 0xffb070, sunI: 2.8, hs: 0x8aa0d8, hg: 0x40302c, hI: 1.0, fog: 0xe9a273, exp: 0.95, win: 1.1, env: 0.35, bloom: 0.85, lamps: true, sky: { horizon: [1, .62, .36], mid: [.55, .38, .58], top: [.08, .12, .3], cloudA: [.95, .5, .35], cloudB: [.4, .28, .45], stars: .7, sunGlow: 1 } },
  { name: 'กลางคืน', sun: [-0.4, 0.5, -0.7], sunCol: 0x7a9aff, sunI: 0.55, hs: 0x2a3a70, hg: 0x10101a, hI: 0.6, fog: 0x0b1030, exp: 1.0, win: 0.95, env: 0.08, bloom: 0.6, lamps: true, sky: { horizon: [.12, .14, .3], mid: [.04, .05, .15], top: [.01, .015, .05], cloudA: [.14, .16, .3], cloudB: [.06, .07, .15], stars: 1.2, sunGlow: .25 } },
  { name: 'กลางวัน', sun: [0.4, 0.75, -0.5], sunCol: 0xfff2dd, sunI: 3.2, hs: 0xbcd4ff, hg: 0x6a6a60, hI: 1.2, fog: 0xbcd2e8, exp: 0.9, win: 0.2, env: 0.5, bloom: 0.5, lamps: false, sky: { horizon: [.75, .85, .95], mid: [.4, .62, .9], top: [.12, .35, .78], cloudA: [1, 1, 1], cloudB: [.7, .78, .9], stars: 0, sunGlow: 1 } },
];
let timeIdx = 0;
const far = { setWin() {}, blast() {}, band() {}, disc() {}, update() {} }; let warpT = 0, warpMul = 1;
function applyTime(i) {
  timeIdx = i; const T = TIMES[i], d = new THREE.Vector3(...T.sun).normalize();
  sun.position.copy(d).multiplyScalar(600); sun.color.setHex(T.sunCol); sun.intensity = T.sunI;
  hemi.color.setHex(T.hs); hemi.groundColor.setHex(T.hg); hemi.intensity = T.hI; scene.fog.color.setHex(T.fog);
  renderer.toneMappingExposure = T.exp; city.sideMat.emissiveIntensity = T.win; far.setWin(T.win); scene.environmentIntensity = T.env; bloom.strength = T.bloom * 0.8 * QP[QL].bloom; bloom.enabled = QP[QL].bloom > 0; lamps.visible = T.lamps;
  sky.set({ ...T.sky, sun: d }); const el = $('timeName'); if (el) el.textContent = T.name;
}
applyTime(0);

/* ---------- player health & boss ---------- */
let hp = 1000; const maxHp = 1000; let dead = false, aimBoss = false;
let shield = 0, invuln = 0;
let lastVib = 0;
function hurtPlayer(a) { if (dead || invuln > 0) return; if (shield > 0) { fx.burst(P.pos, 6, 40, 'gold', 1.5); return; } hp -= a; if (window.Android && performance.now() - lastVib > 250) { lastVib = performance.now(); try { window.Android.vibrate(Math.min(90, 20 + a * 0.3)); } catch (e) {} } $('vign').style.opacity = Math.min(0.85, 0.35 + a / 300); if (hp <= 0) { hp = 0; dead = true; $('endT').textContent = 'พ่ายแพ้'; $('endT').style.color = '#ff6a6a'; $('end').style.display = 'flex'; } }
const bossCtx = { fx, city, sfx, player: P, hurt: hurtPlayer, explode: (...a) => { noGrow = true; try { return explode(...a); } finally { noGrow = false; } }, push: v => { if (shield > 0) v.multiplyScalar(0.25); P.pos.add(v); P.pos.y = Math.max(3, P.pos.y); }, onDeath: () => { toast('ORBIVORE ถูกกำจัด!'); } };
const bosses = [];
function toast(t) { const e = $('toast'); e.textContent = t; e.style.opacity = 1; clearTimeout(toast.h); toast.h = setTimeout(() => { e.style.opacity = 0; }, 2500); }
function pickBoss() { let best = null, bd = 1e12; for (const b of bosses) { if (!b.alive) continue; const d = b.pos.distanceTo(P.pos) + (b.dead ? 5000 : 0); if (d < bd) { bd = d; best = b; } } boss = best; }
const BOSS_LIST = [{ cls: Boss, name: 'ORBIVORE', th: 'ยักษ์กินดาวเคราะห์', ic: '👾', col: '#ff6ad8' }, { cls: Emberwyrm, name: 'EMBERWYRM', th: 'มังกรเพลิงบนฟ้า', ic: '🐉', col: '#ff9a30' }, { cls: Stonewarden, name: 'STONEWARDEN', th: 'ยักษ์หินเดินดิน', ic: '🗿', col: '#b0a090' }, { cls: Glacieron, name: 'GLACIERON', th: 'ยักษ์คริสตัลน้ำแข็ง', ic: '🧊', col: '#80d0ff' }, { cls: Tempestor, name: 'TEMPESTOR', th: 'พายุสายฟ้ามีชีวิต', ic: '⛈', col: '#a0b8ff' }];
function summonBoss(kind) {
  if (!started || bosses.filter(b => b.alive).length >= 60) return;
  const kinds = BOSS_LIST.map(b => [b.cls, b.name]), k = kinds[kind | 0];
  const b = new k[0](scene, { ...bossCtx, onDeath: () => toast(k[1] + ' ถูกกำจัด!') }); toast('บอสปรากฏ: ' + k[1]); b.start(P.pos, Math.random() * 6.28); bosses.push(b); pickBoss(); $('bossbar').style.display = 'block'; sfx.boom(6, 1);
}
$('endB').onclick = () => location.reload();

/* ---------- effects helpers ---------- */
let dustBudget = 0;
city.dustCb = (x, y, z, sp) => { if (dustBudget-- > 0) { fx.dust(x, Math.max(1, y), z, 2, 4 + sp * 0.2); if (Math.random() < 0.1) sfx.crash(Math.max(0, 0.4 - camera.position.distanceTo(new THREE.Vector3(x, y, z)) / 500)); } };
function vol(pos) { return Math.max(0.05, 1 - camera.position.distanceTo(pos) / 700); }
let echoT = 0, inEcho = false;
function explode(pos, R, force, pal = 'fire', big = false, noBoss = false) {
  R *= GK();
  if (echoT > 0 && !inEcho && R >= 9) { const p2 = pos.clone(), R2 = R * 1.35, F2 = Math.min(190, force * 1.2); later(1.1, () => { inEcho = true; fx.addRing(new THREE.Vector3(p2.x, p2.y + 2, p2.z), 0x60ff90, R2 * 2.2, 0.5); explode(p2, R2, F2, 'green', big, noBoss); inEcho = false; }); }
  const n = city.blast(pos, R, force);
  if (!noBoss) for (const b of bosses) if (b.alive && !b.dead && pos.distanceTo(b.pos) < b.R + R * 0.5) { b.damage(R * 45, pos); fx.burst(pos, 14, 50, 'fire', 3); }
  fx.explosion(pos, R, pal);
  sfx.boom(R / 18, vol(pos));
  if (n > 3 && R >= 7 && Math.random() < (big ? 1 : 0.35)) fx.addFire(new THREE.Vector3(pos.x, Math.max(0, pos.y - 3), pos.z), 12 + Math.random() * 8);
  return n;
}

/* ---------- powers ---------- */
const Y = new THREE.Vector3(0, 1, 0);
const beam = { on: false, core: null, glow: null, tick: 0, hit: new THREE.Vector3() };
{
  const cm = new THREE.MeshBasicMaterial({ color: new THREE.Color(4, 4, 4.5), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
  const gm = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 0.4, 2.8), transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false });
  const cg = new THREE.CylinderGeometry(1, 1, 1, 12, 1, true);
  beam.core = new THREE.Mesh(cg, cm); beam.glow = new THREE.Mesh(cg, gm); beam.core.visible = beam.glow.visible = false;
  beam.core.frustumCulled = beam.glow.frustumCulled = false; scene.add(beam.core, beam.glow);
}
function updateBeam(dt) {
  const active = beam.on && started;
  beam.core.visible = beam.glow.visible = active; beamHum(active);
  if (!active) return;
  const o = hero.handPos(2); const dir = aim.clone().sub(o).normalize();
  let hit = city.raycast(o, dir, 1400, 2.8);
  const tbb = boss && boss.alive ? boss.rayHit(o, dir) : null;
  if (tbb !== null && (!hit || tbb < hit.dist)) hit = { point: o.clone().addScaledVector(dir, tbb), dist: tbb, ground: false, boss: true };
  const end = hit ? hit.point : o.clone().addScaledVector(dir, 900); beam.hit.copy(end);
  const len = o.distanceTo(end); const mid = o.clone().add(end).multiplyScalar(0.5);
  const q = new THREE.Quaternion().setFromUnitVectors(Y, dir);
  const pulse = 1 + Math.sin(performance.now() * 0.06) * 0.15;
  for (const [m, r] of [[beam.core, 0.55 * pulse], [beam.glow, 1.7 * pulse]]) { m.position.copy(mid); m.quaternion.copy(q); m.scale.set(r, len, r); }
  for (let i = 0; i < 40; i++) {
    const t = Math.random() * len, p = o.clone().addScaledVector(dir, t); const a = Math.random() * 6.28, r = 1.2 + Math.random() * 1.4;
    fx.add.emit(p.x + Math.cos(a) * r, p.y + Math.sin(a) * r, p.z + Math.cos(a * 2) * r, dir.x * 60, dir.y * 60, dir.z * 60, 0.25, 0.9, 0.1, [1.5, 0.5, 3], [0.4, 0.1, 1], 0.8, 0.5, 0);
  }
  if (hit) {
    beam.tick -= dt;
    fx.burst(end, 8, 40, 'violet', 1.4);
    for (let i = 0; i < 3; i++) fx.add.emit(end.x, end.y, end.z, (Math.random() - .5) * 10, 8 + Math.random() * 14, (Math.random() - .5) * 10, 0.5, 4, 0.5, [3, 1.4, 3.6], [1, 0.1, 1.4], 0.9, 1, -2);
    fx.flashLight(end, 0xb060ff, 90, 0.15);
    if (beam.tick <= 0) {
      beam.tick = 0.1; if (hit.boss) boss.damage(65, end); const n = city.blast(end, 8.5, 34);
      fx.explosion(end, 5.5, 'violet', { noRing: true }); fx.doShake(0.35);
      if (n > 4 && Math.random() < 0.15) fx.addFire(new THREE.Vector3(end.x, Math.max(0, end.y - 3), end.z), 12);
      if (hit.ground) fx.addDecal(end.x, end.z, 5);
    }
  }
}

const meteors = []; const storms = [];
const novas = []; const holes = []; const runes = [];
const meteorGeo = new THREE.IcosahedronGeometry(1, 1), meteorMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(3.4, 1.4, 0.4) });

function castMeteor() {
  storms.push({ c: aim.clone(), t: 0, dur: 3.4, acc: 0, boss: aimBoss });
  fx.addRing(new THREE.Vector3(aim.x, 0.6, aim.z), 0xff5522, 70, 3.4);
  sfx.whoosh(0.7);
}
function spawnMeteor(c, onBoss) {
  const a = Math.random() * 6.28, r = Math.sqrt(Math.random()) * 55;
  const tgt = onBoss && boss && boss.alive ? boss.pos.clone().add(new THREE.Vector3((Math.random() - .5) * 120, (Math.random() - .5) * 60, (Math.random() - .5) * 120)) : new THREE.Vector3(c.x + Math.cos(a) * r, 0, c.z + Math.sin(a) * r);
  const dir = new THREE.Vector3(-0.35 - Math.random() * 0.2, -1, -0.25 + Math.random() * 0.2).normalize();
  const start = tgt.clone().addScaledVector(dir, -380);
  const m = new THREE.Mesh(meteorGeo, meteorMat); const s = 2.5 + Math.random() * 2; m.scale.setScalar(s); m.position.copy(start); scene.add(m);
  meteors.push({ m, v: dir.multiplyScalar(170 + Math.random() * 40), s });
}
function updateMeteors(dt) {
  for (let i = storms.length - 1; i >= 0; i--) {
    const s = storms[i]; s.t += dt; s.acc += dt;
    while (s.acc > 0.17 && s.t < s.dur) { s.acc -= 0.17; spawnMeteor(s.c, s.boss); }
    if (s.t > s.dur) storms.splice(i, 1);
  }
  for (let i = meteors.length - 1; i >= 0; i--) {
    const M = meteors[i]; const steps = 2;
    let hit = false;
    for (let k = 0; k < steps && !hit; k++) {
      M.m.position.addScaledVector(M.v, dt / steps); const p = M.m.position;
      if (p.y <= 1 || city.solidAt(p.x, p.y, p.z) !== null || (boss && boss.alive && !boss.dead && boss.contains(p))) hit = true;
    }
    const p = M.m.position;
    for (let k = 0; k < 6; k++) fx.add.emit(p.x + (Math.random() - .5) * 2, p.y + (Math.random() - .5) * 2, p.z + (Math.random() - .5) * 2, 0, 0, 0, 0.5, M.s * 1.6, 0.2, PAL.fire.core, PAL.fire.end, 0.9, 0, 0);
    if (Math.random() < 0.5) { const g = 0.12; fx.smoke.emit(p.x, p.y, p.z, 0, 0, 0, 1.6, M.s, M.s * 3, [g * 1.5, g, g * .8], [g, g, g], 0.5, 0, 0); }
    if (hit) { scene.remove(M.m); meteors.splice(i, 1); explode(p.clone(), 15 + Math.random() * 5, 62, 'fire', true); fx.flash(0.2, '#ffb070'); }
  }
}

function castNova() {
  const c = new THREE.Vector3(P.pos.x, 0, P.pos.z);
  novas.push({ c, t: 0, dur: 2.0, R: 0, maxR: 240 });
  fx.addRing(new THREE.Vector3(c.x, 1, c.z), 0x77ddff, 240, 2.0); fx.addRing(new THREE.Vector3(c.x, 1, c.z), 0xffffff, 190, 1.7);
  fx.addRing(new THREE.Vector3(P.pos.x, P.pos.y, P.pos.z), 0x77ddff, 40, 0.7, true);
  fx.explosion(new THREE.Vector3(c.x, 2, c.z), 10, 'cyan'); fx.doShake(1.6); fx.flash(0.5, '#bff');
  sfx.boom(2.5, 1); sfx.rumble(2.2, 0.9);
}
function updateNovas(dt) {
  for (let i = novas.length - 1; i >= 0; i--) {
    const n = novas[i]; n.t += dt; const prev = n.R; n.R = n.maxR * (1 - (1 - n.t / n.dur) ** 2);
    if (boss && boss.alive && !n.hitBoss && Math.abs(Math.hypot(boss.pos.x - n.c.x, boss.pos.z - n.c.z) - n.R) < boss.R) { n.hitBoss = true; boss.damage(4000, boss.pos); fx.explosion(boss.pos.clone().setY(boss.pos.y - 60), 30, 'cyan'); }
    const cnt = city.shockBand(n.c, prev - 3, n.R + 4, 28 + (1 - n.t / n.dur) * 30, 34 + (1 - n.t / n.dur) * 22);
    for (let k = 0; k < 90; k++) { const a = Math.random() * 6.28; const x = n.c.x + Math.cos(a) * n.R, z = n.c.z + Math.sin(a) * n.R; fx.add.emit(x, 0.6, z, Math.cos(a) * 20, 5 + Math.random() * 14, Math.sin(a) * 20, 0.5, 3.5, 0.4, PAL.cyan.core, PAL.cyan.end, 0.7, 2, 0); if (k % 6 === 0) { const g = 0.25; fx.smoke.emit(x, 1, z, Math.cos(a) * 8, 4 + Math.random() * 6, Math.sin(a) * 8, 2, 4, 12, [g * 1.2, g, g * .9], [g, g, g], 0.5, 1, -1); } }
    fx.doShake(0.8 * (1 - n.t / n.dur) + 0.2);
    if (cnt > 0 && Math.random() < 0.3) fx.dust(n.c.x + (Math.random() - .5) * 2 * n.R * 0.7, 2, n.c.z + (Math.random() - .5) * 2 * n.R * 0.7, 2, 6);
    if (n.t >= n.dur) novas.splice(i, 1);
  }
}

function castLightning() {
  const o = hero.handPos(2); let cur = aim.clone();
  const first = city.randomTarget(cur, 25); if (first && aimHit && !aimBoss) cur = first;
  const hops = 15; let prev = o.clone(); sfx.zap(0.9);
  for (let i = 0; i < hops; i++) {
    const delay = i * 0.07;
    fx.addBolt(prev, cur, [1.6, 2.4, 4.2], 0.32, delay, 0.08, 1);
    const top = cur.clone(); top.y += 260; top.x += (Math.random() - .5) * 60; top.z += (Math.random() - .5) * 60;
    fx.addBolt(top, cur, [2, 2.6, 4.2], 0.35, delay, 0.05, 1.5);
    for (let f = 0; f < 2; f++) fx.addBolt(cur, cur.clone().add(new THREE.Vector3((Math.random() - .5) * 60, (Math.random() - .3) * 40, (Math.random() - .5) * 60)), [1, 1.8, 4], 0.25, delay, 0.15);
    const at = cur.clone();
    later(delay, () => { if (boss && boss.alive && boss.contains(at, 14)) boss.damage(1100, at); city.blast(at, 10, 40); fx.explosion(at, 8, 'bolt'); sfx.zap(0.35 * vol(at)); sfx.boom(0.6, 0.5 * vol(at)); fx.flashLight(at, 0x88bbff, 140, 0.25); if (Math.random() < 0.3) fx.addFire(new THREE.Vector3(at.x, Math.max(0, at.y - 3), at.z), 9); });
    prev = cur.clone();
    let nx = city.randomTarget(cur, 75);
    if (aimBoss && boss && boss.alive && i % 5 === 4) { const rd = new THREE.Vector3(Math.random() - .5, Math.random() * .5 - .2, Math.random() - .5).normalize(); nx = boss.pos.clone().addScaledVector(rd, boss.R * 0.95); }
    if (!nx) break; cur = nx;
  }
  fx.doShake(0.6);
}

function castHole() {
  const pos = aim.clone(); pos.y = Math.max(pos.y + 10, 24);
  const sphere = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), new THREE.MeshBasicMaterial({ color: 0x000000 }));
  const ringMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(3.2, 1.0, 3.8), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.12, 8, 64), ringMat);
  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.22, 8, 64), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 0.5, 1.2), transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false }));
  const g = new THREE.Group(); g.add(sphere, ring, ring2); g.position.copy(pos); g.rotation.x = 0.35; scene.add(g);
  holes.push({ pos, t: 0, dur: 7.5, g, sphere, ring, ring2, R: 95 }); sfx.charge(1.5, 0.7); sfx.rumble(6, 0.6);
}
function updateHoles(dt) {
  for (let i = holes.length - 1; i >= 0; i--) {
    const h = holes[i]; h.t += dt; const k = h.t / h.dur; const grow = Math.min(1, h.t / 1.2);
    const sz = 7 * grow * (k > 0.9 ? (1 - k) / 0.1 + 0.3 : 1);
    h.sphere.scale.setScalar(sz); h.ring.scale.setScalar(sz * 1.2); h.ring2.scale.setScalar(sz * 1.25);
    h.ring.rotation.z += dt * 3; h.ring2.rotation.z -= dt * 1.6;
    const R = h.R * Math.min(1, 0.35 + h.t / 3);
    const eaten = city.pull(h.pos, R, dt, 1, sz * 0.9, (x, y, z) => { if (Math.random() < 0.3) fx.add.emit(x, y, z, 0, 0, 0, 0.3, 3, 0.2, [2.5, 0.8, 3.2], [0.3, 0, 0.6], 0.9, 0, 0); });
    void eaten; if (boss && boss.alive && h.pos.distanceTo(boss.pos) < boss.R + 90) boss.damage(520 * dt, h.pos);
    for (let n = 0; n < 70; n++) {
      const a = Math.random() * 6.28, r = 8 + Math.random() * R * 0.75;
      const x = h.pos.x + Math.cos(a) * r, z = h.pos.z + Math.sin(a) * r, y = h.pos.y + (Math.random() - .5) * r * 0.25;
      const sp = 25 + 3000 / (r + 15);
      fx.add.emit(x, y, z, -Math.sin(a) * sp - Math.cos(a) * 8, -2 + (h.pos.y - y) * 0.3, Math.cos(a) * sp - Math.sin(a) * 8, 0.5 + r * 0.01, 1.8, 0.2, [1.8, 0.6, 2.8], [0.4, 0.1, 1.2], 0.7, 0.2, 0);
    }
    fx.flashLight(h.pos, 0x9040ff, 120, 0.1); fx.doShake(0.25 + 0.5 * grow);
    if (h.t >= h.dur) {
      scene.remove(h.g); holes.splice(i, 1);
      explode(h.pos.clone(), 36, 80, 'violet', true); fx.addRing(h.pos.clone(), 0xc080ff, 140, 1.2); fx.addRing(h.pos.clone(), 0xffffff, 90, 0.8); fx.addRing(new THREE.Vector3(h.pos.x, 1, h.pos.z), 0xc080ff, 110, 1.2);
      fx.flash(0.8, '#e0c0ff'); fx.doShake(3); sfx.boom(4, 1);
    }
  }
}

let runeTex = null;
function makeRuneTex(col = '#ff6a40') {
  const S = 1024, c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d'); g.translate(S / 2, S / 2);
  g.strokeStyle = col; g.fillStyle = col; g.lineWidth = 8; g.lineCap = 'round';
  for (const [r, w] of [[490, 10], [440, 5], [330, 6], [250, 4]]) { g.lineWidth = w; g.beginPath(); g.arc(0, 0, r, 0, 7); g.stroke(); }
  g.lineWidth = 5; const star = (r, n, k) => { g.beginPath(); for (let i = 0; i <= n; i++) { const a = (i * k) / n * Math.PI * 2 - Math.PI / 2; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.stroke(); };
  star(330, 7, 3); star(250, 5, 2);
  g.font = 'bold 44px serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; const gl = 'ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗᛚᛜᛞᛟ';
  for (let i = 0; i < 24; i++) { const a = i / 24 * 6.283; g.save(); g.rotate(a); g.translate(0, -465); g.fillText(gl[i], 0, 0); g.restore(); g.save(); g.rotate(a); g.translate(0, -392); g.fillRect(-2, -14, 4, 28); g.restore(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function castRune() {
  runeTex = runeTex || makeRuneTex(); const R = 70;
  const c = new THREE.Vector3(aim.x, 0, aim.z);
  const mat = () => new THREE.MeshBasicMaterial({ map: runeTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, color: new THREE.Color(3, 3, 3), opacity: 0 });
  const geo = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
  const a = new THREE.Mesh(geo, mat()), b = new THREE.Mesh(geo, mat()); a.position.set(c.x, 0.4, c.z); b.position.set(c.x, 0.7, c.z); b.scale.setScalar(0.1);
  scene.add(a, b);
  const pillars = []; const pg = new THREE.CylinderGeometry(1.1, 1.1, 1, 8, 1, true), pm2 = new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 0.8, 0.4), transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
  for (let i = 0; i < 12; i++) { const p = new THREE.Mesh(pg, pm2); const ang = i / 12 * 6.283; p.position.set(c.x + Math.cos(ang) * R * 0.88, 0, c.z + Math.sin(ang) * R * 0.88); p.userData.ang = ang; scene.add(p); pillars.push(p); }
  runes.push({ c, t: 0, charge: 2.6, R, a, b, pillars, done: false, col: null });
  sfx.charge(2.6, 1); fx.doShake(0.5);
}
function updateRunes(dt) {
  for (let i = runes.length - 1; i >= 0; i--) {
    const r = runes[i]; r.t += dt;
    if (!r.done) {
      const k = Math.min(1, r.t / r.charge), e = 1 - (1 - k) ** 2;
      r.a.scale.setScalar(r.R * 2.1 * e + 0.1); r.b.scale.setScalar(r.R * 1.5 * e + 0.1);
      r.a.rotation.y += dt * 0.5; r.b.rotation.y -= dt * 0.9; r.a.material.opacity = r.b.material.opacity = 0.35 + 0.6 * k;
      r.pillars.forEach(p => { const h = 30 + 170 * k * k; p.scale.set(1, h, 1); p.position.y = h / 2; p.scale.x = p.scale.z = 1 + k * 2; });
      for (let n = 0; n < 50; n++) { const ang = Math.random() * 6.283, rr = Math.sqrt(Math.random()) * r.R; fx.add.emit(r.c.x + Math.cos(ang) * rr, 1, r.c.z + Math.sin(ang) * rr, 0, 20 + Math.random() * 40 * k, 0, 1 + Math.random(), 2, 0.3, [3, 0.9, 0.4], [1, 0.1, 0.1], 0.7, 0, 0); }
      fx.doShake(0.15 + k * 0.7); fx.flashLight(new THREE.Vector3(r.c.x, 10, r.c.z), 0xff4020, 60 + 200 * k, 0.1);
      if (r.t >= r.charge) {
        r.done = true; r.t = 0;
        const pos = new THREE.Vector3(r.c.x, 6, r.c.z);
        if (boss && boss.alive && Math.hypot(boss.pos.x - r.c.x, boss.pos.z - r.c.z) < 170) boss.damage(5500, boss.pos);
        explode(pos, 64, 100, 'crimson', true); fx.addRing(new THREE.Vector3(r.c.x, 1, r.c.z), 0xff6040, 200, 1.4); fx.addRing(new THREE.Vector3(r.c.x, 1, r.c.z), 0xffd090, 130, 1.0); fx.addRing(new THREE.Vector3(r.c.x, 40, r.c.z), 0xff6040, 150, 1.1);
        fx.flash(1, '#ffd0a0'); fx.doShake(3.5); sfx.boom(5, 1); sfx.rumble(3, 1);
        const col = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 20, 1, true), new THREE.MeshBasicMaterial({ color: new THREE.Color(4, 1.6, 0.8), transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
        col.position.set(r.c.x, 250, r.c.z); col.scale.set(30, 500, 30); scene.add(col); r.col = col;
        for (let n = 0; n < 9; n++) { const a = Math.random() * 6.283, d = Math.random() * r.R * 1.2; const p2 = new THREE.Vector3(r.c.x + Math.cos(a) * d, 4 + Math.random() * 20, r.c.z + Math.sin(a) * d); later(0.1 + n * 0.13, () => { explode(p2, 20 + Math.random() * 8, 70, Math.random() < 0.5 ? 'crimson' : 'fire', true); }); }
        r.pillars.forEach(p => scene.remove(p));
      }
    } else {
      const k = r.t / 1.6; r.a.material.opacity = r.b.material.opacity = Math.max(0, 0.9 - k * 1.2);
      if (r.col) { r.col.material.opacity = Math.max(0, 0.9 - k * 1.1); const s = 30 * (1 - k * 0.7); r.col.scale.set(Math.max(1, s), 500, Math.max(1, s)); }
      if (k >= 1) { scene.remove(r.a, r.b); if (r.col) scene.remove(r.col); runes.splice(i, 1); }
    }
  }
}


/* ================= AURELIS powers ================= */
const goldTex = () => getRune('#ffc850'); const runeTexs = {}; function getRune(c) { return runeTexs[c] || (runeTexs[c] = makeRuneTex(c)); }
let sparksOn = false, sparkTick = 0;
let sigilCircle = null;
function updateSparks(dt) {
  if (!sigilCircle) { sigilCircle = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), new THREE.MeshBasicMaterial({ map: getRune('#ffc850'), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, color: new THREE.Color(3.4, 2.6, 1.1) })); sigilCircle.visible = false; scene.add(sigilCircle); }
  const c = sigilCircle; c.visible = sparksOn && started && heroIdx === 1; if (!c.visible) return;
  const d = aim.clone().sub(P.pos).normalize(), cp = P.pos.clone().addScaledVector(d, 11); cp.y += 1.5; c.position.copy(cp); c.lookAt(cp.clone().add(d)); c.rotateZ(performance.now() * 0.0018);
  fx.flashLight(cp, 0xffc050, 60, 0.1);
  sparkTick -= dt; if (sparkTick > 0) return; sparkTick = 0.11;
  const a = Math.random() * 6.28, r = Math.random() * 4.5, side = new THREE.Vector3().crossVectors(d, new THREE.Vector3(0, 1, 0)).normalize(), up = new THREE.Vector3().crossVectors(side, d);
  const o = cp.clone().addScaledVector(side, Math.cos(a) * r).addScaledVector(up, Math.sin(a) * r), dd = aim.clone().sub(o).normalize();
  shots.push({ kind: 'orb', p: o, v: dd.multiplyScalar(560), t: 0, life: 2.2 }); sfx.small(0.2);
  fx.burst(o, 4, 30, 'gold', 0.8);
}

const gates = [];
function castGate() {
  const tgt = aim.clone(), top = new THREE.Vector3(tgt.x, Math.max(tgt.y + 190, 230), tgt.z);
  const tex = getRune('#ffc850');
  const ring = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: tex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, color: new THREE.Color(3, 2.6, 1.4), opacity: 0 }));
  ring.position.copy(top); ring.scale.setScalar(1); scene.add(ring);
  const col = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 24, 1, true), new THREE.MeshBasicMaterial({ color: new THREE.Color(4, 3, 1.2), transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
  const len = top.y - tgt.y; col.position.set(tgt.x, tgt.y + len / 2, tgt.z); col.scale.set(0.1, len, 0.1); col.visible = false; scene.add(col);
  const sm = hero.handPos(2); fx.addRing(sm, 0xffc850, 14, 0.6, true);
  gates.push({ tgt, top, ring, col, t: 0, tick: 0, len }); sfx.charge(0.9, 0.8);
}
function updateGates(dt) {
  for (let i = gates.length - 1; i >= 0; i--) {
    const g = gates[i]; g.t += dt;
    const open = Math.min(1, g.t / 0.8); g.ring.scale.setScalar(2 + 95 * (1 - (1 - open) ** 2)); g.ring.rotation.y += dt * 1.2; g.ring.material.opacity = g.t > 3.4 ? Math.max(0, 1 - (g.t - 3.4) * 3) : 0.95 * open;
    fx.add.emit(g.top.x + (Math.random() - .5) * 80 * open, g.top.y, g.top.z + (Math.random() - .5) * 80 * open, 0, -60, 0, 1, 3, 0.3, [3.4, 2.4, 0.8], [1, 0.4, 0], 0.8, 0, 0);
    if (g.t > 0.8 && g.t < 3.2) {
      g.col.visible = true; const w = 15 * Math.min(1, (g.t - 0.8) / 0.25) * (1 + Math.sin(g.t * 40) * 0.08); g.col.scale.set(w, g.len, w); g.col.material.opacity = 0.7 + Math.sin(g.t * 30) * 0.15;
      g.tick -= dt; fx.doShake(0.8); fx.flashLight(g.tgt, 0xffc050, 300, 0.1);
      for (let k = 0; k < 20; k++) { const a = Math.random() * 6.28, r = Math.random() * 22; fx.add.emit(g.tgt.x + Math.cos(a) * r, g.tgt.y + 1, g.tgt.z + Math.sin(a) * r, Math.cos(a) * 25, 15 + Math.random() * 30, Math.sin(a) * 25, 0.7, 5, 0.5, [3.4, 2.2, 0.6], [1, 0.2, 0], 0.8, 0.3, 20); }
      if (g.tick <= 0) { g.tick = 0.08; city.blast(g.tgt, 27, 62); fx.explosion(g.tgt, 11, 'gold'); if (Math.random() < 0.3) fx.addFire(new THREE.Vector3(g.tgt.x, Math.max(0, g.tgt.y - 3), g.tgt.z), 12); }
      if (boss && boss.alive && boss.contains(g.tgt, 28)) boss.damage(1500 * dt, g.tgt);
    } else if (g.t >= 3.2) { g.col.material.opacity = Math.max(0, 0.7 - (g.t - 3.2) * 3); }
    if (g.t > 4) { scene.remove(g.ring, g.col); gates.splice(i, 1); }
  }
}

const folds = [];
function castFold() {
  const c = aim.clone(); const R = 120, shardGeo = new THREE.PlaneGeometry(10, 26), shardMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.4, 2.6, 3.4), transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
  const shards = []; for (let i = 0; i < 28; i++) { const m = new THREE.Mesh(shardGeo, shardMat); m.visible = false; scene.add(m); shards.push({ m, a: i / 28 * 6.283, r: 20 + Math.random() * R, y: Math.random() * 60, s: 0.5 + Math.random() * 1.2 }); }
  const tex = getRune('#9ae8ff'); const disc = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: tex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, color: new THREE.Color(2.4, 3, 3.4), opacity: 0, side: THREE.DoubleSide }));
  disc.position.set(c.x, Math.max(0.6, 0.5), c.z); disc.scale.setScalar(1); scene.add(disc);
  fx.addRing(new THREE.Vector3(c.x, 1, c.z), 0x9ae8ff, R * 1.6, 1.0); fx.addRing(new THREE.Vector3(c.x, 1, c.z), 0xffd070, R * 1.1, 0.8);
  folds.push({ c, R, t: 0, lifted: false, slammed: false, shards, disc }); sfx.charge(1.2, 0.9);
}
function updateFolds(dt) {
  for (let i = folds.length - 1; i >= 0; i--) {
    const f = folds[i]; f.t += dt; const op = Math.min(1, f.t / 0.5);
    f.disc.scale.setScalar(f.R * 2.2 * (1 - (1 - op) ** 2)); f.disc.rotation.y += dt * 1.5; f.disc.material.opacity = f.slammed ? Math.max(0, 0.9 - (f.t - 2.2) * 2) : 0.9 * op;
    if (!f.lifted && f.t > 0.5) { f.lifted = true; city.fold(f.c, f.R * 0.95); fx.doShake(1.4); sfx.boom(2, 0.8); fx.flash(0.3, '#bff'); f.shards.forEach(s => { s.m.visible = true; }); }
    if (f.lifted && !f.slammed) f.shards.forEach(s => { s.a += dt * s.s * 2.2; s.y += dt * 14; const r = s.r * (1 - Math.max(0, f.t - 1.5) * 0.9); s.m.position.set(f.c.x + Math.cos(s.a) * r, 20 + s.y, f.c.z + Math.sin(s.a) * r); s.m.rotation.set(0.3, -s.a, 0.2); });
    if (f.lifted && !f.slammed && f.t < 2.2) for (let k = 0; k < 40; k++) { const a = Math.random() * 6.28, r = Math.random() * f.R; fx.add.emit(f.c.x + Math.cos(a) * r, 10 + Math.random() * 80, f.c.z + Math.sin(a) * r, -Math.sin(a) * 25, 10, Math.cos(a) * 25, 0.8, 3, 0.3, [1.4, 2.6, 3.4], [0.2, 0.5, 1], 0.7, 0, 0); }
    if (!f.slammed && f.t > 2.2) {
      f.slammed = true; city.slam(f.c, f.R * 1.15, 95); fx.doShake(2.6); fx.flash(0.5, '#fff'); sfx.boom(5, 1); sfx.rumble(2, 1);
      fx.explosion(new THREE.Vector3(f.c.x, 4, f.c.z), 36, 'gold'); fx.addRing(new THREE.Vector3(f.c.x, 1, f.c.z), 0xffffff, f.R * 2, 1.0);
      if (boss && boss.alive && Math.hypot(boss.pos.x - f.c.x, boss.pos.z - f.c.z) < f.R + 60) boss.damage(2600, boss.pos);
      f.shards.forEach(s => scene.remove(s.m));
    }
    if (f.t > 3.4) { scene.remove(f.disc); folds.splice(i, 1); }
  }
}

const rewinds = [];
function castRewind() {
  const c = aim.clone(); const list = city.rewind(c, 150);
  fx.addRing(new THREE.Vector3(c.x, 1, c.z), 0xffd070, 150, 1.4); fx.addRing(new THREE.Vector3(c.x, 1, c.z), 0xffffff, 110, 1.0);
  fx.flash(0.35, '#ffe9a0'); sfx.charge(1.4, 0.8); hp = Math.min(maxHp, hp + 300);
  rewinds.push({ list: list.length > 900 ? list.filter((_, k) => k % Math.ceil(list.length / 900) === 0) : list, t: 0 });
}
function updateRewinds(dt) {
  for (let i = rewinds.length - 1; i >= 0; i--) {
    const r = rewinds[i]; r.t += dt;
    for (let k = 0; k < 60 && r.list.length; k++) { const [set, id] = r.list[(Math.random() * r.list.length) | 0], q = id * 3; if (set.state[id] === 4) fx.add.emit(set.p[q], set.p[q + 1], set.p[q + 2], 0, 4, 0, 0.5, 2.6, 0.2, [3.4, 2.6, 0.9], [1, 0.4, 0.05], 0.8, 0, 0); }
    if (r.t > 1.7) rewinds.splice(i, 1);
  }
}

const aegisMesh = (() => {
  const g = new THREE.Group(); const sph = new THREE.Mesh(new THREE.IcosahedronGeometry(10, 2), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 1.7, 0.5), wireframe: true, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false }));
  const man = new THREE.Mesh(new THREE.PlaneGeometry(26, 26), new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 2.4, 1.2), transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
  g.add(sph, man); g.userData = { sph, man }; g.visible = false; scene.add(g); return g;
})();
let aegisTick = 0;
function castAegis() { shield = 6.5; aegisMesh.userData.man.material.map = getRune('#ffc850'); aegisMesh.userData.man.material.needsUpdate = true; fx.addRing(P.pos.clone(), 0xffc850, 40, 0.6); fx.flash(0.25, '#ffe9a0'); sfx.charge(0.8, 0.8); }
function updateAegis(dt) {
  if (shield > 0) {
    shield -= dt; aegisMesh.visible = true; aegisMesh.position.copy(P.pos); const u = aegisMesh.userData, fwd = new THREE.Vector3(-Math.sin(P.yaw), 0, -Math.cos(P.yaw));
    u.man.position.copy(fwd).multiplyScalar(11); u.man.position.y = 1; u.man.rotation.set(0, P.yaw, performance.now() * 0.0015); u.sph.rotation.y += dt;
    u.sph.material.opacity = (shield < 1 ? shield : 1) * 0.35 + Math.sin(performance.now() * 0.02) * 0.05; u.man.material.opacity = Math.min(1, shield) * 0.85;
    aegisTick -= dt; if (aegisTick <= 0) { aegisTick = 0.55; fx.addRing(P.pos.clone(), 0xffc850, 30, 0.5); }
    if (boss && boss.alive) for (let k = boss.orbs.length - 1; k >= 0; k--) { const o = boss.orbs[k]; if (o.m.position.distanceTo(P.pos) < 34) { fx.explosion(o.m.position.clone(), 8, 'gold', { noRing: true }); boss.damage(700, boss.pos); scene.remove(o.m); boss.orbs.splice(k, 1); sfx.zap(0.5); } }
  } else aegisMesh.visible = false;
}

const eclipses = [];
function castEclipse() {
  const c = aim.clone(), top = new THREE.Vector3(c.x, Math.max(c.y + 280, 330), c.z), tex = getRune('#ffc850');
  const ring = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: tex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, color: new THREE.Color(3.2, 2.6, 1.2), opacity: 0 }));
  const core = new THREE.Mesh(new THREE.CircleGeometry(1, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x000000, side: THREE.DoubleSide }));
  const corona = new THREE.Mesh(new THREE.RingGeometry(1, 1.35, 48).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: new THREE.Color(4.2, 3, 1.1), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
  [ring, core, corona].forEach(m => { m.position.copy(top); scene.add(m); }); core.position.y -= 0.5;
  eclipses.push({ c, top, ring, core, corona, t: 0, next: 1.2, n: 0, onBoss: aimBoss }); sfx.charge(1.4, 1); sfx.rumble(5, 0.8); fx.doShake(0.6);
}
function updateEclipses(dt) {
  for (let i = eclipses.length - 1; i >= 0; i--) {
    const e = eclipses[i]; e.t += dt; const k = Math.min(1, e.t / 1.2), s = 1 - (1 - k) ** 3;
    e.ring.scale.setScalar(250 * s + 1); e.ring.rotation.y += dt * 0.6; e.ring.material.opacity = e.t > 5.2 ? Math.max(0, 1 - (e.t - 5.2) * 2) : 0.95 * k;
    e.core.scale.setScalar(70 * s + 1); e.corona.scale.setScalar(70 * s + 1); e.corona.rotation.y -= dt * 0.4; e.corona.material.opacity = e.ring.material.opacity;
    for (let n = 0; n < 6; n++) { const a = Math.random() * 6.28; fx.add.emit(e.top.x + Math.cos(a) * 72 * s, e.top.y, e.top.z + Math.sin(a) * 72 * s, Math.cos(a) * 10, -10, Math.sin(a) * 10, 1, 8, 0.5, [4, 2.8, 1], [1, 0.4, 0], 0.7, 0, 0); }
    fx.flashLight(new THREE.Vector3(e.c.x, 60, e.c.z), 0xffc050, 200, 0.1);
    if (e.t > e.next && e.n < 15 && e.t < 4.6) {
      e.next += 0.2; e.n++;
      let pt; if (e.onBoss && boss && boss.alive) { const rd = new THREE.Vector3(Math.random() - .5, Math.random() * .6 - .3, Math.random() - .5).normalize(); pt = boss.pos.clone().addScaledVector(rd, boss.R * 0.9); }
      else { const a = Math.random() * 6.28, r = Math.sqrt(Math.random()) * 105; pt = new THREE.Vector3(e.c.x + Math.cos(a) * r, 0, e.c.z + Math.sin(a) * r); const h = city.raycast(new THREE.Vector3(pt.x, 400, pt.z), new THREE.Vector3(0, -1, 0), 450, 3); if (h) pt.copy(h.point); }
      const len = e.top.y - pt.y, col = new THREE.Mesh(new THREE.CylinderGeometry(7, 7, len, 14, 1, true), new THREE.MeshBasicMaterial({ color: new THREE.Color(4.2, 3.2, 1.2), transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
      col.position.set(pt.x, pt.y + len / 2, pt.z); scene.add(col); later(0.0, () => { }); const born = { m: col, t: 0 }; (e.cols = e.cols || []).push(born);
      explode(pt.clone(), 23, 70, 'gold', true);
    }
    if (e.cols) for (let q = e.cols.length - 1; q >= 0; q--) { const cc = e.cols[q]; cc.t += dt; cc.m.material.opacity = Math.max(0, 0.9 - cc.t * 2.8); if (cc.t > 0.4) { scene.remove(cc.m); e.cols.splice(q, 1); } }
    if (!e.done && e.t > 4.9) {
      e.done = true; const pos = e.onBoss && boss && boss.alive ? boss.pos.clone() : new THREE.Vector3(e.c.x, 8, e.c.z);
      explode(pos, 60, 110, 'gold', true); fx.addRing(new THREE.Vector3(e.c.x, 1, e.c.z), 0xffd070, 200, 1.4); fx.addRing(new THREE.Vector3(e.c.x, 1, e.c.z), 0xffffff, 130, 1.0); fx.flash(0.9, '#fff3c0'); fx.doShake(3); sfx.boom(5, 1);
      if (e.onBoss && boss && boss.alive) boss.damage(4500, boss.pos);
    }
    if (e.t > 6.2) { scene.remove(e.ring, e.core, e.corona); (e.cols || []).forEach(c => scene.remove(c.m)); eclipses.splice(i, 1); }
  }
}
void goldTex;

/* ================= TORVYN powers ================= */
let voltOn = false, voltTick = 0; const BOLT = [2.4, 3.2, 4.6];
function updateVolley(dt) {
  if (!voltOn || !started) return; voltTick -= dt; if (voltTick > 0) return; voltTick = 0.1;
  let pt; if (aimBoss && boss && boss.alive) { const rd = new THREE.Vector3(Math.random() - .5, Math.random() * .6 - .2, Math.random() - .5).normalize(); pt = boss.pos.clone().addScaledVector(rd, boss.R * 0.95); }
  else { pt = aim.clone(); const h = city.raycast(new THREE.Vector3(pt.x, 500, pt.z), new THREE.Vector3(0, -1, 0), 520, 3); if (h) pt.copy(h.point); }
  const top = new THREE.Vector3(pt.x + (Math.random() - .5) * 40, Math.max(pt.y + 260, 300), pt.z + (Math.random() - .5) * 40);
  fx.addBolt(top, pt, BOLT, 0.2, 0, 0.06, 1.1); fx.addBolt(hero.handPos(Math.random() < .5 ? 0 : 1), hero.handPos(2).add(new THREE.Vector3((Math.random() - .5) * 10, 4 + Math.random() * 6, (Math.random() - .5) * 10)), BOLT, 0.12, 0, 0.2, 0.5);
  city.blast(pt, 9, 40); fx.explosion(pt, 6, 'bolt', { noRing: true }); fx.flashLight(pt, 0x88bbff, 120, 0.15); fx.doShake(0.25);
  if (boss && boss.alive && boss.contains(pt, 14)) boss.damage(48, pt);
  if (Math.random() < 0.4) sfx.zap(0.35);
}

const hammers = [];
function castHammer() {
  const o = hero.handPos(1), tgt = aim.clone(), dir = tgt.clone().sub(o), dist = dir.length(); dir.normalize();
  const m = makeHammer(); m.scale.setScalar(2.6); m.position.copy(o); scene.add(m); if (hero.hammer) hero.hammer.visible = false;
  hammers.push({ m, dir, dist, travel: 0, back: false, t: 0 }); sfx.whoosh(0.8);
}
function updateHammers(dt) {
  for (let i = hammers.length - 1; i >= 0; i--) {
    const H = hammers[i], p = H.m.position; H.t += dt;
    if (!H.back) {
      const step = 420 * dt, steps = 3; let hit = false;
      for (let k = 0; k < steps && !hit; k++) { p.addScaledVector(H.dir, step / steps); H.travel += step / steps; if (p.y <= 1 || city.solidAt(p.x, p.y, p.z) !== null || (boss && boss.alive && boss.contains(p)) || H.travel >= H.dist) hit = true; }
      H.m.rotation.set(H.t * 22, 0, 0); H.m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), H.dir); H.m.rotateY(H.t * 25);
      for (let k = 0; k < 6; k++) fx.add.emit(p.x, p.y, p.z, (Math.random() - .5) * 20, (Math.random() - .5) * 20, (Math.random() - .5) * 20, 0.35, 3, 0.2, [1.6, 2.6, 4.4], [0.2, 0.4, 1], 0.9, 1, 0);
      if (Math.random() < 0.5) fx.addBolt(p.clone(), p.clone().add(new THREE.Vector3((Math.random() - .5) * 22, (Math.random() - .5) * 22, (Math.random() - .5) * 22)), BOLT, 0.1, 0, 0.1, 0.4);
      if (hit) {
        const at = p.clone(); explode(at, 30, 90, 'bolt', true); fx.addRing(new THREE.Vector3(at.x, Math.max(1, at.y * 0.2), at.z), 0x99ccff, 80, 0.8); fx.flash(0.4, '#cfe8ff');
        for (let n = 0; n < 7; n++) { const nx = city.randomTarget(at, 70); if (!nx) continue; fx.addBolt(at, nx, BOLT, 0.3, n * 0.05, 0.1, 1); later(n * 0.05, () => { city.blast(nx, 11, 45); fx.explosion(nx, 7, 'bolt'); }); }
        H.back = true; sfx.zap(1);
      }
    } else {
      const to = hero.handPos(1).sub(p), d = to.length(); p.addScaledVector(to.normalize(), Math.min(d, 520 * dt)); H.m.rotateY(dt * 20);
      fx.add.emit(p.x, p.y, p.z, 0, 0, 0, 0.3, 3, 0.2, [1.6, 2.6, 4.4], [0.2, 0.4, 1], 0.8, 0, 0);
      if (d < 4) { scene.remove(H.m); hammers.splice(i, 1); if (hero.hammer) hero.hammer.visible = true; fx.burst(hero.handPos(1), 12, 40, 'bolt', 1.5); }
    }
  }
}

const tempests = [];
function castTempest() { tempests.push({ c: aim.clone(), t: 0, dur: 6.5, tick: 0, boss: aimBoss }); sfx.rumble(6.5, 0.8); sfx.whoosh(0.8); }
function updateTempests(dt) {
  for (let i = tempests.length - 1; i >= 0; i--) {
    const T = tempests[i]; T.t += dt; T.tick -= dt; const cy = Math.max(T.c.y + 230, 260), fade = Math.min(1, T.t / 0.8) * Math.min(1, (T.dur - T.t) / 0.8 + 0.2);
    for (let n = 0; n < 30; n++) { const a = Math.random() * 6.28, r = Math.sqrt(Math.random()) * 150; const g = 0.05 + Math.random() * 0.05; fx.smoke.emit(T.c.x + Math.cos(a) * r, cy + (Math.random() - .5) * 20, T.c.z + Math.sin(a) * r, -Math.sin(a) * 18, 0, Math.cos(a) * 18, 2.2, 45, 70, [g * 1.2, g * 1.3, g * 1.8], [g, g * 1.1, g * 1.5], 0.9 * fade, 0.3, 0); }
    if (Math.random() < 0.3) fx.flashLight(new THREE.Vector3(T.c.x, cy - 20, T.c.z), 0x88bbff, 500, 0.12);
    if (T.t < T.dur - 0.3 && T.tick <= 0) {
      T.tick = 0.13; let pt;
      if (T.boss && boss && boss.alive && Math.random() < 0.6) { const rd = new THREE.Vector3(Math.random() - .5, Math.random() * .6 - .2, Math.random() - .5).normalize(); pt = boss.pos.clone().addScaledVector(rd, boss.R * 0.95); }
      else { const a = Math.random() * 6.28, r = Math.sqrt(Math.random()) * 125; pt = new THREE.Vector3(T.c.x + Math.cos(a) * r, 0, T.c.z + Math.sin(a) * r); const h = city.raycast(new THREE.Vector3(pt.x, 480, pt.z), new THREE.Vector3(0, -1, 0), 500, 3); if (h) pt.copy(h.point); }
      fx.addBolt(new THREE.Vector3(pt.x + (Math.random() - .5) * 40, cy, pt.z + (Math.random() - .5) * 40), pt, BOLT, 0.25, 0, 0.07, 1.3);
      explode(pt, 14, 52, 'bolt', false); sfx.zap(0.5 * vol(pt));
    }
    if (T.t >= T.dur) tempests.splice(i, 1);
  }
}

const claps = [];
function castClap() {
  const c = P.pos.clone(); claps.push({ c, t: 0, dur: 1.1, R: 0, maxR: 260, hit: false });
  fx.addRing(new THREE.Vector3(c.x, 1, c.z), 0xcfe8ff, 260, 1.1); fx.addRing(new THREE.Vector3(c.x, 1, c.z), 0x77aaff, 200, 0.9); fx.addRing(c.clone(), 0xffffff, 120, 0.7, true);
  fx.explosion(c.clone(), 14, 'bolt'); fx.flash(0.7, '#fff'); fx.doShake(2.2); sfx.boom(4, 1); sfx.zap(1);
}
function updateClaps(dt) {
  for (let i = claps.length - 1; i >= 0; i--) {
    const k = claps[i]; k.t += dt; const prev = k.R; k.R = k.maxR * (1 - (1 - Math.min(1, k.t / k.dur)) ** 2);
    city.shockBand(k.c, prev - 3, k.R + 5, 700, 62);
    for (let n = 0; n < 80; n++) { const a = Math.random() * 6.28; fx.add.emit(k.c.x + Math.cos(a) * k.R, Math.random() * 140, k.c.z + Math.sin(a) * k.R, Math.cos(a) * 30, 6, Math.sin(a) * 30, 0.4, 5, 0.4, [2.4, 3.2, 4.4], [0.2, 0.4, 1], 0.7, 1, 0); }
    if (Math.random() < 0.5) fx.addBolt(new THREE.Vector3(k.c.x, k.c.y, k.c.z), new THREE.Vector3(k.c.x + Math.cos(Math.random() * 6.28) * k.R, 2, k.c.z + Math.sin(Math.random() * 6.28) * k.R), BOLT, 0.12, 0, 0.12, 0.8);
    if (boss && boss.alive && !k.hit && Math.abs(Math.hypot(boss.pos.x - k.c.x, boss.pos.z - k.c.z) - k.R) < boss.R) { k.hit = true; boss.damage(3500, boss.pos); fx.explosion(boss.pos.clone().setY(boss.pos.y - 60), 28, 'bolt'); }
    fx.doShake(0.7 * (1 - k.t / k.dur) + 0.1);
    if (k.t >= k.dur) claps.splice(i, 1);
  }
}

let dashD = null;
function castDash() {
  dashD = { t: 0, dur: 0.38, dir: look.clone().normalize(), bossHit: false }; invuln = 0.55; sfx.zap(1); sfx.whoosh(1); fx.flash(0.35, '#cfe8ff');
}
function updateDash(dt) {
  invuln = Math.max(0, invuln - dt); if (!dashD) return;
  const D = dashD; D.t += dt; const prev = P.pos.clone(); P.pos.addScaledVector(D.dir, 720 * dt); P.pos.y = Math.max(3, P.pos.y); P.vel.copy(D.dir).multiplyScalar(60);
  fx.addBolt(prev, P.pos.clone(), BOLT, 0.35, 0, 0.1, 1.5); fx.addBolt(prev.clone().add(new THREE.Vector3(0, 2, 0)), P.pos.clone().add(new THREE.Vector3((Math.random() - .5) * 8, (Math.random() - .5) * 8, (Math.random() - .5) * 8)), BOLT, 0.25, 0, 0.2, 1);
  const at = P.pos.clone(); at.y = Math.max(at.y - 6, 4); city.blast(at, 18, 55); fx.explosion(at, 8, 'bolt', { noRing: true }); fx.doShake(0.9);
  if (boss && boss.alive && !D.bossHit && boss.contains(P.pos, 10)) { D.bossHit = true; boss.damage(1800, P.pos); }
  if (D.t >= D.dur) dashD = null;
}

const wraths = [];
function castWrath() {
  const c = aim.clone(); const col = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 24, 1, true), new THREE.MeshBasicMaterial({ color: new THREE.Color(4, 5, 6), transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
  col.scale.set(1, 700, 1); col.position.set(c.x, c.y + 350, c.z); col.visible = false; scene.add(col);
  const mark = new THREE.Mesh(new THREE.RingGeometry(48, 54, 48).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 2.6, 4.4), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); mark.position.set(c.x, Math.max(c.y, 0) + 1, c.z); scene.add(mark);
  wraths.push({ c, col, mark, t: 0, done: false, onBoss: aimBoss }); sfx.charge(1.9, 1); sfx.rumble(3, 1);
}
function updateWraths(dt) {
  for (let i = wraths.length - 1; i >= 0; i--) {
    const w = wraths[i]; w.t += dt;
    if (!w.done) {
      const k = w.t / 1.9; w.mark.material.opacity = 0.5 + Math.sin(w.t * 18) * 0.4; w.mark.rotation.y += dt;
      for (let n = 0; n < 3; n++) { const a = Math.random() * 6.28, r = Math.random() * 120; fx.addBolt(new THREE.Vector3(w.c.x + Math.cos(a) * r, 380, w.c.z + Math.sin(a) * r), new THREE.Vector3(w.c.x + Math.cos(a) * r * 0.6, w.c.y + 250, w.c.z + Math.sin(a) * r * 0.6), BOLT, 0.12, 0, 0.12, 0.8); }
      fx.flashLight(new THREE.Vector3(w.c.x, 200, w.c.z), 0x88bbff, 300 * k, 0.1); fx.doShake(0.2 + k * 0.8);
      if (w.t >= 1.9) {
        w.done = true; w.t = 0; w.col.visible = true; scene.remove(w.mark);
        explode(w.c.clone(), 72, 125, 'bolt', true); fx.addRing(new THREE.Vector3(w.c.x, 1, w.c.z), 0xcfe8ff, 220, 1.3); fx.addRing(new THREE.Vector3(w.c.x, 1, w.c.z), 0xffffff, 140, 0.9); fx.addRing(new THREE.Vector3(w.c.x, 60, w.c.z), 0x99ccff, 160, 1.0);
        fx.flash(1, '#e8f4ff'); fx.doShake(3.5); sfx.boom(6, 1); sfx.zap(1);
        if (w.onBoss && boss && boss.alive) boss.damage(5000, boss.pos);
        for (let n = 0; n < 22; n++) { const nx = city.randomTarget(w.c, 170); if (!nx) continue; fx.addBolt(w.c.clone().setY(w.c.y + 6), nx, BOLT, 0.4, n * 0.05, 0.12, 1.4); later(n * 0.05, () => { explode(nx.clone(), 12, 45, 'bolt', false); }); }
      }
    } else {
      const k = w.t / 1.0; w.col.scale.x = w.col.scale.z = Math.max(1, 46 * (1 - k * 0.7)); w.col.material.opacity = Math.max(0, 0.95 - k);
      if (k >= 1) { scene.remove(w.col); wraths.splice(i, 1); }
    }
  }
}

/* ================= VESHA powers ================= */
const RED = [3.6, 0.5, 1.1]; let hexOn = false, hexTick = 0, gemOn = false, gemTick = 0, hexHand = 0;
function bossPoint() { const rd = new THREE.Vector3(Math.random() - .5, Math.random() * .6 - .2, Math.random() - .5).normalize(); return boss.pos.clone().addScaledVector(rd, boss.R * 0.95); }
function groundPoint(x, z) { const pt = new THREE.Vector3(x, 0, z); const h = city.raycast(new THREE.Vector3(x, 500, z), new THREE.Vector3(0, -1, 0), 520, 3); if (h) pt.copy(h.point); return pt; }
function updateHex(dt) {
  if (!hexOn || !started) return; hexTick -= dt; if (hexTick > 0) return; hexTick = 0.3;
  const tgt = (aimBoss && boss && boss.alive) ? boss.pos.clone() : aim.clone();
  for (let h = 0; h < 3; h++) { const o = hero.handPos(h % 2), d = tgt.clone().sub(o).normalize(), ph = h * 2.09 + Math.random();
    const side = new THREE.Vector3().crossVectors(d, new THREE.Vector3(0, 1, 0)).normalize(), up = new THREE.Vector3().crossVectors(side, d);
    shots.push({ kind: 'wisp', base: o.clone(), p: o.clone(), dir: d, side, up, ph, t: 0, life: 2.4, tgt }); }
  sfx.whoosh(0.25);
}
const spheres = [];
function castHexSphere() {
  const c = aim.clone(); c.y = Math.max(c.y, 30) + 25;
  const m = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), new THREE.MeshBasicMaterial({ color: new THREE.Color(3.6, 0.3, 0.9), transparent: true, opacity: 0.7, blending: THREE.AdditiveBlending, depthWrite: false })); m.position.copy(c); scene.add(m);
  spheres.push({ c, m, t: 0, dur: 2.8 }); sfx.charge(2, 0.8); sfx.rumble(3, 0.6);
}
function updateSpheres(dt) {
  for (let i = spheres.length - 1; i >= 0; i--) {
    const s = spheres[i]; s.t += dt; const k = s.t / s.dur; m_s(s.m, 6 + 16 * Math.min(1, k * 3) + Math.sin(s.t * 20) * 1.5);
    city.pull(s.c, 120, dt, 1.1, 12);
    for (let n = 0; n < 4; n++) { const a = Math.random() * 6.28, r = 40 + Math.random() * 70, y = (Math.random() - .5) * 60; fx.add.emit(s.c.x + Math.cos(a) * r, s.c.y + y, s.c.z + Math.sin(a) * r, -Math.cos(a) * 60, -y * 0.5, -Math.sin(a) * 60, 0.7, 3, 0.3, RED, [0.5, 0, 0.1], 0.9, 0.2, 0); }
    fx.doShake(0.25 + k * 0.5); fx.flashLight(s.c, 0xff2050, 150 + 150 * k, 0.1);
    if (s.t >= s.dur) {
      scene.remove(s.m); explode(s.c.clone(), 58, 105, 'crimson', true); fx.addRing(new THREE.Vector3(s.c.x, 2, s.c.z), 0xff3060, 190, 1.1); fx.addRing(s.c.clone(), 0xffffff, 120, 0.7, true); fx.flash(0.8, '#ffb0c0'); fx.doShake(3); sfx.boom(5, 1);
      if (boss && boss.alive && boss.contains(s.c, 70)) boss.damage(1500, s.c); spheres.splice(i, 1);
    }
  }
}
function m_s(m, r) { m.scale.setScalar(r); }
const orbs = [];
function castOrbs() { orbs.push({ t: 0, tick: 0, dur: 4.5, c: aim.clone(), onBoss: aimBoss }); sfx.charge(1, 0.8); }
const flyers = [];
function updateOrbs(dt) {
  for (let i = orbs.length - 1; i >= 0; i--) {
    const o = orbs[i]; o.t += dt; o.tick -= dt;
    if (o.tick <= 0 && o.t < o.dur) {
      o.tick = 0.22; let tgt = (o.onBoss && boss && boss.alive) ? bossPoint() : groundPoint(o.c.x + (Math.random() - .5) * 220, o.c.z + (Math.random() - .5) * 220);
      const a = Math.random() * 6.28; const p0 = P.pos.clone().add(new THREE.Vector3(Math.cos(a) * 6, 8 + Math.random() * 5, Math.sin(a) * 6));
      flyers.push({ p: p0, tgt, v: new THREE.Vector3(Math.cos(a) * 80, 120, Math.sin(a) * 80), t: 0 }); sfx.zap(0.3);
    }
    if (o.t >= o.dur + 3) orbs.splice(i, 1);
  }
  for (let i = flyers.length - 1; i >= 0; i--) {
    const f = flyers[i]; f.t += dt; const want = f.tgt.clone().sub(f.p); const d = want.length(); want.normalize().multiplyScalar(300);
    f.v.lerp(want, Math.min(1, dt * (2 + f.t * 4))); f.p.addScaledVector(f.v, dt);
    for (let k = 0; k < 4; k++) fx.add.emit(f.p.x, f.p.y, f.p.z, (Math.random() - .5) * 8, (Math.random() - .5) * 8, (Math.random() - .5) * 8, 0.4, 3.5, 0.2, RED, [0.5, 0, 0.1], 0.9, 1, 0);
    if (d < 10 || f.t > 4) { explode(f.tgt.clone(), 18, 65, 'crimson', false); if (boss && boss.alive && boss.contains(f.tgt, 12)) boss.damage(260, f.tgt); sfx.zap(0.4 * vol(f.tgt)); flyers.splice(i, 1); }
  }
}
function castTK() {
  const c = aim.clone(); city.fold(c, 135); fx.addRing(new THREE.Vector3(c.x, 2, c.z), 0xff3060, 135, 0.7); fx.flash(0.3, '#ffb0c0'); fx.doShake(1.4); sfx.boom(2, 0.8);
  for (let n = 0; n < 6; n++) fx.addBolt(hero.handPos(2), new THREE.Vector3(c.x + (Math.random() - .5) * 120, c.y + 20 + Math.random() * 40, c.z + (Math.random() - .5) * 120), RED, 0.4, n * 0.05, 0.12, 1.2);
  later(0.9, () => { city.slam(c, 160, 100); fx.addRing(new THREE.Vector3(c.x, 2, c.z), 0xffffff, 190, 1.0); fx.explosion(new THREE.Vector3(c.x, 4, c.z), 20, 'crimson'); fx.flash(0.5, '#fff'); fx.doShake(2.8); sfx.boom(5, 1); sfx.rumble(2, 1); if (boss && boss.alive && boss.contains(c, 100)) boss.damage(1500, c); });
}
function castWard() { shield = 5.5; aegisMesh.userData.man.material.map = getRune('#ff3060'); aegisMesh.userData.man.material.needsUpdate = true; fx.addRing(P.pos.clone(), 0xff3060, 40, 0.6); fx.flash(0.25, '#ffb0c0'); sfx.charge(0.8, 0.8); }
const breaks = [];
function castBreak() {
  const c = P.pos.clone(); const m = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 20), new THREE.MeshBasicMaterial({ color: new THREE.Color(3.2, 0.25, 0.7), transparent: true, opacity: 0.45, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); m.position.copy(c); scene.add(m);
  city.blast(new THREE.Vector3(c.x, 4, c.z), 90, 110); breaks.push({ c, m, t: 0, dur: 1.5, R: 0, maxR: 270, hit: false });
  fx.addRing(new THREE.Vector3(c.x, 1, c.z), 0xff3060, 280, 1.5); fx.addRing(c.clone(), 0xffffff, 150, 0.8, true); fx.explosion(c.clone(), 14, 'crimson'); fx.flash(0.9, '#ff9ab0'); fx.doShake(3); sfx.boom(6, 1); sfx.charge(1.2, 1);
}
function updateBreaks(dt) {
  for (let i = breaks.length - 1; i >= 0; i--) {
    const k = breaks[i]; k.t += dt; const prev = k.R; const e = Math.min(1, k.t / k.dur); k.R = k.maxR * (1 - (1 - e) ** 2); k.m.scale.setScalar(Math.max(1, k.R)); k.m.material.opacity = 0.45 * (1 - e);
    city.shockBand(k.c, prev - 3, k.R + 5, 800, 64); fx.doShake(1.2 * (1 - e) + 0.1);
    for (let n = 0; n < 60; n++) { const a = Math.random() * 6.28; fx.add.emit(k.c.x + Math.cos(a) * k.R, Math.random() * 120, k.c.z + Math.sin(a) * k.R, Math.cos(a) * 25, 8, Math.sin(a) * 25, 0.5, 5, 0.3, RED, [0.5, 0, 0.1], 0.7, 1, 0); }
    if (Math.random() < 0.6) { const a = Math.random() * 6.28; fx.addBolt(k.c.clone(), new THREE.Vector3(k.c.x + Math.cos(a) * k.R, 3, k.c.z + Math.sin(a) * k.R), RED, 0.15, 0, 0.12, 1); }
    if (boss && boss.alive && !k.hit && Math.abs(Math.hypot(boss.pos.x - k.c.x, boss.pos.z - k.c.z) - k.R) < boss.R) { k.hit = true; boss.damage(5000, boss.pos); }
    if (k.t >= k.dur) { scene.remove(k.m); breaks.splice(i, 1); }
  }
}

/* ================= MAGRUS powers ================= */
const GEM = [[3.4, 1, 3.8], [3.6, 2.6, 0.6]];
function updateGems(dt) {
  if (!gemOn || !started) return; gemTick -= dt; if (gemTick > 0) return; gemTick = 0.38;
  const o = hero.handPos(2).add(new THREE.Vector3(0, 1, 0)), base = ((aimBoss && boss && boss.alive) ? boss.pos.clone() : aim.clone()).sub(o).normalize(), side = new THREE.Vector3().crossVectors(base, new THREE.Vector3(0, 1, 0)).normalize(), up = new THREE.Vector3().crossVectors(side, base);
  for (let k = -3; k <= 3; k++) { const d = base.clone().addScaledVector(side, k * 0.012).normalize(); shots.push({ kind: 'shard', p: o.clone(), v: d.multiplyScalar(620), t: 0, life: 1.6, c: k % 2 ? 0 : 1 }); }
  fx.burst(o, 10, 60, 'violet', 1.2); sfx.boom(0.6, 0.5); fx.doShake(0.35);
}
const moons = [];
function castMoon() {
  const c = aim.clone(), m = new THREE.Mesh(new THREE.IcosahedronGeometry(16, 2), new THREE.MeshStandardMaterial({ color: 0x6b5a55, roughness: 1, emissive: 0xff4010, emissiveIntensity: 0.7 }));
  m.position.set(c.x - 160, Math.max(c.y, 0) + 520, c.z - 90); scene.add(m); moons.push({ m, c, v: c.clone().sub(m.position).normalize().multiplyScalar(340) }); sfx.rumble(3, 0.8); sfx.whoosh(1);
}
function updateMoons(dt) {
  for (let i = moons.length - 1; i >= 0; i--) {
    const o = moons[i], p = o.m.position; p.addScaledVector(o.v, dt); o.m.rotation.x += dt; o.m.rotation.y += dt * 0.6;
    for (let k = 0; k < 8; k++) { fx.add.emit(p.x + (Math.random() - .5) * 20, p.y + (Math.random() - .5) * 20, p.z + (Math.random() - .5) * 20, -o.v.x * 0.2, -o.v.y * 0.2, -o.v.z * 0.2, 0.7, 12, 2, [4, 1.8, 0.4], [0.6, 0.1, 0], 0.9, 0.5, 0); }
    for (let k = 0; k < 2; k++) { const g = 0.12; fx.smoke.emit(p.x, p.y, p.z, -o.v.x * 0.1, -o.v.y * 0.1, -o.v.z * 0.1, 2.5, 14, 40, [g, g, g], [g, g, g], 0.6, 0.5, 0); }
    fx.flashLight(p, 0xff7030, 400, 0.1);
    if (p.y <= 5 || city.solidAt(p.x, p.y, p.z) !== null || (boss && boss.alive && boss.contains(p, 4))) {
      const at = p.clone(); scene.remove(o.m); moons.splice(i, 1); explode(at, 85, 140, 'fire', true); fx.addRing(new THREE.Vector3(at.x, 2, at.z), 0xffa050, 260, 1.3); fx.addRing(new THREE.Vector3(at.x, 2, at.z), 0xffffff, 150, 0.9); fx.flash(1, '#ffe0b0'); fx.doShake(4); sfx.boom(6, 1); sfx.rumble(3, 1);
    }
  }
}
const quakes = [];
function castQuake() {
  const c = P.pos.clone(); c.y = 2; quakes.push({ c, t: 0, dur: 0.8, R: 0, maxR: 190, hit: false });
  fx.addRing(new THREE.Vector3(c.x, 1, c.z), 0xc060ff, 190, 0.8); fx.addRing(new THREE.Vector3(c.x, 1, c.z), 0xffd060, 130, 0.6); fx.explosion(new THREE.Vector3(c.x, 3, c.z), 16, 'violet'); fx.doShake(3); sfx.boom(5, 1); sfx.rumble(2, 1);
  city.slam(c, 120, 60);
}
function updateQuakes(dt) {
  for (let i = quakes.length - 1; i >= 0; i--) {
    const k = quakes[i]; k.t += dt; const prev = k.R; k.R = k.maxR * Math.min(1, k.t / k.dur); city.shockBand(k.c, prev - 3, k.R + 4, 400, 72);
    for (let n = 0; n < 40; n++) { const a = Math.random() * 6.28; fx.dust(k.c.x + Math.cos(a) * k.R, 2, k.c.z + Math.sin(a) * k.R, 1, 10); }
    if (boss && boss.alive && !k.hit && Math.hypot(boss.pos.x - k.c.x, boss.pos.z - k.c.z) - k.R < boss.R && boss.pos.y < 260) { k.hit = true; boss.damage(2500, boss.pos); }
    fx.doShake(0.9 * (1 - k.t / k.dur) + 0.1); if (k.t >= k.dur) quakes.splice(i, 1);
  }
}
function castSiphon() {
  let n = 0; for (let t = 0; t < 14; t++) { const src = city.randomTarget(P.pos, 140); if (!src) continue; n++; later(t * 0.06, () => { fx.addBolt(src, P.pos.clone().add(new THREE.Vector3(0, 4, 0)), GEM[t % 2], 0.4, 0, 0.1, 1.2); city.blast(src, 14, 50); fx.explosion(src, 8, 'violet'); sfx.zap(0.3); }); }
  hp = Math.min(maxHp, hp + 120 + n * 22); fx.addRing(P.pos.clone(), 0xc060ff, 150, 0.9); fx.flash(0.35, '#e0b0ff'); sfx.charge(0.9, 0.9);
  if (boss && boss.alive && boss.contains(P.pos, 160)) boss.damage(900, boss.pos);
}
function castBarrage() {
  const c = aim.clone();
  for (let n = 0; n < 16; n++) {
    const pt = groundPoint(c.x + (Math.random() - .5) * 210, c.z + (Math.random() - .5) * 210); const top = new THREE.Vector3(pt.x + 60, pt.y + 400, pt.z + 40);
    later(n * 0.12, () => { fx.addBolt(top, pt, GEM[n % 2], 0.25, 0, 0.03, 2); sfx.whoosh(0.3); });
    later(n * 0.12 + 0.25, () => { explode(pt.clone(), 24, 78, 'violet', false); if (boss && boss.alive && boss.contains(pt, 10)) boss.damage(350, pt); });
  }
}
function castSnap() {
  sfx.charge(1.4, 1); sfx.rumble(2, 1); fx.flash(0.4, '#ffe9a0'); fx.addRing(P.pos.clone(), 0xffd24a, 60, 1.2);
  later(1.2, () => {
    const c = P.pos.clone(), list = city.snap(c, 420, 0.5);
    fx.flash(1, '#fff'); fx.doShake(3); sfx.boom(6, 1); fx.addRing(new THREE.Vector3(c.x, 2, c.z), 0xffd24a, 420, 1.6); fx.addRing(c.clone(), 0xffffff, 260, 1.0, true);
    for (let k = 0; k < list.length; k += 6) { const [S, i] = list[k], q = i * 3; fx.dust(S.p[q], S.p[q + 1], S.p[q + 2], 1, 8); fx.add.emit(S.p[q], S.p[q + 1], S.p[q + 2], (Math.random() - .5) * 8, 10 + Math.random() * 12, (Math.random() - .5) * 8, 1.6, 3, 0.3, [3.4, 2.4, 0.6], [0.3, 0.1, 0], 0.9, 0.6, -6); }
    later(0.9, () => { for (const [S, i] of list) if (S.state[i] === 1) S.kill(i); fx.flash(0.4, '#ffe9a0'); });
    if (boss && boss.alive) boss.damage(boss.hp * 0.3 + 1500, boss.pos);
  });
}

/* ================= living dummies ================= */
const dummies = []; let dummyKills = 0;
const dumMat = new THREE.MeshStandardMaterial({ color: 0xe8b04a, roughness: 0.7 }), dumMat2 = new THREE.MeshStandardMaterial({ color: 0x3a7bd5, roughness: 0.8 }), dumHead = new THREE.MeshStandardMaterial({ color: 0xf0d2b0, roughness: 0.7 });
function makeDummy() {
  const g = new THREE.Group(), add = (geo, m, x, y, z, par = g) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); par.add(o); return o; };
  add(new THREE.BoxGeometry(2, 2.6, 1.1), dumMat, 0, 4.1, 0); add(new THREE.SphereGeometry(0.8, 12, 10), dumHead, 0, 6.0, 0); add(new THREE.BoxGeometry(1.7, 0.3, 0.2), dumMat2, 0, 4.6, 0.58);
  const limb = (x, y, w, h, m) => { const pv = new THREE.Group(); pv.position.set(x, y, 0); g.add(pv); add(new THREE.BoxGeometry(w, h, w), m, 0, -h / 2, 0, pv); return pv; };
  add(new THREE.SphereGeometry(0.35, 8, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(1, 3, 1.5) }), 0, 8.2, 0); g.scale.setScalar(1.8);
  g.userData = { armL: limb(-1.35, 5.2, 0.6, 2.4, dumMat), armR: limb(1.35, 5.2, 0.6, 2.4, dumMat), legL: limb(-0.5, 2.8, 0.75, 2.8, dumMat2), legR: limb(0.5, 2.8, 0.75, 2.8, dumMat2) };
  return g;
}
function nearProp(x, z) { for (const set of city.sets) { const q = set.p; for (let i = 0; i < set.n; i++) { if (set.state[i] !== 0) continue; const k = i * 3; if (Math.abs(q[k] - x) < 9 && Math.abs(q[k + 2] - z) < 9 && q[k + 1] > -5) return true; } } return false; }
function spawnDummies(n = 6) {
  for (let k = 0; k < n && dummies.length < 40; k++) {
    let pos = null;
    for (let t = 0; t < 30 && !pos; t++) { const a = Math.random() * 6.28, r = 35 + Math.random() * 70, x = P.pos.x + Math.cos(a) * r, z = P.pos.z + Math.sin(a) * r; if ((city.onLand(x, z) || Math.hypot(P.pos.x, P.pos.z) > 1400) && city.solidAt(x, 3, z) === null && city.solidAt(x, 9, z) === null && !nearProp(x, z)) pos = new THREE.Vector3(x, 0, z); }
    if (!pos) continue; const m = makeDummy(); m.position.copy(pos); scene.add(m);
    dummies.push({ m, pos, yaw: Math.random() * 6.28, turn: 0, t: Math.random() * 10, dead: false, v: new THREE.Vector3(), spin: new THREE.Vector3(), rest: 0 });
    fx.burst(pos.clone().setY(4), 14, 30, 'cyan', 1.2); fx.addRing(pos.clone().setY(0.5), 0x66ddff, 10, 0.5);
  }
  sfx.select(); updateDumHud();
}
function updateDumHud() { const e = $('dum'); if (e) e.textContent = `ดัมมี่ ${dummies.filter(d => !d.dead).length} ตัว · ล้มแล้ว ${dummyKills}`; }
function killDummy(d, c, force = 40) {
  if (d.dead) return; d.dead = true; dummyKills++; const dir = d.pos.clone().sub(c); dir.y = 0; if (dir.lengthSq() < 0.01) dir.set(Math.random() - .5, 0, Math.random() - .5); dir.normalize();
  d.v.set(dir.x * force, 25 + force * 0.4, dir.z * force); d.spin.set((Math.random() - .5) * 14, 0, (Math.random() - .5) * 14); d.pos.y = Math.max(d.pos.y, 1);
  fx.burst(d.pos.clone().setY(d.pos.y + 6), 16, 50, 'fire', 1.4); sfx.small(0.5); updateDumHud();
}
function dummyHit(fn, force) { for (const d of dummies) if (!d.dead && fn(d)) killDummy(d, hitC, force); }
let hitC = new THREE.Vector3();
{
  const bl = city.blast.bind(city), sb = city.shockBand.bind(city), pl = city.pull.bind(city), fo = city.fold.bind(city), sl = city.slam.bind(city), sn = city.snap.bind(city);
  city.blast = (c, R, f) => { hitC = c; dummyHit(d => Math.hypot(d.pos.x - c.x, d.pos.y + 3 - c.y, d.pos.z - c.z) < R * 1.1 + 4, f); far.blast(c, R); return bl(c, R, f); };
  city.shockBand = (c, r0, r1, mh, f) => { hitC = c; dummyHit(d => { const q = Math.hypot(d.pos.x - c.x, d.pos.z - c.z); return q >= r0 - 4 && q <= r1 + 4; }, f * 0.6); far.band(c, r0, r1, mh); return sb(c, r0, r1, mh, f); };
  city.pull = (c, R, dt, st, cr, cb) => { hitC = c; dummyHit(d => Math.hypot(d.pos.x - c.x, d.pos.z - c.z) < R * 0.8, 20); far.disc(c, R * 0.8, Math.min(1, dt * 1.2)); return pl(c, R, dt, st, cr, cb); };
  city.fold = (c, R) => { hitC = c; dummyHit(d => Math.hypot(d.pos.x - c.x, d.pos.z - c.z) < R, 30); far.disc(c, R, 0.5); return fo(c, R); };
  city.slam = (c, R, sp) => { hitC = c; dummyHit(d => Math.hypot(d.pos.x - c.x, d.pos.z - c.z) < R, 30); far.disc(c, R, 0.5); return sl(c, R, sp); };
  city.snap = (c, R, fr) => { hitC = c; dummyHit(d => Math.hypot(d.pos.x - c.x, d.pos.z - c.z) < R && Math.random() < fr, 6); far.disc(c, R, fr); return sn(c, R, fr); };
}
function updateDummies(dt) {
  for (let i = dummies.length - 1; i >= 0; i--) {
    const d = dummies[i], u = d.m.userData; d.t += dt;
    if (!d.dead) {
      d.turn -= dt; if (d.turn <= 0) { d.turn = 1.5 + Math.random() * 3; d.yaw += (Math.random() - .5) * 2.5; }
      const sp = 9, nx = d.pos.x + Math.sin(d.yaw) * sp * dt, nz = d.pos.z + Math.cos(d.yaw) * sp * dt;
      if ((city.onLand(nx, nz) || Math.hypot(nx, nz) > 1400) && city.solidAt(nx, 3, nz) === null && city.solidAt(nx, 9, nz) === null) { d.pos.x = nx; d.pos.z = nz; } else { d.yaw += 2.2 + Math.random(); d.turn = 1; }
      const sw = Math.sin(d.t * 8) * 0.7; u.legL.rotation.x = sw; u.legR.rotation.x = -sw; u.armL.rotation.x = -sw; u.armR.rotation.x = sw;
      d.m.position.copy(d.pos); d.m.rotation.set(0, d.yaw, 0);
      if (Math.hypot(d.pos.x - P.pos.x, d.pos.z - P.pos.z) > 900) { scene.remove(d.m); dummies.splice(i, 1); updateDumHud(); }
    } else {
      d.v.y -= 90 * dt; d.pos.addScaledVector(d.v, dt);
      if (d.pos.y <= 0.5 && d.v.y < 0) { d.pos.y = 0.5; d.v.y *= -0.25; d.v.x *= 0.6; d.v.z *= 0.6; d.spin.multiplyScalar(0.5); if (Math.abs(d.v.y) < 4) { d.v.set(0, 0, 0); d.spin.set(0, 0, 0); } }
      d.m.rotation.x += d.spin.x * dt; d.m.rotation.z += d.spin.z * dt; d.m.position.copy(d.pos); d.rest += dt;
      if (d.rest > 4) { d.m.position.y -= (d.rest - 4) * 4; } if (d.rest > 6) { scene.remove(d.m); dummies.splice(i, 1); updateDumHud(); }
    }
  }
}

/* ================= ARCLIGHT powers (powered-armor tech) ================= */
const CY = [1.5, 3.4, 4.6], TRACER = [4, 3, 1]; let gatOn = false, gatTick = 0, gatH = 0;
function updateGat(dt) {
  if (!gatOn || !started) return; gatTick -= dt; if (gatTick > 0) return; gatTick = 0.04; gatH ^= 1;
  const pt = (aimBoss && boss && boss.alive) ? bossPoint() : aim.clone();
  fx.addBolt(hero.handPos(gatH), pt, TRACER, 0.05, 0, 0.004, 0.7); city.blast(pt, 6.5, 34); fx.burst(pt, 3, 40, 'gold', 0.6); fx.add.emit(pt.x, pt.y, pt.z, 0, 0, 0, 0.08, 6, 1, [4, 3, 1], [1, 0.4, 0], 1, 0, 0); fx.doShake(0.08);
  if (boss && boss.alive && boss.contains(pt, 14)) boss.damage(30, pt); if (Math.random() < 0.35) sfx.small(0.25);
}
const missiles = [];
function castMissiles() {
  const c = aim.clone(), onB = aimBoss;
  for (let n = 0; n < 14; n++) later(n * 0.07, () => {
    const tgt = (onB && boss && boss.alive) ? bossPoint() : groundPoint(c.x + (Math.random() - .5) * 150, c.z + (Math.random() - .5) * 150), s = n % 2 ? 1 : -1;
    const p = hero.handPos(n % 2).add(new THREE.Vector3(0, 3, 0)); missiles.push({ p, tgt, v: new THREE.Vector3(s * 60 + (Math.random() - .5) * 40, 130 + Math.random() * 60, (Math.random() - .5) * 60), t: 0 }); sfx.whoosh(0.3);
  });
}
function updateMissiles(dt) {
  for (let i = missiles.length - 1; i >= 0; i--) {
    const f = missiles[i]; f.t += dt; const want = f.tgt.clone().sub(f.p), d = want.length(); want.normalize().multiplyScalar(340);
    f.v.lerp(want, Math.min(1, dt * (1.5 + f.t * 5))); f.p.addScaledVector(f.v, dt);
    fx.add.emit(f.p.x, f.p.y, f.p.z, 0, 0, 0, 0.12, 3, 0.5, [4, 2.4, 0.8], [1, 0.3, 0], 1, 0, 0);
    const g = 0.5; fx.smoke.emit(f.p.x, f.p.y, f.p.z, (Math.random() - .5) * 4, (Math.random() - .5) * 4, (Math.random() - .5) * 4, 1.4, 2, 8, [g, g, g], [g * .6, g * .6, g * .6], 0.5, 0.5, 0);
    if (d < 9 || f.t > 4 || city.solidAt(f.p.x, f.p.y, f.p.z) !== null) { explode(f.p.clone(), 17, 64, 'fire', false); if (boss && boss.alive && boss.contains(f.p, 8)) boss.damage(230, f.p); sfx.small(0.5 * vol(f.p)); missiles.splice(i, 1); }
  }
}
const lances = [];
function castLance() {
  const a = Math.random() * 3.14, dir = new THREE.Vector3(Math.cos(a), 0, Math.sin(a)), c = aim.clone();
  const col = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 16, 1, true), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 3.4, 4.6), transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
  col.scale.set(5, 900, 5); col.visible = false; scene.add(col);
  const warn = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.4, 1.2, 1.8), transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false })); warn.scale.set(280, 1, 10); warn.position.set(c.x, Math.max(c.y, 0) + 1.5, c.z); warn.rotation.y = -a; scene.add(warn);
  lances.push({ c, dir, col, warn, t: 0, ph: 0, hit: 0 }); sfx.charge(1, 0.9);
}
function updateLances(dt) {
  for (let i = lances.length - 1; i >= 0; i--) {
    const L = lances[i]; L.t += dt;
    if (L.t < 1) { L.warn.material.opacity = 0.3 + Math.sin(L.t * 30) * 0.3; continue; }
    if (!L.col.visible) { L.col.visible = true; scene.remove(L.warn); fx.flash(0.3, '#cfeaff'); sfx.boom(3, 1); }
    const k = Math.min(1, (L.t - 1) / 2.2), pt = groundPoint(L.c.x + L.dir.x * (k - 0.5) * 280, L.c.z + L.dir.z * (k - 0.5) * 280);
    L.col.position.set(pt.x, pt.y + 450, pt.z); L.col.scale.x = L.col.scale.z = 4 + Math.sin(L.t * 40) * 1; 
    city.blast(pt, 19, 72); explode(pt.clone(), 12, 40, 'cyan', false); fx.addBolt(new THREE.Vector3(pt.x, pt.y + 25, pt.z), pt, CY, 0.1, 0, 0.3, 1); fx.doShake(0.6); fx.flashLight(pt, 0x66ddff, 300, 0.1);
    for (let n = 0; n < 6; n++) fx.add.emit(pt.x + (Math.random() - .5) * 14, pt.y + 1, pt.z + (Math.random() - .5) * 14, (Math.random() - .5) * 40, 15 + Math.random() * 25, (Math.random() - .5) * 40, 0.8, 3, 0.2, [1.5, 3.4, 4.6], [0.2, 0.5, 1], 0.9, 0.5, 30);
    if (boss && boss.alive && boss.contains(pt, 20)) { L.hit -= dt; if (L.hit <= 0) { L.hit = 0.1; boss.damage(320, pt); } }
    if (L.t > 3.4) { scene.remove(L.col); lances.splice(i, 1); }
  }
}
const drones = [];
function castDrones() {
  const group = [];
  for (let n = 0; n < 5; n++) { const g = new THREE.Group(), b = new THREE.Mesh(new THREE.SphereGeometry(1.1, 10, 8), new THREE.MeshStandardMaterial({ color: 0xdfe7f2, metalness: 1, roughness: 0.2 })), e = new THREE.Mesh(new THREE.SphereGeometry(0.5, 8, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.5, 3.4, 4.6) })); e.position.z = 0.9; g.add(b, e); const r = new THREE.Mesh(new THREE.TorusGeometry(1.7, 0.12, 6, 20), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.5, 3.4, 4.6) })); r.rotation.x = Math.PI / 2; g.add(r); scene.add(g); group.push({ g, a: n / 5 * 6.28, tick: Math.random() * 0.4 }); }
  drones.push({ group, t: 0, dur: 9, c: aim.clone(), onB: aimBoss }); fx.addRing(P.pos.clone(), 0x66ddff, 40, 0.6); sfx.charge(0.8, 0.8);
}
function updateDrones(dt) {
  for (let i = drones.length - 1; i >= 0; i--) {
    const D = drones[i]; D.t += dt; const fade = D.t > D.dur - 0.6;
    for (const d of D.group) {
      d.a += dt * 1.8; d.g.position.set(P.pos.x + Math.cos(d.a) * 16, P.pos.y + 9 + Math.sin(d.a * 2) * 3, P.pos.z + Math.sin(d.a) * 16); d.g.rotation.y += dt * 4; d.tick -= dt;
      if (d.tick <= 0 && !fade) {
        d.tick = 0.3 + Math.random() * 0.2; const pt = (D.onB && boss && boss.alive) ? bossPoint() : groundPoint(aim.x + (Math.random() - .5) * 160, aim.z + (Math.random() - .5) * 160);
        fx.addBolt(d.g.position.clone(), pt, CY, 0.12, 0, 0.03, 1.2); city.blast(pt, 10, 42); fx.explosion(pt, 6, 'cyan', { noRing: true }); if (boss && boss.alive && boss.contains(pt, 12)) boss.damage(90, pt); sfx.zap(0.2 * vol(pt));
      }
    }
    if (D.t >= D.dur) { for (const d of D.group) { scene.remove(d.g); fx.burst(d.g.position, 10, 30, 'cyan', 1); } drones.splice(i, 1); }
  }
}
function castCarpet() {
  const dir = new THREE.Vector3(look.x, 0, look.z).normalize(), c = aim.clone();
  for (let n = 0; n < 14; n++) {
    const pt = groundPoint(c.x + dir.x * (n - 6.5) * 20 + (Math.random() - .5) * 8, c.z + dir.z * (n - 6.5) * 20 + (Math.random() - .5) * 8), top = new THREE.Vector3(pt.x - dir.x * 40, pt.y + 330, pt.z - dir.z * 40);
    later(n * 0.11, () => { fx.addBolt(top, pt, [4, 2.2, 0.6], 0.3, 0, 0.01, 1.6); sfx.whoosh(0.25); });
    later(n * 0.11 + 0.3, () => { explode(pt.clone(), 28, 88, 'fire', n === 13); if (boss && boss.alive && boss.contains(pt, 14)) boss.damage(420, pt); });
  }
  fx.addBolt(new THREE.Vector3(c.x - dir.x * 500, c.y + 360, c.z - dir.z * 500), new THREE.Vector3(c.x + dir.x * 500, c.y + 360, c.z + dir.z * 500), CY, 1.6, 0, 0.0, 0.8);
}
const protons = [];
function castProton() {
  const mk = (r, o) => new THREE.Mesh(new THREE.CylinderGeometry(r, r, 1, 16, 1, true), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 3.4, 4.6), transparent: true, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
  const a = mk(2.6, 0.95), b = mk(6, 0.35); a.visible = b.visible = false; scene.add(a, b);
  protons.push({ a, b, t: 0, tick: 0, onB: aimBoss }); sfx.charge(1.3, 1); fx.flash(0.2, '#aef');
}
function updateProtons(dt) {
  for (let i = protons.length - 1; i >= 0; i--) {
    const B = protons[i]; B.t += dt; const o = hero.handPos(2).add(new THREE.Vector3(0, 1.2, 0)), r = Math.min(1, B.t / 1.3);
    if (B.t < 1.3) { fx.add.emit(o.x + (Math.random() - .5) * 8, o.y + (Math.random() - .5) * 8, o.z + (Math.random() - .5) * 8, 0, 0, 0, 0.3, 2 + r * 3, 0.5, CY, [0.2, 0.5, 1], 0.9, 0, 0); fx.flashLight(o, 0x66ddff, 80 * r, 0.1); fx.doShake(0.2 * r); continue; }
    const end = (B.onB && boss && boss.alive) ? boss.pos.clone() : aim.clone(), dir = end.clone().sub(o), len = dir.length(); dir.normalize();
    for (const m of [B.a, B.b]) { m.visible = true; m.position.copy(o).addScaledVector(dir, len / 2); m.scale.set(1 + Math.sin(B.t * 50) * 0.12, len, 1 + Math.sin(B.t * 50) * 0.12); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir); }
    B.tick -= dt; if (B.tick <= 0) { B.tick = 0.05; city.blast(end, 22, 80); fx.explosion(end, 11, 'cyan', { noRing: true }); fx.flashLight(end, 0x88ddff, 400, 0.1); if (Math.random() < 0.4) fx.addRing(new THREE.Vector3(end.x, end.y + 1, end.z), 0x88ddff, 40, 0.4); if (boss && boss.alive && boss.contains(end, 20)) boss.damage(150, end); }
    fx.doShake(0.9); if (Math.random() < 0.15) sfx.zap(0.5);
    if (B.t > 3.4) { scene.remove(B.a, B.b); protons.splice(i, 1); }
  }
}

/* ================= VOIDBORN powers (shadow entity) ================= */
const VOID = [1.6, 1.0, 3.2]; let tendOn = false, tendTick = 0, phase = 0;
function darkSmoke(p, n = 3, size = 14) { for (let k = 0; k < n; k++) { const g = 0.015; fx.smoke.emit(p.x + (Math.random() - .5) * 6, p.y + (Math.random() - .5) * 6, p.z + (Math.random() - .5) * 6, (Math.random() - .5) * 14, 4 + Math.random() * 12, (Math.random() - .5) * 14, 2.2, size * .4, size, [g, g, g * 1.6], [0, 0, 0], 0.95, 0.5, 0); } }
const ripples = [];
function updateTend(dt) {
  for (let i = ripples.length - 1; i >= 0; i--) {
    const r = ripples[i]; r.t += dt; const prev = r.R; r.R = 44 * Math.min(1, r.t / 0.55); city.shockBand(r.c, prev - 2, r.R + 3, 140, 38);
    for (let n = 0; n < 6; n++) { const a = Math.random() * 6.28; darkSmoke(new THREE.Vector3(r.c.x + Math.cos(a) * r.R, 3, r.c.z + Math.sin(a) * r.R), 1, 12); }
    if (r.t >= 0.55) ripples.splice(i, 1);
  }
  if (!tendOn || !started) return; tendTick -= dt; if (tendTick > 0) return; tendTick = 0.2;
  const c = aim.clone(); c.y = Math.max(c.y, 1) + 1; ripples.push({ c, t: 0, R: 0 }); fx.addRing(c.clone(), 0xc8b8ff, 44, 0.55); fx.addRing(c.clone(), 0x4020a0, 30, 0.45); fx.doShake(0.45); sfx.small(0.35);
  if (boss && boss.alive && boss.contains(c, 40)) boss.damage(70, c);
}
const shots = [];
function updateShots(dt) {
  for (let i = shots.length - 1; i >= 0; i--) {
    const s = shots[i]; s.t += dt; let dead = s.t > s.life;
    if (s.kind === 'wisp') {
      s.base.addScaledVector(s.dir, 380 * dt); const w = Math.max(0, 5 - s.t * 2.5) + 1.2; s.p.copy(s.base).addScaledVector(s.side, Math.cos(s.t * 14 + s.ph) * w).addScaledVector(s.up, Math.sin(s.t * 14 + s.ph) * w);
    } else s.p.addScaledVector(s.v, dt);
    const p = s.p;
    if (s.kind === 'orb') { fx.add.emit(p.x, p.y, p.z, 0, 0, 0, 0.22, 4.5, 0.5, [4, 3, 1.2], [1, 0.5, 0.1], 1, 0, 0); fx.add.emit(p.x, p.y, p.z, (Math.random() - .5) * 8, (Math.random() - .5) * 8, (Math.random() - .5) * 8, 0.3, 1.5, 0.1, [3.4, 2.4, 0.8], [1, 0.4, 0], 0.9, 1, 0); }
    else if (s.kind === 'wisp') { for (let k = 0; k < 2; k++) fx.add.emit(p.x, p.y, p.z, (Math.random() - .5) * 6, (Math.random() - .5) * 6, (Math.random() - .5) * 6, 0.35, 3, 0.2, [3.6, 0.5, 1.1], [0.5, 0, 0.1], 0.9, 1, 0); }
    else { fx.add.emit(p.x, p.y, p.z, 0, 0, 0, 0.18, 2.6, 0.3, s.c ? [3.6, 2.6, 0.6] : [3.4, 1, 3.8], [0.4, 0.1, 0.6], 1, 0, 0); }
    const hitGround = p.y <= 1, hitSolid = !hitGround && city.solidAt(p.x, p.y, p.z) !== null, hitBoss = boss && boss.alive && boss.contains(p, 2);
    if (hitGround || hitSolid || hitBoss || dead) {
      if (!dead || s.kind === 'wisp') {
        if (s.kind === 'orb') { city.blast(p, 10, 44); fx.explosion(p, 6, 'gold', { noRing: true }); fx.flashLight(p, 0xffc050, 90, 0.1); if (hitBoss) boss.damage(55, p); }
        else if (s.kind === 'wisp') { city.blast(p, 11, 46); fx.explosion(p, 6, 'crimson', { noRing: true }); fx.flashLight(p, 0xff2050, 90, 0.1); if (hitBoss) boss.damage(60, p); }
        else { city.blast(p, 9, 52); fx.explosion(p, 5, 'violet', { noRing: true }); if (hitBoss) boss.damage(42, p); }
        if (Math.random() < 0.4) sfx.small(0.3 * vol(p));
      }
      shots.splice(i, 1);
    }
  }
}
function castCut() {
  const dir = new THREE.Vector3(look.x, 0, look.z).normalize(), c0 = new THREE.Vector3(P.pos.x, 0, P.pos.z).addScaledVector(dir, 30), len = 380, ang = Math.atan2(dir.x, dir.z);
  const mk = (h, o) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(len, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(o, o * 0.9, o * 1.4), transparent: true, opacity: 1, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); m.position.copy(c0).addScaledVector(dir, len / 2).setY(Math.max(P.pos.y, 60)); m.rotation.y = ang + Math.PI / 2; scene.add(m); return m; };
  const thin = mk(2.2, 3.2), wide = mk(14, 0.7); sfx.whoosh(1); fx.flash(0.25, '#e0d8ff');
  const t0 = performance.now(); const fade = () => { const k = (performance.now() - t0) / 900; if (k >= 1) { scene.remove(thin, wide); return; } thin.material.opacity = 1 - k; wide.material.opacity = 1 - k; wide.scale.y = 1 + k * 3; requestAnimationFrame(fade); }; fade();
  const hits = []; for (let n = 0; n <= 28; n++) { const pt = c0.clone().addScaledVector(dir, n * len / 28); later(0.35 + n * 0.015, () => { const q = pt.clone().setY(55); city.blast(q, 44, 95); darkSmoke(new THREE.Vector3(pt.x, 20, pt.z), 4, 20); fx.explosion(new THREE.Vector3(pt.x, 10, pt.z), 9, 'violet', { noRing: true }); fx.doShake(0.6); if (boss && boss.alive && boss.contains(q, 20) && !hits.length) { hits.push(1); boss.damage(3200, q); } }); }
  later(0.35, () => { sfx.boom(4, 1); fx.doShake(2); });
}
const entropies = [];
function castEntropy() { entropies.push({ c: P.pos.clone(), t: 0, dur: 4.5, tick: 0, hit: false }); fx.addRing(new THREE.Vector3(P.pos.x, 1, P.pos.z), 0x8a70ff, 320, 4.5); sfx.rumble(4.5, 0.9); fx.flash(0.3, '#b8a8ff'); }
function updateEntropy(dt) {
  for (let i = entropies.length - 1; i >= 0; i--) {
    const E = entropies[i]; E.t += dt; E.tick -= dt; const R = 320 * Math.min(1, E.t / E.dur);
    if (E.tick <= 0) { E.tick = 0.12; city.snap(E.c, R, 0.045); for (let n = 0; n < 6; n++) { const a = Math.random() * 6.28, r = Math.random() * R; darkSmoke(new THREE.Vector3(E.c.x + Math.cos(a) * r, 8 + Math.random() * 40, E.c.z + Math.sin(a) * r), 1, 22); } fx.doShake(0.4); }
    if (boss && boss.alive && !E.hit && Math.hypot(boss.pos.x - E.c.x, boss.pos.z - E.c.z) < R + boss.R * 0.5) { E.hit = true; boss.damage(1500, boss.pos); }
    if (E.t >= E.dur) entropies.splice(i, 1);
  }
}
function setGhost(on) { hero.root.traverse(o => { if (o.isMesh && o.material && o.material.isMeshStandardMaterial) { o.material.transparent = on; o.material.opacity = on ? 0.35 : 1; o.material.needsUpdate = true; } }); }
function castPhase() { phase = 4.5; invuln = 4.5; setGhost(true); fx.flash(0.3, '#201030'); fx.burst(P.pos, 30, 60, 'violet', 2); darkSmoke(P.pos, 12, 28); sfx.whoosh(1); sfx.charge(0.6, 0.7); }
function updatePhase(dt) {
  if (phase <= 0) return; phase -= dt; invuln = Math.max(invuln, phase > 0 ? 0.2 : 0);
  if (Math.random() < 0.8) darkSmoke(P.pos, 1, 14); if (Math.random() < 0.3) fx.add.emit(P.pos.x, P.pos.y, P.pos.z, (Math.random() - .5) * 20, (Math.random() - .5) * 20, (Math.random() - .5) * 20, 0.5, 2, 0.2, [1.6, 1.4, 3], [0.2, 0.1, 0.6], 0.8, 1, 0);
  if (phase <= 0) { setGhost(false); fx.burst(P.pos, 20, 50, 'violet', 1.6); }
}
const suns = [];
function castSun() {
  const c = aim.clone(), pos = new THREE.Vector3(c.x, Math.max(c.y, 0) + 170, c.z), g = new THREE.Group();
  g.add(new THREE.Mesh(new THREE.SphereGeometry(20, 24, 18), new THREE.MeshBasicMaterial({ color: 0x000000 })));
  const ring = new THREE.Mesh(new THREE.TorusGeometry(24, 1.6, 8, 48), new THREE.MeshBasicMaterial({ color: new THREE.Color(3.4, 3, 4.6) })); g.add(ring);
  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(31, 0.8, 8, 48), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 1.2, 3) })); ring2.rotation.x = 1.2; g.add(ring2);
  g.position.copy(pos); g.scale.setScalar(0.1); scene.add(g); suns.push({ g, ring, ring2, pos, c, t: 0, dur: 6, tick: 0, onB: aimBoss }); sfx.charge(1.5, 1); sfx.rumble(5, 0.8);
}
function updateSuns(dt) {
  for (let i = suns.length - 1; i >= 0; i--) {
    const S = suns[i]; S.t += dt; S.g.scale.setScalar(Math.min(1, S.t / 0.8) * (S.t > S.dur - 0.6 ? Math.max(0, (S.dur - S.t) / 0.6) : 1) + 0.001); S.ring.rotation.z += dt * 2; S.ring2.rotation.z -= dt * 3; S.ring.rotation.x = Math.sin(S.t) * 0.3;
    fx.flashLight(S.pos, 0xaa88ff, 200, 0.1); darkSmoke(S.pos, 1, 24); fx.doShake(0.3);
    S.tick -= dt; if (S.tick <= 0 && S.t > 0.8 && S.t < S.dur - 0.6) {
      S.tick = 0.1; const pt = (S.onB && boss && boss.alive) ? bossPoint() : groundPoint(S.c.x + (Math.random() - .5) * 220, S.c.z + (Math.random() - .5) * 220);
      fx.addBolt(S.pos, pt, [3.2, 2.6, 4.6], 0.18, 0, 0.02, 3); fx.addBolt(S.pos, pt, [0.4, 0.2, 1.2], 0.3, 0, 0.1, 5); explode(pt.clone(), 16, 62, 'violet', false); darkSmoke(pt, 3, 18); if (boss && boss.alive && boss.contains(pt, 12)) boss.damage(380, pt); sfx.zap(0.3 * vol(pt));
    }
    if (S.t >= S.dur) { scene.remove(S.g); suns.splice(i, 1); }
  }
}
const oblivions = [];
function castOblivion() {
  const c = P.pos.clone(), m = new THREE.Mesh(new THREE.SphereGeometry(1, 36, 24), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.88, side: THREE.DoubleSide })); m.position.copy(c); scene.add(m);
  const rim = new THREE.Mesh(new THREE.SphereGeometry(1, 36, 24), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.2, 1, 2.4), transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.BackSide })); rim.position.copy(c); scene.add(rim);
  oblivions.push({ c, m, rim, t: 0, dur: 2.8, maxR: 360, tick: 0, hit: false }); sfx.charge(1.5, 1); sfx.rumble(4, 1); fx.flash(0.5, '#150020'); fx.doShake(2);
}
function updateOblivion(dt) {
  for (let i = oblivions.length - 1; i >= 0; i--) {
    const O = oblivions[i]; O.t += dt; const e = Math.min(1, O.t / O.dur), R = O.maxR * (1 - (1 - e) ** 2), fade = O.t > O.dur ? Math.max(0, 1 - (O.t - O.dur) / 0.8) : 1;
    O.m.scale.setScalar(Math.max(1, R * 0.97)); O.rim.scale.setScalar(Math.max(1, R * 1.02)); O.m.material.opacity = 0.88 * fade; O.rim.material.opacity = 0.35 * fade;
    O.tick -= dt; if (O.tick <= 0 && O.t <= O.dur) { O.tick = 0.07; const list = city.snap(O.c, R, 1); later(0.4, () => { for (const [S, k] of list) if (S.state[k] === 1) S.kill(k); }); fx.addRing(new THREE.Vector3(O.c.x, 1, O.c.z), 0xb0a0ff, R, 0.3); }
    fx.doShake(1.2 * (1 - e) + 0.2);
    if (boss && boss.alive && !O.hit && Math.hypot(boss.pos.x - O.c.x, boss.pos.z - O.c.z) < R + boss.R * 0.5) { O.hit = true; boss.damage(7000, boss.pos); }
    if (O.t >= O.dur + 0.8) { scene.remove(O.m, O.rim); oblivions.splice(i, 1); }
  }
}

function cast(i) {
  if (!started) return;
  if (cdT[i] > 0) return;
  cdT[i] = POWERS[i].cd; hero.setCasting(true, POWERS[i].col); castHold = 0.7;
  CASTS[heroIdx][i]?.();
}
let castHold = 0;
const CASTS = [[null, castMeteor, castNova, castLightning, castHole, castRune], [null, castGate, castFold, castRewind, castAegis, castEclipse], [null, castHammer, castTempest, castClap, castDash, castWrath], [null, castHexSphere, castOrbs, castTK, castWard, castBreak], [null, castMoon, castQuake, castSiphon, castBarrage, castSnap], [null, castMissiles, castLance, castDrones, castCarpet, castProton], [null, castCut, castEntropy, castPhase, castSun, castOblivion], [null], [null], [null], [null], [null], [null], [null], [null], [null], [null], [null], [null], [null], [null], [null], [null], [null]];

/* ================= bespoke skills: every one of the 70 skills has its own mechanic + look ================= */
const extraUps = [];
const gcity = new Proxy(city, { get(t, k) { const v = t[k]; if (typeof v !== 'function') return v; if (k === 'blast') return (c, R, f) => v.call(t, c, R * GK(), f); if (k === 'shockBand') return (c, r0, r1, h, f) => v.call(t, c, r0, r1 * GK(), h, f); if (k === 'pull') return (c, R, ...a) => v.call(t, c, R * GK(), ...a); if (k === 'snap' || k === 'rewind') return (c, R, ...a) => v.call(t, c, R * GK(), ...a); return v.bind(t); } });
const gfx = new Proxy(fx, { get(t, k) { const v = t[k]; if (typeof v !== 'function') return v; if (k === 'addRing') return (pos, col, R, ...a) => v.call(t, pos, col, R * GK(), ...a); if (k === 'explosion') return (pos, r, ...a) => v.call(t, pos, r * GK(), ...a); return v.bind(t); } });
const PW = makePowers({ fx: gfx, city: gcity, sfx, P, look, scene, explode: (...a) => explode(...a), later, vol, gaim: () => aim, gboss: () => boss, aimBoss: () => aimBoss, bossPoint, groundPoint, hand: i => hero.handPos(i), setInv: v => { invuln = Math.max(invuln, v); }, ups: extraUps, setSlow: v => { timeScale = v ? 0.25 : 1; $('slowmo').style.opacity = v ? 1 : 0; }, timeScale: () => timeScale, echoOn: s => { echoT = s; }, heal: n => { hp = Math.min(maxHp, hp + n); }, getHero: () => hero, held: () => mouseDown || keys['Digit' + (sel + 1)] || (sel === 9 && keys['Digit0']), setDist: d => { P.dist = d; } });
const TH = [
  { col: [2.6, 0.8, 3.6] }, { col: [3.4, 2.4, 0.7] }, { col: [1.6, 2.6, 4.4] }, { col: [3.6, 0.5, 1] }, { col: [3.4, 1, 3.6] }, { col: [1.5, 3.4, 4.6] }, { col: [2.4, 2.2, 3.6] }, { col: [4, 1.5, 0.3] }, { col: [1.4, 3.6, 0.9] }, { col: [0.7, 3.6, 1.4] }, { col: [2.4, 3.6, 4.6] }, { col: [3.6, 0.8, 3.4] }, { col: [0.6, 2.8, 4.4] }, { col: [3.4, 1.8, 1] }, { col: [3.8, 3.6, 0.7] }, { col: [2.2, 3.4, 4.4] }, { col: [1.6, 0.5, 3.6] }, { col: [4, 3.4, 1] }, { col: [1.6, 3.4, 0.5] }, { col: [4, 0.3, 0.7] }, { col: [2, 1.4, 4.4] }, { col: [0.6, 3.6, 1.6] }, { col: [3.6, 2.6, 0.8] }, { col: [3.6, 2.8, 4.4] }, { col: [3.4, 3.4, 4] }, { col: [3.4, 2.6, 4.2] },
];
// Final 10-skill kits (slot 1 = hold skill). `keep` reuses an existing hero-specific cast, `T` a new bespoke one.
const KEEP = (h, name) => { const i = HEROES[h].powers.findIndex(p => p.name === name); return { p: HEROES[h].powers[i], c: CASTS[h][i] }; };
const NEW = (h, key, name, th, icon, cd) => ({ p: { name, th, icon, cd, col: TH[h].col }, c: PW[key] });
const KITS = [
  [KEEP(0, 'Void Lance'), NEW(0, 'legion', 'Doom Legion', 'กองทัพหุ่นเกราะ 5 ตัวเดินหน้ายิงเป้า', '♜', 14), NEW(0, 'gauntlet', 'Iron Gauntlet', 'กำปั้นเหล็กยักษ์ทุบลงจากฟ้า', '✊', 12), NEW(0, 'timeplat', 'Time Dilation', 'ลานชะลอเวลารอบตัว 5 วินาที', '⧗', 16), NEW(0, 'prison', 'Light Prison', 'เสาแสง 8 ต้นล้อมแล้วบีบเข้าหากัน', '▥', 10), NEW(0, 'mines', 'Proximity Mines', 'ฝังทุ่นระเบิด 8 ลูก ระเบิดต่อเนื่อง', '✱', 9), NEW(0, 'cannon', 'Plasma Sphere', 'ลูกพลาสมายักษ์ลอยช้าๆ ระเบิดตอนชน', '◉', 13), NEW(0, 'hellfire', 'Hellfire Rings', 'เสาไฟนรกระเบิดเป็นวงแหวน 3 ชั้น', '♨', 12), KEEP(0, 'Meteor Storm'), KEEP(0, 'Cataclysm Rune')],
  [KEEP(1, 'Sigil Barrage'), KEEP(1, 'Gate Strike'), KEEP(1, 'Mirror Fold'), NEW(1, 'rewind', 'Hourglass Rewind', 'วงย้อนเวลา — กดค้างแล้วเดินได้ วงตามตัวย้อนตึกที่พัง', '⧖', 6), KEEP(1, 'Aegis Mandala'), NEW(1, 'bands', 'Crimson Bands', 'วงแหวนพันธนาการ 5 ชั้นรัดแน่นแล้วระเบิด', '◌', 11), NEW(1, 'astral', 'Astral Projection', 'วิญญาณพุ่งออกจากร่างไประเบิดที่เป้าหมาย', '☯', 9), NEW(1, 'cloak', 'Cloak Crescents', 'ใบมีดจันทร์เสี้ยว 6 เล่มโคจรฟันรอบตัว (กดค้างเพื่อยืดเวลา)', '☽', 13), NEW(1, 'gale', 'Gale Chant', 'มนตร์พายุพัดกระหน่ำตรงหน้า (กดค้างเพื่อยืดเวลา)', '≋', 8), NEW(1, 'clones', 'Multiplicity', 'ร่างแยกทอง 4 ร่างช่วยร่ายเวท', '♊', 16)],
  [KEEP(2, 'Bolt Volley'), KEEP(2, 'Hammer Throw'), KEEP(2, 'Tempest'), KEEP(2, 'Thunderclap'), NEW(2, 'bifrost', 'Rainbow Bridge', 'สะพานรุ้งวาร์ปตัวเองไประเบิดที่เป้า', '🌈', 12), NEW(2, 'web', 'Lightning Web', 'สายฟ้าแตกแขนงเป็นใยแมงมุม', '🕸', 8), NEW(2, 'twister', 'Thunder Twister', 'พายุทอร์นาโดเคลื่อนที่ดูดตึก (กดค้างเพื่อยืดเวลา)', '🌪', 11), NEW(2, 'flight', 'Storm Flight', 'บินด้วยสายฟ้า 6 วินาที อมตะ (กดค้างเพื่อยืดเวลา)', '🕊', 14), NEW(2, 'field', 'Static Field', 'สนามไฟฟ้าสถิตรอบตัว ฟ้าผ่าสุ่ม (กดค้างเพื่อยืดเวลา)', '⚛', 13), NEW(2, 'curtain', 'Lightning Curtain', 'ม่านสายฟ้ากว้างเคลื่อนไปข้างหน้า (กดค้างเพื่อยืดเวลา)', '▤', 12)],
  [KEEP(3, 'Hex Wisps'), KEEP(3, 'Scarlet Orbs'), KEEP(3, 'Telekinetic Slam'), NEW(3, 'flip', 'Gravity Flip', 'กลับแรงโน้มถ่วง ตึกลอยขึ้นฟ้า', '⇧', 12), NEW(3, 'roulette', 'Probability Roulette', 'ทอยลูกเต๋าความน่าจะเป็น เอฟเฟกต์สุ่ม 6 แบบ', '🎲', 10), NEW(3, 'mist', 'Crimson Mist', 'หมอกแดงลอยกัดกร่อนตึก (กดค้างเพื่อยืดเวลา)', '☁', 11), NEW(3, 'shatter', 'Mirror Shards', 'เศษกระจกแดง 26 ชิ้นกระเด็นแทงเมือง', '◇', 9), NEW(3, 'phoenix', 'Phoenix Dive', 'นกเพลิงพุ่งชนเป้าหมายแล้วลุกไหม้เป็นวงกว้าง', '🔥', 15), NEW(3, 'sentinels', 'Hex Sentinels', 'ดวงตาเวท 4 ดวงลอยกลางอากาศยิงเป้า', '👁', 14), NEW(3, 'scatter', 'Reality Scatter', 'ทุกอย่างในรัศมีกระเด็นแบบสุ่ม', '✴', 20)],
  [KEEP(4, 'Crystal Shards'), KEEP(4, 'The Snap'), KEEP(4, 'Stone Barrage'), NEW(4, 'fissure', 'Titan Fissure', 'รอยแยกแผ่นดินวิ่งยาวไปข้างหน้า', '⌇', 8), NEW(4, 'harvest', 'Soul Harvest', 'วิญญาณจากตึกไหลเข้าตัว รักษาพลัง', '☥', 12), NEW(4, 'swarm', 'Void Swarm', 'ฝูงยานรบ 34 ลำโจมตีเป้า', '⛴', 13), NEW(4, 'gems', 'Six Stones', 'อัญมณี 6 สีบรรจบกันเป็นระเบิดใหญ่', '◈', 17), NEW(4, 'spears', 'Titan Spears', 'หอกไททันปักพื้นแล้วระเบิดตามหลัง', '⇓', 10), NEW(4, 'lava', 'Molten Field', 'สนามลาวาหลอมเมืองรอบจุดเล็ง (กดค้างเพื่อยืดเวลา)', '♨', 14), NEW(4, 'stasis', 'Time Stasis', 'หยุดเศษซากกลางอากาศแล้วปล่อยพร้อมกัน', '⏸', 16)],
  [KEEP(5, 'Gatling Rounds'), KEEP(5, 'Micro-Missiles'), KEEP(5, 'Orbital Lance'), KEEP(5, 'Drone Squad'), KEEP(5, 'Carpet Bombs'), KEEP(5, 'Proton Cannon'), NEW(5, 'hulk', 'Heavy Armor', 'ชุดเกราะยักษ์ เหยียบพื้นสะท้านทุกก้าว', '⛨', 20), NEW(5, 'plunge', 'Rocket Plunge', 'พุ่งขึ้นฟ้าแล้วดิ่งชนเป้า', '⇩', 11), NEW(5, 'flame', 'Flame Jet', 'ไฟพ่นจากฝ่ามือต่อเนื่อง (กดค้างเพื่อยืดเวลา)', '🔥', 9), NEW(5, 'nuke', 'Tactical Nuke', 'ระเบิดนิวเคลียร์ยุทธวิธี พร้อมเมฆเห็ด', '☢', 24)],
  [KEEP(6, 'Void Ripples'), KEEP(6, 'Reality Cut'), KEEP(6, 'Entropy'), KEEP(6, 'Phase Shift'), KEEP(6, 'Black Sun'), KEEP(6, 'Oblivion'), NEW(6, 'tentacles', 'Shadow Tendrils', 'หนวดเงา 7 เส้นงอกจากพื้นฟาดเมือง', '⥁', 12), NEW(6, 'rebirth', 'Dark Rebirth', 'ฟื้นพลังเต็ม อมตะ พร้อมคลื่นผลัก', '♻', 22), NEW(6, 'hounds', 'Shadow Hounds', 'สุนัขเงา 5 ตัววิ่งกัดเมือง', '🐺', 10), NEW(6, 'collapse', 'Sky Collapse', 'จานดำยักษ์ร่วงลงมาบดเมือง', '⬛', 20)],
];
KITS.push([NEW(7, 'g1', 'Magma Geyser', 'น้ำพุแมกมาปะทุรัวที่จุดเล็ง (กดค้าง)', '♨', 0), NEW(7, 'volcano', 'Volcano Birth', 'ภูเขาไฟงอกจากพื้นพ่นลาวาระเบิด 6 วินาที', '🌋', 16), NEW(7, 'pyro', 'Pyroclastic Surge', 'กลุ่มเถ้าไฟกวาดราบรอบตัวไกลสุด 300 ม.', '☁', 12), NEW(7, 'dome', 'Firestorm Dome', 'โดมไฟครอบพื้นที่ ฝนไฟข้างในแล้วระเบิดยุบ', '◓', 14), NEW(7, 'dragon', 'Fire Dragon', 'มังกรเพลิงบินคดเคี้ยวเผาเมืองตามเส้นทาง', '🐉', 15), NEW(7, 'fists', 'Crater Fists', 'หมัดยักษ์ทุบพื้น 8 ครั้งเป็นแนวยาว', '👊', 11), NEW(7, 'napalm', 'Napalm Pools', 'กระป๋องเนปาล์มตกเป็นแอ่งไฟลุกไหม้ระเบิดซ้ำ', '☄', 12), NEW(7, 'star', 'Magma Star', 'ลำแมกมา 8 แฉกพุ่งออกจากตัวเป็นรูปดาว', '✶', 13), NEW(7, 'golem', 'Lava Golem', 'ยักษ์ลาวาเดินต่อยตึก 8 วินาที', '🗿', 18), NEW(7, 'sun', 'Solar Descent', 'ดวงอาทิตย์จิ๋วลงมาช้าๆ เผาเมืองแล้วระเบิดล้างย่าน', '☀', 26)]);
KITS.push([NEW(8, 'g2', 'Vine Lash', 'แส้เถาวัลย์ฟาดรัวที่จุดเล็ง (กดค้าง)', '❦', 0), NEW(8, 'roots', 'Colossal Roots', 'รากยักษ์ทะลุพื้นฉีกตึกขึ้นฟ้า', '🌿', 12), NEW(8, 'worldtree', 'World Tree', 'ต้นไม้ยักษ์งอกดันเมือง แล้วแตกเป็นเมล็ดระเบิด', '🌳', 18), NEW(8, 'sink', 'Gaia Sinkhole', 'พื้นยุบเป็นหลุมกลืนตึก', '⭘', 13), NEW(8, 'stampede', 'Mammoth Stampede', 'ฝูงแมมมอธวิญญาณ 3 ตัวบดเมือง', '🐘', 15), NEW(8, 'thorns', 'Thorn Eruption', 'หนามยักษ์พุ่งจากพื้นเป็นแถวแทงตึก', '▲', 10), NEW(8, 'earthwave', 'Earthwave', 'คลื่นแผ่นดินม้วนตัวพุ่งไปข้างหน้า', '〰', 11), NEW(8, 'lens', 'Solar Lens', 'เลนส์ฟ้าโฟกัสแสงเผาเป็นเกลียวยาว', '◎', 14), NEW(8, 'bloom', 'Bloom Nova', 'ดอกไม้ยักษ์บานแล้วกลีบมีดพุ่งฟันรอบทิศ', '✿', 16), NEW(8, 'overgrowth', 'Overgrowth', 'เถาวัลย์ทั่วย่านรัดบีบเมืองพังทั้งแถบ', '🕸', 24)]);
KITS.push([NEW(9, 'g3', 'Emerald Ribbons', 'ริบบิ้นเวทมรกต 5 เส้นพุ่งจากมือไปทั่วจุดเล็ง (กดค้าง)', '〰', 0), NEW(9, 'blink', 'Blink Barrage', 'วาร์ป 6 จุดรอบเป้าหมายพร้อมยิงระเบิดทุกครั้ง', '✧', 12), NEW(9, 'daggers', 'Phantom Daggers', 'กริชผีเขียว 44 เล่มลอยวนแล้วพุ่งเข้าหาเป้า', '🗡', 11), NEW(9, 'spear', 'Scepter Spear', 'หอกเวทพุ่งไกลทะลวงตึกเป็นแนวยาวแล้วระเบิด', '➳', 10), NEW(9, 'throne', 'Throne of Mischief', 'นั่งบัลลังก์ ริบบิ้นพุ่งออกรอบทิศ (กดค้างเพื่อยืดเวลา)', '♛', 18), NEW(9, 'echo', 'Echo Strike', 'ทุกระเบิดใน 5 วินาทีจะก้องซ้ำใหญ่ขึ้นอีกครั้ง', '↻', 16), NEW(9, 'serpents', 'Serpent Swarm', 'งูเวท 16 ตัวเลื้อยคดเคี้ยวไประเบิดที่ตึก', '🐍', 10), NEW(9, 'shell', 'Shell Game', 'โดม 3 อันสลับที่กัน มีแค่ 1 อันที่ระเบิดจริง', '◔', 13), NEW(9, 'timedoor', 'Time Door', 'ประตูเวลาพ่นห่วงพลัง 16 ห่วงถล่มไปข้างหน้า', '⛩', 14), NEW(9, 'apocalypse', 'False Apocalypse', 'ภาพลวงวันสิ้นโลก แล้วความจริงระเบิดทั้งย่าน', '☄', 28)]);
KITS.push([NEW(10, 'g4', 'Orbiting Icicles', 'น้ำแข็งแหลมโคจรรอบตัวแล้วพุ่งใส่เป้า (กดค้าง)', '❄', 0), NEW(10, 'glacier', 'Glacier Crash', 'ธารน้ำแข็งก้อนยักษ์ตกแล้วไถลบดเมือง', '▰', 13), NEW(10, 'flash', 'Flash Freeze', 'แช่แข็งพื้นที่แล้วแตกกระจาย', '❅', 12), NEW(10, 'skate', 'Frost Skate', 'ไถลบนน้ำแข็ง ทิ้งหนามเป็นทาง', '⛸', 12), NEW(10, 'hail', 'Hailstorm', 'ลูกเห็บยักษ์ถล่มทั้งย่าน', '☁', 11), NEW(10, 'forest', 'Crystal Forest', 'ป่าคริสตัลงอกแล้วระเบิดต่อเนื่อง', '♦', 12), NEW(10, 'bowling', 'Ice Bowling', 'ลูกน้ำแข็ง 5 ลูกกลิ้งบดเมือง', '⚪', 11), NEW(10, 'prism', 'Prism Burst', 'ปริซึมแยกแสงเป็น 7 สี กวาดเมือง', '◈', 15), NEW(10, 'iceage', 'Ice Age', 'ยุคน้ำแข็งแผ่ 400 ม. (กดค้างเพื่อยืดเวลา)', '☃', 24), NEW(10, 'shard', 'Celestial Shard', 'หอกน้ำแข็งยักษ์จากอวกาศพุ่งปักเมือง', '✺', 26)]);
KITS.push([NEW(11, 'g5', 'Glitch Stream', 'บล็อกกลิตช์เด้งตามกริดที่จุดเล็ง (กดค้าง)', '▦', 0), NEW(11, 'wipe', 'Pixel Wipe', 'แถบสแกนกวาดข้ามฟ้า ลบทุกอย่างที่ผ่าน', '▮', 10), NEW(11, 'fork', 'Fork Bomb', 'ระเบิดแตกลูกซ้อน 5 ชั้น', '⑂', 12), NEW(11, 'grid', 'Grid Lock', 'ตารางนีออนบนพื้น ทุกจุดตัดระเบิดพร้อมกัน', '▩', 13), NEW(11, 'cubedel', 'Cube Delete', 'กรอบลูกบาศก์บีบเข้าแล้วลบทุกอย่างข้างใน', '▣', 15), NEW(11, 'rubber', 'Rubber Dash', 'พุ่งไปข้างหน้า 330 ม. แล้วดีดกลับ ระเบิดสองทาง', '⇋', 9), NEW(11, 'blockdrop', 'Block Drop', 'บล็อกเตตริส 6 ชิ้นตกจากฟ้า', '▤', 12), NEW(11, 'overflow', 'Buffer Overflow', 'ลูกบาศก์ข้อมูลขยายเป็น 2 เท่าซ้ำๆ', '◫', 14), NEW(11, 'aimbot', 'Aimbot', 'ล็อก 14 เป้าแล้วยิงพร้อมกัน', '⌖', 12), NEW(11, 'crash', 'System Crash', 'จอฟ้าแล้วเมืองพังเป็นแถบกลิตช์', '☒', 26)]);
KITS.push([NEW(12, 'g6', 'Bubble Stream', 'ฟองน้ำยักษ์ลอยไปแตกที่เป้า (กดค้าง)', '◯', 0), NEW(12, 'tsunami', 'Tsunami', 'คลื่นยักษ์สูง 95 ม. ถาโถมไปข้างหน้า', '🌊', 14), NEW(12, 'whirl', 'Whirlpool', 'น้ำวนดูดตึกแล้วระเบิดยุบ', '🌀', 13), NEW(12, 'flood', 'Flood', 'น้ำท่วมสูงขึ้นทั้งย่านแล้วถอย', '≈', 15), NEW(12, 'whale', 'Whale Breach', 'วาฬยักษ์กระโดดข้ามเมืองแล้วทิ้งตัวทับ', '🐋', 17), NEW(12, 'steam', 'Steam Burst', 'ไอน้ำร้อนระเบิดเป็นโดมขยาย', '♨', 10), NEW(12, 'torpedo', 'Torpedo Run', 'ตอร์ปิโด 10 ลูกวิ่งต่ำตามพื้น', '➤', 10), NEW(12, 'drill', 'Torrent Drill', 'สว่านน้ำเจาะทะลุตึกเป็นแนว', '⟁', 10), NEW(12, 'slice', 'Waterjet Slice', 'ใบมีดน้ำตัดยอดตึกกวาดเป็นพัด', '⌒', 11), NEW(12, 'deluge', 'Deluge', 'ฝนมหาวาตภัยเสาน้ำถล่ม (กดค้างเพื่อยืดเวลา)', '☔', 24)]);
KITS.push([NEW(13, 'g7', 'Scrap Cannon', 'ดูดเศษซากตึกยิงใส่เป้า (กดค้าง)', '⛓', 0), NEW(13, 'press', 'Crusher Press', 'แผ่นเหล็กยักษ์ 2 ข้างบีบเข้าหากัน', '▐▌', 12), NEW(13, 'rail', 'Railgun', 'ชาร์จขดลวดแล้วยิงลำเหล็กทะลุเมือง', '═', 11), NEW(13, 'carrain', 'Car Rain', 'เหวี่ยงรถทุกคันใกล้ตัวใส่เป้า', '🚗', 12), NEW(13, 'polarity', 'Polarity Flip', 'ดูดเข้าแล้วผลักออกสุดแรง', '⇄', 14), NEW(13, 'anvil', 'Anvil Rain', 'ทั่งเหล็ก 8 อันตกจากฟ้า', '⚒', 11), NEW(13, 'wreck', 'Wrecking Ball', 'ลูกเหล็กโซ่ยักษ์หวดรอบตัว (กดค้างเพื่อยืดเวลา)', '●', 13), NEW(13, 'pylons', 'Tesla Pylons', 'เสาเทสลา 4 ต้นกักไฟฟ้ากลางลาน', '⚡', 14), NEW(13, 'train', 'Bullet Train', 'รถไฟแม่เหล็ก 14 ตู้พุ่งทะลุเมือง', '🚄', 15), NEW(13, 'magnetar', 'Magnetar', 'ดาวแม่เหล็กยกซากตึกขึ้นฟ้าแล้วปล่อยทิ้ง', '✹', 26)]);
KITS.push([NEW(14, 'g8', 'Bass Cannon', 'วงเสียงเบสพุ่งจากมือไปทะลวงเป้า (กดค้าง)', '◎', 0), NEW(14, 'resonance', 'Resonance Shatter', 'สั่นพ้องตึกจนแตกละเอียด', '≋', 12), NEW(14, 'mach', 'Sonic Boom Dash', 'พุ่งทะลุกำแพงเสียง', '➳', 9), NEW(14, 'speakers', 'Speaker Wall', 'กำแพงลำโพง 9 ตู้ยิงคลื่นพร้อมกัน', '🔊', 14), NEW(14, 'tuning', 'Tuning Fork', 'ส้อมเสียงยักษ์ปักพื้น คลื่นสั่นสะเทือน', 'Ψ', 14), NEW(14, 'bassdrop', 'Bass Drop', 'เบสดรอป 4 จังหวะ ยิ่งแรง', '♬', 13), NEW(14, 'drums', 'Drum Circle', 'กลองยักษ์ 6 ใบรัวจังหวะระเบิด', '🥁', 14), NEW(14, 'glassbreak', 'Glass Break', 'เสียงแหลมทำลายตึกชั้นบนทั้งย่าน', '✧', 11), NEW(14, 'sonar', 'Sonar Ping', 'โซนาร์ติดเป้าตึกแล้วระเบิดทีละหลัง', '◉', 13), NEW(14, 'symphony', 'Symphony of Ruin', 'ซิมโฟนี 4 ท่อน จบด้วยระเบิดมหึมา', '♪', 28)]);
for (let h = 15; h <= 25; h++) KITS.push(PW.GENKITS[h].map(k => NEW(h, k.key, k.name, k.th, k.icon, k.cd)));
KITS.forEach((kit, h) => { HEROES[h].powers = kit.map(k => k.p); CASTS[h] = [null, ...kit.slice(1).map(k => k.c)]; });
HEROES[7].powers[0].hold = true; HEROES[8].powers[0].hold = true; HEROES[9].powers[0].hold = true; for (let h = 10; h <= 25; h++) HEROES[h].powers[0].hold = true; HEROES[7].powers[0].icon = '♨'; const HOLDFN = { 7: PW.g1, 8: PW.g2, 9: PW.g3, 10: PW.g4, 11: PW.g5, 12: PW.g6, 13: PW.g7, 14: PW.g8 }; for (let h = 15; h <= 25; h++) HOLDFN[h] = PW['x' + h + '_0'];
POWERS = HEROES[heroIdx].powers;
buildSlots(); select(0);

/* ---------- input ---------- */
addEventListener('keydown', e => {
  keys[e.code] = true;
  if (e.code >= 'Digit1' && e.code <= 'Digit9') select(+e.code.slice(5) - 1); if (e.code === 'Digit0') select(9);
  if (e.code === 'KeyF') { timeScale = timeScale < 1 ? 1 : 0.25; $('slowmo').style.opacity = timeScale < 1 ? 1 : 0; }
  if (e.code === 'KeyR') location.reload();
  if (e.code === 'KeyN') applyTime((timeIdx + 1) % 3);
  if (e.code === 'KeyB' && started) { toggleBossMenu(); e.preventDefault(); } if (e.code === 'Escape' && $('bossMenu').style.display === 'flex') toggleBossMenu(false);
  if (e.code === 'KeyG' && started) spawnDummies(6);
  if (e.code === 'KeyH' && started) setHero((heroIdx + 1) % HEROES.length);
  if (e.code === 'KeyQ') select((sel + POWERS.length - 1) % POWERS.length); if (e.code === 'KeyE') select((sel + 1) % POWERS.length);
  if (['Space', 'ControlLeft'].includes(e.code)) e.preventDefault();
});
addEventListener('keyup', e => { keys[e.code] = false; });
addEventListener('wheel', e => { P.dist = THREE.MathUtils.clamp(P.dist + e.deltaY * 0.01, 3, 60); });
renderer.domElement.addEventListener('mousedown', e => {
  if (!started) return; if (!locked) { renderer.domElement.requestPointerLock?.(); }
  if (e.button === 0) { mouseDown = true; holdT = 0; holdT0 = performance.now(); if (sel !== 0) cast(sel); }
  if (e.button === 2) cast((sel + 1) % 6 === 0 ? 0 : sel);
});
addEventListener('mouseup', e => { if (e.button === 0) mouseDown = false; });
addEventListener('contextmenu', e => e.preventDefault());
addEventListener('mousemove', e => {
  if (!started || !locked) return;
  P.yaw -= e.movementX * 0.0022; P.pitch = THREE.MathUtils.clamp(P.pitch - e.movementY * 0.0022, -1.3, 1.3);
});
document.addEventListener('pointerlockchange', () => {
  locked = document.pointerLockElement === renderer.domElement;
  if (started) $('pause').style.display = (locked || $('bossMenu').style.display === 'flex') ? 'none' : 'flex';
});
function start() {
  initAudio(); setHero(selectedHero); started = true;
  if (IS_TOUCH) { locked = true; try { (document.documentElement.requestFullscreen?.() || Promise.resolve()).catch(() => {}); screen.orientation?.lock?.('landscape').catch(() => {}); } catch (e) {} } $('intro').style.display = 'none'; $('hud').style.display = 'block';
  if (!IS_TOUCH) renderer.domElement.requestPointerLock?.();
}
$('startBtn').onclick = start; $('resume').onclick = () => renderer.domElement.requestPointerLock?.();

/* ---------- touch controls ---------- */
const joy = { x: 0, y: 0, id: null, cx: 0, cy: 0 }, lk = { id: null, x: 0, y: 0 };
{
  const jEl = $('joy'), knob = $('knob'), opt = { passive: false };
  const moveJoy = t => { let dx = t.clientX - joy.cx, dy = t.clientY - joy.cy; const R = 52, l = Math.hypot(dx, dy); if (l > R) { dx *= R / l; dy *= R / l; } joy.x = dx / R; joy.y = dy / R; knob.style.transform = `translate(${dx}px,${dy}px)`; keys.ShiftLeft = keys.ShiftLeft && false; if (l > R * 1.25) keys.ShiftLeft = true; };
  jEl.addEventListener('touchstart', e => { e.preventDefault(); const t = e.changedTouches[0]; joy.id = t.identifier; const r = jEl.getBoundingClientRect(); joy.cx = r.left + r.width / 2; joy.cy = r.top + r.height / 2; moveJoy(t); }, opt);
  const cv = renderer.domElement;
  cv.addEventListener('touchstart', e => { e.preventDefault(); if (!started) return; const t = e.changedTouches[0]; if (lk.id === null) { lk.id = t.identifier; lk.x = t.clientX; lk.y = t.clientY; } }, opt);
  addEventListener('touchmove', e => {
    for (const t of e.changedTouches) {
      if (t.identifier === joy.id) { e.preventDefault(); moveJoy(t); }
      else if (t.identifier === lk.id) { e.preventDefault(); P.yaw -= (t.clientX - lk.x) * 0.0055; P.pitch = THREE.MathUtils.clamp(P.pitch - (t.clientY - lk.y) * 0.0055, -1.3, 1.3); lk.x = t.clientX; lk.y = t.clientY; }
    }
  }, opt);
  const end = e => { for (const t of e.changedTouches) { if (t.identifier === joy.id) { joy.id = null; joy.x = joy.y = 0; knob.style.transform = ''; keys.ShiftLeft = false; } if (t.identifier === lk.id) lk.id = null; } };
  addEventListener('touchend', end); addEventListener('touchcancel', end);
  const hold = (id, on, off) => { const el = $(id); el.addEventListener('touchstart', e => { e.preventDefault(); el.classList.add('down'); on(); }, opt); const up = e => { e.preventDefault(); el.classList.remove('down'); off(); }; el.addEventListener('touchend', up, opt); el.addEventListener('touchcancel', up, opt); };
  hold('bFire', () => { mouseDown = true; holdT = 0; holdT0 = performance.now(); if (sel !== 0) cast(sel); }, () => { mouseDown = false; });
  hold('bUp', () => { keys.Space = true; }, () => { keys.Space = false; });
  hold('bDown', () => { keys.KeyC = true; }, () => { keys.KeyC = false; });
  hold('bHero', () => { if (started) setHero((heroIdx + 1) % HEROES.length); }, () => {});
  hold('bBoss', () => toggleBossMenu(), () => {});
  hold('bDum', () => { if (started) spawnDummies(6); }, () => {});
  hold('bTime', () => applyTime((timeIdx + 1) % 3), () => {});
  let slow = false; hold('bSlow', () => { slow = !slow; timeScale = slow ? 0.25 : 1; $('slowmo').style.opacity = slow ? 1 : 0; }, () => {});
  document.addEventListener('gesturestart', e => e.preventDefault());
}

/* ---------- minimap ---------- */
const mm = $('mini').getContext('2d');
function drawMini() {
  const W = 180; mm.fillStyle = '#0d2a40'; mm.fillRect(0, 0, W, W); const s = W / 2100, o = 1050, X = v => (v + o) * s;
  mm.fillStyle = '#3a3b40'; for (const [x, z] of city.cells) mm.fillRect(X(x - 32), X(z - 32), 64 * s + 0.6, 64 * s + 0.6);
  mm.fillStyle = '#2d5a28'; mm.fillRect(X(-96), X(-416), 192 * s, 384 * s);
  mm.fillStyle = '#1b4a66'; for (const Pd of city.ponds) { mm.beginPath(); mm.ellipse(X(Pd.x), X(Pd.z), Pd.rx * s, Pd.rz * s, 0, 0, 7); mm.fill(); }
  for (const b of city.buildings) { const f = b.alive / b.count; mm.fillStyle = f > 0.95 ? '#7c8492' : f > 0.5 ? '#c0603a' : f > 0.05 ? '#e03a2a' : '#2a1c1a'; mm.fillRect(X(b.x0), X(b.z0), Math.max(1.3, b.w * s), Math.max(1.3, b.d * s)); }
  if (boss && boss.alive) { mm.fillStyle = '#f0f'; mm.beginPath(); mm.arc(X(boss.pos.x), X(boss.pos.z), 5, 0, 7); mm.fill(); }
  mm.save(); mm.translate(X(P.pos.x), X(P.pos.z)); mm.rotate(-P.yaw); mm.fillStyle = '#6ff'; mm.beginPath(); mm.moveTo(0, -6); mm.lineTo(4, 4); mm.lineTo(-4, 4); mm.fill(); mm.restore();
}

/* ---------- main loop ---------- */
const clock = new THREE.Clock(); let miniT = 0, fpsA = 60, aimT = 0;
function frame() {
  requestAnimationFrame(frame);
  const full = clock.getDelta(); const raw = Math.min(full, 0.05); const dt = raw * (started || window.__demo ? timeScale : 0.3);
  dustBudget = 14;
  // movement
  if (started) {
    const fwd = new THREE.Vector3(-Math.sin(P.yaw), 0, -Math.cos(P.yaw)), right = new THREE.Vector3(Math.cos(P.yaw), 0, -Math.sin(P.yaw));
    const want = new THREE.Vector3();
    if (keys.KeyW) want.add(fwd); if (keys.KeyS) want.sub(fwd); if (keys.KeyD) want.add(right); if (keys.KeyA) want.sub(right);
    if (want.lengthSq() > 0) want.normalize();
    if (joy.id !== null) { const m = Math.min(1, Math.hypot(joy.x, joy.y)); const d = fwd.clone().multiplyScalar(-joy.y).addScaledVector(right, joy.x); if (d.lengthSq() > 0) want.copy(d.normalize().multiplyScalar(m)); }
    const sh = keys.ShiftLeft || keys.ShiftRight; warpT = sh ? warpT + raw : 0; warpMul = 1; const spd = sh ? 120 * warpMul : 42;
    want.multiplyScalar(spd); if (keys.Space) want.y += 46; if (keys.ControlLeft || keys.KeyC) want.y -= 46;
    P.vel.lerp(want, Math.min(1, raw * 5));
    const np = P.pos.clone();
    for (const ax of ['x', 'y', 'z']) { const t = P.pos.clone(); t[ax] += P.vel[ax] * raw; if (phase > 0 || warpMul > 4 || (city.solidAt(t.x, t.y + 2, t.z) === null && city.solidAt(t.x, t.y + 6, t.z) === null)) np[ax] = t[ax]; else P.vel[ax] = 0; }
    np.y = Math.max(0.96, Math.min(600, np.y)); np.x = Math.max(-WORLD_HALF, Math.min(WORLD_HALF, np.x)); np.z = Math.max(-WORLD_HALF, Math.min(WORLD_HALF, np.z)); P.pos.copy(np);
  }
  far.update(P.pos, raw);
  if (started) { const ce = $('coord'); if (ce) { const dk = Math.hypot(P.pos.x, P.pos.z) / 1000; ce.textContent = `X ${(P.pos.x / 1000).toFixed(2)} km · Z ${(P.pos.z / 1000).toFixed(2)} km · ห่างศูนย์ ${dk.toFixed(1)} km` + (warpMul > 1.5 ? ` · WARP ${Math.round(120 * warpMul)} ม./วิ` : '') + (Math.abs(P.pos.x) > WORLD_HALF - 50 || Math.abs(P.pos.z) > WORLD_HALF - 50 ? ' · ขอบโลก' : ''); } }
  // camera
  const cp = Math.cos(P.pitch);
  look.set(-Math.sin(P.yaw) * cp, Math.sin(P.pitch), -Math.cos(P.yaw) * cp);
  const rightV = new THREE.Vector3(Math.cos(P.yaw), 0, -Math.sin(P.yaw));
  camTarget.copy(P.pos).add(new THREE.Vector3(0, 1.25, 0)).addScaledVector(rightV, 0.35);
  const dist = started ? P.dist : 60;
  const cl = window.__camOff ? look.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), window.__camOff) : look; const desired = camTarget.clone().addScaledVector(cl, -dist);
  if (!started) { const t = performance.now() * 0.00006; desired.set(Math.sin(t) * 130, 70, 120 + Math.cos(t) * 40); camera.position.copy(desired); camera.lookAt(0, 30, -20); }
  else {
    // keep camera out of buildings
    const dirBack = look.clone().multiplyScalar(-1); const rc = city.raycast(camTarget, dirBack, dist, 1.5);
    if (rc && !rc.ground) desired.copy(camTarget).addScaledVector(dirBack, Math.max(3, rc.dist - 1.5));
    desired.y = Math.max(1.5, desired.y);
    camera.position.copy(desired);
    const s = fx.shake; camera.position.x += (Math.random() - .5) * s; camera.position.y += (Math.random() - .5) * s; camera.position.z += (Math.random() - .5) * s;
    camera.lookAt(camTarget.x * (window.__camOff ? 1 : 0) + camera.position.x * (window.__camOff ? 0 : 1) + (window.__camOff ? 0 : look.x), (window.__camOff ? camTarget.y : camera.position.y + look.y), (window.__camOff ? camTarget.z : camera.position.z + look.z));
  }
  // aim
  aimT -= raw;
  if (started && aimT <= 0) {
    aimT = 0;
    const r = city.raycast(camera.position.clone().addScaledVector(look, dist * 0.8), look, 1800, 3);
    const o0 = camera.position.clone().addScaledVector(look, dist * 0.8), tb = boss && boss.alive ? boss.rayHit(o0, look) : null;
    aimBoss = false;
    if (tb !== null && (!r || tb < r.dist)) { aim = o0.clone().addScaledVector(look, tb); aimHit = true; aimBoss = true; }
    else { aimHit = !!r; aim = r ? r.point : camera.position.clone().addScaledVector(look, 500); }
    if (!isFinite(aim.x + aim.y + aim.z)) { aim = P.pos.clone().add(new THREE.Vector3(0, -20, -200)); aimHit = false; window.__nan = [camera.position.toArray(), look.toArray(), r ? r.point.toArray() : null]; }
  }
  // casting
  if (echoT > 0) echoT -= raw;
  if (started) {
    cdT.forEach((v, i) => { if (v > 0) cdT[i] = Math.max(0, v - dt); });
    if (mouseDown) holdT = (performance.now() - holdT0) / 1000;
    const held = mouseDown && POWERS[sel].hold && locked !== false; beam.on = held && heroIdx === 0; sparksOn = held && heroIdx === 1; voltOn = held && heroIdx === 2; hexOn = held && heroIdx === 3; gemOn = held && heroIdx === 4; gatOn = held && heroIdx === 5; tendOn = held && heroIdx === 6;
    if (window.__demo && window.__demo.beam) beam.on = true;
    if (held && HOLDFN[heroIdx]) HOLDFN[heroIdx](dt);
    if (castHold > 0) castHold -= raw; hero.castTarget = (castHold > 0 || held) ? 1 : 0;
    if (!held && castHold <= 0) hero.setCasting(false);
    if (held) hero.setCasting(true, POWERS[sel].col);
  }
  hero.root.scale.setScalar(1); hero.root.position.copy(P.pos).add(new THREE.Vector3(0, -0.95, 0));
  if (((frameN = (typeof frameN === 'number' ? frameN : 0) + 1) % 3) === 0 || hero.air === undefined) { const gy = groundPoint(P.pos.x, P.pos.z).y; hero.air = P.pos.y - gy - 0.95; } hero.update(dt || 0.0001, P.yaw + Math.PI, P.vel, aim);
  hero.root.updateMatrixWorld(true);
  if (started || window.__demo) {
    updateBeam(dt); updateSparks(dt); updateVolley(dt); updateHammers(dt); updateTempests(dt); updateClaps(dt); updateDash(dt); updateWraths(dt); updateHex(dt); updateSpheres(dt); updateOrbs(dt); updateBreaks(dt); updateGems(dt); updateMoons(dt); updateQuakes(dt); updateGat(dt); updateShots(dt); updateMissiles(dt); updateLances(dt); updateDrones(dt); updateProtons(dt); updateTend(dt); updateEntropy(dt); updatePhase(dt); updateSuns(dt); updateOblivion(dt); updateDummies(dt); updateGates(dt); updateFolds(dt); updateRewinds(dt); updateAegis(dt); updateEclipses(dt); updateMeteors(dt); updateNovas(dt); updateHoles(dt); updateRunes(dt);
    for (let i = extraUps.length - 1; i >= 0; i--) { if (extraUps[i](dt)) extraUps.splice(i, 1); }
    for (let i = timers.length - 1; i >= 0; i--) { timers[i].t -= dt; if (timers[i].t <= 0) { const f = timers.splice(i, 1)[0].fn; f(); } }
  }
  for (const f of city.fountains) if (Math.hypot(f.x - camera.position.x, f.z - camera.position.z) < 350) for (let q = 0; q < 5; q++) fx.add.emit(f.x + (Math.random() - .5) * 2, 5.5, f.z + (Math.random() - .5) * 2, (Math.random() - .5) * 5, 10 + Math.random() * 6, (Math.random() - .5) * 5, 1.1, 0.9, 0.3, [0.7, 1.2, 1.6], [0.3, 0.6, 1], 0.7, 0.3, 14);
  if (started) { for (let i = bosses.length - 1; i >= 0; i--) { const b = bosses[i]; if (b.alive) b.update(dt); else { b.dispose(); bosses.splice(i, 1); } } pickBoss(); if (!boss) $('bossbar').style.display = 'none'; }
  if (started && !dead && hp < maxHp) hp = Math.min(maxHp, hp + 6 * raw);
  city.update(dt); fx.update(dt);
  // hud
  POWERS.forEach((p, i) => { const e = $('slot' + i).firstChild; e.style.height = (p.cd ? cdT[i] / p.cd * 100 : 0) + '%'; });
  fpsA += (1 / Math.max(full, 0.0001) - fpsA) * 0.05;
  const st = city.stats(); $('pct').textContent = (st.pct * 100).toFixed(1) + '%'; $('bar').style.width = Math.min(100, st.pct * 100 * 2.2) + '%';
  $('dest').textContent = st.destroyed.toLocaleString(); $('fps').textContent = fpsA.toFixed(0);
  $('hpbar').style.width = (hp / maxHp * 100) + '%'; { const vg = $('vign'); vg.style.opacity = Math.max(0, parseFloat(vg.style.opacity || '0') - raw * 1.2); }
  if (boss && boss.alive) { $('bhp').style.width = (boss.hp / boss.maxHp * 100) + '%'; $('bwarn').textContent = boss.warn; }
  miniT -= raw; if (miniT <= 0) { miniT = 0.4; drawMini(); }
  sky.position.copy(camera.position); sky.frustumCulled = false; composer.render();
}
frame();

window.__g = { get gk() { return GK(); }, far, hold(v) { mouseDown = v; }, bosses, spawnDummies, dummies, setHero, get hero() { return hero; }, get shield() { return shield; }, summonBoss, get boss() { return boss; }, hurtPlayer, applyTime, P, city, fx, cast, select, explode, setView(y, p, d) { P.yaw = y; P.pitch = p; if (d) P.dist = d; }, start, get aim() { return aim; }, demo(v) { window.__demo = v || {}; started = true; $('intro').style.display = 'none'; $('hud').style.display = 'block'; locked = true; } };

/* ================= graphics quality ================= */
function applyQuality(l, live) {
  QL = l; const q = QP[l]; localStorage.setItem('hk_q', l);
  renderer.setPixelRatio(q.pr); renderer.setSize(innerWidth, innerHeight); composer.setPixelRatio?.(q.pr); composer.setSize(innerWidth, innerHeight); fx.resize(renderer);
  QF.keep = q.keep; QF.glow = 0.8; bloom.enabled = q.bloom > 0; scene.fog.far = q.fog;
  document.querySelectorAll('.qb').forEach(b => b.classList.toggle('on', +b.dataset.q === l));
  if (live && (q.F !== city.F0)) { document.querySelectorAll('.qnote').forEach(n => n.textContent = 'กำลังรีโหลดเพื่อเปลี่ยนความละเอียดบล็อก…'); setTimeout(() => location.reload(), 350); }
}
city.F0 = Q0.F;
document.querySelectorAll('.qb').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); applyQuality(+b.dataset.q, true); }));
applyQuality(QL, false);

/* ================= boss picker (B) ================= */
function toggleBossMenu(force) {
  const m = $('bossMenu'), on = force === undefined ? m.style.display !== 'flex' : force;
  m.style.display = on ? 'flex' : 'none';
  if (on) { document.exitPointerLock?.(); } else if (!IS_TOUCH && started) renderer.domElement.requestPointerLock?.();
}
{
  const list = $('bossList'); BOSS_LIST.forEach((b, i) => { const d = document.createElement('div'); d.className = 'bc'; d.style.borderColor = b.col; d.innerHTML = `<span class="bi">${b.ic}</span><b>${b.name}</b><small>${b.th}</small>`; d.addEventListener('click', e => { e.stopPropagation(); summonBoss(i); }); list.appendChild(d); });
  $('bossClose').onclick = e => { e.stopPropagation(); toggleBossMenu(false); };
}

/* ================= mobile / Android shell hooks ================= */
window.__back = () => {
  if ($('bossMenu').style.display === 'flex') { toggleBossMenu(false); return; }
  if (!started) return;
  const p = $('pause'); p.style.display = p.style.display === 'flex' ? 'none' : 'flex';
};
$('pause').addEventListener('click', e => { if (IS_TOUCH && !e.target.closest('.qb,.qs,.qnote')) $('pause').style.display = 'none'; });
