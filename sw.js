const CACHE_NAME = 'absensi-albaridji-v1';

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(clients.claim());
});

self.addEventListener('fetch', (event) => {
  // Biarkan semua request API ke Google Apps Script dan CDN berjalan langsung via jaringan
  event.respondWith(fetch(event.request));
});
