"""The Starter Kit's test copy (CJ Dec 31 2026): one key, no question about keys. Never touches the live pages.
  python3 -I build.py <folder with dashboard.html, step1..4.html> <out folder> --test    the hidden test page
  python3 -I build.py <the same folder> <out folder>/live                              the real copy for the locked page /starter-kit (sign-in, saved scores), see live/README.txt
The five pages are the finished ones (dashboard/dashboard.html as built, steps from dojo-audio) the step locks go in first, with dashboard/locks/apply.py, the same way the live course gets them.
What is IN the kit stands in kit.js. Every anchor below must be there exactly once; a page that changed stops the build here."""
import base64, os, pathlib, re, subprocess, sys
K = pathlib.Path(__file__).resolve().parent; sys.path.insert(0, str(K.parent / 'dashboard/locks')); import apply as locks; src, out = map(pathlib.Path, sys.argv[1:3]); out.mkdir(parents=True, exist_ok=True)
TEST = '--test' in sys.argv
RAW = 'https://raw.githubusercontent.com/jamesrobbins43/dojo-audio/'; PINS = {}
def pin(b): # what a page loads stays at the version of today, so later work on a test page never reaches buyers by accident
    if b not in PINS: PINS[b] = subprocess.run(['git', 'ls-remote', 'https://github.com/jamesrobbins43/dojo-audio', 'refs/heads/claude/' + b], capture_output=True, text=True, check=True).stdout.split()[0]
    return PINS[b]
ml = (K.parent / 'launch/make-launch.py').read_text(); ADOBE, FONT, GUARD = (eval(re.search(r'^%s = (.*)$' % n, ml, re.M)[1]) for n in ('ADOBE', 'FONT', 'GUARD'))
def rep(s, l, name):
    for a, b in l:
        assert s.count(a) == 1, (name, s.count(a), a[:110]); s = s.replace(a, b)
    return s
