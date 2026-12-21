// Ritar appikonerna med spelets egen grafik. Kör: node tools/make-icons.js
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), url = require('url');
(async () => {
  const app = path.join(__dirname, '..', 'app'), b = await chromium.launch(), p = await b.newPage();
  await p.goto(url.pathToFileURL(path.join(app, 'index.html')).href);
  const make = (size, zoom) => p.evaluate(([size, zoom]) => {
    window.FAST = 1;
    const o = document.createElement('canvas'), was = c; o.width = o.height = size; c = o.getContext('2d'); c.scale(size / 512, size / 512);
    const g = c.createLinearGradient(0, 0, 0, 512); g.addColorStop(0, '#2f8fd0'); g.addColorStop(1, '#a9e4ea'); c.fillStyle = g; c.fillRect(0, 0, 512, 512);
    c.save(); c.translate(256, 256); c.scale(zoom, zoom); c.translate(-256, -256);
    c.save(); c.translate(372, 142); c.scale(3.7, 3.7); ICON.moon(); c.restore();
    cloud(110, 420, 1.7, 1); cloud(420, 455, 1.5, 1);
    c.translate(232, 262); c.rotate(.5);
    Q('#ff7b2e', [-34, 96], [0, 232], [34, 96]); Q('#ffc933', [-19, 96], [0, 178], [19, 96]);
    c.scale(5.4, 5.4); ride({ motor: 8, wing: 4, tank: 0, magnet: 0, ram: 0 }, 0); c.restore();
    c = was; return o.toDataURL('image/png').split(',')[1];
  }, [size, zoom]);
  for (const [name, size, zoom] of [['icon-192', 192, 1], ['icon-512', 512, 1], ['maskable-512', 512, .8], ['apple-touch-icon', 180, .95]])
    fs.writeFileSync(path.join(app, 'icons', name + '.png'), Buffer.from(await make(size, zoom), 'base64'));
  await b.close();
})();
