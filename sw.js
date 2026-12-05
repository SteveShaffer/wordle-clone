// Self-cleaning Service Worker for wordle.shaffer.tech -> games.shaffer.tech/wordler/ redirect
const CACHE_NAME = 'wordle-redirect-v12';

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
      .then(() => self.registration.unregister())
      .catch(() => {})
  );
});
