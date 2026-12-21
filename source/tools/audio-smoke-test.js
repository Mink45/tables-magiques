// Smoke test for src/js/audio.js with a fake AudioContext (node tools/audio-smoke-test.js)
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
const SRC = fs.readFileSync(path.join(__dirname, '../src/js/audio.js'), 'utf8');

function makeEnv(opts) {
  opts = opts || {};
  const errors = [], stats = { sources: 0, live: 0, maxLive: 0, ended: 0, byType: {} };
  let now = 0; // fake ms clock for timers
  const timers = []; let tid = 0;
  const ctxRef = { ctx: null };
  function check(cond, msg) { if (!cond) { errors.push(msg); throw new TypeError(msg); } }
  function fin(v) { return typeof v === 'number' && isFinite(v); }
  class Param {
    constructor(v) { this._v = v; }
    get value() { return this._v; } set value(v) { check(fin(v), 'value not finite ' + v); this._v = v; }
    setValueAtTime(v, t) { check(fin(v) && fin(t) && t >= 0, `setValueAtTime(${v},${t})`); return this; }
    linearRampToValueAtTime(v, t) { check(fin(v) && fin(t) && t >= 0, `linearRamp(${v},${t})`); return this; }
    exponentialRampToValueAtTime(v, t) { check(fin(v) && v > 0 && fin(t), `expRamp(${v},${t})`); return this; }
    setTargetAtTime(v, t, c) { check(fin(v) && fin(t) && fin(c), 'setTarget'); return this; }
    cancelScheduledValues(t) { check(fin(t), 'cancel'); return this; }
  }
  class Node {
    constructor(ctx) { this.context = ctx; this.outs = new Set(); }
    connect(d) { check(d && (d instanceof Node || d instanceof Param), 'connect to non-node'); this.outs.add(d); return d; }
    disconnect(d) { if (d === undefined) this.outs.clear(); else { check(this.outs.has(d), 'disconnect non-connected'); this.outs.delete(d); } }
  }
  class Source extends Node {
    constructor(ctx, kind) { super(ctx); this.kind = kind; this.started = null; this.stopT = Infinity; this.onended = null; }
    start(t) { check(this.started === null, 'start twice'); t = t || 0; check(fin(t) && t >= 0, 'start(' + t + ')');
      this.started = t; stats.sources++; stats.live++; stats.maxLive = Math.max(stats.maxLive, stats.live);
      stats.byType[this.kind] = (stats.byType[this.kind] || 0) + 1; this.context._srcs.add(this); }
    stop(t) { check(this.started !== null, 'stop before start'); t = t || 0; check(fin(t) && t >= 0, 'stop(' + t + ')'); this.stopT = t; }
  }
  class Osc extends Source { constructor(c) { super(c, 'osc'); this.frequency = new Param(440); this.detune = new Param(0); this.type = 'sine'; } }
  class Buf extends Source { constructor(c) { super(c, 'buf'); this.buffer = null; this.playbackRate = new Param(1); }
    start(t, off, dur) { super.start(t); if (this.buffer) this.stopT = (t || 0) + this.buffer.length / this.buffer.sampleRate; if (dur !== undefined) { this.stopT = Math.min(this.stopT, (t || 0) + dur); check(fin(off) && off >= 0, 'offset'); } } }
  class Gain extends Node { constructor(c) { super(c); this.gain = new Param(1); } }
  class Biquad extends Node { constructor(c) { super(c); this.frequency = new Param(350); this.Q = new Param(1); this.gain = new Param(0); this.type = 'lowpass'; } }
  class Delay extends Node { constructor(c, m) { super(c); check(m === undefined || m > 0, 'delay max'); this.delayTime = new Param(0); } }
  class Comp extends Node { constructor(c) { super(c); for (const k of ['threshold', 'knee', 'ratio', 'attack', 'release']) this[k] = new Param(0); } }
  class FakeAC {
    constructor() { if (opts.throwCtor) throw new Error('nope'); this.currentTime = 0; this.sampleRate = 44100; this.state = opts.startSuspended ? 'suspended' : 'running';
      this.destination = new Node(this); this._srcs = new Set(); ctxRef.ctx = this; }
    createGain() { return new Gain(this); } createOscillator() { return new Osc(this); }
    createBufferSource() { return new Buf(this); } createBiquadFilter() { return new Biquad(this); }
    createDelay(m) { return new Delay(this, m); } createDynamicsCompressor() { return new Comp(this); }
    createBuffer(ch, len, sr) { check(len > 0 && sr >= 3000, 'createBuffer'); const d = new Float32Array(len); return { length: len, sampleRate: sr, getChannelData: () => d }; }
    resume() { this.state = 'running'; return Promise.resolve(); }
    suspend() { this.state = 'suspended'; return Promise.resolve(); }
    _advance(dt) { if (this.state !== 'running') return; this.currentTime += dt;
      for (const s of [...this._srcs]) if (s.stopT <= this.currentTime) { this._srcs.delete(s); stats.live--; stats.ended++; if (s.onended) s.onended(); } }
  }
  const listeners = {};
  const document = { hidden: false, addEventListener(e, f) { (listeners[e] = listeners[e] || []).push(f); } };
  const window = { document, addEventListener(e, f) { (listeners[e] = listeners[e] || []).push(f); } };
  if (!opts.noAC) window.AudioContext = FakeAC;
  const sandbox = {
    window, document, Math, Object, Promise, Float32Array, console,
    setInterval: (f, ms) => { timers.push({ id: ++tid, f, ms, at: now + ms, rep: true }); return tid; },
    setTimeout: (f, ms) => { timers.push({ id: ++tid, f, ms, at: now + ms, rep: false }); return tid; },
    clearInterval: (id) => { const i = timers.findIndex(t => t.id === id); if (i >= 0) timers.splice(i, 1); },
  };
  sandbox.clearTimeout = sandbox.clearInterval;
  vm.createContext(sandbox);
  vm.runInContext(SRC, sandbox, { filename: 'audio.js' });
  async function run(sec) {
    const steps = Math.round(sec * 1000 / 5);
    for (let i = 0; i < steps; i++) {
      now += 5; if (ctxRef.ctx) ctxRef.ctx._advance(0.005);
      for (const t of timers.slice()) if (t.at <= now) { if (t.rep) t.at += t.ms; else timers.splice(timers.indexOf(t), 1); t.f(); }
      if (i % 50 === 0) await Promise.resolve();
    }
  }
  return { Sound: window.Sound, run, stats, errors, listeners, document, ctxRef, timers };
}

