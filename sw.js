// Guarda la página en el móvil para que se pueda abrir sin internet.
const CACHE = 'ada-v1';
const ARCHIVOS = [
  './',
  './index.html',
  './css/estilos.css',
  './js/datos.js',
  './js/juegos.js',
  './js/app.js',
  './manifest.webmanifest',
  './fuentes/quicksand.woff2',
  './fuentes/dancing-script.woff2',
  './fuentes/caveat.woff2',
  './img/icon.svg',
  './img/icon-192.png',
  './img/icon-512.png',
  './img/icon-180.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => Promise.all(ARCHIVOS.map((u) => c.add(u).catch(() => {}))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Primero intenta internet; si no hay, usa la copia guardada.
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        if (res && res.ok && e.request.url.indexOf(self.location.origin) === 0) {
          const copia = res.clone();
          caches.open(CACHE).then((c) => c.put(e.request, copia));
        }
        return res;
      })
      .catch(() => caches.match(e.request).then((r) => r || caches.match('./index.html')))
  );
});
