"""python3 band.py <newest step4.html> <out.html>: a copy of Step 4 where they play along from memory AND get a rhythm score. Every anchor must be there exactly once."""
import pathlib, sys
R = pathlib.Path(__file__).resolve().parent; s = open(sys.argv[1]).read()
def r(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a[:90]); s = s.replace(a, b)
i = s.index('</head><body>'); s = s[:i] + '<style>' + (R/'band.css').read_text() + '</style>' + s[i:]
r("<script>\n(() => {\nconst $ = id => document.getElementById(id", "<script>\n" + (R/'core.js').read_text() + (R/'band-add.js').read_text() + "</script>\n<script>\n(() => {\nconst $ = id => document.getElementById(id")
r("LS = 'dgu-s3-simple'", "LS = 'dgu-rh-simple'")
# the engine: where the band's beats are in the running play-along
r("window.DGU3={ on:{},", "window.DGU3={ grid(){ const it=S&&S.items.find(x=>x.type==='play'); return it?{t0:it.start+PLAY_OFFSET,beat:it.beat,bars:NB(it.pr),off:clipBeats(it)}:null; }, on:{},")
# top bar: RHYTHM and the key, no steps
i = s.index("  $('step').innerHTML = PAGES.map("); j = s.index("  // CJ Dec 26: a diamond just left of the tabs", i); s = s[:i] + "  $('step').innerHTML = `<b class=\"rt\">RHYTHM</b><span class=\"rk\">${RHB.title}</span>`; $('step').setAttribute('aria-label', 'Rhythm');\n" + s[j:]
r("$('step').addEventListener('click', e => {", '''document.addEventListener('click', e => { const a = window.RH_CLOSE && e.target.closest('a[target=_top]'); if (a) { e.preventDefault(); stop(); window.RH_CLOSE(); } }, true); $('step').querySelector('.dash svg').outerHTML = '<svg viewBox="0 0 34 26" width="34" height="26" fill="#18CEFB" aria-hidden="true"><rect width="6" height="26" rx="3"/><rect x="9" y="10" width="6" height="16" rx="3" opacity=".55"/><rect x="18" width="6" height="26" rx="3"/><rect x="27" y="10" width="6" height="16" rx="3" opacity=".55"/></svg>'; $('step').addEventListener('click', e => {''')
r(' <div id="note" role="status" hidden></div>', ' <div id="rh" class="pl"></div>\n <div id="note" role="status" hidden></div>')
# always the play-along; the key and the chord kind come from the tab
r("aud = () => A.mode === 'record'; p.when = aud; delete md.when;", "aud = () => true; p.when = aud; md.when = () => false; if (RHO.key) STEPS.filter(s => s.id === 'sec' || s.id === 'key').forEach(s => { s.when = () => false; });")
r("  if (hand) return drawHand();\n", "")
r("P.mode = A.mode || 'practice';", "P.mode = 'record';")
r("function asked() {\n", "function asked() {\n  if (RHO.key) return { key: KEYS.indexOf(RHO.key), sec: RHO.kind === 'triad' ? 'triad' : 'anchor' };\n")
r("P.mode = b.dataset.m; remember();", "if (window.RH_PRACTICE) { stop(); return RH_PRACTICE(RHB.pat.id); } return;")
r("const ONCE = D.once = 'Strum once on each chord change and let it ring.';", "const ONCE = D.once = `Strum ${RHB.pat.n} all the way through.`;")
r("D.on.playing = () => {", "$('rh').innerHTML = RHB.cells();\nD.on.playing = () => { RHB.begin(D);")
# nothing goes to Step 4's scores
r("function keep(o) {\n", "function keep(o) { return; // the rhythm copy never saves as Step 4\n"); r("function keep7(total) { // an Audition is over\n", "function keep7(total) { return;\n")
r("function pause() { if (window.DGU_DAILY) return;", "function pause() { return;")
# the score: Rhythm first, Memory beside it
r("  const C = r.chords, hl = hilo(", """  { const q = RHB.end(D, D.CAL ?? .012), c = RHB.col, m = r.notes ?? 0; if (!q) { $('fin').innerHTML = `<div class="work">I didn\\u2019t hear your strums. Turn your guitar up a little and try again.</div>${ends}`; low7(); return; } RHB.keep(q.total); const tp = RH.tip(q, RHB.pat.s).map(t => t.replace('click', 'band').replace('Try it a little faster.', 'Try the next play-along.').replace('Listen to the rhythm first, then try it at a slower speed.', 'Practice this rhythm with the click first.'));
    $('fin').innerHTML = `<div class="rn"><div class="s"><div class="p"><div class="big" style="color:${c(q.total)}">${q.total}<small>%</small></div><span>Rhythm</span></div><div class="p"><b style="color:${c(q.onBeat)}">${q.onBeat}</b><span>On the beat</span></div><div class="p"><b style="color:${c(q.right)}">${q.right}</b><span>Right strums</span></div><div class="p"><b style="color:${c(m)}">${m}</b><span>Memory</span></div></div><h3>${tp[0]}</h3><p>${tp[1]}</p>${RHB.cells(q.spot)}</div>${ends}<a class="dash" href="/diamonds-dashboard" target="_top"><svg viewBox="0 0 20 14" width="16" height="11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 7H2M7.5 1.5 2 7l5.5 5.5"/></svg>Dashboard</a>`; low7(); return celebrate(praise(q.total)); }
  const C = r.chords, hl = hilo(""")
open(sys.argv[2], 'w').write(s); print(len(s))
