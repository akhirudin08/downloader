const CACHE_NAME = 'akhirudin-downloader-v1';
const urlsToCache = [
    '.', // Ini merepresentasikan index.html
    'manifest.json',
    'icons/icon-192x192.png',
    'icons/icon-512x512.png'
];

// Event 'install': Dijalankan saat service worker pertama kali diinstal
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                console.log('Opened cache');
                return cache.addAll(urlsToCache);
            })
    );
});

// Event 'fetch': Dijalankan setiap kali ada permintaan jaringan (memuat gambar, script, dll)
self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request)
            .then(response => {
                // Jika request ada di cache, kembalikan dari cache
                if (response) {
                    return response;
                }
                // Jika tidak, lanjutkan request ke jaringan
                return fetch(event.request);
            })
    );
});