pages = {}
# a step opened without being signed in: first the dashboard, which signs the buyer in, then back to this step (kitStep)
KGUARD = "<script>try{if(parent===top&&!(localStorage.getItem('dgu-token')&&(localStorage.getItem('dgu-kit')||localStorage.getItem('dgu-full')))){sessionStorage['dgu-kit-step']=top.location.search;top.location.replace('/starter-kit')}}catch(e){}</script>"
# ---------- dashboard
d = locks.dash((src / 'dashboard.html').read_text())
pages['dashboard'] = rep(d, [
 # one key: the same road the free version takes, without its locks and offers
 ("const FREE=LIVE&&Array.isArray(window.DGU_FREE)", "const KIT=window.DGU_KIT,FREE=KIT?[KIT.key]:LIVE&&Array.isArray(window.DGU_FREE)"),
 ("const setting=k=>{if(!LIVE||window.DGU_FREE)return null;", "const setting=k=>{if(!LIVE||KIT||window.DGU_FREE)return null;"),
 ("const moreKeys=()=>FREE&&!guest?", "const moreKeys=()=>FREE&&!KIT&&!guest?"),
 ("copy:!LIVE?'test':FREE?'free':'paid'", "copy:!LIVE?'test':KIT?'kit':FREE?'free':'paid'"),
 ("const V={st:false,view:'growth',mix:'',", "const V={st:false,view:'growth',mix:KIT&&KIT.kinds.length<2?KIT.kinds[0]:'',"),
 ("if(V.view!=='growth'||V.mix||V.gk||V.step){V.view='growth';V.mix=V.gk='';", "if(V.view!=='growth'||V.mix&&!(KIT&&KIT.kinds.length<2)||V.gk||V.step){V.view='growth';V.mix=KIT&&KIT.kinds.length<2?KIT.kinds[0]:'';V.gk='';"),
 ("V.step=0;V.gk=V.mix='';V.view='growth';busy=false;", "V.step=0;V.gk='';V.mix=KIT&&KIT.kinds.length<2?KIT.kinds[0]:'';V.view='growth';busy=false;"),
 # the big letter beside the diamond is only a letter: nothing to pick
 ("kt=!K.length?'':`<div class=\"kp\">", "kt=KIT?`<div class=\"kpb k1 kitk\" role=\"img\" aria-label=\"Key of ${said(KIT.key)}\"><span>${acc(KIT.key)}</span></div>`:!K.length?'':`<div class=\"kp\">"),
 ('''${kt}<div class="tog tgb" role="group" aria-label="Chords in the score">''', '''${kt}<div class="tog tgb" role="group" aria-label="Chords in the score"${KIT&&KIT.kinds.length<2?' hidden':''}>'''),
 ("const BOARDS='/diamonds-leaderboard-test',", "const BOARDS=KIT&&!KIT.leaderboards?'':'/diamonds-leaderboard-test',"),
 ("const e=$('#place');if(!e)return;", "const e=$('#place');if(!e||!BOARDS)return;"),
 ("function cheer(){if(quiet())return;", "function cheer(){if(quiet()||!BOARDS)return;"),
 (",vidOn=()=>!LIVE||videos().length>0;", ",vidOn=()=>(!KIT||KIT.tabs.includes('videos'))&&(!LIVE||videos().length>0);"),
 ("return [...WV(),", "return [...WV().filter(v=>!KIT||KIT.leaderboards||v.page!=='leaderboard'),"), # no boards in the kit, so no video about them
 ("const CHORDS=!!window.dguChords;", "const CHORDS=!!window.dguChords&&(!KIT||KIT.tabs.includes('chords'));"),
 ("profOn=()=>!!PF&&", "profOn=()=>!!PF&&(!KIT||KIT.tabs.includes('profile'))&&"),
 ("supOn=()=>!!PF&&", "supOn=()=>!!PF&&(!KIT||KIT.tabs.includes('support'))&&"),
 ("${LOGO}<span>Dashboard</span>", "${LOGO}<span>${KIT?`Key of ${acc(KIT.key)}`:'Dashboard'}</span>"),
 ("roadmap:web(setting('DGU_ROADMAP')||'')||(LIVE||FREE?'':'https://www.dontgiveup.pro/diamonds#example'),pages:web(setting('DGU_ROADMAP_PIC')||''),free:FREE})", "roadmap:KIT?'':web(setting('DGU_ROADMAP')||'')||(LIVE||FREE?'':'https://www.dontgiveup.pro/diamonds#example'),pages:KIT?'':web(setting('DGU_ROADMAP_PIC')||''),free:FREE,kit:KIT,kitPdf:KIT?web((()=>{let v=window.DGU_KIT_PDF;try{if(!v&&parent!==window)v=parent.DGU_KIT_PDF}catch(e){}return v||ME&&ME.extras&&ME.extras.DGU_KIT_PDF||''})()):''})"),
 ("so your score grows with every key and chord you play.", "so your score grows with every ${KIT?'chord':'key and chord'} you play."),
 # the Workouts tab, in the kit's key. Its tool stays at the version the dashboard came with (KIT_DASH, set by update.sh)
 ("const WKEYS=null;", "const WKEYS=KIT?[KIT.key]:null;"),
 ("const wkOn=()=>!!S&&!!PF&&!FREE;", "const wkOn=()=>!!S&&!!PF&&(KIT?KIT.tabs.includes('workouts'):!FREE);"),
 ("const WOF='https://raw.githubusercontent.com/jamesrobbins43/dojo-audio/claude/diamonds-dashboard/", "const WOF='https://raw.githubusercontent.com/jamesrobbins43/dojo-audio/" + os.environ['KIT_DASH'] + "/"),
 # a link from the PDF wins over the walkthrough, which then waits for the next visit. A step opened before the sign-in (GUARD below) is opened once the sign-in and the name are done
 ("if(WANT&&PF&&!(due&&due.id===S.id)){", "if(KIT&&LIVE&&PF&&kitStep())return;if(WANT&&PF&&(KIT||!(due&&due.id===S.id))){"),
 ("const okPF=p=>", "const kitStep=()=>{let w='';try{if(!G.token()||!localStorage.getItem('dgu-kit')&&!localStorage.getItem('dgu-full'))return false;w=sessionStorage['dgu-kit-step']||'';sessionStorage.removeItem('dgu-kit-step')}catch(e){}if(!/^\\?s=[1-4](&|$)/.test(w))return false;(parent!==window?parent:window).location.replace('/starter-kit'+w);return true};\nconst okPF=p=>"),
 # the chords themselves, with diagrams, right under the four scores and also before the first score
 ("function growth(){\n  if(!A.length)return `", '''// the Key Workout in the kit's key (CJ's PDF Design project, Jan 1 2027): /diamonds-key-workout opens in this key only for a kit buyer
const kitWork=()=>!KIT||!KIT.keyWorkout?'':`<section class="next kitw"><div><h2>Key Workout</h2><p>Practice the notes, chords and numbers in the key of ${acc(KIT.key)} for 10, 20 or 30 minutes.</p></div><a class="go" href="/diamonds-key-workout?key=${KIT.key}" target="_top">START</a></section>`;
// the key's own chords: diagram, number, name and the best score so far. A click opens the big diagram
const kitRow=()=>!KIT||!KIT.chordRow||!CHORDS?'':KIT.kinds.filter(k=>!V.mix||k===V.mix).map(kind=>{const names=kind==='open'?NOTES[KIT.key].split(' '):[[0,5],[3,1],[4,2]].map(p=>p.map(i=>NOTES[KIT.key].split(' ')[i]).join(' ')),C=chordsFor(KIT.key,kind);
  return `<section class="kitc"><h2>${kind==='open'?'Open Chords':'Triads'} in ${acc(KIT.key)}</h2><div class="kitg${kind==='open'?'':' tri'}">${names.map((n,i)=>{const c=C.find(c=>c.n===n);return `<button type="button" data-kc="${i}" data-kk="${kind}" aria-label="${esc(n.replace(/ /g,' or ').replace(/#/g,' sharp').replace('/',' over '))}, ${c?c.v+' percent':'not played yet'}. See it up close"><i>${(kind==='open'?NUM:TNUM)[i].replace(/ +/,'<u></u>')}</i><b>${chord(n)}</b>${dguChords.pic(KIT.key,kind,i)}<em>${c?`<span style="color:${col(c.v)}">${c.v}%</span>`:'Not yet'}</em></button>`}).join('')}</div></section>`}).join('');
document.addEventListener('click',e=>{const b=e.target.closest('[data-kc]');if(!b||form)return;e.stopPropagation();dguChords.big(KIT.key,b.dataset.kk,+b.dataset.kc,b)},true);
function growth(){
  if(!A.length)return `'''),
 ("</a></div><section id=\"place\"></section>${extras()}`;", "</a></div>${kitRow()}${kitWork()}<section id=\"place\"></section>${extras()}`;"),
 # once there is a score: the chords and the Key Workout stand under the closed Stats
 ("</section>${stats(`<div class=\"side\"><div class=\"sel\"><h2>${title}</h2><p>No score yet</p></div></div>`)}`;", "</section>${stats(`<div class=\"side\"><div class=\"sel\"><h2>${title}</h2><p>No score yet</p></div></div>`)}${kitRow()}${kitWork()}`;"),
 ("your best score of the week.</p>':''}\n  </div>`)}`}", "your best score of the week.</p>':''}\n  </div>`)}${kitRow()}${kitWork()}`}"),
 # set-up: one question at most, the name. An account that has a name already (the purchase) is asked nothing
 ("?'<button data-info>Your Profile</button>'", "?`<button data-info>${KIT?'Your Name':'Your Profile'}</button>`"),
 ("window.dguIntake.open({el:$('#app'),profile:OWN||undefined,", "window.dguIntake.open({el:$('#app'),kit:KIT,profile:OWN||undefined,"),
 ("Signed in${S.name||LIVE&&ME?' as '+esc(S.name||ME.email):''}", "Signed in${KIT&&!LIVE?(c=>c&&c.id===S.id&&c.name?' as '+esc(c.name):'')(D.get('dgu-contact')):S.name||LIVE&&ME?' as '+esc(S.name||ME.email):''}"),
 ("const rhyOn=()=>{if(!S||guest)return false;", "const rhyOn=()=>{if(KIT||!S||guest)return false;"),
 # the live copy's sign-in: a kit buyer is neither a free student (no G and C emails) nor somebody with the whole course. The locked page's own text DGU_KIT_PASS says so to the server, as kitpass -> me.kit
 ("if(ME&&(FREE?ME.full:window.DGU_OPEN&&!ME.full))", "if(ME&&!KIT&&(FREE?ME.full:window.DGU_OPEN&&!ME.full))"),
 # CJ Jan 2 2027, pay first: /starter-kit is a public page with its own login. Only somebody who bought the kit (me.kit, set by the paid order) or has the whole course gets in
 ("  if(!S&&!asked){const m=await G.member()", '''  if(KIT&&ME&&!ME.kit&&!ME.full){PF=null;PL=[];ALL=[];sift();form=true;$('#test').hidden=true;closeCoach();$('#app').innerHTML=`<div id="in" style="max-width:560px;margin:0 auto;text-align:center"><h2>This login doesn\u2019t have the Starter Kit</h2><p>You\u2019re signed in as ${esc(ME.email)}. Did you buy it with another email? Then log in with that one.</p><button class="go" data-kitother>Use another email</button><p><a href="/rhythm-roadmap" target="_top" style="color:var(--brand)">See the Starter Kit</a></p></div>`;$('[data-kitother]').onclick=async()=>{await G.out();form=false;ME=S=null;asked=true;load()};return false}
  if(!S&&!asked){const m=await G.member()'''),
 ("G.open({el:$('#sign'),...(FREE?{free:true}:check", "G.open({el:$('#sign'),...(FREE&&!KIT?{free:true}:check"),
 ("G.open({el:$('#sign'),band:true,...(FREE?{free:true}:{})", "G.open({el:$('#sign'),band:true,...(FREE&&!KIT?{free:true}:{})"),
 ("PAID = !FREE && (() =>", "PAID = !FREE && !window.DGU_KIT && (() =>"),
 ("PASS = PAID && own('DGU_PASS') || '';", "PASS = PAID && own('DGU_PASS') || '', KITP = window.DGU_KIT && own('DGU_KIT_PASS') || '';"),
 ("const full = async m => { if (m && (PASS", "const full = async m => { if (KITP) { if (m && !m.kit && !m.full) try { return (await call('/me', { kitpass: KITP })).me; } catch (e) {} return m; } if (m && (PASS"),
 ("async function member() { if (!PASS || get(TK)) return null;", "async function member() { if (!PASS && !KITP || get(TK)) return null;"),
 ("call('/start', { email, pass: PASS })", "call('/start', { email, ...(KITP ? { kitpass: KITP } : { pass: PASS }) })"),
 ("${bought() ? '' : `<p class=\"s-n\">${MAILS}</p>`}", "${bought() || window.DGU_KIT ? '' : `<p class=\"s-n\">${MAILS}</p>`}"),
 ("(PAID && !own('DGU_OPEN') ? 'Type your email to open yours.'", "(window.DGU_KIT || PAID && !own('DGU_OPEN') ? 'Type your email to open yours.'"), # no trial link in the kit, also not on the test page (dashboard 32e3c79 and newer)
 # intake.js
 ("function open({ el, profile, account, free, onDone,", "function open({ el, kit, profile, account, free, onDone,"),
 ("ORDER = profile ? ASK :", "ORDER = kit ? ['name'] : profile ? ASK :"),
 ("a.free.forEach(k => a.keys.includes(k) || a.keys.push(k));", "a.free.forEach(k => a.keys.includes(k) || a.keys.push(k)); if (kit) a.keys = [kit.key];"),
 ("p = quick ? { keys: all, ...more, at: now }", "p = kit ? { ...profile, keys: profile && profile.keys && profile.keys.length ? profile.keys : [kit.key], at: now } : quick ? { keys: all, ...more, at: now }"),
 ("if (!quick && !account && (tidy(a.email) || c))", "if (!quick && !account && (kit || tidy(a.email) || c))"),
 ("name: { q: () => 'What is your name?',", "name: { q: () => 'What is your name?', sub: a => a.kit ? `Your ${a.kitName} is all in the key of ${letter(a.kit)}.` : '',"),
 ("signed: !!account, skip:", "signed: !!account, kit: kit && kit.key, kitName: kit && kit.name, skip:"),
 ("${at === ORDER.length - 1 ? 'Done' : 'Next'}", "${at === ORDER.length - 1 && !kit ? 'Done' : 'Next'}"),
 ("const first = tidy(a.name).split(' ')[0], title = first ?", "const first = tidy(a.name).split(' ')[0], title = kit ? '' : first ?"),
 # chords.js: only this key, worship style, no key row, no locks
 ("const V = { kind: 'open', style: 'worship', key: '', set: '' }; let el = null, L = [], ROAD = '', PAGES = '', FREE = null, P = null;", "const V = { kind: 'open', style: 'worship', key: '', set: '' }; let el = null, L = [], ROAD = '', PAGES = '', FREE = null, P = null, KIT = null, KPDF = '';"),
 ('''`<div class="cd"><div class="mid">${tog('kind', [['open', 'Open Chords'], ['triad', 'Triads']])}${tog('style', [['worship', 'Worship Style'], ['standard', 'Standard']])}</div>''', '''`<div class="cd">${KIT ? KIT.kinds.length < 2 ? '' : `<div class="mid">${tog('kind', [['open', 'Open Chords'], ['triad', 'Triads']])}</div>` : `<div class="mid">${tog('kind', [['open', 'Open Chords'], ['triad', 'Triads']])}${tog('style', [['worship', 'Worship Style'], ['standard', 'Standard']])}</div>`}'''),
 ('''<div class="kt" role="group" aria-label="Key">${KEYS.map(''', '''<div class="kt" role="group" aria-label="Key"${KIT ? ' hidden' : ''}>${(KIT ? [] : KEYS).map('''),
 ("const all = w ? K.t : K.d; if (!all[V.set]) V.set = ''; cap = 'Choose a set of strings';", "const all = KIT ? K.t.slice(0, 1) : w ? K.t : K.d; if (KIT) V.set = '0'; if (!all[V.set]) V.set = ''; cap = KIT ? '' : 'Choose a set of strings';"),
 ('''body = `<div class="cd-q" role="group" aria-label="Strings">''', '''body = KIT ? '' : `<div class="cd-q" role="group" aria-label="Strings">'''),
 ("  window.dguChords = { open, close, data: DATA };", '''  // the Starter Kit's own chord cards: one small diagram, and the big one in the usual window without the Chords tab. Triads = the shape the program uses, highest 3 strings
  const kitL = (key, kind) => { const K = DATA[key]; if (kind !== 'triad') return K.w[2].map(([n, sh, s], i) => un(n, s, { i: NUM[i], bar: 0, w: '', p: '' })); const v = 'ACE'.indexOf(HIGH[key]); return K.t[0][v].map((s, i) => tri(K.p[i], s, 3, { i, w: HIGH[key] + ' shape', p: HIGH[key] + ' shape' })); };
  const pic = (key, kind, i) => dia(kitL(key, kind)[i]);
  function big(key, kind, i, from) { if (el) close(); let s = document.getElementById('cd-css'); if (!s) { s = document.createElement('style'); s.id = 'cd-css'; s.textContent = CSS; document.head.append(s); } el = document.createElement('div'); el.className = 'cd'; document.body.append(el); el.addEventListener('click', click); L = kitL(key, kind); show(i); const me = el; D.addEventListener('close', () => { if (el === me) { D = null; el = null; } me.remove(); if (from && from.isConnected) from.focus({ preventScroll: true }); }); }
  window.dguChords = { open, close, data: DATA, pic, big };'''),
 ("function open(e, o) { close();", "function open(e, o) { close(); KIT = o.kit || null; KPDF = KIT && o.kitPdf || ''; if (KIT) { V.style = 'worship'; if (KIT.kinds.length < 2) V.kind = KIT.kinds[0]; }"),
 # the kit's own PDF at the bottom of the Chords tab (CJ Jan 1 2027, 8:53 PM). A paid file: its address stands only on the locked page (DGU_KIT_PDF), never here; this public file has only the cover. Without the address: no card, except on the test page
 ("${T || A || O ? legend(T, A, O) : ''}${pdf()}</div>`;", "${T || A || O ? legend(T, A, O) : ''}${KIT ? kitPdf() : pdf()}</div>`;"),
 ("  const pdf = () => isWeb() ?", """  const KITPIC = 'data:image/webp;base64,%s', kitPdf = () => { const c = `<img class="cv" src="${KITPIC}" width="480" height="621" alt="">`, t = esc(KIT.name), a = `href="${esc(KPDF)}" target="_blank" rel="noopener noreferrer"`; return KPDF ? `<section class="cd-d kpdf"><a class="im" ${a} tabindex="-1" aria-hidden="true">${c}</a><div><h2>${t}</h2><a class="go" ${a} aria-label="Download the ${t}">Download</a></div></section>` : window.DGU_LAUNCH ? '' : `<section class="cd-d kpdf"><div class="im">${c}</div><div><h2>${t}</h2><button type="button" class="go" onclick="this.textContent='Works in the real kit'">Download</button></div></section>`; };
  const pdf = () => isWeb() ?""" % base64.b64encode((K / 'cover/cover.webp').read_bytes()).decode()),
 # tour.js
 ("t: 'Every chord diagram, in all 12 keys. Click one to see it up close.'", "t: window.DGU_KIT ? 'Every chord diagram in your key. Click one to see it up close.' : 'Every chord diagram, in all 12 keys. Click one to see it up close.'"),
], 'dashboard')
s = pages['dashboard']; i = s.index('</style>')
pages['dashboard'] = s[:i] + '''.cd-w{text-wrap:balance}.kitk{margin-bottom:0;cursor:default}.kitw{max-width:960px;margin:56px auto 0}.kitc{margin-top:56px}.kitc+.kitc{margin-top:52px}.kitc h2{margin:0 0 20px;text-align:center;font-size:30px;line-height:1.25}.kitg{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(10px,1.4vw,18px);max-width:960px;margin:0 auto}.kitg.tri{grid-template-columns:repeat(3,minmax(0,1fr));max-width:760px}.kitg button{display:flex;flex-direction:column;align-items:center;min-width:0;padding:16px 8px 16px;border-radius:16px;background:var(--card);text-align:center}.kitg button:hover{background:#2a2a2a}.kitg i{font:normal 600 16px/1.3 var(--body);color:var(--brand)}.kitg i u{display:inline-block;width:2.4em}.kitg b{font-size:28px;line-height:1.25;font-weight:600;white-space:nowrap}.kitg svg{display:block;overflow:visible;width:100%;max-width:150px;margin-top:8px}.kitg em{margin-top:12px;font:normal 17px/1.3 var(--body);color:var(--muted)}.kitg em span{font-size:24px;font-weight:600}@media(max-width:620px){.kitg{grid-template-columns:repeat(2,minmax(0,1fr))}.kitg.tri b{font-size:21px}.kitg.tri{gap:8px}.kitg.tri button{padding:14px 2px}.kitg.tri .two{margin-left:.4em}.kitg.tri i u{width:1.4em}.kitc h2{font-size:26px}}
''' + s[i:]
# ---------- Steps 1-4: the same lines in all four
for n in '1234':
    s = locks.step((src / f'step{n}.html').read_text(), n)
    m = s.count("live().findIndex(s => s.id === 'key')"); assert m in (3, 4), (n, m); s = s.replace("live().findIndex(s => s.id === 'key')", "live().findIndex(s => s.id === KQ)")
    l = [
     ("let l = null; try { l = window.DGU_FREE || window.parent.DGU_FREE; } catch (e) {}", "let l = KIT ? [KIT.key] : null; if (!l) try { l = window.DGU_FREE || window.parent.DGU_FREE; } catch (e) {}"),
     ("const FREE = (() => {", "// the Starter Kit: one key, never asked. KQ = the question the key question's place is taken by\nconst KIT = window.DGU_KIT, KQ = KIT ? 'sec' : 'key', ONEK = !!KIT && KIT.kinds.length < 2;\nconst FREE = (() => {"),
     ("seen = false; } // another key remembered on this device", "seen = false; } // another key remembered on this device\nif (KIT && !KIT.kinds.includes(P.sec === 'triad' ? 'triad' : 'open')) { P.sec = KIT.kinds[0] === 'triad' ? 'triad' : 'anchor'; P.i = 0; P.picks = []; }"),
     ("{ id: 'sec', q: 'Which chords?', cls: 'big',", "{ id: 'sec', q: 'Which chords?', cls: 'big', when: () => !ONEK,"),
     ("{ id: 'key', q: 'Which key?', cls:", "{ id: 'key', q: 'Which key?', when: () => !KIT, cls:"),
     ("const KEYBTN = '<button type=\"button\" class=\"nxs ck\">Change key</button>';", "const KEYBTN = ONEK ? '' : `<button type=\"button\" class=\"nxs ck\">${KIT ? 'Change chords' : 'Change key'}</button>`;"),
     ("function changeKey() { ask('key');", "function changeKey() { ask(KQ);"),
     ("&& swap && live()[at].id === 'key')", "&& swap && live()[at].id === KQ)"),
     ("live()[at - 1].id === 'key') nomicNow", "live()[at - 1].id === KQ) nomicNow"),
    ]
    if n == '1': l.append(("ask(nomicNow || P.sec === 'triad' ? 'key' : 'i')", "ask(nomicNow || P.sec === 'triad' ? KQ : 'i')"))
    pages['step' + n] = rep(s, l, 'step' + n)
