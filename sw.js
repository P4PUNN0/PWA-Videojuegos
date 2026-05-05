//asignar un nombre y versión al cache
const CACHE_NAME = 'v1_videojuegos_good',
urlsToCache = [
  './',
  './index.html',
  './css/style.css',
  './script.js',
  './manifest.json',
  './img/favicon.png',
  './img/accion.svg',
  './img/estrategia.svg',
  './img/rpg.svg',
  './img/deportes.svg',
  './img/puzzle.svg',
  './img/multijugador.svg',
  './img/screenshot_narrow.png',
  './img/screenshot_wide.png'
]


//durante la fase de instalación, generalmente se almacena en caché los activos estáticos
self.addEventListener('install', e => {
  console.log('🔧 Service Worker - Fase INSTALL');
  e.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('✅ Cache abierto:', CACHE_NAME);
        return cache.addAll(urlsToCache)
          .then(() => {
            console.log('✅ URLs almacenadas en caché');
            return self.skipWaiting();
          })
      })
      .catch(err => console.log('❌ Error al registrar cache:', err))
  )
})


//una vez que se instala el SW, se activa y busca los recursos para hacer que funcione sin conexión
self.addEventListener('activate', e => {
  console.log('🚀 Service Worker - Fase ACTIVATE');
  const cacheWhitelist = [CACHE_NAME];
  
  e.waitUntil(
    caches.keys()
      .then(cacheNames => {
        return Promise.all(
          cacheNames.map(cacheName => {
            if (cacheWhitelist.indexOf(cacheName) === -1) {
              console.log('🗑️ Eliminando cache antiguo:', cacheName);
              return caches.delete(cacheName);
            }
          })
        );
      })
      .then(() => {
        console.log('✅ Service Worker activado');
        return self.clients.claim();
      })
  );
});

//cuando el navegador recupera una url - Estrategia Cache First
self.addEventListener('fetch', e => {
  // Estrategia: Cache First, luego Network
  e.respondWith(
    caches.match(e.request)
      .then(res => {
        if (res) {
          // Recuperar del cache
          console.log('💾 Sirviendo desde cache:', e.request.url);
          return res;
        }
        
        // Si no está en cache, hacer fetch de la red
        return fetch(e.request)
          .then(response => {
            // Verificar que la respuesta sea válida
            if (!response || response.status !== 200 || response.type === 'error') {
              return response;
            }
            
            // Clonar la respuesta
            const responseClone = response.clone();
            
            // Intentar guardar en cache para futuro uso
            caches.open(CACHE_NAME)
              .then(cache => {
                cache.put(e.request, responseClone);
              });
            
            return response;
          })
          .catch(() => {
            // En caso de error de red, mostrar página de offline
            console.log('❌ Error de red, offline mode:', e.request.url);
            return new Response(
              '<h1>Modo Offline</h1><p>Conecta a internet para acceder a este recurso</p>',
              { headers: { 'Content-Type': 'text/html' } }
            );
          });
      })
  );
});



