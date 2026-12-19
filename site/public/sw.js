/* Service worker cho sách Giải Phẫu Người (VitePress, static).
 * - Trang HTML: ưu tiên mạng, rớt mạng thì dùng bản đã lưu (đọc offline).
 * - Tài nguyên có hash (/assets/) và hình minh họa (/figs/): lưu lâu dài.
 * Đổi CACHE_VERSION mỗi khi muốn ép trình duyệt làm mới toàn bộ cache.
 */
const CACHE_VERSION = 'gpn-v1'
const PAGE_CACHE = `${CACHE_VERSION}-pages`
const STATIC_CACHE = `${CACHE_VERSION}-static`
const PRECACHE = ['/', '/manifest.webmanifest', '/icons/icon-192.png', '/icons/icon-512.png']

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(PAGE_CACHE)
      .then((cache) => cache.addAll(PRECACHE))
      .catch(() => undefined)
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const names = await caches.keys()
      await Promise.all(
        names.filter((n) => !n.startsWith(CACHE_VERSION)).map((n) => caches.delete(n))
      )
      await self.clients.claim()
    })()
  )
})

// Trang PwaInstall gửi message này khi người dùng bấm "Tải lại" ở banner bản mới.
self.addEventListener('message', (event) => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting()
})

function isSameOrigin(url) {
  return url.origin === self.location.origin
}

function isStaticAsset(pathname) {
  return (
    pathname.startsWith('/assets/') ||
    pathname.startsWith('/figs/') ||
    pathname.startsWith('/icons/') ||
    /\.(js|css|woff2?|ttf|otf|png|jpg|jpeg|webp|gif|svg|ico)$/i.test(pathname)
  )
}

async function networkFirst(request) {
  const cache = await caches.open(PAGE_CACHE)
  try {
    const fresh = await fetch(request)
    if (fresh && fresh.ok) cache.put(request, fresh.clone())
    return fresh
  } catch {
    const cached = await cache.match(request)
    if (cached) return cached
    const home = await cache.match('/')
    if (home) return home
    return Response.error()
  }
}

async function cacheFirst(request) {
  const cache = await caches.open(STATIC_CACHE)
  const cached = await cache.match(request)
  if (cached) return cached
  const fresh = await fetch(request)
  if (fresh && fresh.ok) cache.put(request, fresh.clone())
  return fresh
}

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return
  if (!isSameOrigin(url)) return

  if (request.mode === 'navigate') {
    event.respondWith(networkFirst(request))
    return
  }
  if (isStaticAsset(url.pathname)) {
    event.respondWith(cacheFirst(request))
  }
  // Các request còn lại (VD: tìm kiếm local) để trình duyệt xử lý mặc định.
})
