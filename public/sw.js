const CACHE_VERSION = 'v6';
const SHELL_CACHE = `brittany-escape-${CACHE_VERSION}-shell`;
const RUNTIME_CACHE = `brittany-escape-${CACHE_VERSION}-runtime`;

const SHELL_ASSETS = [
  '/',
  '/index.html',
  '/manifest.webmanifest',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/icons/apple-touch-icon.png',
  '/art/london.svg',
  '/art/paris.svg',
  '/images/reveal/christmas-table.jpg',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(SHELL_CACHE)
      .then((cache) => cache.addAll(SHELL_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== SHELL_CACHE && key !== RUNTIME_CACHE)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

function isCacheFirstRequest(url) {
  const isGoogleFonts =
    url.hostname === 'fonts.googleapis.com' ||
    url.hostname === 'fonts.gstatic.com';
  const isSameOrigin = url.origin === self.location.origin;
  const isMedia =
    isSameOrigin &&
    (url.pathname.startsWith('/images/') ||
      url.pathname.startsWith('/art/') ||
      url.pathname.startsWith('/videos/') ||
      url.pathname.startsWith('/icons/'));

  return isGoogleFonts || isMedia;
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  // Bypass HTTP Range requests (e.g. iPad Safari <video> 206 Partial Content)
  // so Cache.put() never throws on partial responses.
  if (request.headers.has('range')) {
    return;
  }

  const url = new URL(request.url);

  // The log must always come from the server.
  if (url.origin === self.location.origin && url.pathname.startsWith('/api/')) return;

  // Navigation requests: network-first with offline fallback to cached /index.html
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(SHELL_CACHE).then((cache) => cache.put('/index.html', copy));
          }
          return response;
        })
        .catch(() =>
          caches
            .match('/index.html')
            .then((cached) => cached || caches.match('/'))
        )
    );
    return;
  }

  // Cache-first for /images/*, /videos/*, /icons/*, and Google Fonts
  if (isCacheFirstRequest(url)) {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached;
        return fetch(request)
          .then((response) => {
            if (response && (response.status === 200 || response.type === 'opaque')) {
              const copy = response.clone();
              caches.open(RUNTIME_CACHE).then((cache) => cache.put(request, copy));
            }
            return response;
          })
          .catch(() => cached);
      })
    );
    return;
  }

  // Same-origin static assets (JS/CSS): stale-while-revalidate
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(request).then((cached) => {
        const networkFetch = fetch(request)
          .then((response) => {
            if (response && response.status === 200) {
              const copy = response.clone();
              caches.open(RUNTIME_CACHE).then((cache) => cache.put(request, copy));
            }
            return response;
          })
          .catch(() => cached);

        return cached || networkFetch;
      })
    );
  }
});
