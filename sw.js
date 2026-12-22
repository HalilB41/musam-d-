// Siteyi telefonda uygulama gibi açar, internet kesilince son görülen sayfayı gösterir.
const C = "musa-v1";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== location.origin || u.pathname.endsWith(".mp3")) return;
  e.respondWith(fetch(r).then(res => { if (res.status === 200) { const k = res.clone(); caches.open(C).then(c => c.put(r, k)); } return res; })
    .catch(() => caches.match(r)));
});
