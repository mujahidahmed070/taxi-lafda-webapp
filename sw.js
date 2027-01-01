// Offline shell: the page and its hashed assets open without a network. Matches still need one.
const CACHE = 'taxi-lafda-v1';

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then(async (cache) => {
        const page = await fetch('/', { cache: 'no-cache' });
        const html = await page.clone().text();
        await cache.put('/', page);
        // The first visit loads these before this worker can see them.
        await cache.addAll(html.match(/\/assets\/[\w.-]+/g) ?? []);
      })
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

async function keep(key, response) {
  if (response.ok) await (await caches.open(CACHE)).put(key, response.clone());
  return response;
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (request.mode === 'navigate') {
    // Fresh when online, so deploys show up at once.
    event.respondWith(
      fetch(request)
        .then((response) => keep('/', response))
        .catch(() => caches.match('/')),
    );
  } else if (url.pathname.startsWith('/assets/')) {
    // Asset names carry a content hash, so a cached copy never goes stale.
    event.respondWith(
      caches.match(request).then((hit) => hit ?? fetch(request).then((response) => keep(request, response))),
    );
  }
});
