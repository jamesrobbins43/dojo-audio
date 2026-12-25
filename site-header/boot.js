// test helper: swaps the page's own copy of the script for the one in this folder
window.__boot=async function(base){var t=await(await fetch(base+'tool-fonts.html')).text();(0,eval)(await(await fetch(base+'audit.js')).text());
(function rm(r){r.querySelectorAll('style[data-dguf]').forEach(e=>e.remove());r.querySelectorAll('*').forEach(e=>{if(e.shadowRoot){e.shadowRoot.__dguw=0;rm(e.shadowRoot)}if(e.tagName==='IFRAME'&&e.contentDocument){if(e.contentDocument.body)e.contentDocument.body.__dguw=0;rm(e.contentDocument)}})})(document);document.body.__dguw=0;
(0,eval)(t.slice(t.indexOf('<script>')+8,t.indexOf('</'+'script>')).replace('document.addEventListener(','go();watch(document.body);document.addEventListener('));await new Promise(r=>setTimeout(r,2000));return __audit()};
