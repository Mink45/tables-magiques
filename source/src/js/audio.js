// Musique et bruitages 100 % synthétisés (WebAudio), hors-ligne, sans fichier.
// Définit window.Sound :
//   Sound.unlock()            — à appeler depuis un geste utilisateur (iOS)
//   Sound.setMusic(bool) / Sound.setSfx(bool) / Sound.musicOn / Sound.sfxOn
//   Sound.playMusic(mood) / Sound.stopMusic()
//   Sound.sfx(name)
// Ne lève jamais d'exception : sans AudioContext (ou avant unlock) tout est muet.
(function (global) {
  'use strict';

  var AC = global.AudioContext || global.webkitAudioContext || null;

  // ---------------------------------------------------------------- réglages
  var MUSIC_LEVEL = 0.15;   // volume général de la musique (crête douce)
  var SFX_LEVEL = 0.5;      // volume général des bruitages
  var LOOKAHEAD = 0.18;     // s planifiées à l'avance
  var TICK_MS = 25;         // période de l'ordonnanceur
  var XFADE = 1.5;          // fondu enchaîné entre ambiances (s)
  var MAX_VOICES = 26;      // voix musicales simultanées max (CPU iPhone)
  var MAX_SFX_VOICES = 28;

  // ---------------------------------------------------------------- état
  var ctx = null;
  var G = {};               // nœuds globaux
  var noiseBuf = null;
  var musicOn = true, sfxOn = true;
  var currentMood = null;
  var players = [];
  var timerId = null;
  var voices = 0, sfxVoices = 0;
  var lastSfx = {};

  // ---------------------------------------------------------------- outils
  function mtof(m) { return 440 * Math.pow(2, (m - 69) / 12); }
  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function pick(rng, arr) { return arr[Math.floor(rng() * arr.length) % arr.length]; }
  function safe(fn) {
    return function () {
      try { return fn.apply(null, arguments); } catch (e) { /* jamais d'erreur côté jeu */ }
    };
  }
  function disc(n) { try { n.disconnect(); } catch (e) { /* ignore */ } }
  function running() { return !!ctx && ctx.state === 'running'; }

  // ---------------------------------------------------------------- contexte
  function createContext() {
    if (ctx || !AC) return;
    try { ctx = new AC({ latencyHint: 'playback' }); } catch (e) {
      try { ctx = new AC(); } catch (e2) { ctx = null; return; }
    }
    buildGraph();
  }

  function buildGraph() {
    var comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -12; comp.knee.value = 12; comp.ratio.value = 3;
    comp.attack.value = 0.005; comp.release.value = 0.25;
    comp.connect(ctx.destination);

    G.master = ctx.createGain(); G.master.gain.value = MUSIC_LEVEL;
    G.master.connect(comp);

    G.musicIn = ctx.createBiquadFilter(); G.musicIn.type = 'lowpass';
    G.musicIn.frequency.value = 5500; G.musicIn.Q.value = 0.3;
    G.musicIn.connect(G.master);

    // écho doux en boucle (espace "réverbérant" sans convolution)
    G.echo = ctx.createDelay(1.0); G.echo.delayTime.value = 0.42;
    G.fbLP = ctx.createBiquadFilter(); G.fbLP.type = 'lowpass'; G.fbLP.frequency.value = 2300;
    G.fb = ctx.createGain(); G.fb.gain.value = 0.32;
    G.wet = ctx.createGain(); G.wet.gain.value = 0.26;
    G.musicIn.connect(G.echo);
    G.echo.connect(G.fbLP); G.fbLP.connect(G.fb); G.fb.connect(G.echo);
    G.fbLP.connect(G.wet); G.wet.connect(G.master);

    G.sfx = ctx.createGain(); G.sfx.gain.value = SFX_LEVEL;
    G.sfx.connect(comp);

    // LFO partagé : léger vibrato (modulation d'un petit délai)
    G.lfo = ctx.createOscillator(); G.lfo.type = 'sine'; G.lfo.frequency.value = 4.6;
    G.lfoAmt = ctx.createGain(); G.lfoAmt.gain.value = 0.00012;
    G.lfo.connect(G.lfoAmt); G.lfo.start(0);

    var sr = ctx.sampleRate || 44100;
    noiseBuf = ctx.createBuffer(1, Math.floor(sr * 1.0), sr);
    var d = noiseBuf.getChannelData(0);
    for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }

  function resume() {
    if (!ctx) return;
    try {
      if (ctx.state !== 'running' && ctx.resume) {
        var p = ctx.resume();
        if (p && p.then) p.then(afterResume, function () {});
        else afterResume();
      } else afterResume();
    } catch (e) { /* ignore */ }
  }

  function afterResume() {
    if (musicOn && currentMood && !activePlayer()) startPlayer(currentMood);
    ensureTimer();
  }

  function unlock() {
    if (!AC) return;
    var fresh = !ctx;
    createContext();
    if (!ctx) return;
    if (fresh || ctx.state !== 'running') {
      // iOS : jouer un buffer silencieux dans le geste
      try {
        var b = ctx.createBuffer(1, 1, 22050);
        var s = ctx.createBufferSource();
        s.buffer = b; s.connect(ctx.destination);
        s.onended = function () { disc(s); };
        s.start(0);
      } catch (e) { /* ignore */ }
    }
    resume();
  }

  // ---------------------------------------------------------------- ambiances
  var MAJOR = [0, 2, 4, 5, 7, 9, 11];
  var DORIAN = [0, 2, 3, 5, 7, 9, 10];
  var AEOLIAN = [0, 2, 3, 5, 7, 8, 10];
  var LYDIAN = [0, 2, 4, 6, 7, 9, 11];
  var PENTA_MAJ = [0, 1, 2, 4, 5];  // degrés de la gamme formant la pentatonique
  var PENTA_MIN = [0, 2, 3, 4, 6];

  // root : tonique (MIDI) de l'accompagnement ; mel : tonique de la mélodie
  // prog : degrés (0 = I) ; beats : temps par mesure ; swing : 0.5 = droit
  var MOODS = {
    menu: { root: 60, mel: 72, scale: MAJOR, penta: PENTA_MAJ, bpm: 72, beats: 4,
      prog: [0, 5, 3, 4, 0, 5, 1, 4], style: 'lullaby', cutoff: 3200, wave: 'sine', bell: 0.22,
      pad: 0.045, bass: 0.16, restProb: 0.08, restBar: 0.08, range: 10, ring: 1.0, seed: 11 },
    prairie: { root: 65, mel: 77, scale: MAJOR, penta: PENTA_MAJ, bpm: 84, beats: 4, swing: 0.56,
      prog: [0, 3, 0, 4, 5, 3, 1, 4], style: 'pastoral', cutoff: 3400, wave: 'sine', bell: 0.18,
      pad: 0.045, bass: 0.15, bass2: true, restProb: 0.08, restBar: 0.08, range: 9, ring: 0.9, seed: 23 },
    foret: { root: 62, mel: 74, scale: DORIAN, penta: PENTA_MIN, bpm: 66, beats: 4,
      prog: [0, 3, 0, 6, 2, 6, 3, 0], style: 'sparse', cutoff: 2300, wave: 'triangle', bell: 0.12,
      pad: 0.055, bass: 0.16, restProb: 0.15, restBar: 0.2, range: 9, ring: 1.3, seed: 37 },
    lac: { root: 63, mel: 75, scale: MAJOR, penta: PENTA_MAJ, bpm: 76, beats: 4,
      prog: [0, 2, 3, 0, 5, 3, 1, 4], style: 'arp', cutoff: 3000, wave: 'sine', bell: 0.15,
      pad: 0.035, bass: 0.15, restProb: 0.1, restBar: 0.25, range: 9, ring: 1.2, seed: 41 },
    montagne: { root: 57, mel: 81, scale: AEOLIAN, penta: PENTA_MIN, bpm: 70, beats: 4,
      prog: [0, 5, 2, 6, 0, 3, 5, 6], style: 'sparkle', cutoff: 5200, wave: 'sine', bell: 0.35,
      pad: 0.045, bass: 0.15, restProb: 0.12, restBar: 0.12, range: 9, ring: 1.3, seed: 53 },
    bonbons: { root: 55, mel: 79, scale: MAJOR, penta: PENTA_MAJ, bpm: 100, beats: 4, swing: 0.6,
      prog: [0, 3, 4, 0, 5, 1, 4, 0], style: 'bouncy', cutoff: 4200, wave: 'triangle', bell: 0.2,
      pad: 0.03, bass: 0.15, bass2: true, shaker: 1, restProb: 0.06, restBar: 0.06, range: 9, ring: 0.55, seed: 67 },
    jardins: { root: 58, mel: 70, scale: MAJOR, penta: PENTA_MAJ, bpm: 120, beats: 3,
      prog: [0, 5, 1, 4, 0, 3, 4, 0], style: 'waltz', cutoff: 3600, wave: 'sine', bell: 0.2,
      pad: 0.025, bass: 0.16, comp: 0.07, restProb: 0.06, restBar: 0.08, range: 10, ring: 0.9, seed: 79 },
    chateau: { root: 62, mel: 74, scale: MAJOR, penta: PENTA_MAJ, bpm: 96, beats: 3,
      prog: [0, 4, 5, 2, 3, 0, 3, 4], style: 'stately', cutoff: 3000, wave: 'triangle', bell: 0.15,
      pad: 0.045, bass: 0.17, comp: 0.05, restProb: 0.06, restBar: 0.08, range: 9, ring: 1.1, seed: 97 },
    // plage des sirènes : 6/8 chaloupé (2 groupes de 3 croches), la majeur, arpèges-vagues + ukulélé
    plage: { root: 57, mel: 69, scale: MAJOR, penta: PENTA_MAJ, bpm: 112, beats: 3, strongSlots: [0, 3],
      prog: [0, 4, 5, 3, 0, 3, 4, 0], style: 'sway', cutoff: 3600, wave: 'sine', bell: 0.06,
      pad: 0.035, bass: 0.14, bass2: true, bass2Slot: 3, uke: 0.06, restProb: 0.1, restBar: 0.12,
      range: 9, ring: 0.9, seed: 113 },
    // royaume des nuages : lent, célesta aigu + nappe, mode lydien (fa lydien)
    nuages: { root: 65, mel: 77, scale: LYDIAN, penta: PENTA_MAJ, bpm: 54, beats: 4,
      prog: [0, 1, 0, 4, 5, 1, 0, 4], style: 'dream', cutoff: 4800, wave: 'sine', bell: 0.3,
      pad: 0.06, bass: 0.12, sparkle: 0.2, restProb: 0.2, restBar: 0.25, range: 9, ring: 1.4, seed: 127 },
    // village des musiciens : danse folk, sol majeur, timbre d'accordéon doux, basse sautillante
    village: { root: 55, mel: 67, scale: MAJOR, penta: PENTA_MAJ, bpm: 112, beats: 4, swing: 0.54,
      prog: [0, 3, 0, 4, 0, 5, 3, 4], style: 'folk', cutoff: 2300, wave: 'sawtooth', bell: 0.04, melGain: 0.5,
      pad: 0.03, bass: 0.14, bass2: true, shaker: 0.5, restProb: 0.06, restBar: 0.06, range: 9, ring: 0.6, seed: 139 },
    // cirque des étoiles : valse légère, do majeur, boîte à musique + petit orgue de barbarie doux
    cirque: { root: 60, mel: 72, scale: MAJOR, penta: PENTA_MAJ, bpm: 132, beats: 3, swing: 0.52,
      prog: [0, 3, 0, 4, 0, 5, 3, 4], style: 'carousel', cutoff: 3400, wave: 'triangle', bell: 0.2, organ: 0.16,
      pad: 0.025, bass: 0.15, comp: 0.065, restProb: 0.06, restBar: 0.07, range: 10, ring: 0.7, seed: 149 },
    // récif de corail : lent, liquide, ré majeur / si mineur, vibrato ondulant, bulles aiguës
    recif: { root: 62, mel: 74, scale: MAJOR, penta: PENTA_MAJ, bpm: 58, beats: 4,
      prog: [0, 5, 3, 4, 0, 5, 1, 4], style: 'reef', cutoff: 3600, wave: 'sine', bell: 0.1, wobble: 22,
      pad: 0.07, bass: 0.13, bubbles: 0.2, restProb: 0.18, restBar: 0.22, range: 9, ring: 1.4, seed: 163 },
    // vallée des dragons : chaud, majestueux mais doux, ré dorien, bourdons graves
    dragons: { root: 62, mel: 62, scale: DORIAN, penta: PENTA_MIN, bpm: 70, beats: 4,
      prog: [0, 0, 3, 0, 6, 3, 4, 0], style: 'majestic', cutoff: 2400, wave: 'triangle', bell: 0.1,
      pad: 0.05, bass: 0.17, drone: 0.05, restProb: 0.12, restBar: 0.15, range: 9, ring: 1.3, seed: 173 },
    // bibliothèque enchantée : la mineur / do majeur, pizzicati et célesta, "détective" calme
    bibliotheque: { root: 57, mel: 69, scale: AEOLIAN, penta: PENTA_MIN, bpm: 84, beats: 4,
      prog: [0, 2, 0, 2, 5, 2, 3, 2], style: 'detective', cutoff: 3600, wave: 'triangle', bell: 0.12,
      pad: 0.03, bass: 0.1, pizz: 0.14, sparkle: 0.14, restProb: 0.12, restBar: 0.14, range: 9, ring: 0.45, seed: 181 },
    finale: { root: 60, mel: 72, scale: MAJOR, penta: PENTA_MAJ, bpm: 92, beats: 4,
      prog: [0, 4, 5, 3, 0, 3, 4, 0], style: 'joyful', cutoff: 5000, wave: 'triangle', bell: 0.25,
      pad: 0.04, bass: 0.15, bass2: true, shaker: 0.7, restProb: 0.05, restBar: 0.04, range: 10, ring: 0.8, seed: 101 }
  };

  // Motifs rythmiques : 'x' = attaque, '.' = tenue / silence ; une case = une croche.
  var PATTERNS = {
    lullaby: ['x.x.x...', 'x...x.x.', 'x.xxx...', 'x.x.x.x.', 'x.....x.', 'x...x...'],
    pastoral: ['x.xxx.x.', 'x..xx.x.', 'x.x.x.xx', 'x...x.x.', 'x.xx....', 'x.x.x.x.'],
    sparse: ['x.......', 'x...x...', '..x.x...', 'x.....x.', '....x...', 'x..x....'],
    arp: ['x.......', 'x...x...', '....x...', 'x.....x.', '........'],
    sparkle: ['x..x..x.', 'x.x...x.', '..x..x.x', 'x...x..x', 'x.......', 'x.x.x...'],
    bouncy: ['x.xx.x.x', 'xx.x.xx.', 'x.x.xxx.', 'x.xx.x..', 'x.x.x.x.'],
    joyful: ['x.xxx.x.', 'xxx.x.x.', 'x.x.xxx.', 'x..xx.x.', 'x.x.x.x.'],
    waltz: ['x...x.', 'x.x.x.', 'x.....', 'x.xxx.', '..x.x.', 'x..xx.'],
    stately: ['x...x.', 'x.x.x.', 'x.....', 'x..xx.', 'x...xx'],
    sway: ['x..x..', 'x.xx..', 'x..xx.', 'x.xx.x', 'x....x', 'x..x.x'],
    dream: ['x.......', 'x...x...', '..x.....', 'x.....x.', '....x...', 'x..x....'],
    folk: ['x.xxx.x.', 'xx.x.x.x', 'x.xx.x.x', 'x.x.xxx.', 'x..xx.x.'],
    carousel: ['x.x.xx', 'x...x.', 'xx.x.x', 'x.x...', 'x.xxx.', 'x...xx'],
    reef: ['x.......', 'x...x...', '..x...x.', 'x.....x.', '....x...', 'x..x....'],
    majestic: ['x...x...', 'x.....x.', 'x.x.x...', 'x...x.x.', 'x.......', '..x.x...'],
    detective: ['x.x...x.', 'x..x..x.', '..x.x.x.', 'x.x.xx..', 'x...x.x.', '.xx.x...']
  };
  var CADENCES = {
    lullaby: ['x...x...', 'x.......', 'x.x.x...'],
    pastoral: ['x.x.x...', 'x.......', 'x...x...'],
    sparse: ['x.......', '........'],
    arp: ['x.......', '........'],
    sparkle: ['x...x...', 'x.......'],
    bouncy: ['x.x.x...', 'x...x...'],
    joyful: ['x.x.x...', 'x.......'],
    waltz: ['x.....', 'x...x.'],
    stately: ['x.....', 'x...x.'],
    sway: ['x.....', 'x..x..'],
    dream: ['x.......', '........'],
    folk: ['x.x.x...', 'x.......', 'x...x...'],
    carousel: ['x.....', 'x...x.'],
    reef: ['x.......', '........'],
    majestic: ['x.......', 'x...x...'],
    detective: ['x.......', 'x...x...', 'x.x.....']
  };

  function degSemi(scale, i) {
    var o = Math.floor(i / 7), r = ((i % 7) + 7) % 7;
    return scale[r] + 12 * o;
  }

  // ---------------------------------------------------------------- instruments
  function track(src, list, isSfx) {
    if (isSfx) sfxVoices++; else voices++;
    src.onended = function () {
      if (isSfx) sfxVoices--; else voices--;
      for (var i = 0; i < list.length; i++) disc(list[i]);
    };
  }

  // boîte à musique / célesta : fondamentale + partiel aigu bref
  function pluck(p, t, midi, vel, decay) {
    if (voices >= MAX_VOICES) return;
    var m = p.m, f = mtof(midi);
    var o1 = ctx.createOscillator(), g1 = ctx.createGain();
    o1.type = m.wave || 'sine';
    o1.frequency.setValueAtTime(f, t);
    g1.gain.setValueAtTime(0, t);
    g1.gain.linearRampToValueAtTime(vel, t + 0.005);
    g1.gain.exponentialRampToValueAtTime(0.0001, t + decay);
    if (m.wobble && o1.detune) {
      // vibrato "liquide" : la hauteur ondule lentement
      var wb = m.wobble, wt = t, wn = 0;
      o1.detune.setValueAtTime(0, t);
      while (wt < t + decay && wn < 8) {
        wt += 0.22; wn++;
        o1.detune.linearRampToValueAtTime((wn % 2 ? 1 : -1) * wb, wt);
      }
    }
    o1.connect(g1); g1.connect(p.vib);
    var list = [o1, g1];
    if (m.organ > 0 && f < 1500) {
      // timbre "calliope" doux : octave carrée filtrée, attaque lente
      var o3 = ctx.createOscillator(), g3 = ctx.createGain(), lp3 = ctx.createBiquadFilter();
      o3.type = 'square'; o3.frequency.setValueAtTime(f * 2, t);
      lp3.type = 'lowpass'; lp3.frequency.value = 1500;
      var od = Math.min(decay, 0.9);
      g3.gain.setValueAtTime(0, t);
      g3.gain.linearRampToValueAtTime(vel * m.organ, t + 0.02);
      g3.gain.exponentialRampToValueAtTime(0.0001, t + od);
      o3.connect(g3); g3.connect(lp3); lp3.connect(p.vib);
      o3.start(t); o3.stop(t + od + 0.02);
      list.push(o3, g3, lp3);
    }
    if (m.bell > 0 && f < 3000) {
      var o2 = ctx.createOscillator(), g2 = ctx.createGain();
      o2.type = 'sine';
      o2.frequency.setValueAtTime(f * 4.01, t);
      var bd = Math.min(0.35, decay * 0.3);
      g2.gain.setValueAtTime(0, t);
      g2.gain.linearRampToValueAtTime(vel * m.bell, t + 0.003);
      g2.gain.exponentialRampToValueAtTime(0.0001, t + bd);
      o2.connect(g2); g2.connect(p.vib);
      o2.start(t); o2.stop(t + bd + 0.02);
      list.push(o2, g2);
    }
    o1.start(t); o1.stop(t + decay + 0.03);
    track(o1, list);
  }

  // nappe douce : un triangle filtré par note
  function pad(p, t, midis, dur, lvl) {
    if (lvl <= 0) return;
    var att = Math.min(0.9, dur * 0.4), rel = 0.7;
    for (var i = 0; i < midis.length; i++) {
      if (voices >= MAX_VOICES + 6) return;
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'triangle';
      o.frequency.setValueAtTime(mtof(midis[i]), t);
      if (o.detune) o.detune.setValueAtTime((Math.random() - 0.5) * 10, t);
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(lvl, t + att);
      g.gain.setValueAtTime(lvl, t + dur);
      g.gain.linearRampToValueAtTime(0, t + dur + rel);
      o.connect(g); g.connect(p.padLP);
      o.start(t); o.stop(t + dur + rel + 0.05);
      track(o, [o, g]);
    }
  }

  function bass(p, t, midi, dur, lvl) {
    if (voices >= MAX_VOICES + 6) return;
    var o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'triangle';
    o.frequency.setValueAtTime(mtof(midi), t);
    var d = Math.min(dur, 2.6);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(lvl, t + 0.04);
    g.gain.exponentialRampToValueAtTime(0.0008, t + d);
    o.connect(g); g.connect(p.padLP);
    o.start(t); o.stop(t + d + 0.05);
    track(o, [o, g]);
  }

  function shaker(p, t, vel) {
    if (voices >= MAX_VOICES || !noiseBuf) return;
    var s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = noiseBuf;
    f.type = 'highpass'; f.frequency.value = 6500;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vel, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0005, t + 0.06);
    s.connect(f); f.connect(g); g.connect(p.dry);
    s.start(t, Math.random() * 0.8, 0.08);
    s.stop(t + 0.08);
    track(s, [s, f, g]);
  }

  // ---------------------------------------------------------------- lecteur
  function Player(name) {
    var m = MOODS[name];
    this.name = name; this.m = m;
    this.rng = mulberry32(m.seed * 7919 + Math.floor(Math.random() * 100000));
    var now = ctx.currentTime;
    this.out = ctx.createGain();
    this.out.gain.setValueAtTime(0, now);
    this.out.gain.linearRampToValueAtTime(1, now + XFADE);
    this.fade = { from: 0, to: 1, t0: now, t1: now + XFADE };
    this.out.connect(G.musicIn);

    this.vib = ctx.createDelay(0.05); this.vib.delayTime.value = 0.006;
    try { G.lfoAmt.connect(this.vib.delayTime); } catch (e) { /* ignore */ }
    this.tone = ctx.createBiquadFilter(); this.tone.type = 'lowpass';
    this.tone.frequency.value = m.cutoff; this.tone.Q.value = 0.4;
    this.vib.connect(this.tone); this.tone.connect(this.out);

    this.padLP = ctx.createBiquadFilter(); this.padLP.type = 'lowpass';
    this.padLP.frequency.value = 1000; this.padLP.Q.value = 0.4;
    this.padLP.connect(this.out);

    this.dry = ctx.createGain(); this.dry.gain.value = 1;
    this.dry.connect(this.out);

    this.t = now + 0.08;
    this.slot = 0; this.bar = 0; this.cycle = 0;
    this.melPos = 4; this.arpStep = 0;
    this.stopAt = Infinity; this.dead = false;
    this.plan = null; this.chord = [0, 2, 4];
  }

  function fadeLevel(p, now) {
    var f = p.fade;
    if (now <= f.t0) return f.from;
    if (now >= f.t1) return f.to;
    return f.from + (f.to - f.from) * (now - f.t0) / (f.t1 - f.t0);
  }

  function fadeOut(p, dur) {
    if (p.dead || p.stopAt !== Infinity) return;
    var now = ctx.currentTime, cur = fadeLevel(p, now);
    try {
      p.out.gain.cancelScheduledValues(now);
      p.out.gain.setValueAtTime(cur, now);
      p.out.gain.linearRampToValueAtTime(0, now + dur);
    } catch (e) { /* ignore */ }
    p.fade = { from: cur, to: 0, t0: now, t1: now + dur };
    p.stopAt = now + dur;
    setTimeout(function () { killPlayer(p); }, (dur + 3.5) * 1000);
  }

  function killPlayer(p) {
    if (p.dead) return;
    p.dead = true;
    try { G.lfoAmt.disconnect(p.vib.delayTime); } catch (e) { /* ignore */ }
    disc(p.vib); disc(p.tone); disc(p.padLP); disc(p.dry); disc(p.out);
    var i = players.indexOf(p);
    if (i >= 0) players.splice(i, 1);
    if (!players.length) stopTimer();
  }

  function activePlayer() {
    for (var i = 0; i < players.length; i++) {
      if (!players[i].dead && players[i].stopAt === Infinity) return players[i];
    }
    return null;
  }

  function startPlayer(name) {
    if (!ctx || !MOODS[name]) return;
    for (var i = 0; i < players.length; i++) fadeOut(players[i], XFADE);
    players.push(new Player(name));
    ensureTimer();
  }

  function fadeAll(dur) {
    if (!ctx) return;
    for (var i = 0; i < players.length; i++) fadeOut(players[i], dur);
  }

  // ---------------------------------------------------------------- composition
  function makePlan(p) {
    var m = p.m, rng = p.rng, n = m.prog.length;
    var pats = PATTERNS[m.style], cads = CADENCES[m.style];
    var breather = (p.cycle % 4 === 3);  // un tour sur quatre plus aéré
    var plan = { rhythm: [], rest: [], cad: [] };
    for (var b = 0; b < n; b++) {
      if (b === 3 || b === n - 1) { plan.rhythm[b] = pick(rng, cads); plan.cad[b] = true; }
      else if (b === 4) plan.rhythm[b] = plan.rhythm[0];               // rappel du motif
      else if (b === 5 && rng() < 0.7) plan.rhythm[b] = plan.rhythm[1];
      else plan.rhythm[b] = pick(rng, pats);
      plan.rest[b] = b !== 0 && rng() < (breather ? 0.45 : m.restBar);
    }
    if (p.cycle % 2 === 0) p.melPos = 3 + Math.floor(rng() * 3);
    return plan;
  }

  function chordOf(d) { return [d, d + 2, d + 4]; }
  function inChord(chord, i) {
    var r = ((i % 7) + 7) % 7;
    for (var k = 0; k < chord.length; k++) if (chord[k] % 7 === r) return true;
    return false;
  }

  function pickNote(p, strong, final) {
    var m = p.m, rng = p.rng, pos = p.melPos, best = pos, i;
    if (strong || final) {
      var target = pos + Math.round((rng() - 0.5) * 4), bestD = 99;
      for (i = 0; i <= m.range; i++) {
        if (!inChord(p.chord, i)) continue;
        if (final && (i % 7) !== (p.chord[0] % 7) && rng() < 0.6) continue; // fin : tonique de l'accord
        var dd = Math.abs(i - target) + rng() * 0.8;
        if (dd < bestD) { bestD = dd; best = i; }
      }
    } else {
      var steps = [-2, -1, -1, 1, 1, 2, 0, 3, -3];
      var st = pick(rng, steps);
      if (pos >= m.range - 1 && st > 0) st = -st;
      if (pos <= 1 && st < 0) st = -st;
      var c = clamp(pos + st, 0, m.range);
      // aimanter vers la pentatonique
      for (var k = 0; k < 4; k++) {
        var r = ((c % 7) + 7) % 7;
        if (m.penta.indexOf(r) >= 0) break;
        c += st >= 0 ? 1 : -1;
        c = clamp(c, 0, m.range);
      }
      best = c;
    }
    p.melPos = best;
    return m.mel + degSemi(m.scale, best);
  }

  function slotDur(p, s) {
    var m = p.m, beat = 60 / m.bpm, sw = m.swing || 0.5;
    return (s % 2 === 0) ? beat * sw : beat * (1 - sw);
  }

  function barStart(p, t) {
    var m = p.m, barLen = m.beats * 60 / m.bpm;
    var deg = m.prog[p.bar];
    p.chord = chordOf(deg);
    var midis = [];
    for (var k = 0; k < 3; k++) {
      var mi = m.root + degSemi(m.scale, p.chord[k]);
      while (mi > m.root + 9) mi -= 12;
      midis.push(mi);
    }
    pad(p, t, midis, barLen, m.pad);
    var bm = m.root - 12 + degSemi(m.scale, deg);
    while (bm > 50) bm -= 12;
    while (bm < 36) bm += 12;
    bass(p, t, bm, m.bass2 ? barLen * 0.5 : barLen, m.bass);
    p.bassMidi = bm;
    if (m.drone && p.bar % 2 === 0) {
      // bourdon grave (tonique + quinte) sur deux mesures
      pad(p, t, [m.root - 24, m.root - 17], barLen * 2, m.drone);
    }
  }

  function accomp(p, t, s) {
    var m = p.m, rng = p.rng, beat = 60 / m.bpm, i, mi;
    if (m.bass2 && s === (m.bass2Slot || 4)) {
      var fifth = p.bassMidi + 7;
      if (fifth > 52) fifth -= 12;
      bass(p, t, fifth, beat * 2, m.bass * 0.8);
    }
    if (m.comp && (s === 2 || s === 4)) {
      // "oum-pa-pa" de valse : deux notes d'accord douces
      for (i = 1; i < 3; i++) {
        mi = m.mel - 12 + degSemi(m.scale, p.chord[i]);
        pluck(p, t, mi, m.comp * (s === 2 ? 1 : 0.85), 0.5);
      }
    }
    if (m.style === 'sway') {
      // arpège-vague continu (une note par croche) + petit strum d'ukulélé sur le 2e groupe
      var wv = [0, 1, 2, 3, 2, 1];
      var wi = wv[s % 6];
      if (rng() >= 0.4) {
        mi = m.mel - 12 + degSemi(m.scale, p.chord[wi % 3] + 7 * Math.floor(wi / 3));
        pluck(p, t, mi, s % 3 === 0 ? 0.11 : 0.08, 1.0);
      }
      if (m.uke && s === 3) {
        for (i = 0; i < 3; i++) {
          mi = m.mel - 12 + degSemi(m.scale, p.chord[i]);
          pluck(p, t + i * 0.018, mi, m.uke, 0.32);
        }
      }
    }
    if (m.bubbles && rng() < m.bubbles) {
      // petites bulles aiguës
      var bn = m.mel + 12 + degSemi(m.scale, pick(rng, m.penta));
      pluck(p, t, bn, 0.06 + rng() * 0.03, 0.28);
      if (rng() < 0.35) pluck(p, t + 0.09, bn + 2, 0.045, 0.22);
    }
    if (m.pizz && (s % 2 === 0) && rng() < 0.8) {
      // pizzicato : notes d'accord courtes, façon "pas de velours"
      var pz = m.mel - 12 + degSemi(m.scale, p.chord[(s / 2) % 3]);
      pluck(p, t, pz, m.pizz * (s === 0 ? 1.15 : 0.85), 0.2);
    }
    if (m.style === 'arp') {
      // arpège ondulant comme l'eau
      var seq = [0, 1, 2, 3, 4, 3, 2, 1];
      var idx = seq[p.arpStep % seq.length];
      p.arpStep++;
      if (rng() < 0.08) return;
      var dg = p.chord[idx % 3] + 7 * Math.floor(idx / 3);
      mi = m.mel - 12 + degSemi(m.scale, dg);
      pluck(p, t, mi, s % 2 ? 0.1 : 0.13, 1.1);
    }
    if (m.shaker && rng() > 0.1) {
      shaker(p, t, (s % 2 ? 0.05 : 0.028) * m.shaker);
    }
  }

  function melody(p, t, s) {
    var m = p.m, rng = p.rng, plan = p.plan, b = p.bar;
    if (plan.rest[b]) return;
    var pat = plan.rhythm[b];
    if (pat.charAt(s) !== 'x') return;
    if (s > 0 && rng() < m.restProb) return;
    var n = 1;
    while (s + n < pat.length && pat.charAt(s + n) !== 'x') n++;
    var last = s + n >= pat.length;
    var strong = m.strongSlots ? m.strongSlots.indexOf(s) >= 0 : (s === 0 || (m.beats === 4 && s === 4));
    var midi = pickNote(p, strong, plan.cad[b] && last);
    var dur = n * 60 / m.bpm / 2;
    var decay = clamp(dur * 1.7, 0.45, 2.6) * m.ring;
    var vel = (strong ? 0.3 : 0.22) * (0.85 + rng() * 0.3) * (m.melGain || 1);
    pluck(p, t, midi, vel, decay);
    // tierce inférieure, de temps en temps, sur un temps fort
    if (strong && rng() < 0.22) {
      var low = p.melPos - 2;
      if (low >= 0) pluck(p, t + 0.012, m.mel + degSemi(m.scale, low), vel * 0.45, decay * 0.8);
    }
    // petite étincelle aiguë pour la montagne
    if ((m.style === 'sparkle' || m.sparkle) && rng() < (m.sparkle || 0.12)) {
      pluck(p, t + dur * 0.5, m.mel + 12 + degSemi(m.scale, pick(rng, m.penta)), 0.07, 0.8);
    }
  }

  function scheduleSlot(p, t) {
    var m = p.m, spBar = m.beats * 2;
    if (p.slot === 0) {
      if (p.bar === 0) p.plan = makePlan(p);
      barStart(p, t);
    }
    accomp(p, t, p.slot);
    melody(p, t, p.slot);
    p.t += slotDur(p, p.slot);
    p.slot++;
    if (p.slot >= spBar) {
      p.slot = 0; p.bar++;
      if (p.bar >= m.prog.length) { p.bar = 0; p.cycle++; }
    }
  }

  // ---------------------------------------------------------------- ordonnanceur
  function tick() {
    if (!running()) return;
    var now = ctx.currentTime, horizon = now + LOOKAHEAD;
    var list = players.slice();
    for (var i = 0; i < list.length; i++) {
      var p = list[i];
      if (p.dead) continue;
      if (p.t < now - 0.25) p.t = now + 0.05;   // minuterie ralentie : on saute
      var guard = 0;
      while (p.t < horizon && p.t < p.stopAt && guard++ < 24) {
        try { scheduleSlot(p, p.t); } catch (e) { p.t += 0.1; }
      }
    }
  }

  function ensureTimer() {
    if (timerId === null && players.length) timerId = setInterval(safe(tick), TICK_MS);
  }
  function stopTimer() {
    if (timerId !== null) { clearInterval(timerId); timerId = null; }
  }

  // ---------------------------------------------------------------- bruitages
  function tone(o) {
    if (sfxVoices >= MAX_SFX_VOICES) return;
    var t = o.t, a = o.a || 0.005, d = o.d || 0.2;
    var osc = ctx.createOscillator(), g = ctx.createGain(), list = [osc, g];
    osc.type = o.type || 'sine';
    osc.frequency.setValueAtTime(o.f, t);
    if (o.f2) osc.frequency.exponentialRampToValueAtTime(o.f2, t + (o.glide || a + d));
    if (o.vib && osc.detune) {
      osc.detune.setValueAtTime(0, t);
      osc.detune.linearRampToValueAtTime(o.vib, t + (a + d) * 0.5);
      osc.detune.linearRampToValueAtTime(-o.vib, t + a + d);
    }
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(o.v, t + a);
    if (o.hold) g.gain.setValueAtTime(o.v, t + a + o.hold);
    g.gain.exponentialRampToValueAtTime(0.0001, t + a + (o.hold || 0) + d);
    osc.connect(g);
    var dest = G.sfx;
    if (o.lp) {
      var f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = o.lp;
      g.connect(f); f.connect(G.sfx); list.push(f);
    } else g.connect(dest);
    osc.start(t); osc.stop(t + a + (o.hold || 0) + d + 0.03);
    track(osc, list, true);
  }

  function noise(o) {
    if (sfxVoices >= MAX_SFX_VOICES || !noiseBuf) return;
    var t = o.t, a = o.a || 0.01, d = o.d || 0.2;
    var s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = noiseBuf;
    f.type = o.ftype || 'bandpass'; f.Q.value = o.q || 1;
    f.frequency.setValueAtTime(o.f, t);
    if (o.f2) f.frequency.exponentialRampToValueAtTime(o.f2, t + (o.fT || a + d));
    if (o.f3) f.frequency.exponentialRampToValueAtTime(o.f3, t + a + d);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(o.v, t + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t + a + d);
    s.connect(f); f.connect(g); g.connect(G.sfx);
    var len = Math.min(0.95, a + d + 0.03);
    s.start(t, Math.random() * (1 - len), len);
    s.stop(t + len);
    track(s, [s, f, g], true);
  }

  function chime(t, midi, v, d) {
    var f = mtof(midi);
    tone({ t: t, f: f, v: v, a: 0.004, d: d, type: 'sine' });
    tone({ t: t, f: f * 2, v: v * 0.35, a: 0.003, d: d * 0.5, type: 'triangle' });
  }

  function glitter(t, n, v) {
    var notes = [96, 98, 100, 103, 105, 108, 110];
    for (var i = 0; i < n; i++) {
      var mi = notes[Math.floor(Math.random() * notes.length)];
      tone({ t: t + i * 0.045 + Math.random() * 0.015, f: mtof(mi), v: v * (0.6 + Math.random() * 0.4),
        a: 0.002, d: 0.18 + Math.random() * 0.12, type: 'sine' });
    }
  }

  function softBrass(t, midi, v, d, hold) {
    var f = mtof(midi);
    tone({ t: t, f: f, v: v, a: 0.025, d: d, hold: hold, type: 'sawtooth', lp: 1600, vib: 8 });
    tone({ t: t, f: f, v: v * 0.8, a: 0.02, d: d, hold: hold, type: 'triangle' });
  }

  var SFX = {
    tap: function (t) {
      tone({ t: t, f: 1500, f2: 900, v: 0.12, a: 0.002, d: 0.04, glide: 0.04 });
    },
    step: function (t) {
      tone({ t: t, f: 1900 + Math.random() * 400, v: 0.012, a: 0.001, d: 0.018 });
    },
    correct: function (t) {
      var seq = [72, 76, 79, 84];
      for (var i = 0; i < seq.length; i++) chime(t + i * 0.075, seq[i] + 12, 0.16, 0.55 + i * 0.1);
      glitter(t + 0.3, 4, 0.05);
    },
    wrong: function (t) {
      // "oh-oh" tout doux
      tone({ t: t, f: mtof(76), f2: mtof(75.6), v: 0.16, a: 0.03, d: 0.25, type: 'sine', lp: 1800 });
      tone({ t: t, f: mtof(64), v: 0.05, a: 0.03, d: 0.22, type: 'triangle', lp: 1200 });
      tone({ t: t + 0.24, f: mtof(72), f2: mtof(71.5), v: 0.15, a: 0.03, d: 0.4, type: 'sine', lp: 1800, vib: 12 });
      tone({ t: t + 0.24, f: mtof(60), v: 0.05, a: 0.03, d: 0.35, type: 'triangle', lp: 1200 });
    },
    sparkle: function (t) { glitter(t, 8, 0.08); },
    chest: function (t) {
      noise({ t: t, f: 300, f2: 2500, v: 0.14, a: 0.12, d: 0.3, q: 2.5, fT: 0.35 });
      tone({ t: t, f: 180, f2: 420, v: 0.06, a: 0.05, d: 0.3, type: 'triangle', lp: 900 });
      var seq = [79, 83, 86, 91];
      for (var i = 0; i < seq.length; i++) chime(t + 0.3 + i * 0.06, seq[i], 0.13, 0.7);
      glitter(t + 0.55, 6, 0.06);
    },
    coin: function (t) {
      tone({ t: t, f: mtof(83), v: 0.1, a: 0.002, d: 0.07, type: 'square', lp: 3500 });
      tone({ t: t + 0.075, f: mtof(88), v: 0.1, a: 0.002, d: 0.35, hold: 0.05, type: 'square', lp: 3500 });
      tone({ t: t + 0.075, f: mtof(88), v: 0.06, a: 0.002, d: 0.4, type: 'sine' });
    },
    dialog: function (t) {
      var f = 640 + Math.random() * 120;
      tone({ t: t, f: f, f2: f * 1.25, v: 0.07, a: 0.004, d: 0.06, glide: 0.05 });
    },
    levelup: function (t) {
      var seq = [72, 76, 79, 84, 88, 91];
      for (var i = 0; i < seq.length; i++) chime(t + i * 0.06, seq[i], 0.12, 0.35);
      var end = t + seq.length * 0.06;
      chime(end, 84, 0.1, 1.0); chime(end, 88, 0.08, 1.0); chime(end, 91, 0.08, 1.0);
      glitter(end + 0.05, 6, 0.06);
    },
    fanfare: function (t) {
      // ta-ta-ta TAAA, ta-ta TA-DAAA !
      var B = 0.13;
      softBrass(t, 67, 0.07, 0.1, 0.02);
      softBrass(t + B, 67, 0.07, 0.1, 0.02);
      softBrass(t + 2 * B, 67, 0.07, 0.1, 0.02);
      softBrass(t + 3 * B, 72, 0.09, 0.25, 0.2);
      softBrass(t + 6 * B, 67, 0.07, 0.1, 0.02);
      softBrass(t + 7 * B, 72, 0.08, 0.1, 0.02);
      softBrass(t + 8 * B, 76, 0.09, 0.18, 0.1);
      var e = t + 10 * B;
      softBrass(e, 72, 0.06, 0.6, 0.35);
      softBrass(e, 76, 0.06, 0.6, 0.35);
      softBrass(e, 79, 0.07, 0.6, 0.35);
      chime(e, 84, 0.1, 1.0);
      chime(e + 0.08, 88, 0.08, 0.9);
      chime(e + 0.16, 91, 0.08, 0.8);
      glitter(e + 0.2, 8, 0.06);
    },
    bonus: function (t) {
      // "défi accepté !" : montée scintillante + accord final (~0.6 s)
      var seq = [79, 83, 86, 91];
      for (var i = 0; i < seq.length; i++) chime(t + i * 0.07, seq[i], 0.12, 0.3);
      noise({ t: t, f: 1500, f2: 6000, v: 0.05, a: 0.1, d: 0.2, q: 2, fT: 0.25, ftype: 'bandpass' });
      var e = t + 0.3;
      chime(e, 91, 0.11, 0.3); chime(e + 0.02, 95, 0.08, 0.28); chime(e + 0.04, 98, 0.07, 0.26);
      glitter(e + 0.05, 5, 0.05);
    },
    magic: function (t) {
      // sort scintillant : souffle brillant + gouttes de notes descendantes (~0.8 s)
      noise({ t: t, f: 2000, f2: 7000, f3: 3500, v: 0.05, a: 0.25, d: 0.45, q: 3, fT: 0.3 });
      var seq = [96, 93, 91, 88, 84, 86, 91];
      for (var i = 0; i < seq.length; i++) {
        tone({ t: t + 0.04 + i * 0.08, f: mtof(seq[i]), v: 0.07, a: 0.004, d: 0.28, type: 'sine', vib: 25 });
        tone({ t: t + 0.04 + i * 0.08, f: mtof(seq[i] + 12.1), v: 0.025, a: 0.003, d: 0.15, type: 'triangle' });
      }
      glitter(t + 0.3, 6, 0.045);
    },
    giggle: function (t) {
      // petit rire espiègle : trois notes qui sautillent (~0.5 s)
      tone({ t: t, f: mtof(79), f2: mtof(84), v: 0.1, a: 0.01, d: 0.1, glide: 0.08, type: 'triangle', lp: 3000 });
      tone({ t: t + 0.14, f: mtof(84), f2: mtof(88), v: 0.1, a: 0.01, d: 0.1, glide: 0.08, type: 'triangle', lp: 3000 });
      tone({ t: t + 0.28, f: mtof(91), f2: mtof(83), v: 0.11, a: 0.01, d: 0.2, glide: 0.18, type: 'triangle', lp: 3000, vib: 40 });
      tone({ t: t + 0.28, f: mtof(103), v: 0.025, a: 0.005, d: 0.12, type: 'sine' });
    },
    treasure: function (t) {
      // découverte d'un trésor (~1.2 s) : lueur qui monte, arpège de cloches, accord brillant tenu
      noise({ t: t, f: 800, f2: 5000, v: 0.05, a: 0.3, d: 0.25, q: 3, fT: 0.4 });
      tone({ t: t, f: mtof(55), f2: mtof(67), v: 0.05, a: 0.1, d: 0.4, type: 'triangle', lp: 1000 });
      var seq = [67, 72, 76, 79, 84, 88];
      for (var i = 0; i < seq.length; i++) {
        chime(t + 0.1 + i * 0.09, seq[i] + 12, 0.1, 0.45);
        if (i % 2) tone({ t: t + 0.1 + i * 0.09, f: mtof(seq[i] + 24.08), v: 0.025, a: 0.002, d: 0.2 });
      }
      var e = t + 0.7;
      var ch = [72, 79, 84, 88];
      for (var k = 0; k < ch.length; k++) {
        tone({ t: e + k * 0.015, f: mtof(ch[k]), v: 0.07, a: 0.03, d: 0.5, hold: 0.1, type: 'sine', vib: 10 });
        tone({ t: e + k * 0.015, f: mtof(ch[k] + 12), v: 0.03, a: 0.02, d: 0.4, type: 'triangle' });
      }
      chime(e, 96, 0.08, 0.7);
      glitter(e + 0.05, 9, 0.05);
    },
    page: function (t) {
      // page tournée : froissement de papier doux (~0.25 s)
      noise({ t: t, f: 2500, f2: 5500, v: 0.05, a: 0.04, d: 0.13, q: 0.8, fT: 0.12, ftype: 'bandpass' });
      noise({ t: t + 0.1, f: 4500, f2: 2200, v: 0.03, a: 0.02, d: 0.1, q: 0.7, fT: 0.1, ftype: 'highpass' });
    },
    tick: function (t) {
      var hi = (lastSfx._tock = !lastSfx._tock);
      tone({ t: t, f: hi ? 2200 : 1800, v: 0.06, a: 0.001, d: 0.025, type: 'sine' });
      noise({ t: t, f: 4000, v: 0.025, a: 0.001, d: 0.015, ftype: 'highpass' });
    },
    whoosh: function (t) {
      noise({ t: t, f: 400, f2: 2800, f3: 700, v: 0.2, a: 0.15, d: 0.3, q: 1.2, fT: 0.18 });
    }
  };
  var MIN_GAP = { step: 0.07 };

  function sfx(name) {
    if (!sfxOn || !running() || !Object.prototype.hasOwnProperty.call(SFX, name)) return;
    var now = ctx.currentTime;
    var gap = MIN_GAP[name] || 0.03;
    if (lastSfx[name] !== undefined && now - lastSfx[name] < gap && now >= lastSfx[name]) return;
    lastSfx[name] = now;
    SFX[name](now + 0.01);
  }

  // ---------------------------------------------------------------- API publique
  function setMusic(on) {
    on = !!on;
    if (on === musicOn) return;
    musicOn = on;
    if (!ctx) return;
    if (!on) fadeAll(0.8);
    else if (currentMood && !activePlayer() && running()) startPlayer(currentMood);
  }

  function setSfx(on) { sfxOn = !!on; }

  function playMusic(mood) {
    if (!Object.prototype.hasOwnProperty.call(MOODS, mood)) return;
    if (mood === currentMood && (activePlayer() || !musicOn || !running())) return;
    currentMood = mood;
    if (!ctx || !musicOn || !running()) return;  // démarrera après unlock / setMusic(true)
    var ap = activePlayer();
    if (ap && ap.name === mood) return;
    startPlayer(mood);
  }

  function stopMusic() {
    currentMood = null;
    fadeAll(1.0);
  }

  // retour au premier plan (iOS) / mise en veille en arrière-plan
  function onVisibility() {
    if (!ctx) return;
    if (global.document && global.document.hidden) {
      try { if (ctx.state === 'running' && ctx.suspend) ctx.suspend(); } catch (e) { /* ignore */ }
    } else resume();
  }

  var Sound = {
    unlock: safe(unlock),
    setMusic: safe(setMusic),
    setSfx: safe(setSfx),
    playMusic: safe(playMusic),
    stopMusic: safe(stopMusic),
    sfx: safe(sfx)
  };
  Object.defineProperty(Sound, 'musicOn', { get: function () { return musicOn; }, enumerable: true });
  Object.defineProperty(Sound, 'sfxOn', { get: function () { return sfxOn; }, enumerable: true });
  Object.defineProperty(Sound, 'mood', { get: function () { return currentMood; }, enumerable: true });
  global.Sound = Sound;

  try {
    var doc = global.document;
    if (doc && doc.addEventListener) {
      doc.addEventListener('visibilitychange', safe(onVisibility), false);
      // filet de sécurité : tout geste débloque l'audio (iOS exige touchend/click)
      var g = safe(unlock), opts = { capture: true, passive: true };
      ['touchend', 'pointerup', 'mousedown', 'keydown', 'click'].forEach(function (ev) {
        doc.addEventListener(ev, g, opts);
      });
    }
    if (global.addEventListener) {
      global.addEventListener('pageshow', safe(onVisibility), false);
      global.addEventListener('focus', safe(onVisibility), false);
    }
  } catch (e) { /* ignore */ }
})(window);
