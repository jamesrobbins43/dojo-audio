// test helper: lists every flat/sharp on screen with its gap (in % of the letter's size)
window.__audit=function(){var B={A:-.003,B:.05,C:.035,D:.045,E:.055,F:.032,G:.06},o={},plain={},bad=[];
function doc(root){root.querySelectorAll('*').forEach(function(e){if(e.shadowRoot)doc(e.shadowRoot);if(e.tagName==='IFRAME'){try{doc(e.contentDocument)}catch(x){bad.push('frame '+e.src)}}
 if(/^(STYLE|SCRIPT|OPTION)$/.test(e.tagName))return;
 e.childNodes.forEach(function(t){if(t.nodeType!==3||!/[\u266d\u266f]/.test(t.data))return;var w=e.ownerDocument.defaultView,r=e.ownerDocument.createRange();r.selectNodeContents(t);var b=r.getBoundingClientRect();if(!b.width)return;
 var v=t.data.trim(),c=w.getComputedStyle(e);if(v.length>1){plain[(e.className.baseVal||e.className||e.tagName)+':'+v.slice(0,14)]=c.fontFamily.indexOf('DGU Acc')<0?'NOFONT':1;return}
 var p=e.previousSibling,q=p&&p.textContent.slice(-1);if(!p||!/[A-G]/.test(q)){bad.push('noletter '+(e.className.baseVal||e.className)+' prev='+(p&&p.textContent));return}
 var pe=p.nodeType===1?p:e.parentElement,L=parseFloat(w.getComputedStyle(pe).fontSize),S=parseFloat(c.fontSize),n=p.nodeType===1?(p.lastChild||p):p,r2=e.ownerDocument.createRange();r2.setStart(n,n.data?n.data.length-1:0);r2.setEnd(n,n.data?n.data.length:1);
 var a=r2.getBoundingClientRect(),k=e.tagName==='text'?(e.getScreenCTM().a):1;
 var g=(b.left+.09*S*k-a.right+B[q]*L*k),key=(e.tagName==='text'?'svg ':'')+(e.className.baseVal||e.className||e.tagName)+' '+q+v+' L'+Math.round(L*k)+' S'+Math.round(S*k);o[key]=(g/(L*k)*100).toFixed(1)+'% '+g.toFixed(1)+'px'+(c.fontFamily.indexOf('DGU Acc')<0?' NOFONT':'')})})}
doc(document);return JSON.stringify({o:o,plain:plain,bad:bad})};
