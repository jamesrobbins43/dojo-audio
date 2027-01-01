// the hidden page /starter-kit-test, made from site-codeblock.html
function dguGo(){var c=document.createElement('style');c.textContent="html[data-dgu-tool] footer,html[data-dgu-tool] #footer-sections,html[data-dgu-tool] #dgu-vol,html[data-dgu-tool] header,html[data-dgu-tool] #header,html[data-dgu-tool] .header-announcement-bar-wrapper{display:none!important}\nhtml[data-dgu-tool],html[data-dgu-tool] body{overflow:hidden!important;background:#111!important}\n";document.head.appendChild(c);
(function(){
  if(window.__dguSimple) return; window.__dguSimple=1;
  var root=document.documentElement, f, B='https://raw.githubusercontent.com/jamesrobbins43/dojo-audio/claude/starter-kit/diamonds/starter-kit/';
  // the tools add their own "?dgu-key=" to the address
  var q=location.search.replace(/\?/g,'&').replace(/^&/,'?'); if(q!==location.search) history.replaceState(null,'',location.pathname+q);
  root.setAttribute('data-dgu-tool','');
  window.dguKitShow=function(){
    var s=new URLSearchParams(location.search).get('s'); if(s==='kw') return dguKitWork(); var n=/^[1-4]$/.test(s||'')?'step'+s:'dashboard';
    if(f) f.remove(); f=document.createElement('iframe'); f.title='Rhythm Guitar Starter Kit'; f.setAttribute('allow','microphone; autoplay');
    f.style.cssText='position:fixed;left:0;top:0;width:100%;height:100%;border:0;background:#111;z-index:9999';
    var g=f; fetch(B+n+'.html').then(function(r){ if(!r.ok) throw r.status; return r.text(); }).then(function(t){ g.srcdoc=t; }).catch(function(){ g.srcdoc='<body style="background:#111;color:#b3a99c;font:16px system-ui;text-align:center;padding:60px 20px">The page could not load. Check your connection and reload.</body>'; });
    document.body.appendChild(f);
  };
  // ?s=kw&key=G = the Key Workout, straight on the page like on /diamonds-key-workout
  function dguKitWork(){
    var d=document.createElement('div'); d.id='dgu-kw'; document.body.appendChild(d); document.title='Key Workout';
    fetch(B+'kw-gate.js').then(function(r){ if(!r.ok) throw r.status; return r.text(); }).then(function(t){ var s=document.createElement('script'); s.textContent='window.DGU_KW_BASE='+JSON.stringify(new URL(B,location.href).href)+';'+t; document.head.appendChild(s); }).catch(function(){ d.innerHTML='<p style="text-align:center;padding:80px 20px;color:#f1ebe2;font-size:18px">Key Workout did not open. Check your connection, then reload this page.</p>'; });
  }
  dguKitShow();
  new MutationObserver(function(m,o){ if(document.body.classList.contains('sqs-edit-mode-active')){ o.disconnect(); if(f) f.remove(); root.removeAttribute('data-dgu-tool'); window.__dguSimple=0; } }).observe(document.body,{attributes:true,attributeFilter:['class']});
  window.addEventListener('keydown',function(e){ if(e.code==='Space'&&e.target===document.body) e.preventDefault(); },true);
})();
}
document.body?dguGo():document.addEventListener('DOMContentLoaded',dguGo);
