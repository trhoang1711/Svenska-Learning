/* Svenska Hack: mở được khi không có mạng. Có mạng thì luôn lấy bản mới nhất. */
const C = 'svh-shell-202612271534';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-180.png', 'a/index.json'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('svh-shell-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
/* chờ mạng tối đa 3 giây, quá thì dùng bản đã lưu */
async function fresh(req, key) {
  const c = await caches.open(C); const old = await c.match(key);
  const net = fetch(req.url, { cache: 'no-cache', credentials: 'same-origin' }).then(r => { if (r.ok) c.put(key, r.clone()); return r; });
  if (!old) return net;
  return Promise.race([net.then(r => (r.ok ? r : old), () => old), new Promise(r => setTimeout(() => r(old), 3000))]);
}
self.addEventListener('fetch', e => {
  const q = e.request; if (q.method !== 'GET') return; const u = new URL(q.url); if (u.origin !== location.origin) return;
  if (q.mode === 'navigate') { e.respondWith(fresh(q, 'index.html')); return; }
  if (u.pathname.endsWith('/a/index.json')) { e.respondWith(fresh(q, 'a/index.json')); return; }
  if (/\/[ab]\/[nz]\d+\.mp3$/.test(u.pathname)) return; /* gói âm thanh do app tự lưu */
  e.respondWith(caches.match(q).then(r => r || fetch(q)));
});
