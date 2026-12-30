const CACHE_NAME = 'kas-jamaras-v10';
const assetsToCache = [
  './index.html',
  './settings.html',
  './app-version.json',
  './dashboard-warga.html',
  './dashboard-rt.html',
  './dashboard-rw.html',
  './assets/dashboard-ui.css',
  './assets/dashboard-ui.js',
  './assets/dashboard-art.js',
  './surat-pengantar.html',
  './verifikasi-surat.html'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(assetsToCache);
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    fetch(event.request).catch(() => {
      return caches.match(event.request);
    })
  );
});
