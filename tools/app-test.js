// Kontrollerar att spelet går att installera, startar utan nät och behåller sparfilen
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
// Samma undermapp som på GitHub Pages
const BASE = '/rubber-band-to-the-moon/';
const app = path.join(__dirname, '..', 'app'), type = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
(async () => {
  let nyare = 0;
  const srv = http.createServer((q, r) => { let f = q.url.split('?')[0]; if (!f.startsWith(BASE)) { r.writeHead(404); return r.end() } f = f.slice(BASE.length - 1); if (f.endsWith('/')) f += 'index.html'; const p = path.join(app, path.normalize(f)); if (!p.startsWith(app) || !fs.existsSync(p)) { r.writeHead(404); return r.end() } r.writeHead(200, { 'content-type': type[path.extname(p)] }); if (p.endsWith('index.html')) return r.end(fs.readFileSync(p, 'utf8').replace(/const VERSION=(\d+)/, (_, n) => 'const VERSION=' + (+n + nyare))); fs.createReadStream(p).pipe(r) });
  await new Promise(ok => srv.listen(0, '127.0.0.1', ok));
  const b = await chromium.launch(), x = await b.newContext({ viewport: { width: 390, height: 760 } }), p = await x.newPage(), bad = [];
  p.on('pageerror', e => bad.push(e.message)); p.on('response', r => { if (r.status() >= 400 && r.url().includes('127.0.0.1')) bad.push(r.status() + ' ' + r.url()) });
  await p.addInitScript(() => window.NOINTRO = 1);
  await p.goto(`http://127.0.0.1:${srv.address().port}${BASE}`);
  await p.evaluate(() => navigator.serviceWorker.ready); await p.waitForTimeout(500);
  const cdp = await x.newCDPSession(p), m = await cdp.send('Page.getAppManifest'), ins = await cdp.send('Page.getInstallabilityErrors');
  await p.evaluate(() => { S.money = 77; save() });
  // Versionen i inställningarna: senaste, nyare ute, och utan nät
  const ver = async () => { await p.evaluate(() => { settings(false); settings(true) }); await p.waitForFunction(() => !$('ver').textContent.includes('Checking')); return p.evaluate(() => [$('ver').textContent, $('set-up').hidden, $('set-up').textContent, VERSION]) };
  const v1 = await ver(); if (!v1[0].includes('Version ' + v1[3]) || !v1[0].includes('latest') || !v1[1]) bad.push('version: ' + v1);
  nyare = 1; const v2 = await ver(); nyare = 0; if (v2[1] || !v2[2].includes(v2[3] + 1)) bad.push('ny version: ' + v2);
  await Promise.all([p.waitForNavigation(), p.click('#set-up')]);
  srv.closeAllConnections?.(); srv.close(); await x.setOffline(true); await p.reload();
  const v3 = await ver(); if (!v3[0].includes('Could not') || !v3[1]) bad.push('version utan nät: ' + v3);
  const off = await p.evaluate(() => [S.money, mode]);
  const fail = [...bad, ...m.errors.map(e => e.message), ...ins.installabilityErrors.map(e => e.errorId).filter(e => e != 'in-incognito'), ...(off[0] == 77 && off[1] == 'ready' ? [] : ['startar inte utan nät'])];
  console.log(fail.length ? 'FEL: ' + fail.join('; ') : 'OK: installerbar, startar utan nät, sparfilen kvar');
  await b.close(); process.exit(fail.length ? 1 : 0);
})().catch(e => { console.log(e); process.exit(1) });
