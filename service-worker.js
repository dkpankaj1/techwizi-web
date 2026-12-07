/**
 * TechWizi — service-worker.js (PWA offline support)
 *
 * Stands on its own: no build toolchain, no bundler (ADR-003). URLs are
 * relative to this file so the site keeps working when deployed at the
 * domain root or inside a sub-folder.
 *
 * Strategy
 *  - Navigation requests: network-first, then cache, then offline fallback.
 *  - Static assets:       cache-first with a background refresh.
 *  - Cross-origin (fonts, Tailwind CDN): runtime cache only, never blocking.
 */

var CACHE_NAME = 'wizi-static-v6';

var PRECACHE = [
  './',
  './index.html',
  './about.html',
  './services.html',
  './projects.html',
  './testimonials.html',
  './contact.html',
  './404.html',
  './services/web-development.html',
  './services/mobile-app-development.html',
  './services/custom-software-development.html',
  './services/cctv-security-solutions.html',
  './services/it-solutions.html',
  './projects/project-one.html',
  './projects/project-two.html',
  './projects/project-three.html',
  './projects/project-four.html',
  './projects/project-five.html',
  './assets/css/main.css',
  './assets/js/main.js',
  './assets/js/site-config.js',
  './manifest.webmanifest',
  './images/logo.dark.png',
  './images/logo.light.png',
  './images/icons/icon-192.png',
  './images/icons/icon-512.png',
  './images/icons/maskable-512.png',
  './images/icons/apple-touch-icon.png',
  './images/icons/favicon-16x16.png',
  './images/icons/favicon-32x32.png',
  './images/icons/favicon-96x96.png',
  './favicon.ico',
];

/* Cross-origin assets used by the shell (best-effort, never blocks install). */
var CROSS_ORIGIN = [
  'https://cdn.tailwindcss.com/',
  'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Poppins:wght@500;600;700&display=swap',
];

/* ---------------- Install: pre-cache the app shell ---------------- */
self.addEventListener('install', function (event) {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then(function (cache) {
        return cache.addAll(PRECACHE).then(function () {
          /* Cache CDN/font responses as opaque; failures are ignored so a
             blocked third party can never break the install. */
          return Promise.all(
            CROSS_ORIGIN.map(function (url) {
              return fetch(url, { mode: 'no-cors' })
                .then(function (response) {
                  return cache.put(url, response);
                })
                .catch(function () {
                  return null;
                });
            })
          );
        });
      })
      .then(function () {
        return self.skipWaiting();
      })
  );
});

/* ---------------- Activate: drop stale caches ---------------- */
self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches
      .keys()
      .then(function (keys) {
        return Promise.all(
          keys.map(function (key) {
            if (key !== CACHE_NAME) return caches.delete(key);
            return null;
          })
        );
      })
      .then(function () {
        return self.clients.claim();
      })
  );
});

/* ---------------- Helpers ---------------- */

/* Navigation: try the network, fall back to a cached copy, then the shell. */
function handleNavigation(request) {
  return fetch(request)
    .then(function (response) {
      var copy = response.clone();
      caches.open(CACHE_NAME).then(function (cache) {
        cache.put(request, copy);
      });
      return response;
    })
    .catch(function () {
      return caches.match(request, { ignoreSearch: true }).then(function (hit) {
        if (hit) return hit;
        return caches.match('./index.html').then(function (shell) {
          return shell || Response.error();
        });
      });
    });
}

/* Assets: serve from cache, refresh in the background when online. */
function handleAsset(request) {
  return caches.match(request, { ignoreSearch: true }).then(function (hit) {
    var network = fetch(request)
      .then(function (response) {
        if (response && (response.ok || response.type === 'opaque')) {
          var copy = response.clone();
          caches.open(CACHE_NAME).then(function (cache) {
            cache.put(request, copy);
          });
        }
        return response;
      })
      .catch(function () {
        return hit;
      });
    return hit || network;
  });
}

/* ---------------- Fetch ---------------- */
self.addEventListener('fetch', function (event) {
  var request = event.request;

  if (request.method !== 'GET') return;

  var url = new URL(request.url);

  if (request.mode === 'navigate') {
    event.respondWith(handleNavigation(request));
    return;
  }

  /* Only cache http(s) requests; ignore chrome-extension etc. */
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;

  /* Same-origin assets get the full cache treatment; cross-origin (CDN/fonts)
     are cached opportunistically so a repeat visit can work offline. */
  event.respondWith(handleAsset(request));
});
