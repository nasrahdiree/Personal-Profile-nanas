(function () {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], root = document.documentElement;
  const jepit = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), lerp = (a, b, t) => a + (b - a) * t, halus = t => { t = jepit(t); return t * t * (3 - 2 * t); }, ruas = (p, a, b) => jepit((p - a) / (b - a));
  const TENANG = matchMedia('(prefers-reduced-motion:reduce)').matches, JUMP = new URLSearchParams(location.search).get('jump');
  const el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; };

  /* ---------- karakter: tumpukan pose, ganti tanpa kedip ---------- */
  const URLP = {}; for (const k in POSE) { const b = atob(POSE[k].split(',')[1]), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); URLP[k] = URL.createObjectURL(new Blob([u], { type: 'image/webp' })); }
  class Nanas {
    constructor(node, pose) { this.n = node; this.i = {}; for (const p of pose) { const m = new Image(); m.src = URLP[p]; m.alt = ''; m.draggable = false; node.append(m); this.i[p] = m; } this.pakai(pose[0]); this.kedip = 2 + Math.random() * 3; }
    pakai(p) { if (p === this.p || !this.i[p]) return; if (this.p) this.i[this.p].className = ''; this.i[p].className = 'on'; this.p = p; }
    diam(dt) { this.kedip -= dt; if (this.kedip < 0) { this.pakai('kedip'); if (this.kedip < -.14) { this.kedip = 2 + Math.random() * 3.5; this.pakai('diam'); } } else this.pakai('diam'); }
  }
  const LANGKAH = ['jalan1', 'jalan2', 'jalan3'];

  /* ---------- hero ---------- */
  const W = 1344, H = 756, SP = 372, KAKI = 237, pg = $('#pg'), layar = $('.layar'), film = $('#studio');
  const nn = new Nanas($('#nanas'), ['diam', 'kedip', ...LANGKAH, ...new Set(Object.values(ISI.alat).map(a => a.pose))]);
  const huruf = (n, t) => [...t].map(c => { const s = el('span'); s.textContent = c === ' ' ? '\u00a0' : c; n.append(s); return s; });
  const HRF = huruf($('.papan'), 'NASRAH DIRA AULIKA'); for (const w of ['Nasrah', 'Dira', 'Aulika']) { const b = el('b'); $('.papan-hp').append(b); HRF.push(...huruf(b, w)); }
  const PMUTAR = [283, 540];
  let vw, vh, hp, S, hs, camX = 0, malam = false;
  const N = { x: 1500, tuju: 655, v: 0, jarak: 0, arah: -1, aksi: null, tahan: 0, diamT: 0 };

  const svg = $('#garis'), alat = $('#alat'), GRS = {}, TBL = {};
  for (const k in ISI.alat) {
    const a = ISI.alat[k], g = GARIS[k], [x, y, w, h] = g.box, G = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    G.innerHTML = `<path class="t" pathLength="1" d="${g.d}"/><path class="p" pathLength="1" d="${g.d}"/>`; svg.append(G); GRS[k] = G;
    const b = el('button'); b.type = 'button'; b.dataset.k = k; b.style.cssText = `left:${x - 8}px;top:${y - 8}px;width:${w + 16}px;height:${h + (k.startsWith('lampu') ? 70 : 16)}px`; b.append(Object.assign(el('span'), { textContent: a.nama }));
    if (k === 'gitar' || k.startsWith('lampu')) b.classList.add('bawah'); if (k === 'kaset') b.classList.add('kiri'); if (k === 'nanas') b.classList.add('kanan');
    alat.append(b); TBL[k] = b;
    b.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') sorot(k); }); b.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') sorot(null); });
    b.addEventListener('focus', () => { if (b.matches(':focus-visible')) sorot(k); }); b.addEventListener('blur', () => sorot(null)); b.addEventListener('click', () => pencet(k));
  }
  let kini = null, sudahKlik = false;
  const tengah = k => { const [x, , w] = GARIS[k].box; return jepit(x + w / 2, 120, W - 120); };
  function sorot(k) { if (kini) { GRS[kini].classList.remove('on'); TBL[kini].classList.remove('on'); } kini = k; if (!k) { N.aksi = null; return; } GRS[k].classList.add('on'); TBL[k].classList.add('on'); N.tuju = berdiri(k); N.aksi = k; N.diamT = 0; bilang(ISI.alat[k].kata); }
  // berdiri di samping benda yang tinggi supaya bendanya tetap kelihatan
  function berdiri(k) { const c = tengah(k); return k === 'gitar' ? 395 : k === 'mik' ? 880 : k === 'rak' ? 930 : k === 'nanas' ? 215 : k === 'kaset' ? 1130 : k === 'lampu1' ? 560 : k === 'lampu2' ? 790 : c; }
  function pencet(k) {
    const a = ISI.alat[k]; sudahKlik = true; sorot(k); N.tahan = 2.6;
    if (a.track) { Musik.toggle(a.track); if (Musik.jumlah() === 6) { bilang(ISI.penuh, 4); N.aksi = 'drum'; } }
    else if (a.aksi === 'semua') { const penuh = Musik.jumlah() === 6; Musik.semua(penuh ? 0 : .85); if (!penuh) taburan(); }
    else if (a.aksi === 'malam') { Musik.efek('kaset'); setMalam(!malam); }
    else ke(a.aksi);
  }
  function setMalam(v) { malam = v; root.classList.toggle('malam', v); for (const l of ['lampu1', 'lampu2']) TBL[l].firstChild.textContent = v ? 'Nyalain lampu' : ISI.alat[l].nama; tema(); }

  const bub = $('#bubble'); let bubT = 0, sapa = 0;
  function bilang(t, d = 3.4) { bub.textContent = t; bub.classList.add('on'); bubT = d; }
  layar.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' || progres > .03) return; N.diamT = 0; if (!kini) N.tuju = jepit((e.clientX - camX) / S, 90, W - 90); });
  let geser = null; layar.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') geser = { x: e.clientX, t: N.tuju }; }, { passive: true });
  layar.addEventListener('pointermove', e => { if (geser && progres < .03) { const d = geser.x - e.clientX; if (Math.abs(d) > 8) { N.tuju = jepit(geser.t + d / S * 1.6, 90, W - 90); N.diamT = 0; kini && sorot(null); } } }, { passive: true });
  addEventListener('pointerup', () => geser = null); addEventListener('pointercancel', () => geser = null);

  let bob = 0; Musik.ketuk(b => { bob = b % 2 ? .7 : 1; });
  const URUT = ['drum', 'mik', 'piringan', 'synth', 'laptop'];
  function gerakNanas(dt) {
    N.diamT += dt; bubT -= dt; if (bubT < 0) bub.classList.remove('on');
    if (N.diamT > 5 && !kini) { N.diamT = 0; if (!sudahKlik || Math.random() < .5) bilang(ISI.sapaan[sapa++ % ISI.sapaan.length]); if (sapa > 1 && !TENANG) N.tuju = berdiri(URUT[Math.random() * URUT.length | 0]); }
    const d = N.tuju - N.x, a = Math.abs(d), maks = TENANG ? 1e5 : 200 + a * 1.5; N.v = lerp(N.v, a > 5 ? Math.sign(d) * Math.min(maks, 760) : 0, jepit(dt * 12));
    let geserX = N.v * dt; if (Math.abs(geserX) > a) geserX = d; N.x += geserX; N.jarak += Math.abs(geserX);
    const jalan = a > 9; if (jalan) N.arah = Math.sign(d);
    if (jalan) nn.pakai(LANGKAH[Math.floor(N.jarak / 46) % 3]);
    else if (N.aksi) nn.pakai(ISI.alat[N.aksi].pose);
    else if (Musik.jumlah() === 6 && Musik.hidup()) nn.pakai('joget');
    else if (Musik.jumlah() > 1 && Musik.hidup()) nn.pakai('dj');
    else if (bubT > 1.6 && sapa === 1) nn.pakai('dadah'); else nn.diam(dt);
    const naik = jalan ? Math.abs(Math.sin(N.jarak / 46 * Math.PI)) * 9 : bob * 9, sy = 1 - (jalan ? 0 : bob * .018);
    nn.n.style.transform = `translate(${N.x - SP / 2}px,${KAKI - naik}px) scale(${jalan ? N.arah : 1},${sy})`;
    const kiri = N.x > (['dadah', 'nyanyi'].includes(nn.p) ? 420 : W * .56), lg = ['dadah', 'nyanyi', 'joget', 'gitar'].includes(nn.p) ? 205 : 140, bx = kiri ? N.x - (nn.p === 'joget' || nn.p === 'dj' ? 215 : 140) - 250 : N.x + lg; bub.classList.toggle('kr', kiri); bub.style.transform = hp ? `translate(${N.x - 170}px,${nn.p === 'dadah' || nn.p === 'joget' || nn.p === 'nyanyi' ? 226 : 240}px) translateY(-100%)` : `translate(${bx}px,262px)`;
  }
  function kamera(z, f) { // z = zoom ke turntable
    const ox = hp ? jepit(vw / 2 - camF * S, vw - W * S, 0) : (vw - W * S) / 2, oy = hs - H * S;
    const fx = PMUTAR[0] * S + ox, fy = PMUTAR[1] * S + oy, px = lerp(fx, vw / 2, f), py = lerp(fy, vh / 2, f), k = S * z;
    camX = px - PMUTAR[0] * k; pg.style.transform = `translate(${camX}px,${py - PMUTAR[1] * k}px) scale(${k})`;
  }
  let camF = 655;

  /* ---------- jalan di atas piringan ---------- */
  const lyr = $('#cerita-lyr'), cv = $('#piring'), cx = cv.getContext('2d'), foto = $('#atas-foto'), kertas = $('#kertas'), bnd = $('#benda'), teks = $('#cerita-teks'), C = ISI.cerita, NC = C.length;
  const jj = new Nanas($('#jalan'), ['diam', 'kedip', ...LANGKAH, 'joget', ...new Set(C.map(c => c.pose))]);
  const UKUR = { nanas: .36, mik: .32, drum: .15, laptop: .2, gitar: .4, kaset: .13 };
  const BND = []; C.forEach((c, i) => BND.push([c.benda, i + 1, .155])); BND.push(['kaset', 1.62, .02], ['gitar', 3.44, .02]);
  BND.forEach(b => { const m = new Image(); m.src = `assets/b-${b[0]}.webp`; m.alt = ''; bnd.append(m); b.push(m); });
  C.forEach(c => { const a = el('article'); a.append(Object.assign(el('h2'), { textContent: c.judul }), Object.assign(el('p'), { textContent: c.isi })); teks.append(a); c.n = a; });
  const JARAK = 1.02; // radian antar cerita
  let dpr = 1, lama = 0, arahJ = 1, tunda = 0, jrk = 0;
  function piringan(x, y, R, rot, lubang) {
    cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.clearRect(0, 0, vw, vh); cx.save(); cx.translate(x, y);
    cx.beginPath(); cx.arc(0, 0, R, 0, 7); cx.fillStyle = '#131113'; cx.fill();
    const g = cx.createConicGradient(-1.1, 0, 0); for (const [s, a] of [[0, .16], [.07, 0], [.2, .03], [.27, 0], [.45, 0], [.5, .15], [.57, 0], [.72, .04], [.8, 0], [.93, 0], [1, .16]]) g.addColorStop(s, `rgba(255,250,240,${a})`); cx.fillStyle = g; cx.fill();
    cx.lineWidth = Math.max(.7, R * .0011); for (let i = 0; i < 46; i++) { const r = R * (.985 - i * .0133); cx.strokeStyle = i % 11 === 10 ? 'rgba(0,0,0,.95)' : i % 2 ? 'rgba(255,255,255,.075)' : 'rgba(0,0,0,.5)'; cx.lineWidth = i % 11 === 10 ? R * .008 : R * .0016; cx.beginPath(); cx.arc(0, 0, r, 0, 7); cx.stroke(); }
    cx.lineWidth = R * .006; cx.strokeStyle = '#000'; cx.beginPath(); cx.arc(0, 0, R * .997, 0, 7); cx.stroke();
    const L = R * .347; cx.fillStyle = '#FFC21A'; cx.beginPath(); cx.arc(0, 0, L, 0, 7); cx.fill();
    if (lubang > .01) { cx.globalAlpha = lubang; cx.rotate(rot); cx.fillStyle = '#1E1B1C'; cx.font = `800 ${L * .145}px Shantell`; cx.textAlign = 'center'; cx.textBaseline = 'middle'; const t = 'NASRAH DIRA AULIKA  •  NANAS FM  •  '; for (let i = 0; i < t.length; i++) { cx.save(); cx.rotate(i / t.length * Math.PI * 2); cx.fillText(t[i], 0, -L * .8); cx.restore(); } cx.beginPath(); cx.arc(0, 0, L * .05, 0, 7); cx.fill(); cx.globalAlpha = 1; }
    cx.restore();
  }
  function cerita(p, dt) {
    const masuk = ruas(p, .085, .15); lyr.style.visibility = masuk > 0 ? 'visible' : 'hidden'; teks.style.visibility = masuk > 0 ? 'visible' : 'hidden'; if (!masuk) return; lyr.style.clipPath = masuk < 1 ? `circle(${Math.pow(masuk, 1.7) * Math.hypot(vw, vh) * .52}px at 50% 50%)` : '';
    const planet = halus(ruas(p, .15, .225)), akhir = ruas(p, .885, 1), ea = akhir * akhir * (3 - 2 * akhir), R1 = vh * (hp ? .62 : .82), yRim = vh * (hp ? .79 : .74);
    const R0 = 283 * 1.02 * Math.max(vw / 1212, vh / 756); let R = lerp(R0, R1, planet), x = vw / 2, y = lerp(vh / 2, yRim + R1, planet);
    const u = ruas(p, .225, .885) * NC, i = Math.min(NC - 1, u | 0), f = u - i, rot = (i + halus(ruas(f, 0, .5))) * JARAK - planet * 0, putar = rot + p * 3;
    if (ea > 0) { const Rz = Math.hypot(vw, vh) * 1.75; R = R1 * Math.pow(Rz / R1, ea); y = lerp(yRim + R1, vh / 2, Math.pow(ea, .55)); }
    piringan(x, y, R, -putar, 1 - ruas(akhir, .45, .85));
    const k = R / 283; foto.style.transform = `translate(${x - 606 * k}px,${y - 378 * k}px) scale(${k})`; kertas.style.opacity = ruas(planet, .02, .5);
    // Nanas
    const tampil = halus(ruas(planet, .55, 1)), tg = vh * (hp ? .31 : .5), lb = tg * 744 / 1074, kaki = y - R; dt = Math.min(dt, .05);
    const dr = rot - lama; lama = rot; if (Math.abs(dr) > 1e-5) { arahJ = Math.sign(dr); jrk += Math.abs(dr) * R; tunda = .16; } else tunda -= dt;
    let naik = 0; if (akhir > 0) jj.pakai('joget'); else if (tunda > 0) { const s = tg * .15; jj.pakai(LANGKAH[Math.floor(jrk / s) % 3]); naik = Math.abs(Math.sin(jrk / s * Math.PI)) * tg * .014; } else if (f >= .42 && u > .3) jj.pakai(C[i].pose); else jj.diam(dt);
    jj.n.style.width = lb + 'px'; jj.n.style.opacity = tampil; jj.n.style.transform = `translate(${x - lb / 2}px,${kaki - tg * .992 - naik + (1 - tampil) * 60 + R * .004}px) scale(${tunda > 0 && akhir <= 0 ? arahJ : 1},${1 - (tunda > 0 ? 0 : bob * .015)})`;
    for (const [n, at, of, m] of BND) { const t = at * JARAK + of * (hp ? 1.05 : 1.25) - rot, v = Math.abs(t) < 1.3 && m.naturalWidth; m.style.visibility = v ? 'inherit' : 'hidden'; if (!v) continue; const h = tg * UKUR[n] * 1.75, w = h * m.naturalWidth / m.naturalHeight; m.style.height = h + 'px'; m.style.opacity = tampil; m.style.transform = `translate(${x + Math.sin(t) * R}px,${y - Math.cos(t) * R}px) rotate(${t}rad) translate(${-w / 2}px,${-h * .975}px)`; }
    C.forEach((c, j) => { const q = u - j, a = Math.min(ruas(q, .28, .48), j === NC - 1 ? 1 - ruas(akhir, 0, .22) : 1 - ruas(q, 1.0, 1.14)); c.n.style.opacity = a; c.n.style.visibility = a > 0 ? 'inherit' : 'hidden'; c.n.style.transform = `translateY(${q < .7 ? (1 - halus(a)) * 34 : -(1 - halus(a)) * 34}px)`; });
  }

  /* ---------- ukuran + putaran utama ---------- */
  let progres = 0, tt = 0;
  function ukur() { vw = layar.clientWidth; vh = layar.clientHeight; hp = innerWidth <= 820; hs = hp ? vh * .67 : vh; S = Math.max(vw / W, hs / H); dpr = Math.min(devicePixelRatio || 1, 1.5); cv.width = vw * dpr; cv.height = vh * dpr;
    const k = $('#kontak'), kw = k.clientWidth, kh = hp ? 480 : k.clientHeight, s = Math.max(kw / W, kh / H); $('#pg2').style.transform = `translate(${hp ? kw / 2 - 436 * s : Math.min(0, (kw - W * s) * .3)}px,${kh - H * s}px) scale(${s})`; }
  function lukis(dt) {
    const r = film.getBoundingClientRect(); progres = jepit(-r.top / (r.height - vh)); const p = progres;
    if (r.bottom > 0) {
      const z = ruas(p, 0, .15), e = z * z * (3 - 2 * z), zo = Math.pow(hp ? 13 : 9, e); pg.style.visibility = p > .155 ? 'hidden' : 'visible';
      if (p < .16) { gerakNanas(dt); camF = lerp(camF, N.x, jepit(dt * 3.2)); kamera(zo, halus(ruas(p, 0, .11))); alat.style.pointerEvents = p > .03 ? 'none' : ''; }
      $('.papan-hp').style.transform = `translateY(${ruas(p, 0, .05) * 105}%)`; cerita(p, dt);
      const amp = Musik.hidup() ? bob : 0; HRF.forEach((h, i) => h.style.transform = amp > .02 ? `translateY(${-amp * (hp ? 5 : 9) * (i % 2 ? 1 : .35)}px) rotate(${amp * (i % 2 ? 2 : -2)}deg)` : '');
    }
    lain(dt); if ((tt -= dt) < 0) { tt = .08; tema(); }
  }

  /* ---------- mixer ---------- */
  const dj = new Nanas($('#dj'), ['diam', 'kedip', 'dj', 'nyanyi', 'gitar', 'joget']), FD = {};
  ISI.mixer.forEach(m => { const k = el('div', 'kanal'), id = 'f-' + m.track; k.innerHTML = `<label for="${id}"></label><div class="jalur"><input id="${id}" type="range" min="0" max="100" value="0" aria-orientation="vertical"></div><p></p>`; $('label', k).textContent = m.nama; $('p', k).textContent = m.isi; $('#fader').append(k); const i = $('input', k), j = $('.jalur', k); j.style.setProperty('--v', 0); i.addEventListener('input', () => { Musik.set(m.track, i.value / 100); fokus = m.track; }); FD[m.track] = [i, j]; });
  let fokus = null; $('#mix-semua').onclick = () => { Musik.semua(.85); fokus = null; }; $('#mix-mati').onclick = () => { Musik.semua(0); fokus = null; };
  const tS = $('#suara'), tT = $('#suara-t'), bar = $$('.bar i'), AWAL = innerWidth <= 820 ? 'Musik' : 'Nyalain musik'; tT.textContent = AWAL;
  Musik.ubah(n => {
    for (const t in FD) { const [i, j] = FD[t]; if (document.activeElement !== i || Math.abs(i.value / 100 - n[t]) > .02) i.value = Math.round(n[t] * 100); j.style.setProperty('--v', n[t]); }
    for (const k in ISI.alat) if (ISI.alat[k].track) { const on = n[ISI.alat[k].track] > .02; GRS[k].classList.toggle('nyala', on); TBL[k].classList.toggle('nyala', on); TBL[k].setAttribute('aria-pressed', on); }
    const j = Musik.jumlah(), h = Musik.hidup(); root.classList.toggle('pesta', j === 6 && h); tT.textContent = !j ? AWAL : Musik.bisu() ? 'Suara mati' : innerWidth <= 820 ? `${j}/6 nyala` : `${j} dari 6 nyala`; tS.setAttribute('aria-pressed', h);
  });
  tS.onclick = () => { if (!Musik.jumlah()) { Musik.bisu(false); ['drum', 'keys', 'bass'].forEach(t => Musik.set(t, .85)); } else Musik.bisu(!Musik.bisu()); };

  /* ---------- demo tape ---------- */
  const D = ISI.demo, k3 = $('#k3d'), dn = new Nanas($('#demo-n'), [...new Set(D.map(d => d.pose))]), rak = $('#rak'); let di = 0, ds = 'a', gigi = [];
  const aman = t => t.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  const kaset = (d, s) => { const g = x => `<g transform="translate(${x} 336)"><circle r="54" fill="#FBF8F2" stroke="#1E1B1C" stroke-width="9"/><g class="gigi">${[0, 60, 120, 180, 240, 300].map(a => `<path d="M0 -50V-29" stroke="#1E1B1C" stroke-width="13" stroke-linecap="round" transform="rotate(${a})"/>`).join('')}<circle r="50" fill="none"/></g></g>`;
    return `<svg viewBox="0 0 1000 640" aria-hidden="true"><path d="M42 26C300 14 700 16 958 24c18 2 24 14 24 30 6 180 2 360-4 532-2 18-12 26-28 28-300 8-600 6-906 2-18-2-26-12-26-28C12 410 14 232 20 52c0-16 8-24 22-26z" fill="${d.warna}" stroke="#0c0a0b" stroke-width="13"/><path d="M92 84c270-9 548-9 818-2 14 2 18 8 18 20l-2 356c0 14-6 20-20 20-270 6-544 6-812 2-14 0-20-8-20-20l-2-354c0-14 8-20 20-22z" fill="#FBF8F2" stroke="#1E1B1C" stroke-width="9"/><path d="M130 206H870" stroke="#1E1B1C" stroke-width="5"/><text x="136" y="172" font-family="Shantell" font-weight="800" font-size="${Math.min(68, 1010 / d.judul.length)}" fill="#1E1B1C">${aman(d.judul)}</text><text x="136" y="444" font-family="Shantell" font-weight="800" font-size="60" fill="#1E1B1C">${s}</text><rect x="250" y="246" width="500" height="180" rx="84" fill="${d.warna}" stroke="#1E1B1C" stroke-width="9"/><path d="M412 288h176v96H412z" fill="#1E1B1C"/>${g(334)}${g(666)}<path d="M236 616l34-88c160-6 300-6 462 0l34 88" fill="none" stroke="#1E1B1C" stroke-width="9" stroke-linejoin="round"/><g fill="#1E1B1C"><circle cx="330" cy="572" r="13"/><circle cx="670" cy="572" r="13"/><circle cx="66" cy="70" r="10"/><circle cx="934" cy="70" r="10"/><circle cx="66" cy="570" r="10"/><circle cx="934" cy="570" r="10"/></g></svg>`; };
  D.forEach((d, i) => { const b = el('button'); b.type = 'button'; b.textContent = d.judul; b.style.setProperty('--w', d.warna); b.onclick = () => { if (i === di) return; Musik.efek('kaset'); buka(i); }; rak.append(b); });
  function sisi(s) { ds = s; k3.classList.toggle('b', s === 'b'); $('#d-isi').textContent = D[di][s]; $$('.ab button').forEach(b => b.setAttribute('aria-selected', b.dataset.s === s)); }
  function buka(i) { di = i; const d = D[i]; $('#demo').style.setProperty('--w', d.warna); $('.muka').innerHTML = kaset(d, 'A'); $('.balik').innerHTML = kaset(d, 'B'); gigi = $$('.gigi', k3); $('#d-untuk').textContent = 'Ide buat ' + d.untuk; $('#d-judul').textContent = d.judul; dn.pakai(d.pose); [...rak.children].forEach((b, j) => b.setAttribute('aria-pressed', j === i)); sisi('a'); if (!TENANG && window.gsap) gsap.fromTo('.pemutar', { y: 60, rotate: -4 }, { y: 0, rotate: 0, duration: .7, ease: 'back.out(1.8)' }); }
  $$('.ab button').forEach(b => { b.onclick = () => { if (b.dataset.s === ds) return; Musik.efek('kaset'); sisi(b.dataset.s); }; b.onkeydown = e => { if (/Arrow(Left|Right)/.test(e.key)) { const o = $$('.ab button').find(x => x !== b); o.focus(); o.click(); } }; }); k3.onclick = () => { Musik.efek('kaset'); sisi(ds === 'a' ? 'b' : 'a'); }; k3.style.cursor = 'pointer'; buka(0);

  /* ---------- photobox ---------- */
  const E = ISI.ekspresi, pbn = new Nanas($('#pb-n'), E.map(e => e[0])), WL = ['#FFC21A', '#6CC4AE', '#FBF8F2', '#B9A7E6'], sc = $('#strip'), sx = sc.getContext('2d'), FT = []; let lt = 0;
  E.forEach(([p, n], i) => { const b = el('button'); b.type = 'button'; b.setAttribute('aria-label', n); b.title = n; b.setAttribute('aria-pressed', !i); const m = new Image(); m.src = URLP[p]; m.alt = ''; b.append(m); b.onclick = () => { pbn.pakai(p); $$('#eks button').forEach(x => x.setAttribute('aria-pressed', x === b)); if (!TENANG) gsap.fromTo('#pb-n', { scaleY: .93, scaleX: 1.05 }, { scaleY: 1, scaleX: 1, duration: .5, ease: 'elastic.out(1.1,.45)' }); }; $('#eks').append(b); });
  WL.forEach((w, i) => { const b = el('button'); b.type = 'button'; b.setAttribute('aria-label', 'Latar ' + (i + 1)); b.setAttribute('aria-pressed', !i); b.style.setProperty('--w', w); b.onclick = () => { lt = i; $('#kaca').style.setProperty('--lw', w); $$('#latar button').forEach(x => x.setAttribute('aria-pressed', x === b)); }; $('#latar').append(b); });
  function gambarStrip() {
    sx.fillStyle = '#FBF8F2'; sx.fillRect(0, 0, 420, 1240); for (let i = 0; i < 3; i++) { const y = 28 + i * 364, f = FT[i]; sx.save(); sx.beginPath(); sx.rect(28, y, 364, 344); sx.clip(); sx.fillStyle = f ? f.w : '#E4DED6'; sx.fillRect(28, y, 364, 344); if (f) { const h = 560, w = h * 744 / 1074; sx.drawImage(pbn.i[f.p], 210 - w / 2, y + 26, w, h); } sx.restore(); sx.lineWidth = 7; sx.strokeStyle = '#1E1B1C'; sx.strokeRect(28, y, 364, 344); }
    sx.fillStyle = '#1E1B1C'; sx.textAlign = 'center'; sx.font = '800 54px Shantell'; sx.fillText('nanas fm', 210, 1190);
  }
  $('#jepret').onclick = () => { if (FT.length > 2) FT.length = 0; FT.push({ p: pbn.p, w: WL[lt] }); Musik.efek('jepret'); gsap.fromTo('#kilat', { opacity: .95 }, { opacity: 0, duration: .5 }); gambarStrip(); if (!TENANG) gsap.fromTo(sc, { y: -14 }, { y: 0, duration: .5, ease: 'bounce.out' }); $('#jepret').textContent = FT.length === 3 ? 'Ulang dari awal' : `Jepret (${FT.length}/3)`; $('#simpan').disabled = FT.length < 3; };
  $('#simpan').onclick = () => { const a = el('a'); a.download = 'strip-nanas.png'; a.href = sc.toDataURL('image/png'); a.click(); };

  /* ---------- kontak ---------- */
  const n2 = new Nanas($('#nanas2'), ['diam', 'kedip', 'makasih', 'toa', 'dadah']), K = ISI.kontak, fm = $('#form'); let n2p = 'dadah', n2t = 3;
  ISI.butuh.forEach(b => { const l = el('label'), i = el('input'); i.type = 'checkbox'; i.name = 'butuh'; i.value = b; l.append(i, b); $('#butuh').append(l); });
  const pesan = () => { const d = new FormData(fm), n = d.get('nama').trim(), b = d.getAll('butuh'), p = d.get('pesan').trim(); return `Halo Nanas!${n ? ` Aku ${n}.` : ''}${b.length ? `\nLagi butuh: ${b.join(', ')}.` : ''}${p ? `\n${p}` : ''}`; };
  fm.addEventListener('focusin', () => { n2p = 'toa'; n2t = 2; });
  fm.onsubmit = e => { e.preventDefault(); n2p = 'makasih'; n2t = 5; window.open(`https://wa.me/${K.wa}?text=${encodeURIComponent(pesan())}`, '_blank', 'noopener'); $('#nota-info').textContent = K.wa ? 'WhatsApp kebuka. Tinggal pencet kirim.' : 'WhatsApp kebuka. Pilih kontaknya, lalu kirim.'; };
  $('#salin').onclick = async () => { const t = pesan(); try { await navigator.clipboard.writeText(t); } catch (_) { const a = el('textarea'); a.value = t; document.body.append(a); a.select(); document.execCommand('copy'); a.remove(); } n2p = 'makasih'; n2t = 4; $('#nota-info').textContent = 'Pesannya udah kesalin.'; };
  for (const [n, h] of [['Email', K.email && 'mailto:' + K.email], ['Instagram', K.instagram && 'https://instagram.com/' + K.instagram], ['TikTok', K.tiktok && 'https://tiktok.com/@' + K.tiktok], ['LinkedIn', K.linkedin]]) if (h) { const l = el('li'), a = el('a'); a.href = h; a.textContent = n; if (!h.startsWith('mailto')) { a.target = '_blank'; a.rel = 'noopener'; } l.append(a); $('#sosial').append(l); }

  /* ---------- gerak bagian lain ---------- */
  const terlihat = new Set(), io = new IntersectionObserver(l => l.forEach(e => e.isIntersecting ? terlihat.add(e.target.id) : terlihat.delete(e.target.id))); $$('main>section').forEach(s => io.observe(s));
  let gr = 0; function lain(dt) {
    const kr = Musik.keras(); root.style.setProperty('--keras', kr.toFixed(3)); bar.forEach((b, i) => b.style.height = 4 + (Musik.hidup() ? jepit(kr * [1.5, 2.3, 1.9, 1.2][i] * (.6 + bob * .5)) * 12 : 0) + 'px');
    const kc = `scale(${1 + bob * .012},${1 - bob * .022})`;
    if (terlihat.has('mixer')) { const j = Musik.hidup() ? Musik.jumlah() : 0; if (!j) dj.diam(dt); else dj.pakai(j === 6 ? 'joget' : fokus === 'vokal' && Musik.nilai.vokal ? 'nyanyi' : fokus === 'gitar' && Musik.nilai.gitar ? 'gitar' : 'dj'); dj.n.style.transform = kc; }
    if (terlihat.has('demo')) { gr += dt * (Musik.hidup() ? 95 : 32); gigi.forEach(g => g.style.transform = `rotate(${gr}deg)`); dn.n.style.transform = kc; }
    if (terlihat.has('kontak')) { n2t -= dt; if (n2t > 0) n2.pakai(n2p); else n2.diam(dt); n2.n.style.transform = `translateY(${-bob * 7}px)`; }
  }
  function taburan() { if (TENANG) return; const w = ['#FFC21A', '#2F7D4F', '#F2A7A3', '#FBF8F2', '#1E1B1C']; for (let i = 0; i < 46; i++) { const c = el('i'); const s = 8 + Math.random() * 12; c.style.cssText = `position:absolute;left:0;top:0;width:${s}px;height:${s * 1.7}px;border-radius:${s * .4}px;background:${w[i % 5]};pointer-events:none`; pg.append(c); const x = 101, y = 400; gsap.fromTo(c, { x, y, rotate: 0 }, { x: x + Math.random() * 760, rotate: Math.random() * 900 - 450, duration: 1.7, ease: 'power2.out' }); gsap.to(c, { keyframes: { y: [y, y - 120 - Math.random() * 280, 820] }, duration: 1.7, ease: 'none', onComplete: () => c.remove() }); } }

  /* ---------- scroll, header ---------- */
  gsap.registerPlugin(ScrollTrigger); let lenis = null;
  if (!TENANG && JUMP === null) { lenis = new Lenis({ lerp: .1 }); lenis.on('scroll', ScrollTrigger.update); }
  if (JUMP !== null) history.scrollRestoration = 'manual';
  function ke(s) { const t = $(s); if (!t) return; if (lenis) lenis.scrollTo(t, { duration: 1.4, force: true }); else t.scrollIntoView(); tutup(); }
  const hd = $('#atas'), bk = $('#buka'); const tutup = () => { hd.classList.remove('buka'); bk.setAttribute('aria-expanded', false); bk.textContent = 'Menu'; };
  bk.onclick = () => { const o = hd.classList.toggle('buka'); bk.setAttribute('aria-expanded', o); bk.textContent = o ? 'Tutup' : 'Menu'; }; addEventListener('keydown', e => { if (e.key === 'Escape') tutup(); });
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); ke(a.getAttribute('href')); history.replaceState(null, '', a.getAttribute('href')); }));
  const BAG = ['studio', 'tentang', 'pengalaman', 'mixer', 'pendidikan', 'kantor', 'playlist', 'photobox', 'kontak'].map(i => $('#' + i)), MN = $$('#menu a');
  function tema() { let s = BAG[0]; for (const b of BAG) if (b.getBoundingClientRect().top < 44) s = b; const t = s.dataset.tema; hd.classList.toggle('terang', t === 'gelap' || t === 'malam' || t === 'hijau' || (s.id === 'studio' && ((malam && progres < .09) || (progres > .912 && progres < .968)))); hd.classList.toggle('kepingan', s.id === 'kontak' || (s.id === 'studio' && progres < .09)); const id = s.id === 'studio' ? (progres > .12 ? 'cerita' : '') : s.id; MN.forEach(a => a.classList.toggle('sini', a.getAttribute('href') === '#' + id)); }
  let yl = scrollY; addEventListener('scroll', () => { const y = scrollY; if (Math.abs(y - yl) > 6) { hd.classList.toggle('naik', y > yl && film.getBoundingClientRect().bottom < 0); yl = y; } tema(); }, { passive: true }); addEventListener('resize', () => { ukur(); lukis(0); });
  if (!TENANG) for (const q of ['#tentang h2', '#pengalaman h2', '#mixer h2', '#pendidikan h2', '#kantor h2', '#playlist h2', '#photobox h2']) gsap.from(q, { yPercent: 40, rotate: -3, scrollTrigger: { trigger: q, start: 'top 95%', end: 'top 55%', scrub: .6 } });

  ukur(); let t0 = performance.now(); if (JUMP !== null) { N.x = N.tuju; scrollTo(0, +JUMP || 0); lama = 0; } if (TENANG) N.x = N.tuju;
  gsap.ticker.lagSmoothing(0); gsap.ticker.add(() => { const t = performance.now(), dt = Math.min(.1, (t - t0) / 1000); t0 = t; if (lenis) lenis.raf(t); Musik.tiap(); bob = bob > .01 ? bob * Math.pow(.0009, dt) : 0; lukis(dt); });
  const siap = Promise.all([document.fonts.load('800 40px Shantell'), ...$$('.panggung img').slice(0, 4).map(i => i.decode().catch(() => 0))]);
  siap.then(() => { ukur(); gambarStrip(); tema(); ScrollTrigger.refresh(); if (location.hash && JUMP === null) setTimeout(() => ke(location.hash), 80); setTimeout(() => { sapa = 1; bilang(ISI.sapaan[0], 4.2); N.diamT = 0; }, TENANG ? 100 : 1300); window.__ready = true; });
  window.__nanas = { N, pencet, sorot, setMalam };
})();
