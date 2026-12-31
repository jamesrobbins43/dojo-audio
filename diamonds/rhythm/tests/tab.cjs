// the tab alone, with the dashboard's own look around it: only what is passed is shown; the tool opens and closes. node tests/tab.cjs <out>
const { chromium } = require('playwright'), fs = require('fs'), http = require('http'), O = process.argv[2] || '/tmp/rh'; fs.mkdirSync(O, { recursive: true });
(async () => { const H = `<!DOCTYPE html><meta name=viewport content="width=device-width"><style>:root{--body:"avenir-next-lt-pro"}body{margin:0;background:#111;padding:20px}</style><div id=t></div><script>window.DGU_RHYTHM_BAND='/band'</script><script>${fs.readFileSync(__dirname + '/../tab.js', 'utf8')}</script>`;
 const srv = http.createServer((q, r) => { if (q.url === '/band') return r.end(fs.readFileSync(__dirname + '/../band.html')); r.setHeader('content-type', 'text/html'); r.end(H); }).listen(8124), b = await chromium.launch({ args: ['--mute-audio'] });
 const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); p.on('pageerror', e => console.log('ERROR', e.message)); await p.goto('http://localhost:8124/');
 const go = (o, n) => p.evaluate(o => dguRhythm.open(document.getElementById('t'), o), o).then(() => p.screenshot({ path: `${O}/${n}.png` })), txt = () => p.innerText('#t');
 const ok = (n, v) => console.log(v ? 'ok ' : 'BAD', n);
 await go({ unlocked: [] }, 'tab0'); ok('nothing passed = empty', !(await txt()).trim());
 await go({ unlocked: [{ key: 'C', kind: 'open' }] }, 'tab1'); let t = await txt(); ok('C open only', /C Open Chords/.test(t) && await p.locator('.kd,.ks').count() === 0 && /Start Here/.test(t));
 await go({ example: true }, 'tab2'); ok('example says so', /Example/.test(await txt()));
 await go({ unlocked: [{ key: 'C', kind: 'open' }, { key: 'C', kind: 'triad' }] }, 'tab3'); ok('C both', await p.locator('.kd button').count() === 2);
 await go({ unlocked: [{ key: 'C', kind: 'open' }, { key: 'C', kind: 'triad' }, { key: 'Bb', kind: 'triad' }] }, 'tab4'); await p.click('[data-k=Bb]'); ok('B flat triads only', /Triads/.test(await txt()) && await p.locator('.kd').count() === 0); await p.screenshot({ path: `${O}/tab4.png` });
 await p.click('[data-p=gallop]'); const f = p.frameLocator('.rht-f iframe'); await f.locator('[data-how]').first().waitFor(); await p.waitForTimeout(300); await p.screenshot({ path: `${O}/tab5.png` }); ok('tool knows key', /Triads/.test(await f.locator('#where').innerText()));
await f.locator('[data-how=warm]').click(); await f.locator('[data-bpm]').first().click(); await f.locator('#nomic').click(); await f.locator('[data-m=audition]').click(); await f.locator('.rt').waitFor(); await p.waitForTimeout(1800); ok('Audition = the band, same key', /Triads/.test(await f.locator('.rk').innerText()) && /guitar plugged/.test(await f.locator('#qs h2').innerText())); await p.screenshot({ path: O + '/tab7.png' }); await f.locator('#step .dash').click(); ok('closes from the band', await p.locator('.rht-f').count() === 0); await p.click('[data-p=gallop]'); await f.locator('[data-how]').first().waitFor();
 await f.locator('#low a').click().catch(() => {}); if (await p.locator('.rht-f').count()) await f.locator('#home').click(); ok('closes', await p.locator('.rht-f').count() === 0);
 await p.setViewportSize({ width: 375, height: 667 }); await go({ example: true }, 'tab6'); ok('phone width', await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
 await b.close(); srv.close(); })();
