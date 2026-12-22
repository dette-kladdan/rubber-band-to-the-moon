// Gör att spelet startar utan nät. Med nät hämtas alltid senaste versionen, så ändringar syns direkt.
const CACHE = 'moon-v1';
const FILES = ['./', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png'];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('moon-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

const store = async (req, res) => {
  if (res.ok) (await caches.open(CACHE)).put(req, res.clone());
  return res;
};

self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET') return;
  // Typsnitten ändras aldrig: ta dem ur cachen när de finns där
  if (/^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => store(req, res))));
    return;
  }
  if (url.origin !== location.origin) return;
  // Versionskollen i inställningarna ska alltid fråga nätet, aldrig cachen
  if (url.searchParams.has('fresh')) return;
  // Allt annat: nätet först, cachen om nätet är borta eller segt
  e.respondWith((async () => {
    const net = fetch(req, { cache: 'no-cache' }).then(res => store(req, res));
    net.catch(() => {});
    const slow = new Promise((_, no) => setTimeout(() => no(new Error('slow')), 3000));
    try { return await Promise.race([net, slow]); }
    catch { return (await caches.match(req, { ignoreSearch: true })) || net; }
  })());
});
