"""python3 band.py: ../rhythm/band.html (a copy of Diamonds Step 4 with a rhythm score) -> band.html, the play-along of Stage 3:
one chosen play-along at one tempo, one rhythm, and two scores that both have to pass. Every anchor must be there exactly once."""
import pathlib
R = pathlib.Path(__file__).resolve().parent; O = R.parent/'rhythm'; s = (O/'band.html').read_text()
def r(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a[:90]); s = s.replace(a, b)
i = s.index("/* Rhythm tool: the listening and the scoring"); j = s.index("</script>", i); s = s[:i] + (R/'core.js').read_text() + (R/'band-add.js').read_text() + s[j:]
r("settings.part=o.part; settings.prog=-1; save();", "settings.part=o.part; settings.prog=-1; save(); build.aud={key:settings.key,part:o.part,prog:RHB.play.by[RHO.bpm]??0};")
r("p.when = aud; md.when", "p.when = () => false; md.when")
r("stop(); D.audio(); same = keepIt", "P.part = RHB.play.part; stop(); D.audio(); same = keepIt")
r("nextPart = () => !rec()", "nextPart = () => true ? '' : !rec()")
r("(P.sec !== 'triad' && !P.part && !window.DGU_DAILY ? 'Warm-up' : nomicNow", "(nomicNow")
# the Diamonds score while strumming: the Diamonds weights for right notes, pitch and clean sound (30, 20, 5). Timing and Sustain judge one strum that rings, so the rhythm score takes their place. A wrong or missed chord is 0
r("return {total:tot(list),none:", """const dv=R.exp.map(e=>{ if(e.r==='miss') return 0; const g=at(e); if(!g||!g.r) return null; if(g.r.why==='Wrong chord'||g.r.why==='Not played') return 0; if(g.r.pc==null) return null; const q=k=>g.r[k]!=null?g.r[k]:g.r.N; return (.3*q('N')+.2*q('T')+.05*q('C'))/.55; }).filter(v=>v!=null);
  return {dia:dv.length?Math.floor(dv.reduce((a,v)=>a+v,0)/dv.length):0,total:tot(list),none:""")
r("!$('tool').classList.contains('mem') ? D.so() : null", "false ? D.so() : null") # no running score: it would count the Diamonds timing
r("m = r.notes ?? 0; if (!q)", "m = r.dia; if (!q)")
r("RHB.keep(q.total);", "RHB.keep(q.total, m); const won = q.total >= RH.COURSE.pass && m >= RH.COURSE.pass, low = q.total < RH.COURSE.pass ? 'rhythm' : 'Diamonds';")
i = s.index("""<div class="rn"><div class="s"><div class="p"><div class="big" style="color:${c(q.total)}">"""); j = s.index("""<h3>${tp[0]}</h3>""", i)
s = s[:i] + """<div class="rn"><div class="s"><div class="p"><div class="big" style="color:${c(q.total)}">${q.total}<small>%</small></div><span>Rhythm</span></div><div class="p"><div class="big" style="color:${c(m)}">${m}<small>%</small></div><span>Diamonds</span></div></div><p class="won">${won ? 'Passed. Both scores are 70% or more.' : q.total < RH.COURSE.pass && m < RH.COURSE.pass ? 'Both scores need 70% to pass.' : `Your ${low} score needs 70% to pass.`}</p>""" + s[j:]
r("return celebrate(praise(q.total)); }", "if (won) return celebrate(praise(Math.min(q.total, m))); $('fin').hidden = false; return; }")
r('stroke-linejoin="round" aria-hidden="true"><path d="M19 7H2M7.5 1.5 2 7l5.5 5.5"/></svg>Dashboard</a>`; low7();', 'stroke-linejoin="round" aria-hidden="true"><path d="M19 7H2M7.5 1.5 2 7l5.5 5.5"/></svg>All rhythms</a>`; low7();')
r("$('sets').onclick = () => fromQ >= 0 ? backToQ() : ask('sec');", "$('sets').onclick = () => { if (fromQ >= 0) return backToQ(); stop(); window.RH_CLOSE && RH_CLOSE(); };") # there is nothing to set here: back to the list of rhythms
r("many = () => rec() && D.count() > 1;", "many = () => false;") # the track is chosen by its tempo, never at random
r("Practice this rhythm with the click first.'));", "Practice this rhythm with the click first.')); if (!won && low === 'Diamonds') tp.splice(0, 2, 'Your rhythm is there.', 'Now the chords: the right notes, in tune.');")
r("</svg> Settings</button><button type=\"button\"", "</svg> Rhythms</button><button type=\"button\"")
r('</head><body>', '<style>.rn .won{font-weight:700;margin:6px 0 14px}</style></head><body>')
# the pick, the symbol of the course, as in app.html
app = (R/'app.html').read_text(); i = app.index('<svg', app.index('id="home"')); logo = app[i:app.index('</svg>', i) + 6]
assert s.count('<svg viewBox="0 0 34 26"') == 1; i = s.index('<svg viewBox="0 0 34 26"'); s = s[:i] + logo + s[s.index('</svg>', i) + 6:]
(R/'band.html').write_text(s); print('band', len(s))
