/* Mutalesye Offline PWA Service Worker (v3.1.0 — Full 117-Card Winter Forest Edition) */
const CACHE_NAME = 'mutalesye-v4.0.0-canon';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon.svg',
  './style.css',
  './map.css',
  './table-theme.css',
  './modern-cover.css',
  './tv.css',
  './visual-polish.css',
  './responsive.css',
  './i18n.js',
  './locales-cards.js',
  './locales-rules.js',
  './data.js',
  './engine.js',
  './saves.js',
  './board.js',
  './card-scenes.js',
  './tv-audio.js',
  './skins.js',
  './online.js',
  './bot.js',
  './victory-card.js',
  './hud-widgets.js',
  './progression.js',
  './grand-features.js',
  './app.js',
  './dice3d.js',
  './rules-guide.js',
  './card-scanner.js',
  './tv.js',
  './enhancements.js',
  './assets/card-fingerprints.json',
  './assets/card-orb.bin',
  './vendor/three.min.js',
  './vendor/peerjs.min.js',
  './assets/cover-hero.jpg',
  './assets/cover-hero-summer-4k.webp',
  './assets/cover-hero-winter.jpg',
  './assets/cover-hero-winter-4k.webp',
  './assets/menu-banner.jpg',
  './assets/terrain/canopy.webp',
  './assets/terrain/canopy-winter.webp',
  './assets/audio/forest-music.mp3'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache =>
      Promise.allSettled(CORE_ASSETS.map(url => cache.add(url)))
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  if (req.headers.has('range')) return; // Never intercept Range media requests (MP3/audio seeking)
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const isCodeOrHtml = req.mode === 'navigate'
    || /\.(?:html|css|js|json)$/i.test(url.pathname)
    || url.pathname.endsWith('/');

  if (isCodeOrHtml) {
    // Network-First: updates appear immediately online, with instant cache fallback offline
    event.respondWith(
      fetch(req, { cache: 'no-cache' }).then(res => {
        if (res && res.status === 200 && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE_NAME).then(c => c.put(req, copy)).catch(() => {});
        }
        return res;
      }).catch(() => caches.match(req, { ignoreSearch: true }))
    );
    return;
  }

  // Cache-First for heavy static media (tiles, skins, artwork)
  event.respondWith(
    caches.open(CACHE_NAME).then(async cache => {
      const cached = await cache.match(req, { ignoreSearch: true });
      if (cached) return cached;
      const res = await fetch(req);
      if (res && res.status === 200 && res.type === 'basic') {
        cache.put(req, res.clone()).catch(() => {});
      }
      return res;
    }).catch(() => fetch(req))
  );
});
