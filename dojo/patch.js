/* Used once, when a tool page is updated: dojoPatch('find-the-note', oldCode) gives the page's code with the small changes the
   Diamonds-style design needs plus the loader for dojo/simple.js at the end. Stops with an error if the page's code isn't as expected. */
(function (g) {
  const HOST = { 'find-the-note': 'dgu-find-the-note', 'steps-drill': 'dgu-steps-drill', 'find-the-number': 'dgu-number-the-chords', 'numbers-drill': 'dgu-numbers-play-along', 'numbers-play-along': 'dgu-numbers-play-along', 'triad-trainer': 'dgu-triad-trainer', 'chord-clean-up': 'dgu-dia-pitch', 'key-workout': 'dgu-key-workout-page' };
  const SUBS = {
    'find-the-note': [
      ["const NUT=104, END=940;", "const PH=innerWidth<600, NUT=PH?58:104, END=PH?472:940; /* phones: all 12 frets fit, evenly spaced (Dec 31 2026) */ if(PH) $('board').setAttribute('viewBox','0 26 484 292');"],
      ["const scale=n=>1-Math.pow(2,-n/12);", "const scale=n=>PH?n/12:1-Math.pow(2,-n/12);"],
      ['r="19"', 'r="${PH?16:19}"', 2],
      ["if(DEMO) h=h.replaceAll('#e09a3e'", "h=h.replaceAll('#e09a3e'"],
      ["Get ready. The timer starts after the 4th dot.", "Get ready."],
      ["if(!over) drawExample();", "if(!over&&!window.dojoSimple) drawExample();"],
      ["cols=['#18CEFB','#e09a3e'", "cols=['#18CEFB','#e8c548'"]],
    'steps-drill': [["cols=['#18CEFB','#e09a3e'", "cols=['#18CEFB','#e8c548'"], ["  if(!over) drawExample(); else", "  if(!over){ if(!window.dojoSimple) drawExample(); } else"], ['#e09a3e', '#18CEFB', 0], ['#f2b25c', '#18CEFB', 0]],
    'find-the-number': [["cols=['#18CEFB','#e09a3e'", "cols=['#18CEFB','#e8c548'"], ["  if(!over) drawExample(); else", "  if(!over){ if(!window.dojoSimple) drawExample(); } else"], ['#e09a3e', '#18CEFB', 0], ['#f2b25c', '#18CEFB', 0]],
    'numbers-drill': [["cols=['#18CEFB','#e09a3e'", "cols=['#18CEFB','#e8c548'"], ["if(state) demoStop(); else drawExample();", "if(state||window.dojoSimple) demoStop(); else drawExample();"], ['#e09a3e', '#18CEFB', 0], ['#f2b25c', '#18CEFB', 0]],
    'triad-trainer': [["if(!host.offsetParent) return;", "if(!host.getClientRects().length) return;"], ["if(!wrap.classList.contains('ss-play')){ start(); return; }", "if(!wrap.classList.contains('ss-play')){ if(!window.dojoSimple) start(); return; }"], ['#e09a3e', '#18CEFB', 0], ['#f2b25c', '#18CEFB', 0]]
  };
  const loader = h => `

<!-- dojo-simple (CJ Dec 31 2026): one question at a time, then a very simple playing screen, like the Diamonds tools. The design is one file for all Dojo tools: GitHub dojo-audio, branch dojo-simple, dojo/simple.js. If it can't load, the old Settings screen shows. Add ?olddesign to the address to see the old screen. -->
<style id="dojo-wait">#${h}{visibility:hidden}</style>
<script>
(function(){
  var w=document.getElementById('dojo-wait'), edit=function(){ return document.body.classList.contains('sqs-edit-mode-active'); };
  function show(){ if(w){ w.remove(); w=null; } }
  if(edit()||/[?&]olddesign/.test(location.search)) return show();
  setTimeout(show,7000);
  var U=['https://raw.githubusercontent.com/jamesrobbins43/dojo-audio/dojo-simple/dojo/simple.js','https://cdn.jsdelivr.net/gh/jamesrobbins43/dojo-audio@dojo-simple/dojo/simple.js'];
  (function get(i){ fetch(U[i]).then(function(r){ if(!r.ok) throw r.status; return r.text(); }).then(function(t){ if(edit()) return show(); var s=document.createElement('script'); s.textContent=t; document.head.appendChild(s); show(); }).catch(function(){ i+1<U.length?get(i+1):show(); }); })(0);
  // while the page is being edited in Squarespace, the tool steps out of the way
  new MutationObserver(function(x,o){ if(edit()){ o.disconnect(); show(); document.querySelectorAll('.dojo-host').forEach(function(h){ h.remove(); }); document.documentElement.removeAttribute('data-dojo'); document.documentElement.removeAttribute('data-dojo-full'); } }).observe(document.body,{attributes:true,attributeFilter:['class']});
})();
</script>
`;
  g.dojoPatch = function (tool, s) {
    if (s.includes('dojo-simple')) throw new Error('already done');
    (SUBS[tool] || []).forEach(([a, b, n = 1]) => { const c = s.split(a).length - 1; if (n && c !== n) throw new Error(c + ' x ' + a.slice(0, 60)); s = s.split(a).join(b); });
    return s.trimEnd() + loader(HOST[tool]);
  };
})(typeof window === 'undefined' ? globalThis : window);
// In the Squarespace editor, with a page's code block open: await dojoEdit('find-the-note', 'sha256 start of the code expected there')
if (typeof window !== 'undefined') {
  window.dojoGo = path => { const s = [...document.querySelectorAll('iframe')].find(f => { try { return f.contentWindow.location.host === location.host && f.offsetWidth > 300; } catch (e) {} }); if (!s) return 'no frame'; s.contentWindow.location.href = path; return 'ok'; };
  window.dojoEdit = async (tool, want, change) => {
    const H = async s => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))].map(b => b.toString(16).padStart(2, '0')).join('').slice(0, 16);
    let el; const docs = [document]; document.querySelectorAll('iframe').forEach(f => { try { docs.push(f.contentDocument); } catch (e) {} }); for (const d of docs) if (d && (el = d.querySelector('.cm-content'))) break; if (!el) return 'no editor';
    const t = el.cmTile || el.cmView; let v = t.view; for (let x = t; x && !(v && v.dispatch); x = x.parent) v = x.view;
    const s = v.state.doc.toString(), h = await H(s.trim()); if (h !== want) return 'not expected: ' + h + ', ' + s.length;
    const n = change ? await change(s) : window.dojoPatch(tool, s); v.dispatch({ changes: { from: 0, to: v.state.doc.length, insert: n } });
    return h + ' -> ' + await H(v.state.doc.toString().trim());
  };
}
