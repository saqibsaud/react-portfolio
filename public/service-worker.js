// The previous version of this site installed a caching service worker here.
// This one replaces it, clears its caches and removes itself, so returning
// visitors get the current site. Don't delete it until old visitors have
// had plenty of time to come back.
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.map((key) => caches.delete(key)));
      await self.registration.unregister();
      const clients = await self.clients.matchAll({ type: 'window' });
      await Promise.all(clients.map((client) => client.navigate(client.url)));
    })()
  );
});
