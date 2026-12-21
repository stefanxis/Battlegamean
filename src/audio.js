/* tiny procedural WebAudio sfx — no asset files */
let ctx = null, master = null, noiseBuf = null;
export function initAudio() {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  ctx = new AC(); master = ctx.createGain(); master.gain.value = 0.55;
  const comp = ctx.createDynamicsCompressor(); master.connect(comp); comp.connect(ctx.destination);
  noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
}
function noise(dur, f0, f1, vol0, type = 'lowpass', q = 1) {
  if (!ctx) return; const vol = Math.max(0.0002, vol0 || 0);
  const s = ctx.createBufferSource(); s.buffer = noiseBuf; s.loop = true;
  const f = ctx.createBiquadFilter(); f.type = type; f.Q.value = q;
  const g = ctx.createGain(); const t = ctx.currentTime;
  f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(f); f.connect(g); g.connect(master); s.start(t, Math.random()); s.stop(t + dur + 0.05);
}
function tone(type, f0, f1, dur, vol0) {
  if (!ctx) return; const vol = Math.max(0.0002, vol0 || 0);
  const o = ctx.createOscillator(); o.type = type; const g = ctx.createGain(); const t = ctx.currentTime;
  o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.05);
}
export const sfx = {
  boom(size = 1, vol = 1) { noise(0.5 + size * 0.5, 700 + size * 200, 40, 0.9 * vol); tone('sine', 90, 25, 0.5 + size * 0.4, 0.9 * vol); },
  small(vol = 0.5) { noise(0.25, 1500, 200, 0.5 * vol); },
  crash(vol = 0.5) { noise(0.5, 2500, 300, 0.3 * vol, 'bandpass', 0.7); },
  zap(vol = 0.6) { noise(0.35, 6000, 800, 0.6 * vol, 'highpass', 2); tone('sawtooth', 1800, 200, 0.25, 0.15 * vol); },
  whoosh(vol = 0.5) { noise(0.9, 300, 3000, 0.5 * vol, 'bandpass', 1.5); },
  charge(dur = 2, vol = 0.7) { tone('sawtooth', 50, 400, dur, 0.25 * vol); noise(dur, 200, 4000, 0.4 * vol, 'bandpass', 2); },
  rumble(dur = 2, vol = 0.8) { noise(dur, 200, 30, vol, 'lowpass'); },
  select() { tone('triangle', 500, 900, 0.12, 0.25); },
};
let beam = null;
export function beamHum(on) {
  if (!ctx) return;
  if (on && !beam) {
    const o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'sawtooth'; o.frequency.value = 70; o2.type = 'square'; o2.frequency.value = 142;
    g.gain.value = 0.0001; g.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + 0.1);
    o.connect(g); o2.connect(g); g.connect(master); o.start(); o2.start(); beam = { o, o2, g };
  } else if (!on && beam) {
    const b = beam; beam = null; const t = ctx.currentTime;
    b.g.gain.exponentialRampToValueAtTime(0.0001, t + 0.15); b.o.stop(t + 0.2); b.o2.stop(t + 0.2);
  }
}
