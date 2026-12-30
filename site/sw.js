// Deze site is verhuisd naar /astyle-uren/adres/. Deze service worker ruimt de oude opslag op en stopt.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.indexOf("astyle-adressen-") === 0 || k === "astyle-tegels-v1").map(k => caches.delete(k))))
    .then(() => self.registration.unregister())
    .then(() => self.clients.claim()));
});
