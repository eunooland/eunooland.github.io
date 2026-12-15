// 항상 인터넷의 최신본을 먼저 쓰고, 연결이 안 될 때만 마지막으로 본 내용을 보여 준다.
// 멈추려면: 이 파일 내용을 self.registration.unregister() 한 줄로 바꿔 올린다.
const CACHE = 'ulside-1';
const keyOf = (u) => u.origin + u.pathname; // ?t= 같은 새로 고침용 값은 떼고 저장
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n !== CACHE).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((r) => {
    if (r.ok && r.status === 200) { const c = r.clone(); e.waitUntil(caches.open(CACHE).then((s) => s.put(keyOf(u), c))); }
    return r;
  }).catch(() => caches.match(keyOf(u)).then((r) => r || (e.request.mode === 'navigate' ? caches.match(location.origin + '/ulsan-calendar/') : undefined)).then((r) => r || Response.error())));
});
