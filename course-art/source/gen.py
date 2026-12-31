import math,subprocess,sys,os
B='#18CEFB'
W,H=1600,900
def defs():
    return f'''<defs>
<radialGradient id="bg" cx="66%" cy="42%" r="75%"><stop offset="0" stop-color="#0d3a4a"/><stop offset=".45" stop-color="#07202b"/><stop offset="1" stop-color="#03090d"/></radialGradient>
<linearGradient id="wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b2429"/><stop offset=".5" stop-color="#141b20"/><stop offset="1" stop-color="#0d1317"/></linearGradient>
<linearGradient id="fret" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4d5e67"/><stop offset=".45" stop-color="#c3d2d9"/><stop offset="1" stop-color="#3b4951"/></linearGradient>
<linearGradient id="str" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dfe9ed"/><stop offset="1" stop-color="#64757e"/></linearGradient>
<linearGradient id="dot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5fe0ff"/><stop offset="1" stop-color="#0fb4e0"/></linearGradient>
<filter id="glow" x="-150%" y="-150%" width="400%" height="400%"><feGaussianBlur stdDeviation="34"/></filter>
<filter id="glow2" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="20"/></filter>
<filter id="sh" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="26" stdDeviation="30" flood-color="#000" flood-opacity=".65"/></filter>
</defs><rect width="{W}" height="{H}" fill="url(#bg)"/>'''
def dot(x,y,r=44,o=1):
    return f'<circle cx="{x}" cy="{y}" r="{r*1.25}" fill="{B}" opacity="{.6*o}" filter="url(#glow)"/><circle cx="{x}" cy="{y}" r="{r}" fill="url(#dot)" opacity="{o}"/>'
def neck(notes,f0,sp,cx,cy,gap,rot=-7,r=44,link=True,skip=()):
    """horizontal neck, high E on top. notes: list of groups [(string1-6,fret)]; f0 = fret drawn at x=0"""
    X=lambda f:(f-f0)*sp           # fret wire f
    top=-2.5*gap; h=5*gap; pad=gap*.62
    o=f'<g transform="translate({cx} {cy}) rotate({rot})"><g filter="url(#sh)"><rect x="-1500" y="{top-pad}" width="3000" height="{h+2*pad}" fill="url(#wood)"/></g>'
    o+=f'<rect x="-1500" y="{top-pad}" width="3000" height="3" fill="#3b4c55"/>'
    for f in range(0,25):
        x=X(f)
        if abs(x)>1450: continue
        o+=f'<rect x="{x-5}" y="{top-pad}" width="10" height="{h+2*pad}" fill="url(#fret)"/>'
        m=X(f-.5)
        if f in skip: continue
        if f in(3,5,7,9,15,17,19,21): o+=f'<circle cx="{m}" cy="0" r="{gap*.2}" fill="#54666f"/>'
        if f in(12,24): o+=f'<circle cx="{m}" cy="{-gap}" r="{gap*.2}" fill="#54666f"/><circle cx="{m}" cy="{gap}" r="{gap*.2}" fill="#54666f"/>'
    for s in range(1,7):
        t=2.5+s*1.0; y=top+(s-1)*gap
        o+=f'<rect x="-1500" y="{y-t/2+5}" width="3000" height="{t}" fill="#000" opacity=".45"/><rect x="-1500" y="{y-t/2}" width="3000" height="{t}" fill="url(#str)"/>'
    for g in notes:
        P=[(X(f-.5),top+(s-1)*gap) for s,f in g]
        if link: o+=f'<polyline points="{" ".join(f"{x},{y}" for x,y in P)}" fill="none" stroke="{B}" stroke-width="12" stroke-linejoin="round" stroke-linecap="round" opacity=".55"/>'
        for x,y in P: o+=dot(x,y,r)
    return o+'</g>'
def triads(cx,cy):  # D major on the top three strings: D F# A
    return neck([[(3,7),(2,7),(1,5)]],6,250,cx,cy,112,r=50,skip=(7,))
def ace(cx,cy):     # G major on strings 4-3-2: E, C and A shapes
    return neck([[(4,5),(3,4),(2,3)],[(4,9),(3,7),(2,8)],[(4,12),(3,12),(2,12)]],7.2,118,cx,cy,92,r=34,skip=(3,5,7,9,12))
def delay(cx,cy):   # one note, then its repeats fading away
    o=f'<g transform="translate({cx} {cy}) rotate(-7)">'
    sh=[.34,.62,.86,1,.86,.62,.34]
    for k in range(4):
        x0=-560+k*330; a=[1,.62,.36,.18][k]; amp=[250,176,118,74][k]
        if k==0: o+=f'<g filter="url(#glow2)" opacity=".55">'+''.join(f'<rect x="{x0+i*31-9}" y="{-amp*s}" width="18" height="{2*amp*s}" rx="9" fill="{B}"/>' for i,s in enumerate(sh))+'</g>'
        o+=f'<g opacity="{a}">'+''.join(f'<rect x="{x0+i*31-9}" y="{-amp*s}" width="18" height="{2*amp*s}" rx="9" fill="url(#dot)"/>' for i,s in enumerate(sh))+'</g>'
    return o+'</g>'
