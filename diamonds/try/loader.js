// the one page around the trial: shows page.html and, one after the other, the four tools. BASE = where build.py's files are
function dguGo(){var d=document,root=d.documentElement,c=d.createElement('style');c.textContent="html[data-dgu-tool] :is(header,#header,footer,#footer-sections,#dgu-vol,.header-announcement-bar-wrapper){display:none!important}html[data-dgu-tool],html[data-dgu-tool] body{overflow:hidden!important;background:#111!important}";d.head.appendChild(c);
  if(window.dguTry)return;root.setAttribute('data-dgu-tool','');
  var BASE='https://raw.githubusercontent.com/jamesrobbins43/dojo-audio/claude/diamonds-try/diamonds/try/',N=['page','step1','step2','step3','step4'],got={},f=null,now=-1;
  function get(i){return got[i]=got[i]||fetch(BASE+N[i]+'.html').then(function(r){if(!r.ok)throw r.status;return r.text()}).catch(function(e){delete got[i];throw e})}
  function at(){var s=+new URLSearchParams(location.search).get('s');return s>=1&&s<=4?s:0}
  function show(i){now=i;var g=d.createElement('iframe');g.title='Try The Diamonds Course';g.setAttribute('allow','microphone; autoplay');g.style.cssText='position:fixed;left:0;top:0;width:100%;height:100%;border:0;background:#111;z-index:9999';
    if(f)f.remove();f=g;d.body.appendChild(g); // the old tool is gone first: it lets go of the guitar and the band
    get(i).then(function(t){if(f===g)g.srcdoc=t}).catch(function(){g.srcdoc='<body style="background:#111;color:#d8d0c4;font:18px system-ui;text-align:center;padding:60px 20px">This page could not load. Check your internet and reload.</body>'});
    if(!i)setTimeout(function(){if(now===0)[1,2,3,4].reduce(function(p,k){return p.then(function(){return get(k)})},Promise.resolve()).catch(function(){})},1200)} // the tools load ahead while the diamond is on screen
  window.dguTry=function(i){if(i===now)return;history.pushState(null,'',location.pathname+(i?'?s='+i:''));show(i)};
  window.addEventListener('popstate',function(){if(at()!==now)show(at())});show(at());
  new MutationObserver(function(m,o){if(d.body.classList.contains('sqs-edit-mode-active')){o.disconnect();f.remove();root.removeAttribute('data-dgu-tool')}}).observe(d.body,{attributes:true,attributeFilter:['class']});
}
document.body?dguGo():document.addEventListener('DOMContentLoaded',dguGo);
