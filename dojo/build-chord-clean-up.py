#!/usr/bin/env python3
"""Chord Clean-up = the Diamonds Step 1 tool (as CJ chose Dec 7 2026), renamed, without what belongs to the course:
no step names, no sign-in, nothing sent to the Diamonds dashboard, its own saved settings.
Usage: build-chord-clean-up.py <diamonds/launch/paid/step1.html> <dojo/chord-clean-up.html>   (stops if the source isn't as expected)"""
import sys, re
s = open(sys.argv[1], encoding='utf-8').read()
def r(a, b, n=1):
    global s
    c = s.count(a)
    if c != n: raise SystemExit(f'{c} x {a[:90]}')
    s = s.replace(a, b)
r("""<script>window.DGU_LAUNCH=true</script><script>try{if(parent===top&&!localStorage.getItem('dgu-token'))top.location.replace('/diamonds-dashboard')}catch(e){}</script>""",
  "<script>/* the Dojo keeps no scores: the course's saving is switched off here */window.dguSave=function(){return false};window.dguStudent={who:function(){return null}}</script>")
r('<title>Step 1: Pitch</title>', '<title>Chord Clean-up</title>')
r("const LS = 'dgu-s1-simple';", "const LS = 'dgcq-simple';")
r("'dgu-s1-simple'", "'dgcq-simple'"); r("KEY = 'dgu-s1-photo'", "KEY = 'dgcq-photo'")
r("localStorage.getItem('dgu-course')", "localStorage.getItem('dgcq-course')"); r("localStorage.setItem('dgu-course'", "localStorage.setItem('dgcq-course'")
r("<script>dguWalk.demo('pitch')</script>", '')
r(" <span>Only Audition scores go to your dashboard.</span>", '')
r("const FREELY = 'No scores are sent.';", "const FREELY = 'Take your time.';")
r("const LINK = true;", "const LINK = false;")
r('<nav id="step" aria-label="Steps"></nav>', '''<nav id="step" aria-label="Steps" hidden></nav>
<a class="dj" id="shome" target="_top" href="/members"><svg viewBox="0 0 20 14" width="16" height="11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 7H2M7.5 1.5 2 7l5.5 5.5"/></svg>Dojo</a><div class="dj" id="sname">Chord Clean-up</div>
<script>try{if(/^\\/dojo-preview/.test(parent.location.pathname))document.getElementById('shome').href='/dojo-preview'}catch(e){}</script>''')
r("  $('qs').innerHTML = `<h2>${s.id === 'mic' && which", "  $('qs').innerHTML = `${lead()}<h2>${s.id === 'mic' && which")
r("function draw() {", """let led = false; // the impact line comes once, above the first question
const lead = () => { if (led || at) { led = true; return ''; } led = true; return `<p class="lead">${'Make every chord ring out clean.'.split(' ').map((w, i) => `<i style="--i:${i}">${w}</i>`).join(' ')}</p>`; };
function draw() {""")
# G flat uses B, not C flat (CJ Dec 7)
if "SND[11] = 'Cb'" in s: s = re.sub(r"if \(k === 6\) \{[^}]*SND\[11\] = 'Cb'; \}", "/* B, not C flat, in G flat (CJ Dec 7) */", s)
i = s.rindex('</style></head><body>') if '</style></head><body>' in s else s.rindex('</style></head>')
s = s[:i] + """
/* Dojo */
#step{display:none!important}#sname{position:fixed;z-index:3;top:18px;left:0;right:0;text-align:center;font-size:17px;font-weight:600;letter-spacing:.02em;line-height:1.2;color:var(--muted);pointer-events:none}
#shome{position:fixed;z-index:4;left:18px;top:8px;display:flex;align-items:center;gap:9px;border-radius:12px;padding:11px 12px;font:600 14.5px/1.2 var(--body)!important;color:#978e82;text-decoration:none}#shome:hover{background:#1c1c1c;color:var(--fg)}
body:has(#tool:not([hidden])) .dj{display:none}@media (max-width:640px){#shome{left:4px}}
#qs .lead{margin:0 0 14px;max-width:560px;font-size:31px;font-weight:700;line-height:1.15;text-wrap:balance}#qs .lead i{font-style:normal;display:inline-block;opacity:0;animation:sword .6s ease-out both;animation-delay:calc(.12s + var(--i)*.09s)}
#qs .lead~*{animation:slead .7s .9s ease-out both}@keyframes sword{from{opacity:0;transform:translateY(.45em)}to{opacity:1;transform:none}}@keyframes slead{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@media (max-width:640px){#qs .lead{font-size:27px}}@media (prefers-reduced-motion:reduce){#qs .lead i{opacity:1}}
""" + s[i:]
for bad in ('/diamonds-dashboard', 'top.location.replace'):
    for m in re.finditer(re.escape(bad), s): print('still there:', s[max(0, m.start()-60):m.start()+40].replace('\n', ' '))
open(sys.argv[2], 'w', encoding='utf-8').write(s)
