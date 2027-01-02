"""me.kit on the sign-in server (dgu-mail): who bought the $7 Starter Kit. NOT deployed by this; it only writes a changed copy of the source.
  python3 -I server-kit.py <mail-src.js or deploy.js> <out file> <SHA-256 of the secret text on the kit page>
The kit's locked page sends its own secret text as "kitpass" with POST /me and POST /start. kit never gives full, and full stays what it is.
/start with kitpass opens an account that is there already ONLY when it does not have the whole course: with the $7 text nobody gets into a $49 or Dojo member's account (they log in the usual way).
Every line it looks for must be there exactly once, else it stops."""
import pathlib, re, sys
src, out, h = sys.argv[1:4]; assert re.fullmatch('[0-9a-f]{64}', h); s = pathlib.Path(src).read_text()
for a, b in [
 ("EXTRAS = { DGU_PDF:", "KIT_HASH = '" + h + "', EXTRAS = { DGU_PDF:"),
 ("  if (!(await env.DB.prepare(`PRAGMA table_info(stu)`).all()).results.some(c => c.name === 'full'))", "  if (!(await env.DB.prepare(`PRAGMA table_info(stu)`).all()).results.some(c => c.name === 'kit')) await env.DB.prepare(`ALTER TABLE stu ADD COLUMN kit INTEGER DEFAULT 0`).run().catch(e => { if (!/duplicate column/i.test(String(e))) throw e; });\n  if (!(await env.DB.prepare(`PRAGMA table_info(stu)`).all()).results.some(c => c.name === 'full'))"),
 ("const pub = (s, env) => ({ full: !!s.full,", "const pub = (s, env) => ({ full: !!s.full, kit: !!s.kit,"),
 # joining two emails keeps the kit
 ("UPDATE stu SET email = ?, typed = NULL, free = ?, full = ?, daily = ?", "UPDATE stu SET email = ?, typed = NULL, free = ?, full = ?, kit = ?, daily = ?"),
 ("win.full || lose.full ? 1 : 0, win.daily && lose.daily ? 1 : 0, win.about", "win.full || lose.full ? 1 : 0, win.kit || lose.kit ? 1 : 0, win.daily && lose.daily ? 1 : 0, win.about"),
 ("full: win.full || lose.full ? 1 : 0, daily:", "full: win.full || lose.full ? 1 : 0, kit: win.kit || lose.kit ? 1 : 0, daily:"),
 # a kit buyer who is logged in on the website
 ("same(await sha(b.pass), FULL_HASH), old = await byEmail", "same(await sha(b.pass), FULL_HASH), kit = typeof b.kitpass === 'string' && same(await sha(b.kitpass), KIT_HASH), old = await byEmail"),
 ("  if (old && !member) return 'code';\n", "  if (old && !member && kit && !old.full) { await q(env, `UPDATE stu SET kit = 1 WHERE id = ?`, old.id).run(); return { token: await signIn(env, old.id, now, 1), me: pub({ ...old, kit: 1 }, env) }; }\n  if (old && !member) return 'code';\n"),
 ("name, nick, notify, free, full, ts) VALUES (?,?,?,?,?,?,?,?,?)`, id, rand(8), email, clean(b.name, 80), nick, b.notify === true ? 1 : 0, member ? 0 : 1, member ? 1 : 0, now)", "name, nick, notify, free, full, kit, ts) VALUES (?,?,?,?,?,?,?,?,?,?)`, id, rand(8), email, clean(b.name, 80), nick, b.notify === true ? 1 : 0, member || kit ? 0 : 1, member ? 1 : 0, kit ? 1 : 0, now)"),
 ("token: await signIn(env, id, now, member ? 1 : 0)", "token: await signIn(env, id, now, member || kit ? 1 : 0)"),
 # POST /me from the kit's page
 ("      if (typeof b.pass === 'string' && same(await sha(b.pass), FULL_HASH)) { s.full = 1;", "      if (typeof b.kitpass === 'string' && same(await sha(b.kitpass), KIT_HASH)) { s.kit = 1; await q(env, `UPDATE stu SET kit = 1 WHERE id = ?`, s.id).run(); }\n      if (typeof b.pass === 'string' && same(await sha(b.pass), FULL_HASH)) { s.full = 1;"),
]:
    assert s.count(a) == 1, (s.count(a), a[:100]); s = s.replace(a, b)
pathlib.Path(out).write_text(s); print('ok', out)
