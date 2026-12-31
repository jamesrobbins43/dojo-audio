// TEST PAGE ONLY. Everything done here stays in this browser, under its own names: no server, no real scores, and a real sign-in on the same website is never touched.
(() => {
  const PRE = 'kit:', KEEP = /^dgu-(input|sync|mic|level|fingers2|rhythm)$/, P = Storage.prototype, g = P.getItem, s = P.setItem, r = P.removeItem, n = k => /^dgu?-/.test(k) && !KEEP.test(k) ? PRE + k : k;
  P.getItem = function (k) { return g.call(this, n(String(k))); }; P.setItem = function (k, v) { return s.call(this, n(String(k)), v); }; P.removeItem = function (k) { return r.call(this, n(String(k))); };
  const DB = 'kit-db', db = () => JSON.parse(g.call(localStorage, DB) || '{}'), F = window.fetch, J = (o, c) => Promise.resolve(new Response(JSON.stringify(o), { status: c || 200, headers: { 'Content-Type': 'application/json' } }));
  window.fetch = (u, o) => { const a = new URL(typeof u === 'string' ? u : u.url, 'https://www.dontgiveup.pro'); if (!/workers\.dev$/.test(a.host)) return F(u, o);
    if (a.pathname !== '/profile' || !/^dgu-board/.test(a.host)) return J({ ok: false }, 404); if (o && o.method === 'POST') { const b = JSON.parse(o.body), d = db(); d[b.email] = b.data; s.call(localStorage, DB, JSON.stringify(d)); return J({ ok: true }); } const v = db()[a.searchParams.get('email')]; return v ? J({ ok: true, data: v }) : J({}, 404); };
  if (!localStorage.getItem('dgu-student')) localStorage.setItem('dgu-student', JSON.stringify({ id: 'claude-kit-1', name: 'Test Student' }));
})();
