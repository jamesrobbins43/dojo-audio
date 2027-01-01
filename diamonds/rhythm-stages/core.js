/* Rhythm tool: the listening and the scoring, no screen code in here, so tests/score.mjs can run it alone. */
const RH = (() => {
  /* THE COURSE (CJ Dec 31 2026). One place to change it. s = one bar of 8th notes: D = down strum, . = no strum. All down strums, all straight.
     Order: quarter notes, partial 8ths (combinations of "and"), full 8ths. 6/8 has only its six 8th notes. */
  const PATTERNS = [
    { id: 'q', n: 'Quarter Notes', s: 'D.D.D.D.', g: 0 },
    { id: 'a1', n: '1 + 2 3 4', s: 'DDD.D.D.', g: 1 }, { id: 'a3', n: '1 2 3 + 4', s: 'D.D.DDD.', g: 1 },
    { id: 'a13', n: '1 + 2 3 + 4', s: 'DDD.DDD.', g: 1 }, { id: 'a24', n: '1 2 + 3 4 +', s: 'D.DDD.DD', g: 1 },
    { id: 'a123', n: '1 + 2 + 3 + 4', s: 'DDDDDDD.', g: 1 }, { id: 'a234', n: '1 2 + 3 + 4 +', s: 'D.DDDDDD', g: 1 },
    { id: 'e', n: 'Full 8th Notes', s: 'DDDDDDDD', g: 2 },
    { id: 's', n: '6/8 Down Strums', s: 'DDDDDD', g: 3 } ];
  const COURSE = { pass: 70, stage1: 72, four: [80, 90, 100, 110, 120, 130, 140], six: [120, 130, 140], opens: 100, // 4/4 at 100 opens 6/8 and Stage 3. The 6/8 number counts 8th notes
    partials: { 1: 3, 2: 1, 3: 1 }, // how many of the six partial patterns open the full 8ths, per stage
    // the three play-alongs of Stage 3 (CJ): which section and track of the Diamonds play-alongs, by tempo
    plays: [{ id: '145', n: '1 4 5', part: 1, by: { 63: 0, 72: 1 } }, { id: '6m', n: '1 4 5 6m', part: 2, by: { 63: 0, 72: 1, 80: 2, 90: 3 } }, { id: '2m', n: '1 4 5 6m 2m', part: 3, by: { 63: 0, 80: 1 } }] };
  const PRACTICE_BARS = 4, AUDITION_BARS = 8;
  const count = (i, n) => n === 6 ? String(i + 1) : n === 8 ? (i % 2 ? '+' : String(i / 2 + 1)) : i % 4 ? ['', 'e', '+', 'a'][i % 4] : String(i / 4 + 1);
  /* The points of one strum by how far it lands from its spot. gap = the time between the two closest strums of the rhythm: the closer the notes, the stricter.
     Full up to a tenth of the gap (never over 50 ms), 0 from three tenths on (never over 150 ms). 8th notes at 72: 42 and 125 ms, at 100: 30 and 90, at 140: 21 and 64. */
  const win = gap => [Math.min(.05, gap * .1), Math.min(.15, gap * .3)];
  const pts = (d, gap) => { const a = Math.abs(d), [f, z] = win(gap); return a <= f ? 100 : a >= z ? 0 : 100 * (1 - ((a - f) / (z - f)) ** 1.3); };
  const gapOf = (pat, bpm) => { const at = [...pat].map((c, i) => c === '.' ? -1 : i).filter(i => i >= 0), n = pat.length; return Math.min(...at.map((x, k) => (at[k + 1] ?? at[0] + n) - x)) * 240 / bpm / n; };
  const med = l => { const a = [...l].sort((x, y) => x - y); return a.length ? a[a.length >> 1] : 0; };
  /* Finds strums. Every 5 ms the sound is split into 18 bands (300 Hz to 10 kHz, the click's own two tones left out) and each band is compared with the 40 ms before.
     A new strum makes most bands jump at once, also over a chord that still rings; ringing alone never does. */
  const FN = 1024, HOP = 256; let TW = null;
  function fft(re, im) { if (!TW) { TW = { c: new Float32Array(FN / 2), s: new Float32Array(FN / 2), w: new Float32Array(FN) }; for (let i = 0; i < FN / 2; i++) { TW.c[i] = Math.cos(2 * Math.PI * i / FN); TW.s[i] = -Math.sin(2 * Math.PI * i / FN); } for (let i = 0; i < FN; i++) TW.w[i] = .5 - .5 * Math.cos(2 * Math.PI * i / FN); }
    for (let i = 1, j = 0; i < FN; i++) { let b = FN >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { let t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; } }
    for (let len = 2; len <= FN; len <<= 1) { const h = len >> 1, st = FN / len; for (let i = 0; i < FN; i += len) for (let k = 0; k < h; k++) { const c = TW.c[k * st], q = TW.s[k * st], a = i + k, b = a + h, tr = re[b] * c - im[b] * q, ti = re[b] * q + im[b] * c; re[b] = re[a] - tr; im[b] = im[a] - ti; re[a] += tr; im[a] += ti; } } }
  const CLICK = [1175, 1760], NB = 18;
  // takes sound in pieces of any size, keeps one line of 18 band levels (dB) per 5 ms
  function ear(sr) { const D = [], buf = new Float32Array(FN), re = new Float32Array(FN), im = new Float32Array(FN), L = []; let n = 0, p1 = 0, p2 = 0, ds = 0, dn = 0;
    fft(re, im); const band = new Int8Array(FN / 2).fill(-1); for (let k = 1; k < FN / 2; k++) { const f = k * sr / FN; if (f < 300 || f >= 10000 || CLICK.some(c => Math.abs(f - c) < sr / FN * 2.6)) continue; band[k] = Math.floor(NB * Math.log(f / 300) / Math.log(10000 / 300)); }
    return { L, D, dt: HOP / sr, push(x) { for (let i = 0; i < x.length; i++) { const q = x[i] - 2 * p1 + p2; p2 = p1; p1 = x[i]; ds += q * q; if (++dn === HOP / 2) { D.push(Math.sqrt(ds / dn)); ds = dn = 0; } buf[n++] = x[i]; if (n < FN) continue;
      for (let j = 0; j < FN; j++) { re[j] = buf[j] * TW.w[j]; im[j] = 0; } fft(re, im); const v = new Float32Array(NB + 1); let all = 0;
      for (let k = 1; k < FN / 2; k++) if (band[k] >= 0) { const p = re[k] * re[k] + im[k] * im[k]; v[band[k]] += p; if (k * sr / FN > 1000) all += p; } for (let b = 0; b < NB; b++) v[b] = 10 * Math.log10(v[b] + 1e-7); v[NB] = Math.sqrt(all) / FN; L.push(v); buf.copyWithin(0, HOP); n = FN - HOP; } } }; }
  // line k is heard at k * dt + half a window
  const MID = sr => FN / 2 / sr;
  // how sharply the sound starts at line i: the pick on the strings, against the 40 ms before
  function sharp(D, i) { let h = 0; for (let k = 2 * i + 2; k <= 2 * i + 6; k++) { if (D[k] == null) break; let m = 1e-5; for (let j = 3; j <= 14; j++) if (k >= j && D[k - j] > m) m = D[k - j]; h = Math.max(h, D[k] / m); } return h; }
  function jump(L, i) { let s = 0, c = 0; for (let b = 0; b < NB; b++) { let m = -99; for (let j = 4; j <= 8; j++) if (i >= j && L[i - j][b] > m) m = L[i - j][b]; const v = L[i][b]; if (v < -60) continue; c++; s += Math.max(0, Math.min(18, v - m)); } return c > 4 ? s / c : 0; }
  // the click as it comes in through a microphone, band by band: the quietest of the count-in's beats, and the higher tone of beat 1 (T0 = beat 1 of bar 1, in the ear's own time), so strumming along with the count-in doesn't matter
  function leak(E, T0, beat) { const a = []; for (let q = 1; q <= 4; q++) { const v = new Float32Array(NB + 1).fill(-70); v[NB] = 0; for (let i = Math.max(0, Math.round((T0 - q * beat - .03) / E.dt)); i < Math.min(E.L.length, (T0 - q * beat + .3) / E.dt); i++) for (let b = 0; b <= NB; b++) v[b] = Math.max(v[b], E.L[i][b]); a.push(v); }
    const m = a[0].map((_, b) => Math.min(a[0][b], a[1][b], a[2][b])); return a[3][NB] < m[NB] * 5 ? m.map((v, b) => Math.max(v, a[3][b])) : m; }
  /* spots = the times a strum is expected (none = only clear strums). At a spot a soft start is enough; anywhere else it has to be a clear, loud one.
     Measured with CJ's takes: a ringing chord never gets past 1.2, 19 of 20 strums are over 1.6. */
  const SOFT = 1.35, CLEAR = 2.4;
  function strums(E, click = 0, from = 0, spots = null, reach = .15) { const L = E.L, F = new Float32Array(L.length), out = [], gap = Math.round(.085 / E.dt), floor = 1.5e-5;
    for (let i = from; i < L.length; i++) F[i] = jump(L, i) / 1.3 + Math.min(12, Math.max(0, sharp(E.D, i) - 1) / .3);
    for (let i = Math.max(1, from); i < F.length - 1; i++) { if (F[i] < SOFT || F[i] < F[i - 1] || F[i] < F[i + 1]) continue; let top = 0; for (let j = i; j < Math.min(L.length, i + 12); j++) top = Math.max(top, L[j][NB]); if (top < floor) continue;
      if (click) { let n = 0; for (let b = 0; b < NB; b++) { let v = -99; for (let j = i; j < Math.min(L.length, i + 6); j++) v = Math.max(v, L[j][b]); if (v > click[b] + 5) n++; } if (n < 6) continue; } // the click fills only a few bands; a strum, even a quiet muted one, is wider
      const q = out[out.length - 1], x = { t: i * E.dt + LAG, i, f: F[i], lv: top }; if (q && i - q.i < gap) { if (F[i] > q.f) out[out.length - 1] = x; continue; } out.push(x); }
    const m = med(out.filter(x => x.f >= CLEAR).map(x => x.lv)); return out.filter(x => spots && spots.some(t => Math.abs(t - x.t) <= reach) ? x.lv >= m * .1 : x.f >= CLEAR && x.lv >= m * .3); }
  const LAG = .006;
  /* pat = 'D.D.', bpm, bars; hits = strum times counted from beat 1 of bar 1. Every strum goes to the nearest spot of the grid. */
  const spots = (pat, bpm, bars) => { const sl = 240 / bpm / pat.length, o = []; for (let i = 0; i < pat.length * bars; i++) if (pat[i % pat.length] !== '.') o.push(i * sl); return o; }, reachOf = (pat, bpm) => Math.min(120 / bpm / pat.length, .15);
  function score(pat, bpm, bars, hits) {
    const n = pat.length, sl = 240 / bpm / n, gap = gapOf(pat, bpm), want = [], extra = [], reach = Math.min(sl * .5, .15);
    for (let b = 0; b < bars; b++) for (let i = 0; i < n; i++) if (pat[i] !== '.') want.push({ b, i, t: (b * n + i) * sl, d: null });
    const pairs = []; hits.forEach((h, k) => want.forEach((x, q) => { const d = h - x.t; if (Math.abs(d) <= reach) pairs.push([Math.abs(d), k, q]); }));
    pairs.sort((a, b) => a[0] - b[0]); const used = new Set();
    for (const [, k, q] of pairs) if (!used.has(k) && want[q].d == null) { used.add(k); want[q].d = hits[k] - want[q].t; }
    /* a slow rake across the strings can sound like two starts: what lies right beside a strum that counted belongs to it. CJ's own strums take about a tenth of a second */
    const own = [...used].map(k => hits[k]), side = Math.min(.16, sl * .45), end = bars * n * sl; hits.forEach((h, k) => { if (!used.has(k) && !own.some(t => Math.abs(t - h) < side) && h > -sl * .5 && h < end - sl * .5) extra.push({ b: Math.max(0, Math.floor(h / (n * sl))), i: h / sl % n, t: h }); });
    const got = want.filter(x => x.d != null), mean = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0;
    const spot = [...pat].map((c, i) => { if (c === '.') return null; const l = want.filter(x => x.i === i), h = l.filter(x => x.d != null); return { i, n: l.length, hit: h.length, d: h.length ? mean(h.map(x => x.d)) : null, v: Math.floor(mean(l.map(x => x.d == null ? 0 : pts(x.d, gap)))) }; });
    const cost = extra.length / want.length, on = mean(got.map(x => pts(x.d, gap)));
    return { gap, want, extra, spot, heard: hits.length, missed: want.length - got.length, lean: mean(got.map(x => x.d)),
      onBeat: Math.floor(on), right: Math.max(0, Math.floor(100 * (got.length / want.length - cost))),
      total: Math.max(0, Math.floor(mean(want.map(x => x.d == null ? 0 : pts(x.d, gap))) - 60 * cost)) };
  }
  // the ONE thing to work on
  function tip(r, pat) {
    const n = pat.length, W = r.want.length, at = i => { const c = count(i, n); return /\d/.test(c) ? 'beat ' + c : 'the ' + ({ '+': '\u201cand\u201d', e: '\u201ce\u201d', a: '\u201ca\u201d' })[c] + ' of ' + (Math.floor(i / (n / 4)) + 1); };
    const worst = r.spot.filter(Boolean).reduce((a, b) => b.v < a.v ? b : a);
    if (r.missed > W * .5) return ['Most of the strums were missing.', 'Listen to the rhythm first, then try it again.'];
    if (r.extra.length > W * .12 && r.extra.length >= r.missed) return ['You strummed where it should ring.', 'Leave the empty spots empty.'];
    if (r.missed > W * .08) { const m = r.spot.filter(Boolean).reduce((a, b) => b.hit / b.n < a.hit / a.n ? b : a); return ['A few strums were missing.', 'Watch ' + at(m.i) + '.']; }
    if (Math.abs(r.lean) > .028 && r.total < 95) return r.lean < 0 ? ['You\u2019re rushing a little.', 'Relax and wait for the click.'] : ['You\u2019re a little behind the click.', 'Start each strum a touch sooner.'];
    if (r.total >= 90) return ['Right in the pocket.', 'That was steady.'];
    if (worst.d != null && Math.abs(worst.d) > .02) return [at(worst.i)[0].toUpperCase() + at(worst.i).slice(1) + ' lands ' + (worst.d < 0 ? 'early.' : 'late.'), 'Count out loud while you strum.'];
    return ['Your strums move around a little.', 'Count out loud while you strum.'];
  }
  return { PATTERNS, COURSE, win, gapOf, PRACTICE_BARS, AUDITION_BARS, count, pts, ear, strums, leak, spots, reachOf, score, tip, med };
})();
/* runs beside the sound: hands the guitar over in small pieces (the louder one of two channels) */
const RH_WORKLET = `class R extends AudioWorkletProcessor{constructor(){super();this.b=new Float32Array(1024);this.n=0;this.t=0;this.l=[0,0]}
process(i){const c=i[0];if(!c||!c[0])return true;for(let q=0;q<2;q++)if(c[q]){let m=0;for(const v of c[q])m=Math.max(m,Math.abs(v));this.l[q]=Math.max(m,this.l[q]*.9995)}const x=c[1]&&this.l[1]>this.l[0]*1.5?c[1]:c[0];
if(!this.n)this.t=currentTime;this.b.set(x,this.n);this.n+=x.length;if(this.n>=1024){this.port.postMessage({t:this.t,x:this.b.slice()});this.n=0}return true}}registerProcessor('dgu-rhythm',R)`;
