// Guarda la app en el teléfono para que funcione sin internet.
const CACHE = 'fiado-v2';
const IMGS = ['menu', 'inca-vidrio-1l', 'coca-vidrio-1l', 'inca-vidrio-15l', 'coca-vidrio-15l',
  'inca-descartable', 'coca-descartable', 'inca-retornable', 'coca-retornable', 'agua-cielo',
  'san-luis-gas', 'sporade-tropical', 'sporade', 'volt', 'huevo', 'azucar', 'arroz'];
const FILES = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png',
  ...IMGS.map(n => './img/' + n + '.jpg')];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
  self.skipWaiting();
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

// Intenta internet primero (para recibir mejoras); si no hay, usa la copia guardada.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request)
      .then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; })
      .catch(() => caches.match(e.request, {ignoreSearch: true}).then(r => r || caches.match('./index.html')))
  );
});
