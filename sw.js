// Giữ vỏ app trên máy để mở được khi mất mạng. Dữ liệu do index.html tự lưu, không đi qua đây.
const V = 'stk-vo-11', SHELL = ['./', 'lib/lightweight-charts.js', 'manifest.webmanifest', 'icon-180.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(SHELL.map(u => new Request(u, {cache: 'reload'})))).then(() => skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('stk-vo-') && x !== V).map(x => caches.delete(x)))).then(() => clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url), font = /(^|\.)fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if (e.request.method !== 'GET' || (u.origin !== location.origin && !font) || u.pathname.includes('/data/')) return;
  const key = e.request.mode === 'navigate' ? './' : e.request;
  e.respondWith(caches.open(V).then(async c => {
    const old = await c.match(key);
    const net = fetch(key === './' ? new Request('./', {cache: 'no-cache'}) : e.request).then(r => { if (r.ok) c.put(key, r.clone()); return r; });
    if (old) { e.waitUntil(net.catch(() => {})); return old; }
    return net;
  }));
});
