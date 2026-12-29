// Lets the site open without internet once it has been visited.
// Pages always come from the network first, so visitors never see an old version.
const CACHE = "youssef-v1";

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      const home = await fetch("/");
      const html = await home.clone().text();
      await cache.put("/", home);
      const files = html.match(/\/assets\/[\w.-]+\.(?:js|css|woff2)/g) ?? [];
      await cache.addAll([...new Set(files)]);
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys())
        if (key !== CACHE) await caches.delete(key);
      await self.clients.claim();
    })(),
  );
});

async function fromNetwork(request) {
  const cache = await caches.open(CACHE);
  try {
    const response = await fetch(request);
    if (response.ok && !response.redirected)
      await cache.put(request, response.clone());
    return response;
  } catch {
    const saved = await cache.match(request, { ignoreSearch: true });
    return saved ?? Response.redirect("/");
  }
}

// Files in /assets never change (their names do), so the saved copy is always right
async function fromCache(request) {
  const cache = await caches.open(CACHE);
  const saved = await cache.match(request);
  if (saved) return saved;
  const response = await fetch(request);
  if (response.ok) await cache.put(request, response.clone());
  return response;
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== location.origin) return;
  if (request.mode === "navigate" && !/\.\w+$/.test(url.pathname))
    event.respondWith(fromNetwork(request));
  else if (url.pathname.startsWith("/assets/"))
    event.respondWith(fromCache(request));
});
