const CACHE_NAME = 'bus-rush-party-v121';

const OFFLINE_ASSETS = [
  '/',
  '/?play=1',
  '/index.html',
  '/privacy.html',
  '/delete-account.html',
  '/maps.html',
  '/styles.css',
  '/three.min.js',
  '/sand_mode.js',
  '/game.js',
  '/manifest.json',
  '/icon_192.png',
  '/icon_512.png',
  '/bus_fever_hd.ico',
  '/loading_bg.jpg',
  '/loading_audio.mp3',
  '/home_new_bg_hd.jpg',
  '/home_city_bg.jpg',
  '/home_skyline_fg_hd.png',
  '/home_spots_atlas_hd.jpg',
  '/home_girl_hd.png',
  '/home_spin_wheel_hd.png',
  '/home_spin_overlay_hd.png',
  '/home_play_btn_hd.png',
  '/home_bottom_bar.png',
  '/home_bottom_bar_ranks.png',
  '/home_bottom_bar_shop.png',
  '/home_avatar_3d.png',
  '/home_coin_pill_3d.png',
  '/home_gear_3d.png',
  '/win_girl_clean_3d.png',
  '/win_banner_text_3d.png',
  '/win_coins_3d.png',
  '/win_scene_3d.glb',
  '/great_job_banner.png',
  '/ranks_atlas_hd.png',
  '/rank_bronze.png',
  '/rank_silver.png',
  '/rank_gold.png',
  '/rank_platinum.png',
  '/rank_diamond.png',
  '/rank_crown.png',
  '/rank_ace.png',
  '/avatars_100_atlas.jpg',
  '/level_arch_atlas_hd.png',
  '/level_architecture_3d.glb',
  '/boss5000_portals_ridge.jpg',
  '/boss5000_ruby_citadel.png',
  '/boss5000_dragon_left.png',
  '/boss5000_lava_pit.png',
  '/boss5000_torch.png',
  '/boss5000_header_dragon.png',
  '/world1_ridge_hd.jpg',
  '/world2_ridge_hd.jpg',
  '/world3_ridge_hd.jpg',
  '/world4_ridge_hd.jpg',
  '/.well-known/assetlinks.json'
];

function fetchWithTimeout(request, timeoutMs) {
  if (typeof AbortController === 'undefined') {
    return fetch(request);
  }
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  return fetch(request, { signal: ctrl.signal }).finally(() => clearTimeout(timer));
}

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await Promise.allSettled(
        OFFLINE_ASSETS.map(async (assetUrl) => {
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

  // 1. HTML Navigation requests (Online Network-First -> Instant Offline Cache Fallback!)
  if (event.request.mode === 'navigate') {
    event.respondWith(
      (async () => {
        try {
          const fresh = await fetchWithTimeout(event.request, 3500);
          if (fresh && fresh.status === 200) {
            const cache = await caches.open(CACHE_NAME);
            cache.put('/index.html', fresh.clone()).catch(() => {});
            cache.put('/?play=1', fresh.clone()).catch(() => {});
            return fresh;
          }
        } catch (e) {}
        const cache = await caches.open(CACHE_NAME);
        return (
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
  //    Offline -> Serve cached version ignoring ?v= query strings!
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
          const fresh = await fetchWithTimeout(event.request, 3500);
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