def tone(cx,cy):    # three big knobs: gain, EQ, compression
    o=f'<g transform="translate({cx} {cy}) rotate(-7)">'
    for k,ang in enumerate((-60,35,100)):
        x=-400+k*400; R=128
        def pt(a,r): a=math.radians(a-90); return x+r*math.cos(a),r*math.sin(a)
        def arc(a,b,r): 
            p,q=pt(a,r),pt(b,r); return f'M{p[0]:.1f} {p[1]:.1f}A{r} {r} 0 {1 if b-a>180 else 0} 1 {q[0]:.1f} {q[1]:.1f}'
        o+=f'<path d="{arc(-135,135,R+44)}" fill="none" stroke="#27414c" stroke-width="13" stroke-linecap="round"/>'
        o+=f'<path d="{arc(-135,ang,R+44)}" fill="none" stroke="{B}" stroke-width="13" stroke-linecap="round" filter="url(#glow2)" opacity=".8"/><path d="{arc(-135,ang,R+44)}" fill="none" stroke="{B}" stroke-width="13" stroke-linecap="round"/>'
        o+=f'<g filter="url(#sh)"><circle cx="{x}" cy="0" r="{R}" fill="#10181d"/></g><circle cx="{x}" cy="0" r="{R}" fill="url(#wood)" stroke="#3d505a" stroke-width="3"/><circle cx="{x}" cy="0" r="{R-28}" fill="#1c272d" stroke="#0a0f12" stroke-width="3"/>'
        p,q=pt(ang,R-62),pt(ang,R-14)
        o+=f'<line x1="{p[0]}" y1="{p[1]}" x2="{q[0]}" y2="{q[1]}" stroke="#fff" stroke-width="13" stroke-linecap="round"/>'
    return o+'</g>'
def tech(cx,cy):    # diamonds, loops, wall of sound, doubling, swells
    o=f'<g transform="translate({cx} {cy}) rotate(-7)">'
    w,h,g=226,340,26
    for k in range(5):
        x=-(5*w+4*g)/2+k*(w+g); m=x+w/2
        o+=f'<g filter="url(#sh)"><rect x="{x}" y="{-h/2}" width="{w}" height="{h}" rx="26" fill="url(#wood)" stroke="#33454f" stroke-width="3"/></g>'
        S=f'fill="none" stroke="{B}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"'
        ic=['<path d="M0 -62L52 0L0 62L-52 0Z" fill="%s"/>'%B,
            f'<path d="M44 -34A56 56 0 1 0 56 6" {S}/><path d="M50 -66V-30H14" {S}/>',
            ''.join(f'<rect x="{-59+i*26}" y="-60" width="15" height="120" rx="7" fill="{B}"/>' for i in range(5)),
            f'<path d="M-58 -10C-36 -62 -18 -62 0 -22S36 18 58 -34" {S}/><path d="M-58 44C-36 -8 -18 -8 0 32S36 72 58 20" {S} opacity=".5"/>',
            f'<path d="M-60 40C-10 40 20 10 60 -52V40Z" fill="{B}" stroke="{B}" stroke-width="10" stroke-linejoin="round"/>'][k]
        o+=f'<g transform="translate({m} 0) scale(1.2)"><g filter="url(#glow2)" opacity=".5">{ic}</g>{ic}</g>'
    return o+'</g>'
def nums(cx,cy):    # 1 4 5 6m over one bar each
    o=f'<g transform="translate({cx} {cy}) rotate(-7)" font-family="brandon-grotesque,Outfit,sans-serif" font-weight="900" text-anchor="middle">'
    for k,t in enumerate(('1','5','6m','4')):
        x=-450+k*300; c=B if k==0 else '#e9f3f7'
        if k==0:o+=f'<text x="{x}" y="50" font-size="250" fill="{B}" filter="url(#glow2)" opacity=".6">{t}</text>'
        s=t if t!='6m' else '6<tspan font-size="120">m</tspan>'
        o+=f'<text x="{x}" y="50" font-size="250" fill="{c}">{s}</text>'
        for b in range(4): o+=f'<rect x="{x-118+b*61}" y="120" width="52" height="14" rx="7" fill="{B if k==0 else "#3a525d"}"/>'
    return o+'</g>'
# name: (fn, Courses-page (x, y, scale), Dojo-card (x, y, scale))
ART={'pain-free-triads':(triads,(850,310,.86),(800,500,1)),'ace-triads':(ace,(800,280,.9),(800,500,1)),'delay':(delay,(860,245,.74),(800,500,1)),
 'tone-shaping':(tone,(840,250,.8),(800,510,1.05)),'5-techniques':(tech,(850,250,.8),(800,500,1)),'pain-free-numbers':(nums,(870,255,.82),(800,490,1.05))}
FADE='<linearGradient id="fd" x1="0" y1="0" x2="0" y2="1"><stop offset=".36" stop-color="#03090d" stop-opacity="0"/><stop offset=".66" stop-color="#03090d" stop-opacity=".94"/><stop offset="1" stop-color="#03090d"/></linearGradient><rect width="1600" height="900" fill="url(#fd)"/>'
os.makedirs('html',exist_ok=True);os.makedirs('png',exist_ok=True)
for n,(f,a,b) in ART.items():
    for tag,(x,y,k) in(('wide',a),('card',b)):
        art=f'<g transform="translate({x} {y}) scale({k})">{f(0,0)}</g>'
        open(f'html/{n}-{tag}.html','w').write(f'<!doctype html><link rel="stylesheet" href="https://use.typekit.net/jtg0qjy.css"><style>html,body{{margin:0;background:#000}}</style><svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">{defs()}{art}{FADE if tag=="wide" else ""}</svg>')
