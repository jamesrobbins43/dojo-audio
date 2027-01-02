"""/diamonds-key-workout for Starter Kit buyers: since the Workouts tab (Jan 1 2027) they go to the kit's own workout in G, /starter-kit?view=workouts.
  python3 -I build.py <out folder>      writes diamonds-gate.js for dojo-audio, branch dojo-simple, dojo/ (the file belongs to TOOLS: tell the coordinator first)
Everybody else as before: full course and Dojo members all 12 keys, free members stay out. The line that is changed waits for me.kit."""
import pathlib, sys, urllib.request
BASE = '3a606cf629e733740f01f9303bb07045555a850f' # before the kit; a newer gate from TOOLS: put its commit here
s = urllib.request.urlopen('https://raw.githubusercontent.com/jamesrobbins43/dojo-audio/' + BASE + '/dojo/diamonds-gate.js', timeout=60).read().decode()
for a, b in [
 ("   Who gets in: this device", "   Starter Kit buyers (me.kit, no full course) go to the workout in their own dashboard, in the key of G: /starter-kit?view=workouts\n   Who gets in: this device"),
 ("  function open() {\n", "  // the Rhythm Guitar Starter Kit has its own workout. Somebody with the full course or the Dojo never comes here\n  function toKit() { location.replace('/starter-kit?view=workouts'); }\n\n  function open() {\n"),
 ("me && me.full ? open() : lacks(me);", "me && me.full ? open() : me && me.kit ? toKit() : lacks(me);"),
 ("      if (j.ok) return lacks(j.me); login();", "      if (j.ok && j.me && j.me.kit) return toKit();\n      if (j.ok) return lacks(j.me); login();"),
]:
    assert s.count(a) == 1, (s.count(a), a[:80]); s = s.replace(a, b)
out = pathlib.Path(sys.argv[1]); out.mkdir(parents=True, exist_ok=True); (out / 'diamonds-gate.js').write_text(s); print('ok', len(s))
