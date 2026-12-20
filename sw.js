'use strict';
const shell = ["index.audio.worklet.js","index.audio.position.worklet.js","index.icon.png","index.apple-touch-icon.png","camp.png","app-192.png","app-512.png","app.webmanifest","index.js","trial.js","pwa-bae12aeabc79b06f.js","index.html","ios.html","trial.css"];
const base = self.registration.scope;
const prefix = 'wan-shou-trial-' + base + '-';
const current = prefix + '94aa26034d62fdb0';
const url = name => new URL(name === 'index.html' ? './' : name, base).href;

// Only the small application shell belongs to installation. The page can
// download and verify the game independently, even if registration is slow.
self.addEventListener('install', event => event.waitUntil((async () => {
  const cache = await caches.open(current);
  await cache.addAll(shell.map(name => new Request(url(name), {cache: 'reload'})));
})()));
self.addEventListener('activate', event => event.waitUntil((async () => {
  await self.clients.claim();
  for (const key of await caches.keys()) {
    if (key.startsWith(prefix) && key !== current) await caches.delete(key);
  }
})()));
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const address = new URL(event.request.url);
  address.search = '';
  if (!address.href.startsWith(base)) return;
  const name = address.href.slice(base.length) || 'index.html';
  if (!shell.includes(name)) return;
  event.respondWith((async () => {
    const response = await caches.match(url(name), {cacheName: current});
    return response || fetch(event.request);
  })());
});
self.addEventListener('message', event => {
  if (event.data !== 'offline-check') return;
  event.waitUntil((async () => {
    const urls = new Set((await (await caches.open(current)).keys()).map(req => req.url));
    event.source.postMessage({kind:'offline-check',complete:shell.every(name=>urls.has(url(name)))});
  })());
});
