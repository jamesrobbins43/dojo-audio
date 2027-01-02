"""The Key Workout for Starter Kit buyers: the key of G and nothing else (Jan 1 2027).
  python3 -I build.py <out folder> [--test]
Takes the CURRENT three files of /diamonds-key-workout (dojo-audio, branch dojo-simple, dojo/) and adds the kit to them. Nobody who can open it today gets anything different: every new line waits for me.kit, which the sign-in server doesn't send yet.
Without --test: the three files as they would go to dojo-simple. With --test: for the hidden page /starter-kit-test?s=kw, as kw-gate.js, diamonds-key-workout.html, kw-simple.js."""
import pathlib, sys, urllib.request
K = pathlib.Path(__file__).resolve().parent; out = pathlib.Path(sys.argv[1]); out.mkdir(parents=True, exist_ok=True); TEST = '--test' in sys.argv
RAW = 'https://raw.githubusercontent.com/jamesrobbins43/dojo-audio/dojo-simple/dojo/'
def rep(s, l, name):
    for a, b in l:
        assert s.count(a) == 1, (name, s.count(a), a[:110]); s = s.replace(a, b)
    return s
get = lambda f: urllib.request.urlopen(RAW + f, timeout=60).read().decode()
gate = rep(get('diamonds-gate.js'), [
 ("   Who gets in: this device", "   Starter Kit buyers (me.kit, no full course) get the key of G only, whatever key the link asks for.\n   Who gets in: this device"),
 ("  function open() {\n", """  // the Rhythm Guitar Starter Kit: its one key, never another. Somebody with the full course never comes here
  var KIT = 7;
  function openKit() {
    var other = key != null && key !== KIT; key = KIT; window.DOJO_KEY = [KIT, NAMES[KIT]]; window.DOJO_ONEKEY = true; window.DOJO_HOME = [window.DGU_KIT_HOME || '/starter-kit', 'Dashboard'];
    if (!other) return open();
    say('Your Starter Kit is in the key of ' + NAMES[KIT], 'This link is for another key. Your Key Workout is ready in&nbsp;' + NAMES[KIT] + '.', '<button type="button" class="b" id="kw-kit">Open the key of ' + NAMES[KIT] + '</button>'); document.getElementById('kw-kit').onclick = open;
  }

  function open() {
"""),
 ("me && me.full ? open() : lacks(me);", "me && me.full ? open() : me && me.kit ? openKit() : lacks(me);"),
 ("      if (j.ok) return lacks(j.me); login();", "      if (j.ok && j.me && j.me.kit) return openKit();\n      if (j.ok) return lacks(j.me); login();"),
 ("frame = function (inner, dojo) { gate.innerHTML = '<a class=\"h\" href=\"' + HOME +", "frame = function (inner, dojo) { gate.innerHTML = '<a class=\"h\" href=\"' + window.DOJO_HOME[0] +"),
], 'gate')
tool = rep(get('diamonds-key-workout.html'), [
 ("$('keys').innerHTML=KEYS.map((n,k)=>`", "$('keys').innerHTML=KEYS.map((n,k)=>window.DOJO_ONEKEY&&k!==window.DOJO_KEY[0]?'':`"), # a Starter Kit: only its own key is on the page
], 'tool')
simple = rep(get('simple.js'), [
 ("steps: [{ ...KEY(), when: () => kwKey == null },", "steps: [{ ...KEY(), when: () => kwKey == null && !window.DOJO_ONEKEY /* a Starter Kit has one key */ },"),
 ("if (kwKey != null) A.key = kwKey; kwKey = null;", "if (kwKey != null) A.key = kwKey; if (!window.DOJO_ONEKEY) kwKey = null;"),
], 'simple')
if TEST:
    B = 'https://raw.githubusercontent.com/jamesrobbins43/dojo-audio/claude/starter-kit/diamonds/starter-kit/kw-simple.js'
    a = "['https://raw.githubusercontent.com/jamesrobbins43/dojo-audio/dojo-simple/dojo/simple.js','https://cdn.jsdelivr.net/gh/jamesrobbins43/dojo-audio@dojo-simple/dojo/simple.js']"
    tool = rep(tool, [(a, "[(window.DGU_KW_BASE||'')+'kw-simple.js','" + B + "']")], 'tool')
    gate = rep(gate, [("CDN = 'https://cdn.jsdelivr.net/gh/jamesrobbins43/dojo-audio@dojo-simple/dojo/'", "CDN = BASE")], 'gate')
    files = {'kw-gate.js': (K / 'test-head.js').read_text() + gate, 'diamonds-key-workout.html': tool, 'kw-simple.js': simple}
else: files = {'diamonds-gate.js': gate, 'diamonds-key-workout.html': tool, 'simple.js': simple}
for k, v in files.items(): (out / k).write_text(v)
print('ok', {k: len(v) for k, v in files.items()})
