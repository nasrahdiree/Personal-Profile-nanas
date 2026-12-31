/* Nanas FM: enam lapisan musik, semuanya dibuat langsung di browser (tanpa file lagu). */
(function () {
  const BPM = 94, S16 = 60 / BPM / 4, SWING = .16;
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);
  // Fmaj9 - Em7 - Dm9 - G13
  const BASS = [41, 40, 38, 43];
  const AKOR = [[57, 60, 64, 67], [55, 59, 62, 66 - 2], [53, 57, 60, 64], [53, 57, 59, 64]];
  // langkah 16, tiap bar
  const POLA = {
    kick: ['x.....x...x.....', 'x.....x...x..x..'], snare: ['....x.......x...', '....x.......x..o'], hat: ['x.xxx.x.x.xxx.x.', 'x.xxx.x.x.x.xxx.'],
    bass: [[0, 0, 3], [3, 0, 1], [6, 12, 2], [8, 0, 2], [11, 7, 2], [14, 12, 1]],
    keys: [[0, 5], [7, 2], [10, 3]],
    gitar: [[[2, 76], [4, 79], [6, 76], [9, 72], [11, 74]], [[2, 74], [4, 76], [7, 71], [10, 67]], [[2, 72], [4, 76], [6, 77], [9, 76], [11, 72], [14, 74]], [[2, 71], [5, 74], [8, 76], [12, 74], [14, 71]]],
    vokal: [[[0, 72, 6], [8, 76, 7]], [[0, 74, 10]], [[0, 72, 6], [8, 69, 7]], [[0, 71, 7], [10, 74, 5]]],
    arp: [0, 2, 1, 3, 2, 1, 3, 0, 1, 3, 2, 0, 3, 1, 2, 3]
  };
  const VOL = { drum: .85, bass: .72, keys: .95, gitar: .78, vokal: .46, arp: .42 };

  function Mesin(ctx) {
    const t0 = {}, out = ctx.createGain(), comp = ctx.createDynamicsCompressor(), an = ctx.createAnalyser();
    comp.threshold.value = -14; comp.ratio.value = 3.5; comp.attack.value = .006; comp.release.value = .18; out.gain.value = .68; an.fftSize = 256;
    out.connect(comp); comp.connect(an); an.connect(ctx.destination);
    // gema ruangan kecil
    const ir = ctx.createBuffer(2, ctx.sampleRate * 1.3, ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3.2); }
    const rev = ctx.createConvolver(), rg = ctx.createGain(); rev.buffer = ir; rg.gain.value = .16; rev.connect(rg); rg.connect(out);
    const dl = ctx.createDelay(1), df = ctx.createGain(), dg = ctx.createGain(); dl.delayTime.value = S16 * 3; df.gain.value = .34; dg.gain.value = .5; dl.connect(df); df.connect(dl); dl.connect(dg); dg.connect(out);
    const T = {};
    for (const k in VOL) { const g = ctx.createGain(); g.gain.value = 0; g.connect(out); if (k !== 'bass') g.connect(rev); T[k] = g; }
    T.arp.connect(dl); T.gitar.connect(dl);
    const nb = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate), nd = nb.getChannelData(0); for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
    // kresek piringan
    const kb = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate), kd = kb.getChannelData(0);
    for (let i = 0; i < kd.length; i++) kd[i] = (Math.random() * 2 - 1) * .004; for (let n = 0; n < 42; n++) { const p = Math.random() * (kd.length - 60) | 0, a = .03 + Math.random() * .1; for (let j = 0; j < 40; j++) kd[p + j] += (Math.random() * 2 - 1) * a * Math.exp(-j / 8); }
    const kr = ctx.createBufferSource(); kr.buffer = kb; kr.loop = true; kr.connect(T.bass); kr.start();

    const env = (dest, t, a, peak, d) => { const g = ctx.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + d); g.connect(dest); return g; };
    const osc = (type, f, t, d, dest) => { const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t); o.connect(dest); o.start(t); o.stop(t + d + .05); return o; };
    const noise = (t, d, type, f, q, dest) => { const s = ctx.createBufferSource(), b = ctx.createBiquadFilter(); s.buffer = nb; b.type = type; b.frequency.value = f; b.Q.value = q; s.connect(b); b.connect(dest); s.start(t, Math.random() * .5); s.stop(t + d + .05); };
    // senar petik (Karplus-Strong), dihitung sekali per nada
    const KS = {}; const senar = m => KS[m] || (KS[m] = (() => {
      const sr = ctx.sampleRate, N = Math.round(sr / hz(m)), L = sr * .9 | 0, b = ctx.createBuffer(1, L, sr), d = b.getChannelData(0), r = new Float32Array(N); let p = 0;
      for (let i = 0; i < N; i++) { const x = Math.random() * 2 - 1; p = p * .55 + x * .45; r[i] = p; }
      for (let i = 0; i < L; i++) { const j = i % N, k = (j + 1) % N; d[i] = r[j] * (1 - i / L); r[j] = (r[j] + r[k]) * .4965; } return b;
    })());
    const V = {
      kick(t) { const g = env(T.drum, t, .002, .95, .26), o = osc('sine', 135, t, .3, g); o.frequency.exponentialRampToValueAtTime(44, t + .09); },
      snare(t, v) { noise(t, .16, 'highpass', 1500, .5, env(T.drum, t, .001, .42 * v, .15)); osc('triangle', 190, t, .1, env(T.drum, t, .001, .34 * v, .09)); },
      hat(t, v) { noise(t, .05, 'highpass', 7800, .6, env(T.drum, t, .001, .17 * v, .045)); },
      bass(t, m, d) { const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.Q.value = 3; f.frequency.setValueAtTime(900, t); f.frequency.exponentialRampToValueAtTime(230, t + .18); f.connect(T.bass); const g = env(f, t, .006, .62, d); osc('sawtooth', hz(m), t, d, g); osc('sine', hz(m), t, d, env(T.bass, t, .006, .55, d)); },
      keys(t, ms, d) { ms.forEach((m, i) => { const at = t + i * .006, g = env(T.keys, at, .008, .19, d * 1.25), c = osc('sine', hz(m), at, d * 1.3, g), mg = env(c.frequency, at, .002, hz(m) * 1.3, .22); osc('sine', hz(m) * 2, at, .3, mg); osc('sine', hz(m) * 2.003, at, d, env(T.keys, at, .01, .035, d)); }); },
      gitar(t, m) { const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = senar(m - 12); g.gain.value = .9; s.connect(g); g.connect(T.gitar); s.start(t); },
      vokal(t, m, d) { const mix = ctx.createGain(); mix.gain.setValueAtTime(0, t); mix.gain.linearRampToValueAtTime(1, t + .09); mix.gain.setValueAtTime(1, t + d - .1); mix.gain.linearRampToValueAtTime(0, t + d + .12); mix.connect(T.vokal);
        const src = ctx.createGain(); src.gain.value = .5; for (const dt of [-7, 0, 8]) { const o = osc('sawtooth', hz(m), t, d + .15, src); o.detune.value = dt; const l = ctx.createOscillator(), lg = ctx.createGain(); l.frequency.value = 5.2; lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(14, t + .4); l.connect(lg); lg.connect(o.detune); l.start(t); l.stop(t + d + .2); }
        for (const [f, q, a] of [[520, 7, .9], [1050, 9, .55], [2500, 10, .16]]) { const b = ctx.createBiquadFilter(), g = ctx.createGain(); b.type = 'bandpass'; b.frequency.value = f; b.Q.value = q; g.gain.value = a; src.connect(b); b.connect(g); g.connect(mix); } },
      arp(t, m) { const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 2600; f.connect(T.arp); osc('square', hz(m), t, .1, env(f, t, .003, .4, .09)); }
    };
    function langkah(n, t) {
      const bar = (n >> 4) % 4, s = n % 16, v = bar === 3 ? 1 : 0; if (s % 2) t += S16 * SWING;
      if (T.drum._v) { if (POLA.kick[v][s] === 'x') V.kick(t); const sn = POLA.snare[v][s]; if (sn !== '.') V.snare(t, sn === 'x' ? 1 : .4); if (POLA.hat[v][s] === 'x') V.hat(t, s % 4 ? .7 : 1); }
      if (T.bass._v) for (const [a, o, d] of POLA.bass) if (a === s) V.bass(t, BASS[bar] + (o === 7 && bar === 1 ? 7 : o), d * S16 * .95);
      if (T.keys._v) for (const [a, d] of POLA.keys) if (a === s) V.keys(t, AKOR[bar], d * S16 + .12);
      if (T.gitar._v) for (const [a, m] of POLA.gitar[bar]) if (a === s) V.gitar(t, m);
      if (T.vokal._v) for (const [a, m, d] of POLA.vokal[bar]) if (a === s) V.vokal(t, m, d * S16);
      if (T.arp._v) V.arp(t, AKOR[bar][POLA.arp[s]] + 12);
    }
    const set = (k, v) => { T[k]._v = v; T[k].gain.setTargetAtTime(v * VOL[k], ctx.currentTime, .06); };
    return { T, V, out, an, langkah, set, env, noise, osc, S16 };
  }

  let ctx, M, n = 0, next = 0, tm; const nilai = { drum: 0, bass: 0, keys: 0, gitar: 0, vokal: 0, arp: 0 }, antre = [], ku = new Set(), kb = new Set(); let bisu = false, buf;
  const kabar = k => ku.forEach(f => f(nilai, k));
  function jadwal() { while (next < ctx.currentTime + .14) { M.langkah(n, next); if (n % 4 === 0) antre.push([next, (n / 4) % 4]); n++; next += S16; } }
  function mulai() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
    ctx = new (window.AudioContext || window.webkitAudioContext)(); M = Mesin(ctx); buf = new Uint8Array(M.an.frequencyBinCount);
    for (const k in nilai) M.set(k, nilai[k]); next = ctx.currentTime + .06; tm = setInterval(jadwal, 30); jadwal(); M.out.gain.value = bisu ? 0 : .68;
  }
  const ada = () => Object.values(nilai).some(v => v > 0);
  window.Musik = {
    nilai, TRACK: Object.keys(nilai), Mesin, S16,
    set(k, v) { mulai(); nilai[k] = v; M.set(k, v); kabar(k); },
    toggle(k) { this.set(k, nilai[k] > 0 ? 0 : .85); return nilai[k] > 0; },
    semua(v) { for (const k in nilai) this.set(k, v); },
    jumlah: () => Object.values(nilai).filter(v => v > .02).length,
    bisu(b) { if (b === undefined) return bisu; bisu = b; if (ctx) M.out.gain.setTargetAtTime(b ? 0 : .68, ctx.currentTime, .05); kabar(); },
    ubah: f => ku.add(f), ketuk: f => kb.add(f), hidup: () => !!ctx && ada() && !bisu,
    keras() { if (!ctx || !ada() || bisu) return 0; M.an.getByteFrequencyData(buf); let s = 0; for (let i = 0; i < 40; i++) s += buf[i]; return s / 40 / 255; },
    efek(j) { mulai(); if (bisu) return; const t = ctx.currentTime + .01, d = M.out;
      if (j === 'jepret') { M.noise(t, .03, 'bandpass', 3200, 1, M.env(d, t, .001, .5, .03)); M.noise(t + .09, .05, 'bandpass', 1800, 1, M.env(d, t + .09, .001, .4, .05)); }
      if (j === 'kaset') { M.noise(t, .04, 'lowpass', 900, 1, M.env(d, t, .001, .8, .05)); M.noise(t + .12, .03, 'bandpass', 2400, 2, M.env(d, t + .12, .001, .35, .03)); }
      if (j === 'gesek') { M.noise(t, .3, 'bandpass', 900, 3, M.env(d, t, .02, .35, .25)); } },
    tiap() { if (!ctx) return; while (antre.length && antre[0][0] <= ctx.currentTime) { const b = antre.shift()[1]; if (ada() && !bisu) kb.forEach(f => f(b)); } }
  };
  document.addEventListener('visibilitychange', () => { if (ctx) document.hidden ? ctx.suspend() : ctx.resume(); });
})();
