/* Service worker: offline shell + controlled activation of downloaded updates.
 *
 * KHI PHÁT HÀNH BẢN MỚI: chỉ cần đổi VERSION bên dưới (ví dụ "1.0.3" -> "1.0.4").
 * Số này đồng thời là: tên cache, số phiên bản hiển thị ở chân trang và
 * số phiên bản trong thông báo cập nhật.
 */
const VERSION = "1.0.3";

const CACHE_PREFIX = "tra-cuu-thang-sinh-";
const CACHE_NAME = CACHE_PREFIX + "v" + VERSION;
const APP_SHELL = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./pwa-register.js",
  "./manifest.webmanifest",
  "./icons/icon-192.svg",
  "./icons/icon-512.svg"
];

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    // QUAN TRỌNG: cache "reload" bỏ qua HTTP cache của trình duyệt/CDN (GitHub Pages
    // giữ tệp 10 phút). Nếu dùng cache.addAll() mặc định, cache của bản mới có thể
    // chứa lại tệp CŨ -> báo "đã cập nhật" nhưng nội dung vẫn là bản cũ.
    await Promise.all(APP_SHELL.map(async (path) => {
      const response = await fetch(new Request(path, { cache: "reload" }));
      if (!response.ok) throw new Error("Không tải được " + path + " (" + response.status + ")");
      await cache.put(path, response);
    }));
    // Không skipWaiting ở đây: để người dùng tự chọn thời điểm kích hoạt bản mới.
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
      .map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("message", (event) => {
  const data = event.data || {};
  if (data.type === "SKIP_WAITING") {
    self.skipWaiting();
  } else if (data.type === "GET_VERSION") {
    const reply = { type: "VERSION", version: VERSION };
    if (event.ports && event.ports[0]) event.ports[0].postMessage(reply);
    else if (event.source) event.source.postMessage(reply);
  }
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Cache-first, nhưng CHỈ đọc cache của chính phiên bản này (không đọc lẫn cache bản khác),
  // để HTML và tài nguyên luôn thuộc cùng một bản phát hành.
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request, { ignoreSearch: request.mode === "navigate" });
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response && response.ok) cache.put(request, response.clone());
      return response;
    } catch (_) {
      if (request.mode === "navigate") {
        return (await cache.match("./index.html")) || Response.error();
      }
      return Response.error();
    }
  })());
});