# ---------- what is in the kit, first in every page; then the test page's addresses and its stand-in for the server
for k, v in pages.items():
    head = '<script>' + (K / 'kit.js').read_text() + (K / 'test-head.js').read_text() * TEST + '</script>'
    P = '/starter-kit-test' if TEST else '/starter-kit'
    if True:
        for a, b in (('/diamonds-dashboard-test', P), ('/diamonds-pitch-test', P + '?s=1'), ('/diamonds-speed-test', P + '?s=2'), ('/numbers-play-along-rhythm', P + '?s=3'), ('/diamonds-memory-test', P + '?s=4')): v = v.replace(a, b)
        v = v.replace("LINK[s-1]+(q?'?'+q:'')", "LINK[s-1]+(q?'&'+q:'')").replace("+ (k && i < 5 ? '?dgu-key='", "+ (k && i < 5 ? '&dgu-key='").replace("(k?'?dgu-key='+k", "(k?'&dgu-key='+k") # those addresses have a ? already
    if not TEST: # the same things launch/make-launch.py does for the Diamonds pages
        head = FONT + head + '<script>window.DGU_LAUNCH=true</script>' + (KGUARD if k != 'dashboard' else ''); assert v.count(ADOBE) == 1, k; v = v.replace(ADOBE, '')
        v = re.sub(re.escape(RAW) + r'claude/([a-z0-9-]+)/', lambda m: f'{RAW}{pin(m[1])}/', v)
        left = re.findall(r'diamonds-[a-z-]*-test|starter-kit-test|numbers-play-along-rhythm|claude-kit-1', re.sub(r'/diamonds-leaderboard-test', '', v)); assert not left, (k, left)
    i = re.search(r'<head[^>]*>|<!doctype html>', v, re.I).end(); v = v[:i] + head + v[i:]
    (out / f'{k}.html').write_text(v)
print('ok', {k: len(v) for k, v in pages.items()})
