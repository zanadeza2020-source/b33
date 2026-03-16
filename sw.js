/**
 * MedTerm Service Worker
 * Enables offline functionality (PWA)
 * Version: 1.0.0
 */

const CACHE_NAME = 'medterm-v1.0.0';
const STATIC_CACHE = 'medterm-static-v1.0.0';
const DATA_CACHE = 'medterm-data-v1.0.0';

// Files to cache immediately on install
const STATIC_FILES = [
  '/',
  '/index.html',
  '/style.css',
  '/app.js',
  '/chapter1_viewer.js',
  '/data/chapters.js',
  '/data/chapter1_full.js',
  '/manifest.json',
  'https://fonts.googleapis.com/css2?family=Tajawal:wght@300;400;500;700;800&family=Cairo:wght@300;400;600;700&display=swap'
];

// ============ INSTALL ============
self.addEventListener('install', event => {
  console.log('[SW] Installing MedTerm Service Worker...');
  event.waitUntil(
    caches.open(STATIC_CACHE).then(cache => {
      console.log('[SW] Caching static files...');
      // Cache files individually to avoid failing entire install on one error
      return Promise.allSettled(
        STATIC_FILES.map(url =>
          cache.add(url).catch(err => console.warn('[SW] Failed to cache:', url, err))
        )
      );
    }).then(() => {
      console.log('[SW] Installation complete!');
      return self.skipWaiting();
    })
  );
});

// ============ ACTIVATE ============
self.addEventListener('activate', event => {
  console.log('[SW] Activating...');
  event.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(
        keys
          .filter(key => key !== STATIC_CACHE && key !== DATA_CACHE)
          .map(key => {
            console.log('[SW] Deleting old cache:', key);
            return caches.delete(key);
          })
      );
    }).then(() => {
      console.log('[SW] Activated! Claiming clients...');
      return self.clients.claim();
    })
  );
});

// ============ FETCH STRATEGY ============
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);

  // Skip non-GET requests
  if (event.request.method !== 'GET') return;

  // Skip cross-origin requests that aren't fonts/CDN
  const isSameOrigin = url.origin === self.location.origin;
  const isFont = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  const isWikimedia = url.hostname.includes('wikimedia') || url.hostname.includes('wikipedia');

  if (!isSameOrigin && !isFont && !isWikimedia) return;

  // Strategy: Cache First for static assets, Network First for data
  if (isFont || url.pathname.endsWith('.css') || url.pathname.endsWith('.js')) {
    // Cache First
    event.respondWith(cacheFirst(event.request));
  } else if (isWikimedia) {
    // Stale While Revalidate for images
    event.respondWith(staleWhileRevalidate(event.request));
  } else {
    // Network First with cache fallback for HTML pages
    event.respondWith(networkFirst(event.request));
  }
});

// ============ STRATEGIES ============

async function cacheFirst(request) {
  const cached = await caches.match(request);
  if (cached) return cached;
  try {
    const response = await fetch(request);
    if (response.ok) {
      const cache = await caches.open(STATIC_CACHE);
      cache.put(request, response.clone());
    }
    return response;
  } catch {
    return new Response('Offline – resource not cached', { status: 503 });
  }
}

async function networkFirst(request) {
  try {
    const response = await fetch(request);
    if (response.ok) {
      const cache = await caches.open(STATIC_CACHE);
      cache.put(request, response.clone());
    }
    return response;
  } catch {
    const cached = await caches.match(request);
    if (cached) return cached;
    // Return offline fallback
    const offlineCache = await caches.match('/index.html');
    return offlineCache || new Response(getOfflinePage(), {
      headers: { 'Content-Type': 'text/html; charset=utf-8' }
    });
  }
}

async function staleWhileRevalidate(request) {
  const cached = await caches.match(request);
  const fetchPromise = fetch(request).then(response => {
    if (response.ok) {
      caches.open(DATA_CACHE).then(cache => cache.put(request, response.clone()));
    }
    return response;
  }).catch(() => null);
  return cached || fetchPromise;
}

// ============ OFFLINE FALLBACK PAGE ============
function getOfflinePage() {
  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>MedTerm – غير متصل</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    font-family: 'Tajawal', sans-serif;
    background: #f0f4f8;
    display: flex; align-items: center; justify-content: center;
    min-height: 100vh; text-align: center; padding: 20px;
  }
  .container { max-width: 400px; }
  .icon { font-size: 72px; margin-bottom: 20px; }
  h1 { font-size: 24px; color: #1e2d3d; margin-bottom: 12px; }
  p { font-size: 15px; color: #6b7c8d; line-height: 1.6; margin-bottom: 20px; }
  button {
    background: #2a6f97; color: white;
    padding: 14px 32px; border-radius: 30px;
    font-size: 16px; border: none; cursor: pointer;
  }
</style>
</head>
<body>
<div class="container">
  <div class="icon">📶</div>
  <h1>لا يوجد اتصال بالإنترنت</h1>
  <p>تطبيق MedTerm يعمل أوفلاين! المحتوى الذي شاهدته مسبقاً متاح بدون إنترنت.</p>
  <button onclick="window.location.reload()">🔄 إعادة المحاولة</button>
</div>
</body>
</html>`;
}

// ============ BACKGROUND SYNC (when back online) ============
self.addEventListener('sync', event => {
  if (event.tag === 'sync-favorites') {
    console.log('[SW] Background sync: favorites');
  }
});

// ============ PUSH NOTIFICATIONS (optional) ============
self.addEventListener('push', event => {
  if (!event.data) return;
  const data = event.data.json();
  self.registration.showNotification(data.title || 'MedTerm', {
    body: data.body || '',
    icon: '/icons/icon-192.png',
    badge: '/icons/icon-72.png',
    dir: 'rtl',
    lang: 'ar'
  });
});
