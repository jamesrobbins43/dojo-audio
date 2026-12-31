// the hidden page /diamonds-locks-test, made from site-codeblock.html
function dguGo(){var c=document.createElement('style');c.textContent="html[data-dgu-tool] footer,html[data-dgu-tool] #footer-sections,html[data-dgu-tool] #dgu-vol,html[data-dgu-tool] header,html[data-dgu-tool] #header,html[data-dgu-tool] .header-announcement-bar-wrapper{display:none!important}\nhtml[data-dgu-tool],html[data-dgu-tool] body{overflow:hidden!important;background:#111!important}\n";document.head.appendChild(c);
(function(){
  if(window.__dguSimple) return; window.__dguSimple=1;
  var root=document.documentElement, f, B='https://raw.githubusercontent.com/jamesrobbins43/dojo-audio/claude/step-locks/diamonds/locks/';
  // the tools add their own "?dgu-key=" to the address
  var q=location.search.replace(/\?/g,'&').replace(/^&/,'?'); if(q!==location.search) history.replaceState(null,'',location.pathname+q);
  root.setAttribute('data-dgu-tool','');
  window.dguLockShow=function(){
    var s=new URLSearchParams(location.search).get('s'), n=/^[1-4]$/.test(s||'')?'step'+s:'dashboard';
    if(f) f.remove(); f=document.createElement('iframe'); f.title='The Diamonds Test'; f.setAttribute('allow','microphone; autoplay');
    f.style.cssText='position:fixed;left:0;top:0;width:100%;height:100%;border:0;background:#111;z-index:9999';
    var g=f; fetch(B+n+'.html').then(function(r){ if(!r.ok) throw r.status; return r.text(); }).then(function(t){ g.srcdoc=t; }).catch(function(){ g.srcdoc='<body style="background:#111;color:#b3a99c;font:16px system-ui;text-align:center;padding:60px 20px">The page could not load. Check your connection and reload.</body>'; });
    document.body.appendChild(f);
  };
  dguLockShow();
  new MutationObserver(function(m,o){ if(document.body.classList.contains('sqs-edit-mode-active')){ o.disconnect(); f.remove(); root.removeAttribute('data-dgu-tool'); window.__dguSimple=0; } }).observe(document.body,{attributes:true,attributeFilter:['class']});
  window.addEventListener('keydown',function(e){ if(e.code==='Space'&&e.target===document.body) e.preventDefault(); },true);
})();
}
document.body?dguGo():document.addEventListener('DOMContentLoaded',dguGo);
