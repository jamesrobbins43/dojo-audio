// plays CJ's recorded chords in every rhythm, with known timing, and checks what the tool finds. node tests/score.mjs
import fs from 'fs'; import { execFileSync } from 'child_process';
const RH = new Function(fs.readFileSync(new URL('../core.js', import.meta.url), 'utf8') + ';return RH')();
const DIR = '/mnt/project-files/test-recordings/takes/', SR = 48000;
const wav = f => { const b = execFileSync('ffmpeg', ['-v', 'error', '-i', f, '-ac', '1', '-ar', SR, '-f', 'f32le', '-'], { maxBuffer: 1e9 }); return new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.length)); };
const names = process.env.DRIVEN ? ['54_G_medium_driven', '55_Am_medium_driven', '57_C_medium_driven', '58_D_medium_driven', '59_Em_medium_driven'] : ['03_G_hard_clean', '12_C_hard_clean', '15_D_hard_clean', '02_G_medium_clean', '18_Em_hard_clean'];
// CJ's single strums ring from low to high in about a tenth of a second. A rhythm strum is quicker, so the sound of the pick on each string is squeezed into 25 ms; the string that sounds last is the moment that counts
const clips = names.map(n => { const c = wav(DIR + n + '.wav'), A = Math.round(.5 * SR), y = new Float32Array(c.length - A), W = Math.round(.014 * SR);
  const b = Math.round(.8 * SR), lead = Math.round(.025 * SR); for (let i = 0; i + b < c.length && i + lead < y.length; i++) y[i + lead] += c[b + i] * Math.min(1, i / 96);
  for (let k = 0; k < 6; k++) { let best = 0, at = 0; const from = A + k * .024 * SR | 0; for (let i = from; i < from + .024 * SR; i++) { const d = Math.abs(c[i] - 2 * c[i - 1] + c[i - 2]); if (d > best) { best = d; at = i; } } const to = Math.round(k * .005 * SR); for (let i = 0; i < W; i++) if (to + i < y.length) y[to + i] += (c[at - 48 + i] - c[at - 48 + i - 24]) * Math.min(1, i / 24) * (1 - i / W); }
  // MUTED=1: the warm-up. No recording of fully muted strings exists, so CJ's strum is choked: what is left is mostly the pick. MUTED=slow: the slow rake as CJ played it, then choked. LEVEL = how loud
  const M = process.env.MUTED; if (M) { const g = +(process.env.LEVEL || .3); if (M === 'slow') { y.fill(0); const l = Math.round(.075 * SR); for (let i = 0; i < y.length && A - l + i + .1 * SR < c.length; i++) y[i] = c[Math.round(A - .0 * SR) + i] || 0; } const hold = (M === 'slow' ? .1 : .028) * SR; for (let i = 0; i < y.length; i++) y[i] *= g * (i < hold ? 1 : Math.exp(-(i - hold) / (.022 * SR))); }
  return y; });
// an up strum catches mostly the high strings
const hp = x => { const y = new Float32Array(x.length), a = 1 / (1 + 6.283 * 500 / SR); let py = 0, px = 0; for (let i = 0; i < x.length; i++) { py = a * (py + x[i] - px); px = x[i]; y[i] = py; } return y; }, ups = clips.map(hp);
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, gs = () => Math.sqrt(-2 * Math.log(rnd())) * Math.cos(6.283 * rnd());
function render(pat, bpm, bars, o = {}) { const n = pat.length, sl = 240 / bpm / n, T0 = 4 * 60 / bpm + .5, x = new Float32Array(Math.ceil((T0 + bars * n * sl + 2) * SR)), ev = [];
  for (let b = 0; b < bars; b++) for (let i = 0; i < n; i++) { let c = pat[i]; const ghost = c === '.' && o.ghost && rnd() < o.ghost; if (c === '.' && !ghost) { if (o.extra && rnd() < o.extra) c = 'D'; else continue; } if (o.miss && rnd() < o.miss) continue;
    ev.push({ up: c === 'U', t: T0 + (b * n + i) * sl + (o.lean || 0) - .025 + (o.jit || 0) * gs(), g: ghost ? .06 : (c === 'U' ? .8 : 1) * (.8 + .4 * rnd()) }); }
  ev.forEach((e, k) => { const c = (e.up ? ups : clips)[o.chord ?? Math.floor(k / 8) % clips.length], s0 = Math.round(e.t * SR), next = ev[k + 1] ? Math.round(ev[k + 1].t * SR) : 1e12;
    for (let i = 0; i < c.length; i++) { const p = s0 + i; if (p < 0 || p >= x.length) continue; const f = p < next ? 1 : Math.max(0, 1 - (p - next) / (SR * .012)); if (!f) break; x[p] += c[i] * e.g * f; } });
  if (o.drive) for (let i = 0; i < x.length; i++) x[i] = Math.tanh(x[i] * o.drive) * .4;
  if (o.click) for (let q = -4; q < bars * 4; q++) for (let i = 0; i < 2400; i++) { const p = Math.round((T0 + q * 60 / bpm) * SR) + i; x[p] += o.click * Math.sin(6.28319 * ((q + 4) % 4 ? 1175 : 1760) * i / SR) * Math.exp(-i / SR * 90) * (i < 288 ? .5 - .5 * Math.cos(Math.PI * i / 288) : 1); }
  if (o.noise) for (let i = 0; i < x.length; i++) x[i] += o.noise * gs();
  return { x, T0 }; }
const env = x => { const E = RH.ear(SR); E.push(x); return E; };
const CASES = { good: { jit: .008 }, ok: { jit: .025 }, sloppy: { jit: .05 }, early: { jit: .01, lean: -.05 }, late: { jit: .01, lean: .06 }, missing: { jit: .008, miss: .25 }, extra: { jit: .008, extra: .4 }, ghosts: { jit: .008, ghost: .6 }, drive: { jit: .008, drive: 4 }, micclick: { jit: .008, click: .3, noise: .001 }, silent: { miss: 1, click: .3, noise: .001 } };
const only = process.argv[2]; for (const [k, o] of Object.entries(CASES)) if (!only || only.split(',').includes(k)) for (const p of RH.PATTERNS) { const bpm = k === 'good' ? 88 : 74, r0 = render(p.s, bpm, 8, o), E = env(r0.x), h = RH.strums(E, RH.leak(E, r0.T0, 60 / bpm), 0, RH.spots(p.s, bpm, 8).map(t => t + r0.T0), RH.reachOf(p.s, bpm)).map(h => h.t - r0.T0), r = RH.score(p.s, bpm, 8, h);
  console.log(k.padEnd(9), p.id.padEnd(9), 'total', String(r.total).padStart(3), 'beat', String(r.onBeat).padStart(3), 'right', String(r.right).padStart(3), 'miss', r.missed, 'extra', r.extra.length, 'lean', (r.lean * 1000).toFixed(0), '|', RH.tip(r, p.s).join(' ')); }
