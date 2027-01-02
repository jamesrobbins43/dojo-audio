// TEST PAGE ONLY, before the gate: a made-up kit buyer. The server and the website's own member check are never asked. ?as=full (Roadmap buyer) and ?as=free show what other people get
(() => {
  const AS = new URLSearchParams(location.search).get('as') || 'kit', P = Storage.prototype, g = P.getItem, F = window.fetch, J = (o, c) => Promise.resolve(new Response(c === 404 ? '' : JSON.stringify(o), { status: c || 200, headers: { 'Content-Type': 'application/json' } }));
  P.getItem = function (k) { return k === 'dgu-token' ? 'kit-test' : k === 'dgu-full' ? null : g.call(this, k); };
  const s = P.setItem; P.setItem = function (k, v) { if (!/^dgu-(full|token|student)$/.test(k)) s.call(this, k, v); };
  window.DGU_KIT_HOME = '/starter-kit-test';
  window.fetch = (u, o) => { const a = new URL(typeof u === 'string' ? u : u.url, location.href);
    if (/workers\.dev$/.test(a.host)) return a.pathname === '/me' ? J({ ok: true, me: { email: 'student@example.com', full: AS === 'full', kit: AS === 'kit' } }) : J({ ok: false }, 404);
    if (o && o.method === 'HEAD') return J({}, 404); return F(u, o); };
})();
/* /diamonds-key-workout: the Dojo's Key Workout for everybody who has the full Diamonds course (CJ, Dec 31 2026): "have a key workout
   version ... that they can access in their Diamonds dashboard, everyone who buys the PDF. So that in the PDF on the theory sheets,
   I can link them to the key workouts". One public address, so the same link works for a buyer and for a Dojo member:
     /diamonds-key-workout          asks the key first
     /diamonds-key-workout?key=D    opens in that key: C Db D Eb E F Gb G Ab A Bb B (also D-flat, F# and so on)
   Starter Kit buyers (me.kit, no full course) get the key of G only, whatever key the link asks for.
   Who gets in: this device is signed in to a dashboard with the full course ('dgu-full', the same rule as the course's own pages), or the
   website says this login may open /diamonds-dashboard (Dojo members). Anybody else sees the dashboard's own login here and stays on this page.
   The Squarespace page holds only a small loader for this file. */