(async () => {
  const MOODS = ['menu', 'prairie', 'foret', 'lac', 'montagne', 'bonbons', 'jardins', 'chateau', 'finale', 'plage', 'nuages', 'village', 'cirque', 'recif', 'dragons', 'bibliotheque'];
  const SFX = ['tap', 'step', 'correct', 'wrong', 'sparkle', 'chest', 'coin', 'dialog', 'levelup', 'fanfare', 'tick', 'whoosh', 'bonus', 'magic', 'giggle', 'treasure', 'page'];

  // 1. no AudioContext at all / ctor throws
  for (const o of [{ noAC: true }, { throwCtor: true }]) {
    const e = makeEnv(o);
    e.Sound.unlock(); e.Sound.playMusic('menu'); SFX.forEach(n => e.Sound.sfx(n)); e.Sound.setMusic(false); e.Sound.setMusic(true); e.Sound.stopMusic();
    await e.run(1); assert.strictEqual(e.errors.length, 0);
  }
  console.log('ok: no AudioContext -> silent no-op');

  // 2. before unlock: nothing created, then unlock starts the pending mood
  const e = makeEnv({ startSuspended: true });
  e.Sound.playMusic('menu'); e.Sound.sfx('tap'); e.Sound.sfx('nope');
  await e.run(0.5); assert.strictEqual(e.stats.sources, 0);
  e.Sound.unlock(); e.Sound.unlock(); await e.run(3);
  assert(e.stats.sources > 0, 'music started after unlock');
  console.log('ok: unlock starts pending mood');

  // 3. every mood for 60 s each
  const perMood = {};
  for (const m of MOODS) {
    const before = e.stats.sources;
    e.Sound.playMusic(m); e.Sound.playMusic(m);
    await e.run(60);
    perMood[m] = e.stats.sources - before;
    assert(perMood[m] > 50, m + ' produced notes');
  }
  console.log('ok: moods, sources started per 60 s:', JSON.stringify(perMood), 'max live sources:', e.stats.maxLive);

  // 4. sfx
  for (const n of SFX) { const b = e.stats.sources; e.Sound.sfx(n); assert(e.stats.sources > b, 'sfx ' + n); await e.run(0.1); }
  for (let i = 0; i < 20; i++) e.Sound.sfx('step'); // throttled
  e.Sound.sfx('unknown'); e.Sound.sfx(undefined); e.Sound.playMusic('nowhere');
  console.log('ok: all sfx produce sound');

  // 5. toggles
  e.Sound.setSfx(false); { const b = e.stats.sources; e.Sound.sfx('correct'); assert.strictEqual(e.stats.sources, b); } e.Sound.setSfx(true);
  assert.strictEqual(e.Sound.sfxOn, true);
  e.Sound.setMusic(false); assert.strictEqual(e.Sound.musicOn, false); await e.run(8);
  { const b = e.stats.sources; await e.run(5); assert.strictEqual(e.stats.sources, b, 'silent when music off'); }
  e.Sound.playMusic('lac'); await e.run(2); // remembered but silent
  e.Sound.setMusic(true); await e.run(5); assert(e.stats.sources > 0);
  // visibility: hide -> suspended, show -> resumed
  e.document.hidden = true; e.listeners.visibilitychange.forEach(f => f()); assert.strictEqual(e.ctxRef.ctx.state, 'suspended');
  e.Sound.sfx('tap');
  e.document.hidden = false; e.listeners.visibilitychange.forEach(f => f()); await e.run(1); assert.strictEqual(e.ctxRef.ctx.state, 'running');
  // rapid mood switching
  for (let i = 0; i < 30; i++) { e.Sound.playMusic(MOODS[i % MOODS.length]); await e.run(0.2); }
  e.Sound.stopMusic(); await e.run(12);
  console.log('ok: toggles/visibility/rapid switching; live sources after stop:', e.stats.live, 'pending timers:', e.timers.length);
  assert(e.stats.live <= 1, 'sources leak'); // only the persistent LFO
  assert.strictEqual(e.timers.length, 0, 'scheduler stopped');
  assert.strictEqual(e.errors.length, 0, e.errors.join('\n'));
  console.log('ALL OK');
})().catch(err => { console.error('FAIL', err); process.exit(1); });
