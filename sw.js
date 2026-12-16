const CACHE_NAME = 'bus-rush-party-v135';

const CORE_SHELL_ASSETS = [
  '/',
  '/?play=1',
  '/?appv=2',
  '/index.html',
  '/styles.css',
  '/three.min.js',
  '/game.js',
  '/bgm_sunny_plaza.mp3',
  '/manifest.json',
  '/icon_192.png',
  '/loading_bg.jpg'
];

function fetchFreshUrl(urlStr, timeoutMs) {
  if (typeof AbortController === 'undefined') {
    return fetch(urlStr, { cache: 'no-store' });
  }
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  return fetch(urlStr, { cache: 'no-store', signal: ctrl.signal }).finally(() => clearTimeout(timer));
}

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await Promise.allSettled(
        CORE_SHELL_ASSETS.map(async (assetUrl) => {
          try {
            const res = await fetch(assetUrl, { cache: 'no-cache' });
            if (res && res.status === 200) {
              await cache.put(assetUrl, res);
            }
          } catch (e) {}
        })
      );
    })
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);
  // Ignore cross-origin requests (e.g. Google OAuth SDK) and dynamic API endpoints
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/api/')) return;
  if (/\.apk$|\.exe$/i.test(url.pathname)) return;

  // 1. HTML Navigation requests (Online Network-First using URL string so SW never throws navigate+init TypeError!)
  if (event.request.mode === 'navigate') {
    event.respondWith(
      (async () => {
        try {
          const fresh = await fetchFreshUrl(event.request.url, 4000);
          if (fresh && fresh.status === 200) {
            const cache = await caches.open(CACHE_NAME);
            cache.put('/index.html', fresh.clone()).catch(() => {});
            cache.put('/?play=1', fresh.clone()).catch(() => {});
            cache.put('/?appv=2', fresh.clone()).catch(() => {});
            return fresh;
          }
        } catch (e) {}
        const cache = await caches.open(CACHE_NAME);
        return (
          (await cache.match('/?appv=2', { ignoreSearch: true })) ||
          (await cache.match('/?play=1', { ignoreSearch: true })) ||
          (await cache.match('/index.html', { ignoreSearch: true })) ||
          (await cache.match('/', { ignoreSearch: true })) ||
          new Response('Offline', { status: 503 })
        );
      })()
    );
    return;
  }

  // 2. Core Code & Styles (game.js, styles.css, index.html, manifest.json):
  //    Online -> ALWAYS fetch latest live code first & update offline cache!
  if (
    url.pathname === '/game.js' ||
    url.pathname === '/styles.css' ||
    url.pathname === '/index.html' ||
    url.pathname === '/maps.html' ||
    url.pathname === '/manifest.json'
  ) {
    event.respondWith(
      (async () => {
        try {
          const fresh = await fetchFreshUrl(event.request.url, 4000);
          if (fresh && fresh.status === 200) {
            const cache = await caches.open(CACHE_NAME);
            cache.put(url.pathname, fresh.clone()).catch(() => {});
            cache.put(event.request, fresh.clone()).catch(() => {});
            return fresh;
          }
        } catch (e) {}
        const cache = await caches.open(CACHE_NAME);
        return (
          (await cache.match(event.request)) ||
          (await cache.match(url.pathname, { ignoreSearch: true })) ||
          (await cache.match(event.request, { ignoreSearch: true }))
        );
      })()
    );
    return;
  }

  // 3. Heavy Static Media (3D GLB, PNG, JPG, Audio, Three.js):
  //    Fast Cache-First with background network update so both Online & Offline run at 60 FPS!
  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached =
        (await cache.match(event.request)) ||
        (await cache.match(url.pathname, { ignoreSearch: true })) ||
        (await cache.match(event.request, { ignoreSearch: true }));

      const networkPromise = fetch(event.request)
        .then((res) => {
          if (res && res.status === 200) {
            cache.put(url.pathname, res.clone()).catch(() => {});
          }
          return res;
        })
        .catch(() => null);

      if (cached) {
        return cached;
      }

      const fresh = await networkPromise;
      if (fresh) return fresh;

      return new Response('', { status: 504 });
    })()
  );
});
