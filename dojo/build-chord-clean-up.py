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
  "<script>/* the Dojo keeps no scores: the course's saving is switched off here */window.dguSave=function(){return false};window.dguStudent={who:function(){return null}};/* nothing is ever locked here */(function(){var no=function(){return false},later=function(){return Promise.resolve()};window.dguStages={PASS:70,NAMES:[],RULE:{},load:later,open:function(){return true},passed:no,unlocked:function(){return []},ask:no,add:no,scored:later,LOCK:function(){return ''},css:no,ready:no}})()</script>")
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
# no Practice or Audition anywhere in the Dojo (CJ Jan 2 2027: "We don't need a practice audition toggle for the tools in the dojo because those aren't being placed on some scoring dashboard"):
# the tool always runs what Diamonds calls Practice
r("const ASKMODE = false;", "const ASKMODE = false;") # the question itself is already off in the course (Dec 31); stop here if that changes
r("$('tog').hidden = nomicNow;", "$('tog').hidden = true;")
r("if (s.mode === 'record') P.mode = 'record';", "")
r("P.mode = nomicNow ? 'practice' : A.mode || 'practice';", "A.mode = P.mode = 'practice';")
r("<b>Practice</b><span>Pick each string", "<span>Pick each string")
r("['none', 'Practice without Score', '', PIC.none(w)]", "['none', 'Not plugged in', '', PIC.none(w)]")
r(" A Practice/Audition switch; Audition scores every chord in the key.", "")
# G flat uses B, not C flat (CJ Dec 7)
# the end of a round (CJ Jan 2 2027: "something more human, customized"): a title and a sentence from the round itself, and the next tool
r("const yay = praise(t), hl", "const yay = dojoSay(C, t, c => nm(c)), hl")
r("  $('fin').innerHTML = `<div class=\"sum\"><div class=\"tot big\">${r.length}<small>${r.length === 1 ?", "  $('fin').innerHTML = `<div class=\"dsay\"><p>${yay[0]}</p><span>${yay[1]}</span></div><div class=\"sum\"><div class=\"tot big\">${r.length}<small>${r.length === 1 ?")
r("  celebrate(yay);\n}\n// CJ Dec 26: on to the next chord", """  $('fin').insertAdjacentHTML('beforeend', dojoNext());
}
function dojoNext() { let pv = false; try { pv = /^\\/dojo-preview/.test(window.top.location.pathname); } catch (e) {} return `<a class="dnext" target="_top" href="https://www.dontgiveup.pro/${pv ? 'dojo-preview-' : ''}numbers-play-along">Next: Numbers Play Along <svg viewBox="0 0 20 14" width="16" height="11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 7h17M12.500 1.5 18 7l-5.500 5.5"/></svg></a>`; }
function dojoSay(C, t, nm) { // C = the chords of the round in key order: {s: score, w: its weakest turn, with the reason}
  const o = [...C].sort((a, b) => a.s - b.s), lo = o[0], hi = o[o.length - 1], one = C.length === 1, H = nm(hi), L = nm(lo), y = plain((lo.w.why || [])[0] || '').replace(/[.]$/, ''), same = hi.s - lo.s < 4;
  const l = one ? (t >= 90 ? [[`That ${H} is yours.`, 'Every string rang. Now put it next to another chord.'], [`${H} sounds like a record.`, 'Remember how your hand feels right now.']]
      : t >= 70 ? [[`Your ${H} is getting clean.`, `Almost there.${y ? ' One thing to fix: ' + y + '.' : ''}`], [`You can hear ${H} opening up.`, `${y ? 'Listen for this next time: ' + y + '.' : 'A little more pressure, right behind the fret.'}`]]
      : [[`${H} takes time. You gave it some.`, `${y ? 'Start with this: ' + y + '. ' : ''}Fix one string at a time.`], [`Stay with ${H}.`, `${y ? 'The thing to listen for: ' + y + '. ' : ''}Slow is fine.`]])
    : t >= 90 ? [['People would stop and listen to that.', same ? 'Every chord rang clean, and none of them fell behind.' : `${H} was the best of them, and even your lowest one, ${L}, held up.`], ['That’s what clean sounds like.', same ? 'You can trust every one of these chords.' : `${H} rang the clearest. Play a song with these.`]]
    : t >= 70 ? [['These chords are starting to ring.', `${H} sounded the best. ${L} is the next one to clean up.`], [`Your ${H} sounds good.`, `Bring ${L} up to meet it, and the whole song gets better.`]]
    : [['You listened to every string. That’s how they get clean.', hi.s >= 70 ? `${H} is already working. Give ${L} your next few minutes.` : `Start with just ${L}. One clean chord leads to the next.`], ['Buzz and all, this is how it gets better.', `${H} is your strongest so far. Take ${L} slowly, one string at a time.`]];
  turn = (turn + 1) % 9240; try { localStorage.setItem(TURN, turn); } catch (e) {} return l[turn % l.length];
}
// CJ Dec 26: on to the next chord""")
r(">Practice only ${two}</button>", ">Work on ${two}</button>")
r(">Practice all chords</button>", ">All chords</button>")
r(".nxs.allk{color", ".dsay{text-align:center;display:flex;flex-direction:column;gap:8px;align-items:center;animation:slead .5s ease-out both}.dsay p{margin:0;font-size:32px;font-weight:700;line-height:1.15;text-wrap:balance}.dsay span{max-width:540px;font:400 18px/1.45 var(--body)!important;color:#d8d0c4;text-wrap:balance}.dnext{display:inline-flex;align-items:center;gap:9px;min-height:44px;color:#18CEFB;font:600 17px var(--body)!important;text-decoration:none}.dnext:hover{text-decoration:underline;text-underline-offset:4px}@media (max-width:640px){.dsay p{font-size:25px}.dsay span{font-size:16px}}@media (min-width:601px){#tool:has(#fin:not([hidden])){zoom:calc(var(--zt,1)*.84);min-height:calc(100dvh/(var(--zt,1)*.84));height:auto}#tool:has(#fin:not([hidden])) #fin .ends{margin-top:12px}}.nxs.allk{color")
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
