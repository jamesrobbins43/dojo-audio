/* Dojo tools in the Diamonds design (CJ, Dec 31 2026): "update the Dojo tool designs according to how we built the Diamonds
   course tools ... ask one question at a time in the beginning, so we don't have to look at settings. And there's a very,
   very simple screen, no header."
   Each Dojo tool page keeps its own code. This file, loaded by every page, asks the questions, sets the tool's own (hidden)
   settings, starts it, and dresses the playing screen. If it can't load, the tool shows its old Settings screen.
   A tool's entry goes in dojo/<tool>.js files: window.DOJO_TOOLS[hostId] = {...}  (see find-the-note.js). */
(function () {
  if (window.dojoSimple) return;
  const RAW = 'https://raw.githubusercontent.com/jamesrobbins43/dojo-audio/ece82ec758ac8d43482b31ddcda95c72fcfb1c6a/diamonds/simple/bg/';
  const PHOTOS = [['01-blue-les-paul.jpg', .126], ['02-stage-guitarist-and-crowd.jpg', .138, '0% 50%'], ['03-church-aisle.jpg', .2], ['04-stage-singer-and-crowd.jpg', .34, '100% 50%'], ['05-light-beam-and-hands.jpg', .4], ['06-purple-auditorium.jpg', .32], ['08-stage-raised-hand.jpg', .3, '0% 50%'], ['09-cross-and-hands.jpg', .18], ['10-strat-purple-room.jpg', .34], ['11-gold-lights.jpg', .24], ['12-stage-band-in-the-dark.jpg', .34, '0% 50%'], ['13-crowd-by-the-wall.jpg', .18], ['14-tele-and-pedals.jpg', .17, '0% 50%'], ['15-worship-hands.jpg', .2]];
  const esc = s => String(s).replace(/[<>"&]/g, c => ({ '<': '&lt;', '>': '&gt;', '"': '&quot;', '&': '&amp;' })[c]);
  const line = (d, w, c) => `<svg viewBox="0 0 48 40" width="${w || 46}" fill="none" stroke="${c || 'currentColor'}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const BOX = '<rect x="3" y="8" width="42" height="22" rx="4.5"/><circle cx="13" cy="19" r="5"/><circle cx="13" cy="19" r="1.2" fill="currentColor"/><circle cx="28" cy="19" r="5"/><circle cx="28" cy="19" r="1.2" fill="currentColor"/><path d="M39 14v10"/>';
  const MIC = '<rect x="18.5" y="3" width="11" height="19" rx="5.5"/><path d="M13 17a11 11 0 0 0 22 0M24 28v6M18 34.5h12"/>';
  const PIC = {
    box: w => line(BOX, w), mic: w => line(MIC, w),
    practice: () => line('<path d="M37 20a13 13 0 1 1-4-9.4M37 5v7h-7"/>', 58, '#18CEFB'),
    audition: () => line('<path d="m24 5 4.6 9.4 10.4 1.5-7.5 7.3 1.8 10.3L24 28.6l-9.3 4.9 1.8-10.3L9 15.9l10.4-1.5z"/>', 58, '#ff4d4d'),
    // a stopwatch, filled as far as the time goes (f = 0 to 1; 0 = no timer)
    watch: f => { const a = f * 2 * Math.PI, x = 24 + 11.5 * Math.sin(a), y = 22 - 11.5 * Math.cos(a); return `<svg viewBox="0 0 48 40" width="58" aria-hidden="true"><path d="M20.5 2.5h7M24 2.5v4.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="24" cy="22" r="15" fill="none" stroke="currentColor" stroke-width="2.2"/>${f >= 1 ? '<circle cx="24" cy="22" r="11.5" fill="#18CEFB"/>' : f ? `<path d="M24 22V10.5A11.5 11.5 0 ${f > .5 ? 1 : 0} 1 ${x.toFixed(2)} ${y.toFixed(2)}Z" fill="#18CEFB"/>` : ''}</svg>`; },
    neck: n => `<svg viewBox="0 0 64 40" width="72" fill="none" stroke="currentColor" stroke-linecap="round" aria-hidden="true"><path d="M8 4v32" stroke-width="3.4"/><path d="M24 4v32M40 4v32M56 4v32" stroke="#6d655c" stroke-width="1.6"/>${Array.from({ length: n }, (_, i) => `<path d="M8 ${(5 + 30 * i / (n - 1)).toFixed(1)}H60" stroke-width="${(1.1 + i * (n < 6 ? .4 : .22)).toFixed(2)}"/>`).join('')}</svg>`
  };
  const ARROW = '<svg viewBox="0 0 20 14" width="16" height="11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 7H2M7.5 1.5 2 7l5.5 5.5"/></svg>';
  const AGAIN = '<svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 8a5.5 5.5 0 1 0 1.8-4.1M2.2 1.6v3.2h3.2"/></svg>';
  const PAUSE = '<svg viewBox="0 0 16 16" width="15" height="15" fill="currentColor" aria-hidden="true"><rect x="3" y="2" width="3.6" height="12" rx="1"/><rect x="9.4" y="2" width="3.6" height="12" rx="1"/></svg>', PLAY = '<svg viewBox="0 0 16 16" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M4 2.2v11.6L13.6 8z"/></svg>';

  /* ---------- look ---------- */
  const PAGE = `
html[data-dojo] footer,html[data-dojo] #footer-sections,html[data-dojo] #dgu-vol{display:none!important}
html[data-dojo] header,html[data-dojo] #header,html[data-dojo] .header-announcement-bar-wrapper{display:none!important}
html[data-dojo],html[data-dojo] body,html[data-dojo] #siteWrapper,html[data-dojo] main,html[data-dojo] #page,html[data-dojo] #page section,html[data-dojo] #page .section-background{background:#111!important}
html[data-dojo],html[data-dojo] body{overflow:hidden!important}
.dojo-host{display:block!important;position:fixed!important;left:0!important;right:0!important;top:var(--dojo-top,0px)!important;bottom:0!important;width:auto!important;height:auto!important;max-width:none!important;margin:0!important;padding:0!important;z-index:9!important;background:#111!important;overflow:hidden!important;visibility:visible!important}
@media (orientation:portrait){.dojo-host[data-ph]{box-sizing:border-box!important;right:auto!important;bottom:auto!important;top:0!important;width:100vh!important;width:100dvh!important;height:100vw!important;transform-origin:0 0!important;transform:translateX(100vw) rotate(90deg)!important}}`;
  const CSS = `
:host{color-scheme:dark;--bg:#111;--card:#1f1f1f;--fg:#f1ebe2;--muted:#b3a99c;--line:#3a3a3a;--brand:#18CEFB;--accent:#18CEFB;--accent-ink:#001218;--warn:#e8c548;--bad:#ff5c5c;
--sf:"DGU Digits","brandon-grotesque","Outfit",system-ui,sans-serif;--sb:"DGU Acc","avenir-next-lt-pro","Avenir Next","Avenir","Segoe UI",system-ui,sans-serif;color:var(--fg);font:16px/1.45 var(--sf)}
*{box-sizing:border-box}[hidden]{display:none!important}button{font:inherit;color:inherit;cursor:pointer}button:focus-visible{outline:3px solid var(--brand);outline-offset:3px}
#sbg{position:absolute;inset:0;z-index:0;background:#111;overflow:hidden}#sbg i{position:absolute;inset:0;background-size:cover;background-position:50% 50%;transition:filter .4s,opacity .4s}
#sbg::before{content:"";position:absolute;z-index:1;left:0;right:0;top:0;height:150px;background:linear-gradient(rgba(6,6,6,.86) 0,rgba(6,6,6,.82) 34%,rgba(6,6,6,.6) 56%,rgba(6,6,6,.28) 78%,transparent)}
#sbg::after{content:"";position:absolute;inset:0;background:radial-gradient(ellipse 62% 62% at 50% 92%,rgba(0,0,0,.68) 0,rgba(0,0,0,.574) 25%,rgba(0,0,0,.34) 50%,rgba(0,0,0,.106) 75%,transparent),radial-gradient(ellipse 100% 115% at 50% 52%,rgba(0,0,0,.92) 0,rgba(0,0,0,.776) 25%,rgba(0,0,0,.46) 50%,rgba(0,0,0,.144) 75%,transparent)}
:host([data-s=play]) #sbg i{filter:brightness(.65)}:host([data-s=done]) #sbg i{opacity:.05!important}
#sname{position:absolute;z-index:3;top:18px;left:0;right:0;text-align:center;font-size:17px;font-weight:600;letter-spacing:.02em;line-height:1.2;color:var(--muted);pointer-events:none}
:host(:not([data-s=ask])) #shome,:host(:not([data-s=ask])) #sname,:host(:not([data-s=ask])) #sdemo{display:none}
#sdemo{position:absolute;z-index:4;top:12px;right:28px;display:inline-flex;align-items:center;gap:7px;min-height:34px;padding:0 13px;border:0;border-radius:999px;background:#2b2b2b;font-size:14px;font-weight:600}#sdemo svg{color:var(--brand)}#sdemo:hover{background:#3a3a3a}#sdemo::after{content:"";position:absolute;inset:-6px}
#sq{position:absolute;inset:0;z-index:2;overflow:auto;display:flex;flex-direction:column}:host(:not([data-s=ask])) #sq{display:none}
#sqi{zoom:var(--zq,1);margin:auto;width:100%;display:flex;flex-direction:column;align-items:center;gap:26px;padding:60px 16px 32px;text-align:center}
#sq h2{font-size:24px;font-weight:600;line-height:1.2;margin:0;color:var(--fg);letter-spacing:0;text-transform:none;text-wrap:balance}
#sq .lead{margin:0 0 14px;max-width:560px;font-size:31px;font-weight:700;line-height:1.15;text-wrap:balance;animation:slead .9s cubic-bezier(.2,.7,.2,1) both}#sq .lead i{font-style:normal;display:inline-block;opacity:0;animation:sword .6s ease-out both;animation-delay:calc(.12s + var(--i)*.09s)}
#sq .first{animation:slead .7s ease-out both;animation-delay:var(--d,.9s);display:flex;flex-direction:column;align-items:center;gap:26px;width:100%}
@keyframes sword{from{opacity:0;transform:translateY(.45em)}to{opacity:1;transform:none}}@keyframes slead{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
.opts{display:flex;flex-wrap:wrap;gap:14px;justify-content:center;max-width:720px}
.qo{background:#1c1c1c;border:0;border-radius:12px;padding:18px 22px 15px;min-width:104px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;gap:10px;transition:background .15s;color:var(--fg)}.qo:hover{background:#2e2e2e}.qo .pic{flex:1;display:flex;align-items:center;justify-content:center}.qo svg{display:block;max-width:100%}.qo .t{display:block}.qo:not(:has(.pic)){justify-content:center}
.qo b{display:block;font-size:16px;font-weight:600;line-height:1.2}.qo small{display:block;font-size:13px;line-height:1.35;color:var(--muted);margin-top:3px;text-wrap:balance}
.opts.big{display:grid;grid-auto-flow:column;grid-auto-columns:1fr}
.opts.keys{display:grid;grid-template-columns:repeat(6,86px);gap:6px}.keys .qo{background:none;min-width:0;padding:12px 6px;justify-content:center}.keys .qo b{font-size:22px}.qo .acc{font-size:.7em;position:relative;top:-.34em;margin-left:.06em;display:inline-block;width:0;line-height:1}.opts.three{display:grid;grid-template-columns:repeat(3,minmax(0,150px))}.three .qo b,.two .qo b{white-space:nowrap}.qo .m{font-size:.85em}
.opts.row{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,96px);gap:8px;width:100%}.row .qo{min-width:0;padding:16px 6px 13px;justify-content:center}.row .qo b{font-size:18px}
.keys .qo:hover{background:rgba(255,255,255,.13)}.opts .qo[aria-pressed=true]{background:rgba(24,206,251,.2)!important;color:var(--fg)!important}
.ends{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;align-items:center}
.back{background:none;border:0;color:var(--muted);font-size:15px;padding:10px 18px;min-height:44px}.back:hover{color:var(--fg)}
.go{background:var(--brand);color:#001218;border:0;border-radius:999px;padding:10px 26px;font-size:15px;font-weight:600}.go:disabled{opacity:.35;cursor:default}.nxs{background:#1c1c1c;border:0;border-radius:999px;padding:10px 22px;font-size:15px;font-weight:600;color:var(--fg)}.nxs:hover{background:#2e2e2e}
#sq .just,#sq .msg{margin:0;max-width:480px;font-size:17px;line-height:1.5;color:#d8d0c4;text-wrap:balance}#sq .msg{color:var(--warn)}
#sq :is(.back,.go,.nxs,.just,.msg,small),.dsc{font-family:var(--sb)!important}
.dsc{position:absolute;z-index:5;display:flex;align-items:center;gap:9px;background:none;border:0;border-radius:12px;padding:11px 12px;font-size:14.5px;font-weight:600;line-height:1.2;color:#978e82;transition:background .15s,color .15s;white-space:nowrap}.dsc:hover{background:#1c1c1c;color:var(--fg)}.dsc:disabled{opacity:.35;cursor:default}
#slow{position:absolute;z-index:5;left:18px;bottom:18px;display:flex;gap:2px;zoom:var(--zc,1)}#slow .dsc,#sright .dsc{position:static}#sover{right:18px;top:14px;zoom:var(--zc,1)}#sico{left:18px;top:14px;color:var(--brand);zoom:var(--zc,1)}#shome{left:18px;top:8px;text-decoration:none}
#sright{position:absolute;z-index:5;right:22px;bottom:18px;display:flex;align-items:center;gap:14px;zoom:var(--zc,1)}#scount{font-size:17px;font-weight:600;color:#c9c0b4;font-variant-numeric:tabular-nums;white-space:nowrap}
#spause{width:44px;height:44px;border-radius:50%;border:0;background:#2b2b2b;color:var(--fg);display:flex;align-items:center;justify-content:center;padding:0}#spause:hover{background:#3a3a3a}#spause:disabled{opacity:.35;cursor:default}
:host([data-s=ask]) :is(#slow,#sright,#sover,#sico){display:none}:host([data-s=done]) :is(#sright,#sover,#sico,.sx){display:none}
#svid{position:absolute;inset:0;z-index:20;background:rgba(0,0,0,.9);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:20px}#svid div{width:min(1000px,100%,calc((100vh - 200px)*1.675));aspect-ratio:1.675;border-radius:12px;overflow:hidden;background:#111}#svid iframe{width:100%;height:100%;border:0;display:block}
.wrap{position:absolute!important;inset:0;z-index:2;margin:0!important;max-width:none!important;width:auto!important;padding:0;background:none!important;border:0;overflow:auto;zoom:var(--zt,1);color:var(--fg)}:host([data-s=ask]) .wrap{display:none!important}
#sendbox{display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:100%;width:100%;padding:0 8px}.wrap.s-own>*:not(#sendbox){display:none!important}
:is(#dgDone,#done)>*:not(.send),#res :is(.dn-head,.res-btns,#again,#toPrac){display:none!important}
.send{display:flex;flex-direction:column;align-items:center;gap:14px;width:100%;max-width:640px;margin:0 auto;text-align:center;animation:slead .5s ease-out both}.send p{margin:0}.se-t{font-size:34px;font-weight:700;line-height:1.15;text-wrap:balance;color:var(--fg);font-family:var(--sf)!important}.se-s{max-width:500px;font-size:19px;line-height:1.45;color:#d8d0c4;text-wrap:balance;font-family:var(--sb)!important}
.se-w{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px}.se-w span{font-size:15px;color:var(--muted);margin-right:4px;font-family:var(--sb)!important}.se-w b{background:#1a1a1a;border-radius:10px;padding:6px 13px;font-size:18px;font-weight:600}
.se-b{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:12px}.se-b button{min-height:44px}.se-n{display:inline-flex;align-items:center;gap:9px;min-height:44px;color:var(--brand);font-size:17px;font-weight:600;text-decoration:none}.se-n:hover{text-decoration:underline;text-underline-offset:4px}.se-n svg{transform:scaleX(-1)}
@media (max-width:640px){.se-t{font-size:28px}.se-s{font-size:17px}}:host([data-ph]) .send{gap:8px}:host([data-ph]) .se-t{font-size:25px}:host([data-ph]) .se-s{font-size:16px;max-width:560px}:host([data-ph]) .se-b{margin-top:4px}
@media (max-width:640px){#sdemo{top:auto;bottom:16px;right:16px}#sqi{gap:20px;padding:56px 12px 70px}#sq .lead{font-size:27px;margin-bottom:8px}#sq .first{gap:20px}
.opts{gap:10px}.opts.big{gap:8px;width:100%;max-width:420px}.big .qo{padding:16px 8px 13px;min-width:0}.opts.keys{grid-template-columns:repeat(4,78px)}.opts.row{grid-auto-columns:minmax(0,1fr);gap:6px;max-width:420px}.opts.two{display:grid;grid-template-columns:repeat(2,minmax(0,150px))}.two .qo{min-width:0;padding:16px 10px 13px}
#slow{left:4px;bottom:10px;gap:0}#slow .dsc{padding:12px 9px;font-size:13.5px}#sright{right:12px;bottom:10px;position:static}#spause{position:absolute;z-index:5;right:12px;bottom:10px}#scount{position:absolute;z-index:5;left:0;right:0;top:20px;text-align:center;font-size:15px;pointer-events:none}#sover{right:4px;top:8px}#sico{left:4px;top:8px}#shome{left:4px;top:8px}}
@media (prefers-reduced-motion:reduce){*,*::before{animation:none!important;transition:none!important}#sq .lead i{opacity:1}}`;

  /* ---------- a soft tap on every click in the questions (as in Diamonds) ---------- */
  let ac = null;
  function tap() { try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state !== 'running') ac.resume();
    const n = Math.round(ac.sampleRate * .022), b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.min(1, i / (n * .05)) * Math.exp(-i / (n * .16));
    const o = ac.createBufferSource(), g = ac.createGain(), l = ac.createBiquadFilter(), h = ac.createBiquadFilter(); l.type = 'lowpass'; l.frequency.value = 1300; h.type = 'highpass'; h.frequency.value = 550; o.buffer = b; g.gain.value = .5; o.connect(l).connect(h).connect(g).connect(ac.destination); o.start();
  } catch (e) {} }

  /* ---------- the input ---------- */
  const inner = t => /built-?in|realtek|macbook|imac|internal|webcam|camera|microphone array|iphone|airpods|headset/i.test(t);
  const saved = () => { try { const v = localStorage.getItem('dgu-mic'); return v ? v[0] === '{' ? JSON.parse(v) : { id: v, label: '' } : null; } catch (e) { return null; } };
  const devs = async () => { try { return (await navigator.mediaDevices.enumerateDevices()).filter(d => d.kind === 'audioinput' && d.label && d.deviceId && d.deviceId !== 'default' && d.deviceId !== 'communications'); } catch (e) { return []; } };
  const granted = async () => { try { return (await navigator.permissions.query({ name: 'microphone' })).state === 'granted'; } catch (e) { return false; } };
  async function known() { // the input chosen last time, if it is plugged in and the browser may listen
    const s = saved(); if (!s || !await granted()) return null; const l = await devs(); return l.find(d => d.deviceId === s.id) || (s.label && l.find(d => d.label === s.label)) || null;
  }

  window.dojoSimple = function (host, T) {
    const root = host.shadowRoot, wrap = root.querySelector(T.wrap || '.wrap'), de = document.documentElement, $ = s => root.querySelector(s);
    if (!T.keep) root.querySelectorAll('style').forEach(s => { if (!/dgu-?(tool-)?fonts?|avenir|@font-face/i.test((s.id || '') + s.textContent.slice(0, 400)) || s === root.querySelector('style')) s.media = 'not all'; });
    const pst = document.createElement('style'); pst.textContent = PAGE; document.head.appendChild(pst);
    const st = document.createElement('style'); st.id = 'dojo-css'; st.textContent = CSS + (T.css || ''); root.appendChild(st);
    // the photo behind it: the next one each visit
    let n = Math.floor(Math.random() * PHOTOS.length); try { const l = localStorage.getItem('dojo-photo'); if (l !== null) n = (+l + 1) % PHOTOS.length || 0; localStorage.setItem('dojo-photo', n); } catch (e) {}
    const P = PHOTOS[n], video = T.video === undefined ? (($('.dgu-demo-panel iframe') || {}).dataset || {}).src : T.video;
    wrap.insertAdjacentHTML('beforebegin', `<div id="sbg" aria-hidden="true"><i style="background-image:url(${RAW + P[0]});opacity:${Math.min(.62, P[1] * 1.9)};${P[2] ? 'background-position:' + P[2] : ''}"></i></div>
      <a class="dsc" id="shome" href="${window.DOJO_HOME ? esc(window.DOJO_HOME[0]) : /^\/dojo-preview/.test(location.pathname) ? '/dojo-preview' : '/members'}">${ARROW}${window.DOJO_HOME ? esc(window.DOJO_HOME[1]) : 'Dojo'}</a><div id="sname">${esc(T.name)}</div>${video ? '<button type="button" id="sdemo"><svg viewBox="0 0 10 12" width="9" height="10.5" fill="currentColor" aria-hidden="true"><path d="M0 0v12l10-6z"/></svg>Demo</button>' : ''}<div id="sq"><div id="sqi"></div></div>`);
    wrap.insertAdjacentHTML('afterend', `<button type="button" class="dsc" id="sico" aria-label="Change the input" hidden>${PIC.box(28)}</button><button type="button" class="dsc" id="sover">${AGAIN}Start Over</button>
      <div id="slow"><button type="button" class="dsc" id="sset">${ARROW}Settings</button></div><div id="sright"><span id="scount"></span><button type="button" id="spause" aria-label="Pause">${PAUSE}</button></div>`);
    host.classList.add('dojo-host'); document.body.appendChild(host); de.setAttribute('data-dojo', '');
    const q = $('#sqi'), A = {}; let at = 0, sub = null, msg = '', busy = false, intro = true, swap = false, wantMic = false, micKnown = null, waiting = 0;
    if (T.mic) known().then(d => { micKnown = d; });

    /* size: everything grows with the window, as in Diamonds */
    const PZ = T.size || [900, 500];
    function grow() {
      const h = document.querySelector('header,#header'), b = h && getComputedStyle(h).display !== 'none' ? Math.max(0, Math.round(h.getBoundingClientRect().bottom)) : 0; host.style.setProperty('--dojo-top', b + 'px');
      const up = host.hasAttribute('data-ph') && innerHeight > innerWidth, w = up ? innerHeight : innerWidth, H = (up ? innerWidth : innerHeight) - b, z = (a, c, m) => Math.min(m, Math.max(1, Math.min(w / a, H / c))).toFixed(3);
      host.style.setProperty('--zq', Math.max(z(760, T.qh || 440, 2.2) - (H < 420 ? 1 : 0), Math.max(.72, Math.min(1, H / 420))).toFixed(3)); host.style.setProperty('--zt', w < 700 ? 1 : Math.max(.6, Math.min(2.2, w / PZ[0], H / PZ[1])).toFixed(3)); host.style.setProperty('--zc', z(1200, 680, 1.5));
    }
    addEventListener('resize', grow); addEventListener('load', grow);

    /* what is on screen follows the tool itself */
    const state = () => T.state ? T.state(root, wrap) : wrap.classList.contains('w-done') ? 'done' : /\b(w-play|ss-play)\b/.test(wrap.className) ? 'play' : 'ask';
    let was = '', mem = {};
    function sync() {
      const s = state(); if (s === 'ask' && waiting) return; if (s !== 'ask') waiting = 0; if (s === was) return; was = s;
      host.setAttribute('data-s', s); de.toggleAttribute('data-dojo-full', s !== 'ask'); grow(); wrap.scrollTop = 0;
      if (s === 'ask') ask(wantMic ? 'mic' : null); else $('#sico').hidden = !(T.mic && A.mode === 'rec');
      if (s === 'play') mem = {}; if (s !== 'done') { const b = $('#sendbox'); if (b) b.remove(); wrap.classList.remove('s-own'); }
      if (s === 'done' && T.end) finish();
      if (T.on) T.on(s, root);
    }

    /* ---------- the end of a round (CJ Jan 2 2027: "new phrases, new responses that pertain to the result and stay encouraging, but something more human, customized") ----------
       T.end(root, A, mem) = {say: [title, sentence], again: the tool's own (hidden) button, work: [what to work on], label, step: 1 faster / -1 slower / 0, add: [question id, value, button text]} */
    function finish() {
      const e = T.end(root, A, mem); let box = [$('#dgDone'), $('#done'), $('#res')].find(x => x && !x.hidden && x.innerHTML);
      if (!box) { box = document.createElement('div'); box.id = 'sendbox'; wrap.append(box); wrap.classList.add('s-own'); } if (box.querySelector('.send')) return;
      const L = T.times, i = L && e.step ? L[1].findIndex(v => String(v) === String(A[L[0]])) + e.step : -1, t = L && L[1][i], add = e.add || (t != null ? [L[0], t, t === L[1][0] && L[2] ? L[2] : `Try ${t} seconds`] : null);
      const pv = /^\/dojo-preview/.test(location.pathname), N = T.next, d = document.createElement('div'); d.className = 'send'; d.setAttribute('aria-live', 'polite');
      d.innerHTML = `<p class="se-t">${e.say[0]}</p><p class="se-s">${e.say[1]}</p>${e.work && e.work.length ? `<div class="se-w"><span>${e.label || 'Work on these'}</span>${e.work.map(w => `<b>${w}</b>`).join('')}</div>` : ''}
        <div class="se-b"><button type="button" class="go" data-e="again">Go again</button>${add ? `<button type="button" class="nxs" data-e="add">${add[2]}</button>` : ''}${T.steps.some(q => q.id === 'key') ? '<button type="button" class="nxs" data-e="key">Change key</button>' : ''}</div>
        ${N ? `<a class="se-n" href="${pv ? '/dojo-preview-' + N[1] : '/' + N[2]}">Next: ${N[0]} ${ARROW}</a>` : ''}`;
      box.prepend(d);
      d.onclick = ev => { const b = ev.target.closest('[data-e]'); if (!b) return; b.blur(); tap(); const k = b.dataset.e;
        if (k === 'again') return press(typeof e.again === 'string' ? e.again : e.again[0]);
        if (k === 'add') { A[add[0]] = add[1]; waiting = 1; press(B.settings); return begin(); }
        press(B.settings); sync(); ask('key'); swap = true; };
    }

    /* ---------- questions ---------- */
    const val = v => typeof v === 'function' ? v(A, root) : v;
    const steps = () => T.steps.concat(T.mic ? [{ id: 'mic', q: 'Where is your guitar plugged in?', cls: 'big', when: () => A.mode === 'rec' && (wantMic || !micKnown), opts: () => sub ? sub.map(d => ['d:' + d.deviceId, d.label.replace(/ \([0-9a-f]{4}:[0-9a-f]{4}\)$/i, ''), '', PIC.box()]) : [['box', 'Interface', '', PIC.box()], ['mic', 'Mic', '', PIC.mic()]] }] : []).filter(s => !s.when || s.when(A));
    function ask(id) { at = Math.max(0, steps().findIndex(s => s.id === id)); sub = null; msg = ''; draw(); }
    function draw() {
      const s = steps()[at], first = at === 0 && intro, words = T.line.split(' ');
      const body = `<h2>${s.id === 'mic' && sub ? 'Which interface?' : val(s.q)}</h2><div class="opts ${val(s.cls) || ''}">${val(s.opts).map(([v, l, d, pic]) => `<button type="button" class="qo" data-v="${esc(v)}"${s.multi ? ` aria-pressed="${(A[s.id] || []).includes(String(v))}"` : ''}>${pic ? `<span class="pic">${pic}</span>` : ''}<span class="t"><b>${T.tight ? T.tight(l) : l}</b>${d ? `<small>${d}</small>` : ''}</span></button>`).join('')}</div>`
        + (s.id === 'mic' && msg ? `<p class="msg" role="alert">${esc(msg)}</p>` : s.id === 'mic' && !sub ? '<p class="just" id="sallow">Your browser may ask to use your microphone. Click Allow.</p>' : s.just ? `<p class="just">${val(s.just)}</p>` : '')
        + (at || s.multi || s.all ? `<div class="ends">${at ? '<button type="button" class="back">‹ Back</button>' : ''}${s.multi ? `<button type="button" class="go"${(A[s.id] || []).length ? '' : ' disabled'}>Next</button>` : ''}${s.all ? `<button type="button" class="nxs all">${s.all}</button>` : ''}</div>` : '');
      q.innerHTML = first ? `<p class="lead">${words.map((w, i) => `<i style="--i:${i}">${esc(w)}</i>`).join(' ')}</p><div class="first" style="--d:${(.5 + words.length * .09).toFixed(2)}s">${body}</div>` : body;
      if (at === 0) intro = false; $('#sq').scrollTop = 0;
    }
    function nextQ() { if (swap) { swap = false; return begin(); } at++; sub = null; msg = ''; at < steps().length ? draw() : begin(); }
    function begin() {
      T.apply(A, root); wantMic = false; waiting = 1;
      // the tool starts by itself; if it can't open the input, say so on the input question
      let again = T.mic && T.mic.ready; const t0 = Date.now(), check = () => { if (!waiting) return; if (again && T.mic.ready(root)) { again = null; T.start(root, A); sync(); } const e = T.mic && A.mode === 'rec' && T.mic.failed(root); if (e || Date.now() - t0 > 9000) { waiting = 0; micKnown = null; wantMic = !!T.mic && A.mode === 'rec'; msg = ''; ask('mic'); if (wantMic) { msg = e || 'The input did not open. Try again.'; draw(); } return; } setTimeout(check, 300); };
      T.start(root, A); sync(); setTimeout(check, 700);
    }
    async function pickMic(v) {
      let l = await devs(), id = v.startsWith('d:') ? v.slice(2) : '';
      if (!l.length) { // the browser hides the names of the inputs until it is allowed to listen
        try { const s = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } }); l = await devs(); s.getTracks().forEach(t => t.stop()); }
        catch (e) { msg = 'Your browser is not allowed to listen. Click the microphone icon in the address bar, allow it, then try again.'; return draw(); }
      }
      if (!id) { const c = l.filter(d => inner(d.label) === (v === 'mic')); if (v === 'box' && c.length > 1) { sub = c; msg = ''; return draw(); } if (v === 'box' && !c.length) { msg = 'No interface was found. Plug it in, then try again.'; return draw(); } id = (c[0] || l[0] || {}).deviceId || ''; }
      const d = l.find(d => d.deviceId === id); if (d) try { localStorage.setItem('dgu-mic', JSON.stringify({ id, label: d.label })); } catch (e) {}
      micKnown = d || null; T.mic.set(root, id); at++; begin();
    }
    q.addEventListener('click', async e => {
      const b = e.target.closest('button'); if (!b || busy || waiting) return; tap(); const s = steps()[at];
      if (b.classList.contains('back')) { swap = false; if (sub) sub = null; else at--; msg = ''; return draw(); }
      if (b.classList.contains('all')) { A[s.id] = s.multi ? val(s.opts).map(o => String(o[0])) : 'all'; return nextQ(); }
      if (b.classList.contains('go')) return nextQ();
      const v = b.dataset.v;
      if (s.id === 'mic') { busy = true; try { await pickMic(v); } finally { busy = false; } return; }
      if (s.multi) { const l = A[s.id] || []; A[s.id] = l.includes(v) ? l.filter(x => x !== v) : l.concat(v); b.setAttribute('aria-pressed', A[s.id].includes(v)); q.querySelector('.go').disabled = !A[s.id].length; return; }
      A[s.id] = v; if (s.id === 'mode' && v === 'rec' && T.mic) { micKnown = await known(); if (micKnown) T.mic.set(root, micKnown.deviceId); } nextQ();
    });

    /* ---------- the few buttons around the playing screen: each presses the tool's own (hidden) button ---------- */
    const B = T.buttons || {}, get = v => typeof v === 'function' ? v(root) : $(v), press = v => { const b = get(v); if (b && b.click) b.click(); };
    $('#sset').onclick = () => { press(B.settings); };
    if (B.over) $('#sover').onclick = () => press(B.over); else $('#sover').remove();
    $('#sico').onclick = () => { wantMic = true; press(B.settings); };
    if (B.pause) $('#spause').onclick = () => press(B.pause); else $('#spause').remove();
    const extra = (B.extra || []).map(([sel, label]) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'dsc sx'; b.onclick = () => press(sel); $('#slow').append(b); return [b, sel, label]; });
    function mirror() {
      sync(); if (T.tick && was === 'play') T.tick(root, mem);
      const p = B.pause && get(B.pause), m = $('#spause'); if (p && m) { const r = /resume/i.test(p.textContent + (p.getAttribute('aria-label') || '')), h = r ? PLAY : PAUSE; if (m.dataset.r !== String(r)) { m.dataset.r = r; m.innerHTML = h; m.setAttribute('aria-label', r ? 'Resume' : 'Pause'); } if (m.disabled !== p.disabled) m.disabled = p.disabled; }
      const c = B.count ? String(typeof B.count === 'function' ? B.count(root) : ($(B.count) || {}).textContent || '') : ''; if ($('#scount').textContent !== c) $('#scount').textContent = c;
      extra.forEach(([b, sel, label]) => { const o = get(sel), t = o ? label(o, root) : ''; if (b.innerHTML !== t && b.dataset.t !== t) { b.innerHTML = t; b.dataset.t = t; } b.hidden = !t; });
    }
    if (video) $('#sdemo').onclick = () => { root.insertBefore(Object.assign(document.createElement('div'), { id: 'svid', innerHTML: `<div><iframe src="${esc(video)}&autoplay=1" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen title="Demo"></iframe></div><button type="button" class="nxs">Close</button>` }), st); $('#svid button').onclick = () => $('#svid').remove(); $('#svid').onclick = e => { if (e.target.id === 'svid') e.target.remove(); }; };
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('#svid')) $('#svid').remove(); });
    new MutationObserver(sync).observe(wrap, { attributes: true, attributeFilter: ['class'] });
    new MutationObserver(mirror).observe(wrap, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['disabled', 'aria-pressed', 'hidden', 'aria-label'] });
    if (T.init) T.init(root, host, { A, begin }); if (T.poll) setInterval(mirror, T.poll);
    sync(); mirror(); grow(); scrollTo(0, 0); setTimeout(grow, 300); setTimeout(grow, 1500);
  };
  window.dojoPic = PIC; window.DOJO_TOOLS = window.DOJO_TOOLS || {};

  /* ---------- the tools ---------- */
  const setRange = (r, sel, v, ev) => { const e = r.querySelector(sel); if (!e) return; e.value = v; e.dispatchEvent(new Event(ev || 'input', { bubbles: true })); };
  const click = (r, sel) => { const b = r.querySelector(sel); if (b) b.click(); };
  // no Practice or Audition in the Dojo (CJ Jan 2 2027: "those aren't being placed on some scoring dashboard"): the question is only how they answer. The values stay the tools' own: prac, rec
  const GTR = line('<path d="M44 3 27.5 19.5M40.5 2.5l5 5"/><path d="M27 15.5c-3.4-2.6-7-1.6-8.6 1.4-1.2 2.3-2.6 2.7-5 3.2C7.6 21.300 5 25.500 7.300 30.500c1 2.200 2.500 3.700 4.700 4.700 5 2.300 9.200-.300 10.400-6.100.500-2.400.900-3.800 3.200-5 3-1.600 4-5.200 1.400-8.600z"/><circle cx="19" cy="23.500" r="2.600"/>', 62), TAP = line('<rect x="5" y="5" width="38" height="25" rx="3"/><path d="M17 36h14M24 30v6"/>', 62);
  const MODE = (q, a, b) => ({ id: 'mode', q, cls: 'big', opts: [['prac', ...a, TAP], ['rec', ...b, GTR]] });
  const setMic = store => ({
    set: (r, id) => { try { localStorage.setItem(store, JSON.stringify(id)); } catch (e) {} const s = r.querySelector('#dev'); if (!s) return; if (![...s.options].some(o => o.value === id)) s.add(new Option('Input', id)); s.value = id; s.dispatchEvent(new Event('change')); },
    failed: r => { const t = (r.querySelector('#rinfo') || {}).textContent || ''; return /couldn|can.t listen|address bar/i.test(t) ? t.replace(/press Connect again/i, 'try again') : ''; }
  });

  /* ---------- what it says after a round ----------
     Everything said here comes from the round itself. Where the tool can't check the answers, it never claims they were right. Each list takes turns, so the same words don't come back right away. */
  const pick = l => { l = l.filter(Boolean); let n = 0; try { n = (+localStorage.getItem('dojo-say') || 0) + 1; localStorage.setItem('dojo-say', n % 9240); } catch (e) {} return l[n % l.length]; };
  const and = l => l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + (l.length > 2 ? ',' : '') + ' and ' + l[l.length - 1];
  const num = (r, s) => parseFloat((r.querySelector(s) || {}).textContent), uniq = l => [...new Set(l)];
  const keyName = A => A.key === 'all' || A.key == null ? '' : NAMES[A.key], inKey = A => keyName(A) ? ' in the key of ' + keyName(A) : ' in every key';
  const UNHEARD = k => ['Your guitar was hard to hear.', `${k} didn’t come through. Turn up a little, check the input at the top left, and go again.`];
  // the guitar answered: the tool's own result, one card for each question
  const heard = r => { const c = [...r.querySelectorAll('#res .cd')].map(d => ({ n: d.querySelector('.nm').firstChild.textContent.trim(), x: d.querySelector('.nm span').textContent, sc: num(d, '.sc'), why: d.querySelector('.why').textContent })), ov = r.querySelector('#res .ov'), b = {};
    r.querySelectorAll('#res .bar').forEach(x => { b[x.querySelector('span').textContent] = +x.querySelector('b').textContent; }); return { c, v: ov ? parseInt(ov.lastChild.textContent, 10) || 0 : 0, b, none: c.filter(x => /^No (note|chord) heard/.test(x.why)).length }; };
  function endNote(r, A) {
    const res = r.querySelector('#res');
    if (res && !res.hidden) {
      const h = heard(r), n = h.c.length || 1, low = uniq(h.c.filter(x => x.sc < 70).sort((a, b) => a.sc - b.sc).map(x => x.n)).slice(0, 4), right = h.c.filter(x => x.sc && !/^(No note|Played|Right note, wrong)/.test(x.why)).length, again = '#again', one = low[0];
      if (h.none > n / 2) return { say: UNHEARD(h.none + ' of ' + n + ' notes'), again };
      if (h.b.Notes >= 80 && h.b.Pitch < 65) return { say: pick([['You knew where they were.', `${right} of ${n} notes were right. They just ran a little out of tune, so tune up and go again.`], ['Right notes, tired strings.', `You found ${right} of ${n}. A quick tune-up will make them sound as good as you played them.`]]), again };
      if (h.v >= 90) return { say: pick([['You know right where to go.', `${right} of ${n} notes, on a real guitar, without a hint.`], ['That’s what it sounds like when you know the neck.', `${right} of ${n} notes landed.`]]), again, work: low, step: 1 };
      if (h.v >= 65) return { say: pick([['Your hands are learning the map.', `You landed ${right} of ${n}.${one ? ` ${one} took the most searching, so give it a little extra time.` : ''}`], ['More of the neck is yours now.', `${right} of ${n} notes were right.${one ? ` Next round, watch for ${one}.` : ''}`]]), again, work: low };
      return { say: pick([['This is the slow part. Stay with it.', `You landed ${right} of ${n}. Say the note out loud, find it, then play it. Fast comes later.`], ['Every player you admire did this part too.', `You landed ${right} of ${n} so far.${one ? ` Start with ${one}, and let the rest wait.` : ''}`]]), again, work: low, step: -1 };
    }
    const S = [...r.querySelectorAll('#done .dn-stat b')].map(b => b.textContent), m = /(\d+)\/(\d+)/.exec(S[0] || ''), again = '#dnAgain', c = /of (\d+)|all (\d+)/.exec((r.querySelector('#done .dn-s') || {}).textContent || '');
    if (!m) return { say: pick([['You just saw ' + (c ? c[1] || c[2] : 20) + ' notes go by.', 'Next round, tap the fret before the answer shows. You’ll find out which ones you already know.'], ['Now try beating the answer.', 'Tap the fret as soon as you know it, and you’ll see which notes you already own.']]), again };
    const right = +m[1], n = +m[2], q = right / n, streak = +S[1] || 0, avg = parseFloat(S[2]), miss = [...r.querySelectorAll('#done .dn-chips span')].filter(x => x.parentNode.classList.contains('dn-chips')).map(x => x.textContent), M = and(miss.slice(0, 3)), is = miss.length === 1;
    if (q >= .9) return { say: pick([['Your practice is showing.', `You found ${right} of ${n} on the first try.`], streak > 9 && ['You were locked in.', `${streak} in a row without a miss, and ${right} of ${n} on the first try.`], avg < 3 && ['That was quick.', `${right} of ${n} on the first try, at about ${avg < 1.5 ? 'a second' : Math.round(avg) + ' seconds'} a note.`]]), again, work: miss, label: 'One more look', step: 1 };
    if (q >= .6) return { say: pick([['It’s starting to stick.', `You found ${right} of ${n} on the first try. ${M} ${is ? 'is the one' : 'are the ones'} still hiding.`], ['You’re closer than it feels.', `${right} of ${n} came right away. Give ${M} one more pass.`], streak > 4 && ['You found a groove.', `${streak} in a row at one point. Now bring ${M} along with the rest.`]]), again, work: miss };
    if (right) return { say: pick([['This is the slow part. Stay with it.', `You found ${right} of ${n} on the first try, and every miss showed you where the note lives.`], ['You just did the hard part: you stayed.', `${right} of ${n} on the first try. Pick one note, ${miss[0]}, and find it everywhere before you worry about the rest.`]]), again, work: miss.slice(0, 5), step: -1 };
    return { say: ['Everybody’s first lap looks like this.', 'Now you’ve seen where each one is. Take your time, and use the dots as landmarks.'], again, step: -1 };
  }
  const stepTick = (r, mem) => { const k = count(r), no = r.querySelector('#tapCh button.no'); if (no && mem.k !== k) { mem.k = k; const m = /(half|whole) step\s*(up|down)/i.exec(r.querySelector('#ask').textContent.replace(/\s+/g, ' ')); if (m) { const t = `${m[1].toLowerCase()} steps ${m[2].toLowerCase()}`; (mem.m = mem.m || {})[t] = (mem.m[t] || 0) + 1; } } };
  function endSteps(r, A, mem) {
    const m = /(\d+) of (\d+)/.exec((r.querySelector('.tap-score') || {}).textContent || ''), again = '#dgAgain', right = m ? +m[1] : 0, n = m ? +m[2] : 0, W = Object.entries(mem.m || {}).sort((a, b) => b[1] - a[1]), w = W[0] && (W.length < 2 || W[0][1] > W[1][1]) ? W[0][0] : '', Cap = t => t[0].toUpperCase() + t.slice(1), q = right / n;
    if (!n) return { say: pick([['You just watched 20 steps go by.', 'Next round, tap the note before the answer shows, and you’ll see how many you already know.'], ['Your turn now.', 'Tap your answer as soon as you see it. A wrong guess teaches you more than waiting does.']]), again, step: +A.pace > 10 ? 0 : -1 };
    if (n < 10) return { say: [`You went for ${n} of them.`, `${right === n ? (n > 1 ? 'And you got every one.' : 'And you got it.') : `You got ${right}.`} Give yourself more time and go for all 20.`], again, step: +A.pace > 10 ? 0 : -1 };
    if (q >= .9) return { say: pick([['You can see the next note coming.', `${right} of ${n} right${inKey(A)}.`], ['You don’t have to count frets anymore.', `${right} of ${n} right${inKey(A)}.${w ? ` Only ${w} gave you trouble.` : ''}`]]), again, step: 1 };
    if (q >= .6) return { say: pick([['You’re getting a feel for the spacing.', `You got ${right} of ${n}.${w ? ` ${Cap(w)} tripped you up the most, so take a breath on those.` : ' Keep the ones you missed in mind and go again.'}`], ['That’s real progress.', `${right} of ${n} right.${w ? ` Your next win is ${w}.` : ' One more round will tighten it up.'}`]]), again };
    return { say: pick([['Steps take a minute to click.', `You got ${right} of ${n}. A half step is one fret. A whole step is two. Picture it, then tap.`], ['You kept going, and that’s how this gets learned.', `${right} of ${n} so far. Remember: one fret is a half step, two frets is a whole step.`]]), again, step: -1 };
  }
  function endTriad(r, A) {
    const res = r.querySelector('#res'), fast = { 30: 20, 20: 10, 10: 5 }[A.pace];
    if (!res || res.hidden) return { say: pick([['Who got there first?', `If your fingers beat the answer most of the time, ${fast ? `you’re ready for ${fast} seconds` : 'you know these shapes'}. If not, run it again. Nobody’s counting.`], ['That’s 20 chords without leaving the neck.', `The ones you had to think about are the ones to play again.${fast ? ` When they feel easy, try ${fast} seconds.` : ''}`], ['Your hands remember more than you think.', 'Go again and try to grab each shape before you picture it.']]), again: '#nextBtn', step: 1 };
    const h = heard(r), n = h.c.length || 1, s = [...h.c].sort((a, b) => a.sc - b.sc), L0 = uniq(s.filter(x => x.sc < 70).map(x => x.n)).slice(0, 4), best = s[s.length - 1], worst = s[0], again = '#again', B = Object.entries(h.b).sort((a, b) => a[1] - b[1])[0] || ['', 100];
    const tip = { Notes: 'Listen for all three strings. If one is quiet, move your finger closer to the fret.', Speed: 'The shapes are there. Now trust your hand and go sooner.', Sustain: 'Let each chord ring a little longer before you move.' }[B[0]] || '';
    let low = L0;
    if (h.none > n / 2) return { say: UNHEARD(h.none + ' of ' + n + ' chords'), again };
    if (h.v >= 90) return { say: pick([['Those shapes sound like yours.', `${best.n} was your best one${inKey(A)}.`], ['Clean, quick, and sure.', `You could play these anywhere on the neck. ${best.n} sounded the best.`]]), again, work: low, step: 1 };
    if (h.v >= 65) return { say: pick([['You’re finding them.', `${best.n} sounded great. ${tip}`], ['These are coming together.', `${best.n} is solid, and ${worst.n} is next. ${tip}`]]), again, work: low };
    if (best.sc > 50 && low.length > 1) low = low.filter(x => x !== best.n); return { say: pick([['Three strings, and still a lot to learn. That’s okay.', tip], ['Triads are awkward before they’re easy.', `${best.sc > 50 ? best.n + ' is already on its way. ' : ''}${tip}`]]), again, work: low, step: -1 };
  }
  function endNumber(r, A) {
    const k = keyName(A), fast = { 20: 12, 12: 8, 8: 5 }[A.pace];
    return { say: pick([['How many did you call before it showed?', `If it was most of them, ${k ? `the key of ${k} is` : 'these keys are'} starting to live in your head.${fast ? ` Try ${fast} seconds.` : ''}`], [`That’s 20 sets${k ? ' in the key of ' + k : ''}.`, 'The day the numbers feel obvious, every song gets easier to learn.'], ['Were you ahead of it, or behind it?', `Ahead? ${fast ? `Go to ${fast} seconds.` : 'You’ve got this key.'} Behind? Stay right here. Both are practice.`]]), again: '#dgAgain', step: 1 };
  }
  // the play-along or number set after this one: "+ 6m" = the same chords and the 6m
  const nextPart = (r, A) => { const l = [...r.querySelectorAll('#parts [data-part]')], i = l.findIndex(b => b.dataset.part === String(A.part)), b = i < 0 ? null : l[i + 1]; if (!b) return null; const t = b.textContent.trim(); return ['part', b.dataset.part, /^\+/.test(t) ? 'Add ' + t.replace(/^\+\s*/, '') : 'Try ' + t, (/^\+/.test(t) ? 'add the ' : 'try ') + t.replace(/^\+\s*/, '')]; };
  function endDrill(r, A) {
    const add = nextPart(r, A), k = keyName(A);
    return { say: pick([[`You just played ${k} by number.`, `When the name stops surprising you, ${add ? add[3] : 'take it to another key'}.`], ['Did your hand move before the name showed up?', `That’s the goal. ${add ? `If it did, ${add[3]}.` : 'If it did, try a new key.'} If it didn’t, one more time will help.`], ['Same numbers, any key.', `You ran them in ${k}. ${add ? `When it feels easy, ${add[3]}.` : 'You’ve seen every chord now, so pick a key you avoid.'}`]]), again: '#dgAgain', add };
  }
  function endPlay(r, A) {
    const add = nextPart(r, A), k = keyName(A);
    return { say: pick([['You and the band made it to the end.', `That’s a whole song’s worth of changes in ${k}. ${add ? `Ready for more? You could ${add[3]}.` : 'You’ve got every chord now, so try a new key.'}`], ['That’s what playing with a band feels like.', `If a change caught you off guard, go again. If not, ${add ? add[3] : 'pick a harder key'}.`], ['Start to finish, no stopping the band.', `Which change was the hardest? Play it a few times on its own, then come back to ${k}.`]]), again: '#dgAgain', add };
  }

  /* Find the Note on a phone (CJ, Dec 31 2026): "There's not enough room to tap ... they select whether they're on mobile or desktop
     ... turn their screen sideways and tap on it that way", "the screen to stay fixed, just guitar neck, just the note", "a small tab ...
     the options slide up", "automatically horizontal ... unless they turn it to the left".
     Phone picked = host has data-ph: from then on the screen is always sideways (while the browser is upright it is drawn turned, see PAGE,
     so it also works with rotation lock on). The neck is redrawn from the tool's own (hidden) neck, and a tap presses the tool's own fret.
     The string is given, so the whole height of a fret is one tap area. */
  const asPhone = (r, on) => { if (r.host.hasAttribute('data-ph') !== on) { r.host.toggleAttribute('data-ph', on); dispatchEvent(new Event('resize')); } };
  function phoneNeck(r, host, api) {
    const src = r.querySelector('#board'), wrap = r.querySelector('.wrap'), svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.id = 'pneck'; src.parentNode.appendChild(svg);
    const draw = () => {
      const W = svg.clientWidth, H = svg.clientHeight; if (!host.hasAttribute('data-ph') || !W || !H) return;
      const T = [...src.querySelectorAll('text')], nums = T.filter(t => /^\d+$/.test(t.textContent)), L = [...src.querySelectorAll('line')].map(l => ({ y: +l.getAttribute('y1'), w: +l.getAttribute('stroke-width'), on: +l.getAttribute('opacity') === 1 })); if (!L.length || nums.length !== 12) return;
      L.forEach(l => { l.t = T.find(t => !nums.includes(t) && !t.closest('.dot,.wu') && Math.abs(t.getAttribute('y') - l.y) < 14); });
      const ys = L.map(l => l.y), lo = Math.min(...ys), hi = Math.max(...ys), OPEN = 46, fw = (W - OPEN - 6) / 12, y0 = 26, y1 = H - 40, Y = y => y0 + (y - lo) / (hi - lo) * (y1 - y0), X = f => f ? OPEN + fw * (f - .5) : OPEN / 2 - 3, n = v => (+v).toFixed(1);
      const fretAt = x => { let b = 0, d = 1e9; nums.forEach(t => { const k = Math.abs(t.getAttribute('x') - x); if (k < d) { d = k; b = +t.textContent; } }); return b === 1 && d > 25 ? 0 : b; }, gap = (y1 - y0) / (L.length - 1), mid = (y0 + y1) / 2, R = Math.min(24, fw * .44), Rw = Math.min(16, fw * .36, gap * .46);
      let h = ''; for (const f of [3, 5, 7, 9]) h += `<circle cx="${n(X(f))}" cy="${n(mid)}" r="7" fill="var(--inlay)"/>`; for (const k of [-1, 1]) h += `<circle cx="${n(X(12))}" cy="${n(mid + k * gap)}" r="7" fill="var(--inlay)"/>`;
      for (let f = 1; f <= 12; f++) h += `<rect x="${n(OPEN + fw * f - 1.5)}" y="${y0}" width="3" height="${n(y1 - y0)}" fill="var(--fret)"/><text x="${n(X(f))}" y="${H - 6}" text-anchor="middle" font-weight="600" font-size="15" fill="#a8998a">${f}</text>`;
      h += `<rect x="${OPEN - 6}" y="${y0 - 2}" width="7" height="${n(y1 - y0 + 4)}" rx="2" fill="#efe8da"/>`;
      L.forEach(l => { h += `<line x1="${OPEN}" x2="${W}" y1="${n(Y(l.y))}" y2="${n(Y(l.y))}" stroke="var(--string)" stroke-width="${l.on ? Math.max(3, l.w) : l.w}" opacity="${l.on ? 1 : .28}"/><text x="${n(X(0))}" y="${n(Y(l.y) + (l.on ? 9 : 6.5))}" text-anchor="middle" font-weight="700" font-size="${l.on ? 27 : 19}" fill="${l.on ? 'var(--brand)' : '#6d655c'}">${esc(l.t ? l.t.textContent : '')}</text>`; });
      src.querySelectorAll('.wu,.dot').forEach(g => { const dot = g.matches('.dot'), c = g.querySelector('circle'), t = [...g.querySelectorAll('text')], x = X(fretAt(+c.getAttribute('cx'))), y = Y(+c.getAttribute('cy')), rr = dot ? R : Rw, k = rr / 19, a = t[1] && t[1].textContent, fl = a === '♭', ink = t[0].getAttribute('fill');
        h += `<g class="${dot ? 'dot' : 'wu'}"><circle cx="${n(x)}" cy="${n(y)}" r="${n(rr)}" fill="${c.getAttribute('fill')}" stroke="${c.getAttribute('stroke')}" stroke-width="${dot ? 2.5 : 1.5}"/><text x="${n(x - (a ? 2 * k : 0))}" y="${n(y + 7 * k)}" text-anchor="middle" font-weight="${dot ? 700 : 500}" font-size="${n(20 * k)}" fill="${ink}">${t[0].textContent}</text>${a ? `<text x="${n(x + (fl ? 3.5 : 5) * k)}" y="${n(y + (fl ? 1 : -1) * k)}" font-weight="500" font-size="${n(13 * k)}" fill="${ink}" stroke="${ink}" stroke-width=".35">${a}</text>` : ''}</g>`; });
      src.querySelectorAll('.tap').forEach(t => { const f = +t.dataset.f; h += `<rect class="ptap" data-f="${f}" x="${n(f ? OPEN + fw * (f - 1) : 0)}" y="0" width="${n(f ? fw : OPEN)}" height="${H}" fill="#fff" fill-opacity="0"/>`; });
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.innerHTML = h;
    };
    svg.addEventListener('click', e => { const t = e.target.closest('.ptap'), o = t && src.querySelector(`.tap[data-f="${t.dataset.f}"]`); if (o) o.dispatchEvent(new MouseEvent('click', { bubbles: true })); });
    new MutationObserver(draw).observe(src, { childList: true }); new ResizeObserver(draw).observe(svg);

    // nothing moves under a finger, unless a list is really longer than the screen
    host.addEventListener('touchmove', e => { if (!host.hasAttribute('data-ph')) return; const l = e.composedPath().find(x => x.nodeType === 1 && x.matches('#sq,.pm-in') || x === wrap && host.getAttribute('data-s') === 'done'); if (e.cancelable && (!l || l.scrollHeight <= l.clientHeight + 1)) e.preventDefault(); }, { passive: false });

    // the Menu tab: opening it pauses; closing goes on, or starts a new round if the strings, notes or time changed
    wrap.insertAdjacentHTML('afterend', '<div id="pshade"></div><div id="pmenu"><button type="button" class="pm-tab" aria-expanded="false">Menu</button><div class="pm-in" inert></div></div>');
    const m = r.querySelector('#pmenu'), tab = m.querySelector('.pm-tab'), body = m.querySelector('.pm-in'), pb = r.querySelector('#pauseBtn'), { A, begin } = api; let paused = false, poll = 0, D = null;
    const step = id => window.DOJO_TOOLS['dgu-find-the-note'].steps.find(s => s.id === id).opts, on = b => r.querySelector(b).getAttribute('aria-pressed') === 'true';
    const pill = (k, v, t, p) => `<button type="button" data-k="${k}" data-v="${esc(v)}" aria-pressed="${!!p}">${t}</button>`, row = (t, l) => `<div class="pm-r"><span>${t}</span><div>${l.join('')}</div></div>`;
    const fill = () => { body.innerHTML = row('Strings', D.all.map(([v, t]) => pill('str', v, esc(t), D.str.includes(v)))) + row('Notes', step('notes').map(([v, t]) => pill('notes', v, t.replace(' notes', ''), D.notes === v))) + row('Time', step('base').map(([v, t]) => pill('base', v, t, String(D.base) === String(v))))
      + row('Options', [pill('press', '#notesBtn', 'Note names', on('#notesBtn')), pill('press', '#muteBtn', 'Sound', !on('#muteBtn'))]) + `<div class="pm-r pm-b"><button type="button" data-k="over">${AGAIN}Start Over</button><button type="button" data-k="set">All Settings</button><a href="${r.querySelector('#shome').getAttribute('href')}">${ARROW}Dojo</a></div>`; };
    const hold = () => { if (!paused && !pb.disabled && pb.textContent === 'Pause') { pb.click(); paused = true; } };
    const slide = v => { m.classList.toggle('on', v); body.inert = !v; tab.textContent = v ? 'Close' : 'Menu'; tab.setAttribute('aria-expanded', v); clearInterval(poll); };
    const open = () => { D = { all: step('str')(A, r), str: A.str.slice(), notes: A.notes, base: A.base }; paused = false; fill(); slide(true); body.scrollTop = 0; hold(); poll = setInterval(hold, 100); };
    const close = again => { const news = again || String(D.str.slice().sort()) !== String(A.str.slice().sort()) || D.notes !== A.notes || String(D.base) !== String(A.base); slide(false); if (news) { A.str = D.str; A.notes = D.notes; A.base = D.base; begin(); } else if (paused && pb.textContent === 'Resume') pb.click(); };
    tab.onclick = () => m.classList.contains('on') ? close() : open(); r.querySelector('#pshade').onclick = () => close();
    body.onclick = e => { const b = e.target.closest('button'); if (!b) return; const { k, v } = b.dataset;
      if (k === 'over') return close(true); if (k === 'set') { slide(false); return r.querySelector('#endBtn').click(); }
      if (k === 'press') r.querySelector(v).click(); else if (k === 'str') { if (D.str.includes(v)) { if (D.str.length > 1) D.str = D.str.filter(x => x !== v); } else D.str.push(v); } else D[k] = v; fill(); };
  }
  const PHONE = line('<rect x="4" y="9" width="40" height="22" rx="4.5"/><path d="M39.5 17v6"/>', 66), LAPTOP = line('<rect x="9" y="6" width="30" height="21" rx="2.5"/><path d="M3 33h42"/>', 66);

  window.DOJO_TOOLS['dgu-find-the-note'] = {
    name: 'Find the Note', line: 'Know every note on the neck.', end: endNote, times: ['base', [21, 10, 6, 3], 'Try no timer'], next: ['Steps Drill', 'steps-drill', 'steps-drill'], size: [900, 550], init: phoneNeck,
    steps: [
      { id: 'dev', q: (A, r) => { asPhone(r, false); return 'Are you on a phone or a computer?'; }, cls: 'big', opts: [['phone', 'Phone', 'Turn it to the left', PHONE], ['comp', 'Computer', 'Or a tablet', LAPTOP]] },
      { id: 'inst', q: (A, r) => { asPhone(r, A.dev === 'phone'); return 'What are you playing?'; }, cls: 'big', opts: [['guitar', 'Guitar', '', PIC.neck(6)], ['bass4', '4-String Bass', '', PIC.neck(4)], ['bass5', '5-String Bass', '', PIC.neck(5)]] },
      { id: 'str', q: 'Which strings?', cls: 'row', multi: 1, all: 'All strings', opts: (A, r) => { const i = r.querySelector(`#instPick [data-inst=${A.inst}]`); if (i && i.getAttribute('aria-checked') !== 'true') i.click(); if (A.sfor !== A.inst) { A.sfor = A.inst; A.str = []; } return [...r.querySelectorAll('#strPick [data-str]')].reverse().map(b => { return [b.dataset.str, b.title.replace(' string', '')]; }); } },
      { id: 'notes', q: 'Which notes?', cls: 'two', opts: [['nat', 'Natural', 'A B C D E F G'], ['sharp', 'Sharps', 'A♯ C♯ D♯ F♯ G♯'], ['flat', 'Flats', 'B♭ D♭ E♭ G♭ A♭'], ['all', 'All 12 notes', 'The whole neck']] },
      { id: 'base', q: 'How long to find each note?', cls: 'two', opts: [[21, 'No timer', 'Take your time', PIC.watch(0)], [10, '10 seconds', '', PIC.watch(1)], [6, '6 seconds', '', PIC.watch(.6)], [3, '3 seconds', '', PIC.watch(.3)]] },
      MODE('How will you find the notes?', ['On the screen', 'Tap each note'], ['On my guitar', 'It listens as you play'])
    ],
    apply(A, r) {
      const all = () => [...r.querySelectorAll('#strPick [data-str]')], on = k => all().find(b => b.dataset.str === k).getAttribute('aria-pressed') === 'true';
      A.str.forEach(k => { if (!on(k)) click(r, `#strPick [data-str="${k}"]`); }); all().map(b => b.dataset.str).forEach(k => { if (!A.str.includes(k) && on(k)) click(r, `#strPick [data-str="${k}"]`); });
      click(r, `#notePick [data-notes=${A.notes}]`); setRange(r, '#base', A.base); setRange(r, '#perLevel', 20, 'change'); click(r, `#mode [data-m=${A.mode}]`);
      r.querySelector('.stage').hidden = false; r.querySelector('.controls').hidden = false; r.querySelector('#res').hidden = true; r.querySelector('#done').hidden = true;
    },
    start: r => click(r, '#nextBtn'),
    mic: setMic('t3ni:dev'),
    buttons: { settings: '#endBtn', over: '#undoBtn', pause: '#pauseBtn', count: '#tbCount',
      extra: [['#notesBtn', b => /hide/i.test(b.textContent) ? 'Hide Notes' : 'Show Notes'], ['#chromaBtn', b => innerWidth < 640 ? 'Scale' : /hide/i.test(b.textContent) ? 'Hide Chromatic Scale' : 'Chromatic Scale'], ['#muteBtn', b => /sound off/i.test(b.textContent) ? 'Sound Off' : 'Sound On']] },
    css: `
.wrap>header,.wrap>.dgu-demo-panel,.wrap>div:has(>#mode),#rp,#optbar,#topbar,#progress,#answer,.controls .btn:not(#nextBtn),.coach,.prep,.cname{display:none!important}
.wrap{--string:#d8c9ae;--fret:#4a443d;--inlay:#5a534b;--notes:var(--sf);--body:var(--sb)}
#session{position:relative;min-height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:44px 24px 62px}
.stage{width:100%;display:flex;flex-direction:column;align-items:center;gap:8px;position:static}
.stage-top{display:flex;justify-content:center;width:100%;min-height:0}.q{position:relative;display:flex;align-items:baseline;justify-content:center;gap:16px;line-height:1.1}
.q .note{position:relative;font-size:64px;font-weight:700;line-height:1.05}.q .on{font-size:27px;font-weight:500;color:#c9c0b4;white-space:nowrap}.q .on b{color:var(--fg);font-weight:700;font-size:34px}
.q .acc{font-size:.72em;position:relative;top:-.26em;margin-left:.03em}.q .acc.flat{margin-left:.01em}
#qNote .hi{position:absolute;right:calc(100% + 14px);top:50%;transform:translateY(-50%);font-size:20px;font-weight:700;letter-spacing:.1em;color:var(--brand)}
.qmark{position:absolute;left:calc(100% + 18px);top:50%;transform:translateY(-50%);font-size:42px;line-height:0}.qmark svg{display:block;width:1em;height:1em}.qmark:empty{display:none}
.timer{width:87.9%!important;margin:4px 0 0 9.6%!important;height:4px;border-radius:4px;background:#2a2723;overflow:hidden}.timer i{display:block;height:100%;width:0;background:var(--brand);border-radius:4px}.w-nt .timer{visibility:hidden}
.board-wrap{width:100%;max-width:960px}#board{display:block;width:100%;height:auto;max-height:52vh}
@keyframes sdot{from{opacity:0;transform:scale(.4)}to{opacity:1;transform:none}}#board .dot{transform-box:fill-box;transform-origin:center;animation:sdot .2s ease-out}#board .tap:hover{fill-opacity:.07}
.chroma{display:flex;flex-wrap:nowrap;justify-content:center;gap:4px;font-size:17px;font-weight:600;color:#c9c0b4}.chroma span{min-width:44px;text-align:center;line-height:1.15}.chroma small{display:block;font-size:12px;color:#978e82}
.fb{min-height:32px;font-size:22px;line-height:1.35;text-align:center;color:var(--fg);font-family:var(--sb)!important}.fb *{font-family:inherit!important}.fb .ic{display:none}.fb small{font-size:1em}.fb.good{color:var(--brand)}
.ftn-row{display:flex;justify-content:center;min-height:46px}.controls{margin:0!important}#nextBtn{background:var(--brand);color:#001218;border:0;border-radius:999px;padding:11px 28px;min-width:150px;font-size:17px;font-weight:700}#nextBtn:disabled{visibility:hidden}#nextBtn:hover{filter:brightness(1.08)}
.w-nt #nextBtn{animation:spulse 6s ease-out 3s infinite}@keyframes spulse{0%{box-shadow:0 0 0 0 rgba(24,206,251,.45)}20%,100%{box-shadow:0 0 0 14px rgba(24,206,251,0)}}
#dgReady{position:absolute!important;left:50%!important;top:10px!important;transform:translateX(-50%)!important;height:auto!important;display:flex;align-items:center;gap:12px;font-size:22px!important;font-weight:600;color:var(--fg);background:none!important}#dgReady .cin i{background:#4a443d!important}#dgReady .cin i.on{background:var(--brand)!important;box-shadow:none!important}
.rmon{position:absolute;top:12px;left:64px;display:none;align-items:center;gap:12px;font-size:15px;color:#978e82}.w-rec .rmon{display:flex}.rmon .tmt b{font-size:19px;color:var(--fg)}.tmt{display:flex;gap:7px;align-items:baseline;min-width:92px}.tmc.ok{color:var(--brand)}
.rmon .tm{position:relative;width:110px;height:4px;border-radius:4px;background:#2a2723}.tmz{position:absolute;left:50%;top:-4px;width:2px;height:12px;margin-left:-1px;background:#6d655c}.tmn{position:absolute;top:-5px;width:4px;height:14px;margin-left:-2px;border-radius:2px;background:var(--warn);left:50%}.tmn.ok{background:var(--brand)}.tmn.idle{opacity:0}.lis,.heard small{display:none}.heard{font-size:18px;font-weight:700}
.w-done .stage,.w-done .fb,.w-done .ftn-row{display:none!important}
.confetti{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;display:none;z-index:9}
#done{display:flex;flex-direction:column;align-items:center;gap:22px;text-align:center}.dn-stars{display:flex;gap:10px;justify-content:center}.dn-stars svg{width:46px;height:46px;display:block}.dn-stars .lit{animation:sdot .35s cubic-bezier(.2,1.6,.4,1) both}
.dn-t{margin:0;font-size:30px;font-weight:700;line-height:1.2;font-family:var(--sf)!important}.dn-s{margin:6px 0 0;font-size:17px;color:#d8d0c4}
.dn-stats{display:flex;background:#1f1f1f;border-radius:12px;padding:16px 8px}.dn-stat{padding:0 26px}.dn-stat b{display:block;font-size:27px;font-weight:700;line-height:1.2}.dn-stat span{font-size:14px;color:var(--muted)}
.dn-work .lb{font-size:15px;color:var(--muted);margin-bottom:8px}.dn-chips{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}.dn-chips>span{background:#1f1f1f;border-radius:10px;padding:7px 14px;font-size:19px;font-weight:600}
.dn-btns,.res-btns{display:flex;gap:12px;justify-content:center}#dnAgain,#again{background:var(--brand);color:#001218;border:0;border-radius:999px;padding:11px 28px;font-size:16px;font-weight:700}#toPrac{background:#1c1c1c;border:0;border-radius:999px;padding:11px 24px;font-size:16px;font-weight:600}#toPrac,#dnSet{display:none}
.w-done:has(#res:not([hidden])) #session{justify-content:flex-start;padding-top:28px}#res{display:flex;flex-direction:column;align-items:center;gap:18px;width:100%;max-width:820px}.dn-head{text-align:center}
.res-top{display:flex;align-items:center;gap:36px}.ov{font-size:64px;font-weight:700;line-height:1;text-align:center}.ov small{display:block;font-size:14px;color:var(--muted);font-weight:500;margin-bottom:4px}.bars{display:grid;gap:9px}.bar{display:grid;grid-template-columns:52px 170px 34px;gap:12px;align-items:center;font-size:15px}.bar .tr{height:7px;border-radius:7px;background:#2b2b2b;overflow:hidden}.bar .tr i{display:block;height:100%;border-radius:7px}
.res .cards{display:grid;grid-template-columns:repeat(4,1fr);gap:4px 18px;background:#1f1f1f;border-radius:12px;padding:14px 20px;width:100%}.cd{padding:6px 0}.cd .t{display:flex;justify-content:space-between;font-size:19px;font-weight:700}.cd .nm>span:last-child{display:inline-block;font-size:13px;font-weight:500;color:var(--muted);margin-left:12px}.cd .mini{display:none}.cd .why{font-size:13px;line-height:1.3;color:var(--muted)}
@media (max-width:640px){#session{gap:12px;padding:52px 8px 74px}.q{flex-direction:column;align-items:center;gap:0}.q .note{font-size:56px}.q .on{font-size:22px}.q .on b{font-size:27px}.stage{gap:12px}.timer{width:86.3%!important;margin-left:12%!important}.fb{font-size:18px;min-height:50px;padding:0 10px}.chroma{gap:0;font-size:14px}.chroma span{min-width:0;width:29px}.chroma small{font-size:10px}#board{max-height:none}
#dgReady{top:52px!important}.rmon{top:52px;left:50%;transform:translateX(-50%)}.w-rec .stage-top{margin-top:30px}.dg-cin .rmon{display:none}#qNote .hi{right:calc(100% + 10px);font-size:15px}.res-top{gap:20px}.ov{font-size:52px}.bar{grid-template-columns:48px 110px 30px}.res .cards{grid-template-columns:1fr 1fr;padding:12px 14px}.dn-stat{padding:0 16px}}
#pneck,#pmenu,#pshade{display:none}
:host([data-ph]){touch-action:manipulation;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;-webkit-text-size-adjust:100%}
:host([data-ph]) #sdemo{top:12px;bottom:auto;right:16px}:host([data-ph]) #sqi{padding:44px 16px 14px;gap:18px}:host([data-ph]) .opts{max-width:none}:host([data-ph]) .opts.two{display:flex}:host([data-ph]) .two .qo{min-width:132px}:host([data-ph]) .opts.row{max-width:640px}
:host([data-ph]) .wrap{zoom:1}:host([data-ph]) :is(#sover,.sx,#sico,#spause){display:none!important}
:host([data-ph][data-s=play]) .wrap{overflow:hidden}
:host([data-ph][data-s=play]) :is(#session,.stage,.stage-top,.ftn-row,.controls,.board-wrap){display:contents!important}
:host([data-ph]) :is(#board,.chroma,.rmon){display:none!important}
:host([data-ph][data-s=play]) .q{position:absolute;left:150px;right:150px;top:4px;height:48px;flex-direction:row;align-items:center;justify-content:center;gap:12px}
:host([data-ph]) .q .note{font-size:44px}:host([data-ph]) .q .on{font-size:17px}:host([data-ph]) .q .on b{font-size:22px}:host([data-ph]) .qmark{position:static;transform:none;margin:0;font-size:32px}
:host([data-ph]) #qNote .hi{position:static;transform:none;display:inline-block;font-size:14px!important;margin:0 0 0 8px!important;vertical-align:middle}
:host([data-ph][data-s=play]) .timer{position:absolute;left:46px;right:6px;top:54px;width:auto!important;margin:0!important}
:host([data-ph][data-s=play]) #pneck{display:block;position:absolute;left:0;top:60px;width:100%;height:calc(100% - 96px);touch-action:none}.ptap{cursor:pointer}.ptap:active{fill-opacity:.14}
:host([data-ph][data-s=play]) .fb{position:absolute;left:14px;right:120px;bottom:6px;min-height:24px;padding:0;font-size:16px;line-height:24px;white-space:nowrap;text-align:left}:host([data-ph]) .dg-cin .fb{visibility:hidden}
:host([data-ph][data-s=play]) #nextBtn{position:absolute;z-index:3;right:10px;top:8px;min-width:0;height:40px;padding:0 16px;font-size:15px;white-space:nowrap}
:host([data-ph]) #dgReady{top:auto!important;bottom:4px!important;height:28px!important;font-size:19px!important}
:host([data-ph]) #sright{position:static;zoom:1}:host([data-ph]) #scount{position:absolute;z-index:5;left:14px;right:auto;top:18px;font-size:15px;zoom:1}
:host([data-ph][data-s=play]) #slow{display:none}
:host([data-ph][data-s=play]) #pmenu{display:block;position:absolute;z-index:8;left:0;right:0;bottom:0;transform:translateY(calc(100% - 34px));transition:transform .28s cubic-bezier(.2,.7,.2,1);pointer-events:none}#pmenu.on{transform:none!important}#pmenu>*{pointer-events:auto}
.pm-tab{display:block;position:relative;margin:0 12px 0 auto;width:96px;height:34px;border:0;border-radius:12px 12px 0 0;background:#2b2b2b;color:var(--fg);font-size:15px;font-weight:600;padding:0}.pm-tab::after{content:"";position:absolute;inset:-6px -12px 0}
.pm-in{background:#1f1f1f;padding:12px 16px;max-height:calc(100vmin - 40px);overflow:auto;overscroll-behavior:contain;display:grid;gap:9px}.pm-r{display:flex;align-items:center;gap:10px}.pm-r>span{flex:0 0 62px;font-size:14px;color:var(--muted)}.pm-r>div{display:flex;gap:7px;flex:1}
.pm-r button,.pm-r a{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:40px;min-width:44px;padding:0 13px;border:0;border-radius:10px;background:#2e2e2e;color:var(--fg);font-size:15px;font-weight:600;text-decoration:none;white-space:nowrap}.pm-r button[aria-pressed=true]{background:rgba(24,206,251,.24)}.pm-b{gap:7px;margin-top:3px}
:host([data-ph][data-s=play]) #pmenu.on~*{pointer-events:none}:host([data-ph][data-s=play]) #pshade:has(+#pmenu.on){display:block;position:absolute;inset:0;z-index:7;background:rgba(0,0,0,.55)}
:host([data-ph][data-s=done]) #session{padding:16px 24px;gap:14px}:host([data-ph]) #done{gap:12px}:host([data-ph]) .dn-stars svg{width:34px;height:34px}:host([data-ph]) .dn-t{font-size:25px}:host([data-ph]) .dn-s{margin-top:2px;font-size:16px}:host([data-ph]) .dn-stats{padding:10px 8px}:host([data-ph]) .dn-stat b{font-size:23px}:host([data-ph]) .dn-work{display:flex;align-items:center;justify-content:center;gap:12px}:host([data-ph]) .dn-work .lb{margin:0}:host([data-ph]) .dn-chips>span{padding:3px 11px;font-size:16px}@media (prefers-reduced-motion:reduce){#pmenu{transition:none!important}}`
  };

  /* ---------- Steps Drill, Find the Number, Numbers Drill, The Triad Trainer: built alike ---------- */
  const NAMES = ['C', 'D♭', 'D', 'E♭', 'E', 'F', 'G♭', 'G', 'A♭', 'A', 'B♭', 'B'], ORDER = [9, 10, 11, 0, 1, 2, 3, 4, 5, 6, 7, 8];
  const KEYV = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'], setKey = (r, k) => { const s = r.querySelector('#key'); s.value = KEYV[k]; if (s.value !== KEYV[k]) throw new Error('key ' + KEYV[k]); s.dispatchEvent(new Event('change')); };
  const KEY = all => ({ id: 'key', q: 'Which key?', cls: 'keys', all: all && 'All keys', opts: ORDER.map(k => [k, NAMES[k][0] + (NAMES[k][1] ? `<span class="acc">${NAMES[k][1]}</span>` : '')]) });
  const TIME = (q, l) => ({ id: 'pace', q, cls: 'two', opts: l.map(([v, t, d]) => [v, t || v + ' seconds', d || '', PIC.watch(v > 60 || t === 'No timer' ? 0 : Math.min(1, v / l[t0(l)][0]))]) }), t0 = l => l[0][1] === 'No timer' ? 1 : 0;
  // press the tool's own choice buttons until exactly the wanted ones are on
  const only = (r, attr, want) => { want = want.map(String); const on = k => { const b = r.querySelector(`#sets [data-${attr}="${k}"]`); return b && b.getAttribute('aria-pressed') === 'true'; }, all = [...r.querySelectorAll(`#sets [data-${attr}]`)].map(b => b.getAttribute('data-' + attr)); want.forEach(k => { if (!on(k)) click(r, `#sets [data-${attr}="${k}"]`); }); all.forEach(k => { if (!want.includes(k) && on(k)) click(r, `#sets [data-${attr}="${k}"]`); }); };
  const keyMode = (A, r) => { if (A.key === 'all') return click(r, '#sets [data-kmode=all]'); click(r, '#sets [data-kmode=pick]'); only(r, 'key', [A.key]); };
  const ssState = (r, w) => !w.classList.contains('ss-play') ? 'ask' : w.classList.contains('dg-done') || (r.querySelector('#res') && !r.querySelector('#res').hidden) ? 'done' : 'play';
  const ssOver = r => { click(r, '.ss-back'); click(r, '#nextBtn'); };
  const count = r => { const m = /(\d+)\s*of\s*(\d+)/.exec((r.querySelector('#progress') || {}).textContent || ''); return m ? m[1] + ' of ' + m[2] : ''; };
  const SOUND = ['#muteBtn', b => /sound off/i.test(b.textContent) ? 'Sound Off' : 'Sound On'];
  const SS = `
.wrap>header,.wrap>.goal,.wrap>.dgu-demo-panel,#setup,#mrow,.ss-top,.ss-go,.credit,.coach,.tip,#progress,.controls .btn:not(#nextBtn){display:none!important}
.wrap.ss-play{display:flex!important;flex-direction:column;align-items:center;justify-content:safe center;gap:0!important;padding:46px 24px 62px!important;min-height:0!important}
.wrap.ss-play>*{flex:none}.session-col,.session,#session{width:100%;max-width:820px!important;margin:0 auto!important;padding:0!important;gap:14px!important;background:none!important;border:0!important;display:flex;flex-direction:column;align-items:center}
.stage,.card{width:100%;background:none!important;border:0!important;box-shadow:none!important;min-height:0!important;padding:0!important}
.timer{height:4px!important;border-radius:4px!important;background:#2a2723!important;overflow:hidden;width:100%;max-width:600px;margin:6px auto 0!important;border:0!important}.timer i{background:var(--brand)!important;border-radius:4px!important;height:100%!important}
.controls{display:flex!important;justify-content:center!important;width:100%;min-height:46px;margin:0!important;padding:0!important}.controls .toolbar{display:contents!important}
.wrap.ss-play .controls>.toolbar>#nextBtn.btn:not([hidden]),.wrap #nextBtn{display:inline-block!important;background:var(--brand)!important;color:#001218!important;border:0!important;border-radius:999px!important;padding:11px 28px!important;min-width:160px!important;width:auto!important;flex:none!important;font-size:17px!important;font-weight:700!important;min-height:0!important}.wrap #nextBtn:disabled{visibility:hidden}
.howto,.fb{font-family:var(--sb)!important;font-size:21px!important;font-weight:500!important;line-height:1.35!important;color:var(--fg)!important;margin:0!important;text-align:center;min-height:29px!important}.fb *{font-family:inherit!important}.fb.ok{color:var(--brand)!important}
#dgReady{position:absolute!important;left:50%!important;top:12px!important;transform:translateX(-50%)!important;height:auto!important;font-size:22px!important;font-weight:600!important;background:none!important}#dgReady .cin i{background:#4a443d!important}#dgReady .cin i.on{background:var(--brand)!important;box-shadow:none!important}
.dg-done .controls,.dg-done .timer{display:none!important}#dgDone{padding:0!important;gap:24px!important}#dgDone .dn-t{font-size:34px!important}#dgDone .dn-s{font-size:18px!important;color:#d8d0c4!important}#dgDone .dn-btns{width:auto!important}#dgDone #dgAgain{width:auto!important;background:var(--brand)!important;color:#001218!important;border:0!important;border-radius:999px!important;padding:11px 28px!important;font-size:16px!important;font-weight:700!important}#dgSet,#toPrac{display:none!important}
@media (max-width:640px){.wrap.ss-play{padding:56px 10px 74px!important}.session-col,.session,#session{gap:16px!important}.howto,.fb{font-size:18px!important;min-height:49px!important}#dgReady{top:52px!important}}`;

  window.DOJO_TOOLS['dgu-steps-drill'] = {
    name: 'Steps Drill', line: 'Always know where the next note is.', end: endSteps, tick: stepTick, times: ['pace', [11, 10, 6, 3], 'Try no timer'], next: ['The Triad Trainer', 'triad-trainer', 'the-triad-trainer'], keep: 1, size: [820, 620], state: ssState,
    steps: [KEY(1), TIME('How long for each note?', [[11, 'No timer', 'Take your time'], [10], [6], [3]])],
    apply(A, r) { keyMode(A, r); setRange(r, '#pace', A.pace); setRange(r, '#perRound', 20, 'change'); },
    start: r => click(r, '#nextBtn'),
    buttons: { settings: '.ss-back', over: ssOver, pause: '#pauseBtn', count, extra: [['#chromaBtn', b => innerWidth < 640 ? 'Scale' : /hide/i.test(b.textContent) ? 'Hide Chromatic Scale' : 'Chromatic Scale'], SOUND] },
    css: SS + `
.stage{gap:10px!important}#ask{font-size:42px!important;margin:0!important}.wrap .keytag{font-size:18px!important;margin:0!important;color:#b3a99c!important}.wrap #boardWrap{max-width:500px}.wrap #boardWrap svg{max-height:none!important;width:100%!important}
.tap{margin:0!important;gap:8px!important}.tap button{border:0!important;background:#1f1f1f!important;border-radius:12px!important;padding:11px 14px!important}.tap button:hover:not(:disabled){background:#2e2e2e!important}.tap button.ok{background:var(--brand)!important;color:#001218!important}.tap button.no{background:#ff5c5c!important}.tap button.ans{background:rgba(24,206,251,.2)!important;opacity:1!important}
.chroma{margin:0 auto!important;max-width:600px!important}.chroma span{background:none!important;font-size:16px!important;padding:0!important;color:#c9c0b4!important}.chroma span small{font-size:12px!important}
@media (max-width:640px){#ask{font-size:34px!important}.tap{flex-wrap:nowrap!important;width:100%}.tap button{min-width:0!important;flex:1 1 0!important;padding:13px 0!important;font-size:22px!important}.chroma span{font-size:13px!important}.chroma span small{font-size:10px!important}}`
  };

  window.DOJO_TOOLS['dgu-number-the-chords'] = {
    name: 'Find the Number', line: 'Hear a song as numbers. Play it in any key.', end: endNumber, times: ['pace', [20, 12, 8, 5]], next: ['Numbers Drill', 'numbers-drill', 'numbers-drill'], keep: 1, size: [860, 500], state: ssState,
    steps: [KEY(1),
      { id: 'deg', q: 'Which chords?', cls: 'two', opts: [['5', '1 4 5 6m', 'The big four'], ['1,5', '+ 2m', 'Five chords'], ['1,2,5', '+ 3m', 'Six chords'], ['1,2,5,6,7,8', 'All of them', '7°, 1/3, and 5/7 too']] },
      TIME('How long for each set?', [[20], [12], [8], [5]])],
    apply(A, r) { keyMode(A, r); only(r, 'deg', A.deg.split(',')); setRange(r, '#pace', A.pace); setRange(r, '#perRound', 20, 'change'); },
    start: r => click(r, '#nextBtn'),
    buttons: { settings: '.ss-back', over: ssOver, pause: '#pauseBtn', count },
    css: SS + `
.stage{gap:18px!important;display:flex;flex-direction:column;align-items:center}#ask{font-size:36px!important;margin:0!important}.wrap .howto{margin:0!important}.wrap .chart{margin:0 auto!important}.wrap .row{margin:14px auto!important}
@media (max-width:640px){#ask{font-size:30px!important}}`
  };

  /* Numbers Play Along: the questions of Diamonds Step 3 */
  const setBox = (r, sel, on) => { const c = r.querySelector(sel); if (c && !c.disabled && c.checked !== on) { c.checked = on; c.dispatchEvent(new Event('change', { bubbles: true })); } };
  const CAPO = { Db: 1, Eb: 1, F: 1, Gb: 2, Ab: 1, A: 2, Bb: 3, B: 4 }, SHAPE = { Db: 'C', Eb: 'D', F: 'E', Gb: 'E', Ab: 'G', A: 'G', Bb: 'G', B: 'G' }, npaKey = r => (r.querySelector('#key') || {}).value, npaDg = r => { const t = r.querySelector('#rsShape [data-v=triad][aria-pressed=true]'); return !t || /^(G|Ab|A|Bb|B)$/.test(npaKey(r)); }; // the tool has triad shapes for these keys only
  if (!/numbers-drill/.test(location.pathname)) window.DOJO_TOOLS['dgu-numbers-play-along'] = {
    name: 'Numbers Play Along', line: 'Land every chord change with the band.', end: endPlay, next: ['Key Workout', 'key-workout', 'key-workout'], keep: 1, size: [900, 650], state: ssState,
    steps: [
      { id: 'shape', q: 'Which chords?', cls: 'big', opts: [['anchor', 'Open Chords'], ['triad', 'Triads', 'Three strings']] },
      { id: 'set', q: 'Which strings?', cls: 'two', when: A => A.shape === 'triad', opts: [['0', 'G B E'], ['1', 'D G B'], ['2', 'A D G'], ['3', 'E A D']] },
      { ...KEY(), opts: A => KEY().opts.map(o => { const v = KEYV[o[0]]; return [...o, A.shape === 'triad' ? '' : CAPO[v] ? SHAPE[v] + ' capo ' + CAPO[v] : '&nbsp;']; }) },
      { id: 'part', q: 'Which play-along?', cls: 'three', opts: (A, r) => [...r.querySelectorAll('#parts [data-part]')].map(b => [b.dataset.part, b.innerHTML]) },
      { id: 'names', q: 'What do you want to see?', cls: 'two', opts: (A, r) => [['names', 'Chord names', 'G  C  D'], ['nums', 'Numbers', '1  4  5']] }],
    apply(A, r) {
      click(r, `#rsShape [data-v="${A.shape}"]`); if (A.shape === 'triad') { const s = r.querySelector('#rsSet'); s.value = A.set; s.dispatchEvent(new Event('change', { bubbles: true })); }
      setKey(r, A.key);
      click(r, `#parts [data-part="${A.part}"]`); setBox(r, '#names', A.names === 'nums'); setBox(r, '#rsDemo', false); setBox(r, '#rsDg', A.shape === 'triad');
    },
    start: r => click(r, '#nextBtn'),
    buttons: { settings: '.ss-back', over: '#redoBtn', pause: '#pauseBtn', count: r => { const c = r.querySelector('#rsDg'), n = CAPO[npaKey(r)]; return c && c.checked && innerWidth >= 640 && n && npaDg(r) ? 'Capo ' + n : ''; },
      extra: [['#rsDg', b => !npaDg(b.getRootNode()) ? '' : innerWidth < 640 ? '' : b.checked ? 'Hide Diagrams' : 'Chord Diagrams'], ['#rsDemo', b => b.disabled ? '' : b.checked ? 'Demo Guitar On' : 'Demo Guitar Off'], SOUND, ['#nextBtn', b => b.dataset.st === 'next' && b.style.visibility !== 'hidden' && innerWidth > 640 ? 'Next Play-Along' : '']] },
    css: SS + `
.card{display:flex;flex-direction:column;align-items:center;gap:20px!important}.wrap .mainarea{width:100%;margin:0!important;flex:none!important}#lv{display:none!important}@media (min-width:641px){.wrap.ss-play .controls>.toolbar>#nextBtn.btn[data-st=next]{display:none!important}}
.card{position:relative;height:410px}.countin{position:absolute!important;left:0;right:0;bottom:0}.msg-sub{font-size:19px!important;color:var(--fg)!important}.wrap .controls{min-height:0}
@media (max-width:640px){.card{height:min(430px,calc(100dvh - 230px))}}`
  };

  /* Key Workout: the page holds the workout (a frame), and the workout holds each part (a frame in it). The questions press their
     own buttons; the look of both frames is added here, and the buttons around the screen press theirs. */
  const KW = r => { try { const f = r.querySelector('#frame'), d = f && f.contentDocument; return d && d.getElementById('goBtn') ? d : null; } catch (e) { return null; } },
    KWP = r => { try { const d = KW(r).getElementById('frame').contentDocument, h = d.getElementById('dgu-find-the-note'); return h && h.shadowRoot || d; } catch (e) { return null; } },
    kwBtn = (r, id) => { const p = KWP(r); return p && p.querySelector('#' + id); }, seen = e => !!e && !e.hidden && e.getClientRects().length > 0;
  let kwPending = 0; const KWM = setMic('');
  let kwLink = false; try { kwLink = /\/(members|dojo-preview)\/?$/.test(new URL(document.referrer).pathname) && ['10', '20', '30'].includes(localStorage.getItem('dgwo:len')); } catch (e) {}
  // /diamonds-key-workout?key=D (diamonds-gate.js, for the links on the theory sheets): the key isn't asked the first time; Settings asks it again
  let kwKey = window.DOJO_KEY ? window.DOJO_KEY[0] : null;
  const KWCSS = `:root{color-scheme:dark}html,body{background:transparent!important}body{padding:0!important;margin:0!important;overflow-x:hidden}
.wrap{max-width:880px!important;width:100%!important;margin:0 auto!important;min-height:100vh!important;display:flex!important;flex-direction:column!important;justify-content:flex-start!important;gap:12px!important;padding:max(44px,calc(50vh - var(--h,235px))) 20px 70px!important;box-sizing:border-box!important}
.wrap>*{width:100%}.stage,.card,.session,.session-col,#session{background:none!important;border:0!important;box-shadow:none!important;padding:0!important;margin:0 auto!important}.wrap:has(#scale){--h:265px}.wrap:has(#row){--h:310px}.wrap:has(#card){--h:290px}.card{width:100%!important;max-width:820px}#card{min-height:330px!important}
#session,.session,.session-col{display:flex!important;flex-direction:column;gap:14px!important;max-width:840px!important;width:100%!important;align-items:stretch!important}.stage{width:100%!important}
#progress,.credit,.controls .btn:not(#nextBtn){display:none!important}
.timer{height:4px!important;border-radius:4px!important;background:#2a2723!important;overflow:hidden;width:100%;max-width:600px;margin:8px auto 0!important;border:0!important}.timer i{background:#18CEFB!important;height:100%!important;border-radius:4px!important}
.controls{display:flex!important;justify-content:center!important;min-height:46px;margin:0!important;padding:0!important}.controls .toolbar{display:contents!important}
#nextBtn{display:inline-block!important;flex:none!important;width:auto!important;min-width:160px!important;background:#18CEFB!important;color:#001218!important;border:0!important;border-radius:999px!important;padding:11px 28px!important;font-size:17px!important;font-weight:700!important}#nextBtn:disabled{visibility:hidden}
.wo-ch button{border:0!important;background:#1c1c1c!important;border-radius:12px!important}.wo-ch button:not(.ok):not(.bad):not(.no):hover{background:#2e2e2e!important}#boardWrap{width:100%;max-width:430px!important;margin:0 auto}.wo-ch{justify-content:center}.wo-note{background:none!important;border:0!important;text-align:center;color:#d8d0c4!important;font-size:17px!important;max-width:640px;margin:0 auto!important;padding:0!important}.wrap:has(#pauseBtn:not(:disabled):not([hidden])) .wo-note{visibility:hidden}
.rp{background:none!important;border:0!important}.rp #go{background:#18CEFB!important;color:#001218!important;border-radius:999px!important;border:0!important}.w-play .rp,.wrap:has(#pauseBtn:not(:disabled)) .rp{display:none!important}
@media (max-width:640px){.wrap{padding:max(52px,calc(50vh - var(--h,235px) - 20px)) 10px 76px!important}}
:host{background:transparent!important}.rp:not(.dojo-bad){display:none!important}.w-rec .rmon{margin:0 auto}#session .board-wrap{width:100%!important;max-width:720px;margin:0 auto}#board{width:100%!important;min-width:0!important}.stage-top{width:100%!important;justify-content:center!important}.q{flex-wrap:wrap;justify-content:center!important;row-gap:0!important}`;
  const KWT = `:root{--accent:#18CEFB!important;--gold:#18CEFB!important}html,body{background:transparent!important;height:100%}body{padding:0!important}
.kwt-run,.kwt-run body{overflow:hidden!important}.kwt-run .wrap{max-width:none!important;gap:0!important;display:block!important}.kwt-run #run{display:block!important}.kwt-run .bar{display:none!important}.panel{border:0!important;padding:0!important}
#frame{color-scheme:dark;background:transparent!important;display:block;transform-origin:0 0;transform:scale(var(--z,1));width:calc(100vw/var(--z,1))!important;height:calc(100vh/var(--z,1))!important}
#after:not([hidden]){position:fixed;z-index:5;left:50%;transform:translateX(-50%);bottom:12px;border:0!important;padding:0!important;background:none!important}#after .go,#againBtn{background:#18CEFB!important;color:#001218!important;border-radius:999px!important;padding:12px 28px!important;font-size:17px!important}
html:not(.kwt-run) .wrap{min-height:100vh;box-sizing:border-box;justify-content:safe center;align-items:center;padding:40px 20px 76px}.final{width:100%;max-width:640px;zoom:var(--z,1)}.acts{justify-content:center}.ov{justify-content:center;text-align:center}.ov .kwlv{text-align:center}.rows{border:0!important;background:#1f1f1f}.row{border-top:0!important}.kwsay{text-align:center;margin:0 auto 18px;max-width:540px}.kwsay p{margin:0 0 8px;font-size:30px;font-weight:700;line-height:1.15;text-wrap:balance}.kwsay span{display:block;font-size:18px;line-height:1.45;color:#d8d0c4;text-wrap:balance}#otherBtn{border:0!important;background:#1c1c1c!important;border-radius:999px!important;padding:11px 24px!important}
html:not(.kwt-run) :is(#plan,#lenpick){visibility:hidden}@media (max-width:640px){#after:not([hidden]){bottom:66px}}`;
  // CJ Jan 2 2027 ("yes to the shorter workout"): three parts, as in Diamonds and the Starter Kit: Find the Note, Find the Chord, Find the Number. The workout file itself still holds all five; here it is shortened as it loads (back = take KW3 out)
  const KW3 = t => t.replace(/\n  \['steps-drill',[^\n]*/, '').replace(/\n  \['numbers-play-along',[^\n]*/, '').replace(/const LENGTHS=\{[^}]*\};/, 'const LENGTHS={10:[3,3,4],20:[5,7,8],30:[8,10,12]};')
    .replace("  store.set('last:'+key+':'+lvl,{ov", () => `  (function(){ const o=PARTS.map((p,i)=>({t:p[1],s:scores[i]||0})), on=o.filter(x=>x.s), a=[...on].sort((x,y)=>y.s-x.s), hi=a[0], lo=a[a.length-1], k=KEYS[key], turn=Math.floor(Date.now()/1000)%2; let m;
    if(!hi) m=['You showed up today.','Next time, stay with one part all the way through and see what happens.'];
    else if(on.length<o.length) m=['You put in real time on '+k+'.',hi.t+' went the best. Play all '+o.length+' parts next time and watch this number climb.'];
    else if(ov>=90) m=turn?['You’re at home in '+k+'.','You know the notes, the chords, and the numbers. Time to pick a key you avoid.']:[k+' is yours now.','Nothing fell behind, not even '+lo.t+'. Take this into another key.'];
    else if(ov>=70) m=turn?[k+' is starting to feel familiar.',hi.t+' was your best part. '+(hi.s-lo.s>5?'A few extra minutes on '+lo.t+' will bring it all up.':'They’re all growing together.')]:['You can feel '+k+' coming together.',hi.s-lo.s>5?'You’re strong on '+hi.t+'. '+lo.t+' is where the next jump is.':'No weak spot today. Keep this one in your week.'];
    else m=turn?['You stayed for the whole thing.',hi.t+' is leading the way. Tomorrow, start with '+lo.t+' while you’re fresh.']:['New keys feel strange at first.','Give '+k+' a few days in a row. '+hi.t+' is already ahead of the rest.'];
    const d=document.createElement('div'); d.className='kwsay'; d.innerHTML='<p>'+m[0]+'</p><span>'+m[1]+'</span>'; const old=document.querySelector('.kwsay'); if(old) old.remove(); $('ov').before(d); })();
  store.set('last:'+key+':'+lvl,{ov`);

  window.DOJO_TOOLS['dgu-key-workout-page'] = {
    name: 'Key Workout', line: window.DOJO_KEY ? 'Feel at home in the key of ' + window.DOJO_KEY[1] + '.' : 'Feel at home in any key.', keep: 1,
    state: r => { if (!r.querySelector('#offer') || r.querySelector('#offer').hidden) { const d = KW(r); if (d && !r.querySelector('#work').hidden) { if (!d.getElementById('run').hidden) { kwPending = 0; return 'play'; } if (!d.getElementById('final').hidden) return 'done'; } return kwPending && Date.now() - kwPending < 15000 ? 'play' : 'ask'; } kwPending = 0; return 'done'; },
    steps: [{ ...KEY(), when: () => kwKey == null },
      // Members Home has 10, 20 and 30 minute links: coming from there with a length picked, it isn't asked again (Settings asks)
      { id: 'len', q: 'How long do you want to practice?', cls: 'big', when: () => !kwLink, opts: [[10, '10 minutes', '', PIC.watch(1 / 3)], [20, '20 minutes', '', PIC.watch(2 / 3)], [30, '30 minutes', '', PIC.watch(1)]] },
      { id: 'lvl', q: 'Which level?', cls: 'big', opts: [['b', 'Beginner', 'Slower, a few notes'], ['i', 'Intermediate', 'A little faster'], ['p', 'Pro', 'Fast, the whole neck']] },
      { id: 'mode', q: 'How will you find the notes?', cls: 'big', opts: [['prac', 'On the screen', 'Tap each note', PIC.practice()], ['rec', 'On my guitar', 'It listens as you play', PIC.audition()]], just: 'Three short parts, then one score.' }],
    apply() {}, mic: { set() {}, failed: () => '' },
    start(r, A) {
      if (kwLink) delete A.len; kwLink = false; if (kwKey != null) A.key = kwKey; kwKey = null; kwPending = Date.now(); click(r, `#keys [data-key="${A.key}"]`); if (!r.querySelector('#offer') || r.querySelector('#offer').hidden) { const old = KW(r), t0 = Date.now(); (function go() {
        const d = KW(r); if (!kwPending) return; if (!d || (d === old && Date.now() - t0 < 1500) || d.readyState !== 'complete') { if (Date.now() - t0 < 14000) setTimeout(go, 80); return; }
        for (const s of [`#lenSeg [data-len="${A.len}"]`, `#lvSeg [data-lv="${A.lvl}"]`, `#inSeg [data-in="${A.mode === 'rec' ? 'mic' : 'tap'}"]`, '#goBtn']) { const b = d.querySelector(s); if (b) b.click(); }
      })(); }
    },
    init(r) {
      const f = r.querySelector('#frame'), z = () => { const d = KW(r), p = KWP(r), has = s => p && p.querySelector(s); if (d) d.documentElement.style.setProperty('--z', innerWidth < 700 ? 1 : Math.max(.5, Math.min(2, innerWidth / 900, innerHeight / ((innerHeight < 480 ? 90 : 0) + (has('#row') ? 720 : has('#card') ? 690 : has('#scale') ? 640 : 600)))).toFixed(3)); };
      const dress = () => { const d = KW(r); if (!d || d.getElementById('dojo-kw')) return; const s = d.createElement('style'); s.id = 'dojo-kw'; s.textContent = KWT; d.head.appendChild(s); z();
        // a part that is over shows only the workout's own Next button, not its own "Go again" under it (disabled = hidden here, and the space bar skips it)
        const a = d.getElementById('after'), over = () => { const b = !a.hidden && kwBtn(r, 'nextBtn'); if (b) b.disabled = true; }; if (a) { new MutationObserver(over).observe(a, { attributes: true, attributeFilter: ['hidden'] }); over(); } };
      const sd = Object.getOwnPropertyDescriptor(HTMLIFrameElement.prototype, 'srcdoc'); Object.defineProperty(f, 'srcdoc', { configurable: true, get() { return sd.get.call(f); }, set(v) { sd.set.call(f, KW3(String(v))); } });
      f.addEventListener('load', dress); addEventListener('resize', z); dress();
      const fix = window.DGUWOFIX; window.DGUWOFIX = t => (fix ? fix(t) : t)
        .split('function coach(host,el,text,below){').join('function coach(host,el,text,below){clearTimeout(coach.t);if(text&&!coach.k)coach.t=setTimeout(function(){coach.k=1;try{coach(host,el,text,below)}finally{coach.k=0}},350);')
        .split("recOn()?'Play it on").join(/tap/.test(localStorage.getItem('dgwo:input') || '') ? "false?'Play it on" : "recOn()?'Play it on")
        .split('#e09a3e').join('#18CEFB').split('#f2b25c').join('#18CEFB').replace(/<\/head>|^/, m => `<script>(function(){var c=${JSON.stringify(KWCSS).replace(/</g, '\\x3c')},n=0;function add(r){var s=document.createElement('style');s.textContent=c;r.appendChild(s)}add(document.head);document.addEventListener('DOMContentLoaded',function(){add(document.head)});(function g(){var h=document.getElementById('dgu-find-the-note');if(h&&h.shadowRoot&&h.shadowRoot.querySelector('.wrap'))add(h.shadowRoot);else if(++n<200)setTimeout(g,20)})()})()<\/script>${m}`);
      setInterval(() => { z(); // Find the Note listens to the input picked in the questions, without its own Connect step
        const p = KWP(r), g = p && p.querySelector('#go'), rp = p && p.querySelector('#rp'); if (!g || !rp || !p.querySelector('.w-rec')) return;
        try { const k = f.contentDocument.getElementById('frame').contentWindow.KWWO; if (k && k.tap) return; } catch (e) {} // "On the screen" keeps .w-rec for its score, but must never open the microphone
        if (!g.dojo) { g.dojo = 1; const i = saved(), d = p.querySelector('#dev'); if (i && d) { if (![...d.options].some(o => o.value === i.id)) d.add(new Option(i.label || 'Input', i.id)); d.value = i.id; d.dispatchEvent(new Event('change')); } g.click(); return; }
        rp.classList.toggle('dojo-bad', !!KWM.failed(p));
      }, 300);
      click(r, '#changeBtn'); // nothing runs behind the questions
    },
    buttons: {
      settings: r => { kwPending = 0; const b = r.querySelector('#changeBtn'); return { click() { b.click(); } }; },
      pause: r => kwBtn(r, 'pauseBtn') || { disabled: true, textContent: '', getAttribute: () => '', click() {} },
      count: r => { const d = KW(r); if (!d || d.getElementById('run').hidden) return ''; const m = /part (\d+) of (\d+)/.exec(d.getElementById('now').textContent); return (m ? `Part ${m[1]} of ${m[2]}` : '') + (innerWidth < 640 ? '' : ' · ' + d.getElementById('clock').textContent); },
      extra: [[r => { const d = KW(r); return d && d.getElementById('skipBtn'); }, b => b.hidden ? '' : innerWidth < 640 ? 'Skip Part' : 'Skip This Part'], [r => kwBtn(r, 'muteBtn'), b => !seen(b) && b.disabled ? '' : /sound off/i.test(b.textContent) ? 'Sound Off' : 'Sound On']]
    },
    poll: 300,
    css: `
.head,.credit,#kLen,#tabs{display:none!important}.wrap{zoom:1!important;max-width:none!important}:host([data-s=play]) .wrap,:host([data-s=done]) .wrap:has(#work:not([hidden])){padding:0!important;margin:0!important;width:100%!important;height:100%!important;overflow:hidden!important}
.opts.keys{background:none!important;border:0!important;overflow:visible!important;gap:6px!important;grid-template-columns:repeat(6,86px)!important}@media (max-width:640px){.opts.keys{grid-template-columns:repeat(4,78px)!important}}.opts.keys .qo{padding:12px 6px!important}
#work{margin:0!important}#work:not([hidden]),.panel{height:100%;padding:0!important;border:0!important}#frame{color-scheme:dark;background:transparent!important;width:100%!important;height:100%!important}
#pick:not([hidden]){max-width:680px;margin:0 auto;padding:40px 20px 90px}`
  };

  window.DOJO_TOOLS['dgu-triad-trainer'] = {
    name: 'The Triad Trainer', line: 'Play any chord, anywhere on the neck.', end: endTriad, times: ['pace', [30, 20, 10, 5]], next: ['Chord Clean-up', 'chord-clean-up', 'chord-quality-evaluator'], keep: 1, size: [820, 620],
    state: (r, w) => { const s = ssState(r, w); return s === 'play' && /\bbrand\b/.test(r.querySelector('#qChord').className) ? 'done' : s; }, // without the guitar this tool has no end screen of its own
    steps: [
      { id: 'set', q: 'Which strings?', cls: 'two', multi: 1, all: 'All strings', opts: (A, r) => [...r.querySelectorAll('#sets [data-set]')].reverse().map(b => [b.dataset.set, b.textContent.trim().split(/\s*-\s*/).join(' ')]) },
      { id: 'q', q: 'Which chords?', cls: 'big', opts: [['maj', 'Major'], ['min', 'Minor'], ['maj,min', 'Both'], ['maj,min,dim', 'All']] },
      { id: 'inv', q: 'Which shapes?', cls: 'two', opts: [['0', 'Root position'], ['1', '1st inversion'], ['2', '2nd inversion'], ['0,1,2', 'All three']] },
      { ...KEY(1) },
      TIME('How long for each chord?', [[30], [20], [10], [5]]),
      MODE('How do you want to check each shape?', ['On the screen', 'See the answer'], ['On my guitar', 'It listens as you play'])],
    apply(A, r) { only(r, 'set', A.set); only(r, 'q', A.q.split(',')); only(r, 'inv', A.inv.split(',')); only(r, 'key', A.key === 'all' ? ORDER : [A.key]); setRange(r, '#pace', A.pace); setRange(r, '#perRound', 20, 'change'); const w = r.querySelector('#mode'); click(r, `#mode [data-m=${A.mode}]`); },
    start: r => click(r, '#nextBtn'),
    mic: { ...setMic('dgtt:dev'), ready: r => r.querySelector('#rp').classList.contains('on') },
    buttons: { settings: '#ssBack', over: '#undoBtn', pause: '#pauseBtn', count, extra: [['#showShape', b => b.checked ? 'Hide Shape' : 'Show Shape'], SOUND] },
    css: SS + `
.stage{gap:6px!important;display:flex;flex-direction:column;align-items:center}.shape-toggle{display:none!important}
.res{background:none!important;border:0!important;width:100%;max-width:820px;display:flex;flex-direction:column;align-items:center;gap:18px}.res #again{background:var(--brand)!important;color:#001218!important;border:0!important;border-radius:999px!important;padding:11px 28px!important}.res .mini{display:none!important}.res .cards{background:#1f1f1f;border-radius:12px;padding:12px 20px}.res .cd{background:none!important;border:0!important;padding:6px 0!important}`
  };

  // Numbers Drill and Numbers Play Along share a host id; the Drill's page says so in its title
  if (/numbers-drill/.test(location.pathname)) window.DOJO_TOOLS['dgu-numbers-play-along'] = {
    name: 'Numbers Drill', line: 'See a number. Play the chord.', end: endDrill, next: ['Numbers Play Along', 'numbers-play-along', 'numbers-play-along'], keep: 1, size: [860, 620], state: ssState,
    steps: [KEY(),
      { id: 'part', q: 'Which numbers?', cls: 'three', opts: (A, r) => [...r.querySelectorAll('#parts [data-part]')].map(b => [b.dataset.part, b.innerHTML]) }],
    apply(A, r) { setKey(r, A.key); click(r, `#parts [data-part="${A.part}"]`); },
    start: r => click(r, '#nextBtn'),
    buttons: { settings: '.ss-back', over: ssOver, pause: '#pauseBtn', extra: [['#backBtn', b => b.disabled ? '' : 'Previous'], SOUND] },
    css: SS + `
.card{display:flex;flex-direction:column;align-items:center;gap:20px!important}.wrap .mainarea{margin:0!important}.wrap .howto{margin:0!important}
.prep{background:none!important;font-size:30px!important;position:absolute!important;inset:80px 0 auto!important;height:120px!important;width:auto!important;display:flex!important;align-items:center;justify-content:center;transform:none!important}.prep:not(.on){display:none!important}.card{position:relative}.card:has(.prep.on) #main{visibility:hidden}`
  };

  for (const id in window.DOJO_TOOLS) { const h = document.getElementById(id); if (h && h.shadowRoot && !h.dojo) { h.dojo = 1; window.dojoSimple(h, window.DOJO_TOOLS[id]); } }
})();