(function () {
  if (window.__dguKW) return; window.__dguKW = 1;
  var BASE = window.DGU_KW_BASE || 'https://raw.githubusercontent.com/jamesrobbins43/dojo-audio/dojo-simple/dojo/', CDN = BASE;
  var DASH = 'https://raw.githubusercontent.com/jamesrobbins43/dojo-audio/claude/diamonds-launch/diamonds/launch/open/dashboard.html', HOME = '/diamonds-free';
  var NAMES = ['C', 'D♭', 'D', 'E♭', 'E', 'F', 'G♭', 'G', 'A♭', 'A', 'B♭', 'B'];
  var ls = function (k) { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } };

  var m = /^([a-g])[-_ ]?(b|♭|flat|#|♯|s|sharp)?$/i.exec((new URLSearchParams(location.search).get('key') || '').trim()), key = null;
  if (m) { key = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 }[m[1].toLowerCase()] + (!m[2] ? 0 : /^(b|♭|flat)$/i.test(m[2]) ? -1 : 1); key = (key + 12) % 12; window.DOJO_KEY = [key, NAMES[key]]; }
  window.DOJO_HOME = [HOME, 'Dashboard'];

  var st = document.createElement('style'); st.textContent = '#dgu-kw-gate{position:fixed;inset:0;z-index:99;background:#111;color:#f1ebe2;overflow:auto;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:26px;padding:64px 20px 40px;box-sizing:border-box;text-align:center;font:17px/1.5 "avenir-next-lt-pro","Avenir Next",Avenir,sans-serif}' +
    '#dgu-kw-gate .kt{margin:0;color:#18CEFB;font:700 20px/1.2 "brandon-grotesque",Outfit,sans-serif;letter-spacing:0;text-transform:none}#dgu-kw-gate .in{width:100%;max-width:640px}#dgu-kw-gate .dgs{min-height:0!important}#dgu-kw-gate h2.x{margin:0;color:#f1ebe2;font:700 28px/1.2 "brandon-grotesque",Outfit,sans-serif;letter-spacing:0;text-transform:none}#dgu-kw-gate p.x{margin:12px auto 24px;max-width:440px;color:#d3cbbf;font:inherit}' +
    '#dgu-kw-gate .b{display:inline-block;border:0;border-radius:999px;padding:13px 30px;background:#18CEFB;color:#001218;font:700 17px/1.2 "brandon-grotesque",Outfit,sans-serif;text-decoration:none;cursor:pointer}#dgu-kw-gate .l{border:0;background:none;color:#18CEFB;font:inherit;font-weight:600;padding:10px;min-height:44px;cursor:pointer;text-decoration:underline;text-underline-offset:4px}#dgu-kw-gate .h{position:absolute;left:14px;top:10px;padding:10px;color:#b3a99c;font-weight:600;font-size:15px;text-decoration:none}#dgu-kw-gate p.d{margin:0;color:#d3cbbf;font:inherit}' +
    '#dgu-kw-gate *{text-transform:none!important}#dgu-kw-gate :not(.s-c){letter-spacing:0!important}' + // the site puts buttons and headings in capitals
    'html[data-dgu-kw],html[data-dgu-kw] body{overflow:hidden!important;background:#111!important}html[data-dgu-kw] #dgu-vol{display:none!important}#dgu-kw-gate :focus-visible{outline:3px solid #18CEFB;outline-offset:3px}';
  document.head.appendChild(st); document.documentElement.setAttribute('data-dgu-kw', '');
  var gate = document.createElement('div'); gate.id = 'dgu-kw-gate'; document.body.appendChild(gate);
  var frame = function (inner, dojo) { gate.innerHTML = '<a class="h" href="' + window.DOJO_HOME[0] + '">← Dashboard</a><p class="kt">Key Workout' + (key == null ? '' : ': Key of ' + NAMES[key]) + '</p><div class="in">' + (inner || '') + '</div>' + (dojo ? '<p class="d">In the DOJO? <button type="button" class="l" id="kw-dojo">Log in here</button></p>' : ''); var d = document.getElementById('kw-dojo'); if (d) d.onclick = dojoLogin; };
  var say = function (h, p, b) { frame('<h2 class="x">' + h + '</h2><p class="x">' + p + '</p>' + b); };
  var get = function (u) { return fetch(u, { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw r.status; return r.text(); }); };
  var part = function (f) { return get(BASE + f).catch(function () { return get(CDN + f); }); };

  function dojoLogin() { var A = window.UserAccountApi, p = '/login?accountLoginOrigin=PAYWALL_PAGE&originUrlPath=' + encodeURIComponent(location.pathname + location.search); if (A && A.openAccountScreen) A.openAccountScreen(p); else location.href = '/diamonds-dashboard'; }
  // Squarespace answers 200 only when the person who is logged in on the website may open the course
  function member() { return fetch('/diamonds-dashboard', { method: 'HEAD', credentials: 'same-origin', cache: 'no-store' }).then(function (r) { return r.status === 200; }, function () { return false; }); }

  // the Rhythm Guitar Starter Kit: its one key, never another. Somebody with the full course never comes here
  var KIT = 7;
  function openKit() {
    var other = key != null && key !== KIT; key = KIT; window.DOJO_KEY = [KIT, NAMES[KIT]]; window.DOJO_ONEKEY = true; window.DOJO_HOME = [window.DGU_KIT_HOME || '/starter-kit', 'Dashboard'];
    if (!other) return open();
    say('Your Starter Kit is in the key of ' + NAMES[KIT], 'This link is for another key. Your Key Workout is ready in&nbsp;' + NAMES[KIT] + '.', '<button type="button" class="b" id="kw-kit">Open the key of ' + NAMES[KIT] + '</button>'); document.getElementById('kw-kit').onclick = open;
  }

  function open() {
    frame('<p class="d">Opening…</p>');
    part('diamonds-key-workout.html').then(function (t) {
      var box = document.createElement('div'); box.innerHTML = t; (document.getElementById('dgu-kw') || document.body).appendChild(box);
      // scripts that come in as text don't run by themselves
      box.querySelectorAll('script').forEach(function (s) { var n = document.createElement('script'); n.textContent = s.textContent; s.replaceWith(n); });
      var t0 = Date.now(); (function wait() { if (document.querySelector('.dojo-host') || Date.now() - t0 > 7500) { gate.remove(); document.documentElement.removeAttribute('data-dgu-kw'); } else setTimeout(wait, 60); })();
    }).catch(function () { say('Key Workout didn’t open', 'Check your connection, then try again.', '<button type="button" class="b" onclick="location.reload()">Try again</button>'); });
  }

  // the dashboard's own login (signin.js), taken from the live dashboard, so a change there is a change here
  function login() {
    var draw = function () { frame('', true); window.dguSignin.open({ el: gate.querySelector('.in'), onDone: function (me) { me && me.full ? open() : me && me.kit ? openKit() : lacks(me); } }); };
    if (window.dguSignin) return draw();
    frame('<p class="d">One moment…</p>');
    get(DASH).then(function (t) {
      var a = t.indexOf("<script>/* DIAMONDS: students' private sign-in"), b = t.indexOf('</' + 'script>', a); if (a < 0) throw 0;
      var s = document.createElement('script'); s.textContent = t.slice(a + 8, b); document.head.appendChild(s); if (!window.dguSignin) throw 0; draw();
    }).catch(function () { say('Log in to your dashboard first', 'Then come back and open this link again.', '<a class="b" href="' + HOME + '">Open my dashboard</a>'); });
  }
  function lacks(me) {
    var e = document.createElement('i'); e.textContent = me && me.email || 'this email';
    say('Key Workout comes with the full course', 'You’re signed in as <span style="color:#18CEFB;overflow-wrap:anywhere">' + e.innerHTML + '</span>, and that dashboard doesn’t have the full course yet.', '<a class="b" href="/diamonds">See the full course</a><br><button type="button" class="l" id="kw-other" style="margin-top:12px">Log in with another email</button>');
    document.getElementById('kw-other').onclick = function () { var go = function () { login(); }; if (window.dguSignin) return window.dguSignin.out().then(go, go); try { ['dgu-token', 'dgu-student', 'dgu-full'].forEach(function (k) { localStorage.removeItem(k); }); } catch (e) {} go(); };
    gate.insertAdjacentHTML('beforeend', '<p class="d">In the DOJO? <button type="button" class="l" id="kw-dojo">Log in here</button></p>'); document.getElementById('kw-dojo').onclick = dojoLogin;
  }

  if (ls('dgu-full') === '1' && ls('dgu-token')) return open();
  frame('<p class="d">One moment…</p>');
  member().then(function (yes) {
    if (yes) return open();
    if (!ls('dgu-token')) return login();
    // signed in with the free version: they may have bought the course since
    return fetch('https://dgu-mail.corban-robbe.workers.dev/me', { cache: 'no-store', headers: { Authorization: 'Bearer ' + ls('dgu-token') } }).then(function (r) { return r.json(); }).then(function (j) {
      if (j.ok && j.me && j.me.full) { try { localStorage.setItem('dgu-full', '1'); } catch (e) {} return open(); }
      if (j.ok && j.me && j.me.kit) return openKit();
      if (j.ok) return lacks(j.me); login();
    }, function () { login(); });
  });
})();
