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
      ["cols=['#18CEFB','#e09a3e'", "cols=['#18CEFB','#e8c548'"]]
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
    (SUBS[tool] || []).forEach(([a, b, n = 1]) => { const c = s.split(a).length - 1; if (c !== n) throw new Error(c + ' x ' + a.slice(0, 60)); s = s.split(a).join(b); });
    return s.trimEnd() + loader(HOST[tool]);
  };
})(typeof window === 'undefined' ? globalThis : window);
