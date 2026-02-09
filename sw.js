const CACHE_NAME = 'beautypro-v1';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './manifest.webmanifest',
  // É recomendável incluir os ícones no cache também para garantir que carreguem offline
  './icons/icon-192.png', 
  './icons/icon-512.png'
];

// Instalação: Cache dos arquivos estáticos assim que o Service Worker é instalado
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        return cache.addAll(ASSETS_TO_CACHE);
      })
  );
});

// Ativação: Limpeza de caches antigos (útil quando você muda a versão do CACHE_NAME)
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

// Fetch: Intercepta todas as requisições de rede
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // Se o arquivo estiver no cache, retorna ele (offline first)
        if (response) {
          return response;
        }
        // Se não, busca na internet normalmente
        return fetch(event.request);
      })
  );
});