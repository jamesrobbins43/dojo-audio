"""core.js + app.html = rhythm.html (the tool alone); tab-src.js + that = tab.js (the dashboard's Rhythm tab, one file)"""
import pathlib, json, re
D = pathlib.Path(__file__).resolve().parent; core = (D/'core.js').read_text(); a = (D/'app.html').read_text(); assert a.count('/*CORE*/') == 1
t = a.replace('/*CORE*/', core); (D/'rhythm.html').write_text(t)
P = [dict(zip(('id','n','s'), m)) for m in re.findall(r"\{ id: '(\w+)', n: '([^']+)', s: '([DU.]+)' \}", core)]; assert len(P) == 6
# < / and <!-- would end or confuse the script this file is put into
js = lambda v: json.dumps(v, ensure_ascii=True).replace('</', '<\\/').replace('<!--', '<\\u0021--').replace('<script', '\\u003cscript')
s = (D/'tab-src.js').read_text(); assert s.count('/*PATS*/') == s.count('/*TOOL*/') == 1
url = 'https://raw.githubusercontent.com/jamesrobbins43/dojo-audio/' + (D/'band-commit.txt').read_text().strip() + '/diamonds/rhythm/band.html'; s = s.replace('/*BAND*/', url)
(D/'tab.js').write_text(s.replace('/*PATS*/', js(P)).replace('/*TOOL*/', js(t))); print(len(t), (D/'tab.js').stat().st_size)
