'use strict';

// Aumente VERSION ao publicar uma mudança no HTML, manifesto ou ícone.
const VERSION = 'v1.1.0';
const CACHE_PREFIX = 'dengofit-shell-' + encodeURIComponent(self.registration.scope) + '-';
const CACHE_NAME = CACHE_PREFIX + VERSION;
const APP_SHELL = [
  'Dengofit.html',
  'manifest.webmanifest',
  'icon.svg',
  'icon-192.png',
  'icon-512.png',
  'icon-maskable-512.png',
  'apple-touch-icon.png'
]
  .map(path => new URL(path, self.registration.scope).href);

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache =>
      cache.addAll(APP_SHELL.map(url => new Request(url, { cache: 'reload' })))
    )
  );
  // A atualização aguarda o fechamento das abas antigas.
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names
      .filter(name => name.startsWith(CACHE_PREFIX) && name !== CACHE_NAME)
      .map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  const scope = new URL(self.registration.scope);
  if (url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return;

  const shellUrl = APP_SHELL.find(item => new URL(item).pathname === url.pathname);
  if (shellUrl) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = await cache.match(shellUrl);
      if (cached) return cached;
      const response = await fetch(event.request);
      if (response.ok) await cache.put(shellUrl, response.clone());
      return response;
    })());
    return;
  }

  if (event.request.mode === 'navigate') {
    event.respondWith((async () => {
      try { return await fetch(event.request); }
      catch {
        const cache = await caches.open(CACHE_NAME);
        return await cache.match(APP_SHELL[0]) || Response.error();
      }
    })());
  }
});

