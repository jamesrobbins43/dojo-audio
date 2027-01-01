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
