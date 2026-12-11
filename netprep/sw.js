// Offline: network first so a new build always wins, cached copy when there is no signal.
const C = 'saathi-v4';
const SHELL = ['./', 'index.html', 'app.css', 'app.js', 'plan.js', 'manifest.webmanifest', 'icon.svg', 'data/levels.js',
  ...['g1','g2','g3','g4','g5','g6','g7','g8','g9','g10','p1','p2','p3','p4','p5','p6','p7','p8','p9','p10'].flatMap(f => ['data/' + f + '.js', 'data/x/' + f + '.js', 'data/d/' + f + '.js'])];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(SHELL)).catch(() => {})); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('saathi-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const put = n => { if (n.ok) { const c = n.clone(); caches.open(C).then(x => x.put(e.request, c)); } return n; };
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(put).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('index.html'))));
});
