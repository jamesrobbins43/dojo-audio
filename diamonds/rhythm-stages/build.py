"""python3 build.py: core.js + app.html + band.html (made by band.py) = rhythm-stages.html, the whole test version in one file"""
import pathlib, json, subprocess, sys
D = pathlib.Path(__file__).resolve().parent; subprocess.run([sys.executable, str(D/'band.py')], check=True)
a = (D/'app.html').read_text(); assert a.count('/*CORE*/') == a.count('/*BAND*/') == 1
b = json.dumps((D/'band.html').read_text()).replace('</', '<\\/').replace('<!--', '<\\u0021--').replace('<script', '\\u003cscript')
t = a.replace('/*CORE*/', (D/'core.js').read_text()).replace('/*BAND*/', b); (D/'rhythm-stages.html').write_text(t); print('page', len(t))
