// What has been read stays readable without a network. Online it is always the newest site:
// scripts and styles are asked for anew each time, so pieces of two versions never meet.
const KEEP = 'wiki-3'
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(all => Promise.all(all.filter(k => k !== KEEP).map(k => caches.delete(k)))).then(() => self.clients.claim())))
self.addEventListener('fetch', e => {
  const req = e.request
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return
  const fresh = /\.(js|css)$/.test(new URL(req.url).pathname) ? fetch(req, { cache: 'no-cache' }) : fetch(req)
  e.respondWith(fresh.then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(KEEP).then(c => c.put(req, copy)) }
    return res
  }).catch(() => caches.match(req, { ignoreSearch: true }).then(hit => hit || (req.mode === 'navigate' ? caches.match('./') : Response.error()))))
})
