const CACHE_NAME = 'planner-lavorativo-cache-v1';
// Lista dei file fondamentali per far funzionare l'app offline
const urlsToCache = [
    '/',
    'index.html',
    'style.css',
    'script.js',
    'icon-192.png',
    'icon-512.png'
];

// Evento 'install': viene eseguito quando il service worker viene installato
self.addEventListener('install', event => {
    // Aspetta che la cache sia aperta e tutti i file siano stati salvati
    event.waitUntil(
        caches.open(CACHE_NAME)
        .then(cache => {
            console.log('Cache aperta');
            return cache.addAll(urlsToCache);
        })
    );
});

// Evento 'fetch': viene eseguito ogni volta che l'app chiede una risorsa (es. un file, un'immagine)
self.addEventListener('fetch', event => {
    event.respondWith(
        // Cerca la risorsa nella cache
        caches.match(event.request)
        .then(response => {
            // Se la risorsa è nella cache, la restituisce
            if (response) {
                return response;
            }
            // Altrimenti, la richiede alla rete
            return fetch(event.request);
        })
    );
});
