// Retire the obsolete root service worker without touching app data or caches.
self.addEventListener('install', e => e.waitUntil(self.skipWaiting()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  await self.registration.unregister();
  const root = new URL(self.registration.scope);
  const windows = await self.clients.matchAll({type:'window',includeUncontrolled:true});
  await Promise.allSettled(windows.filter(c => {const u = new URL(c.url); return u.origin === root.origin && (u.pathname === root.pathname || u.pathname === root.pathname+'index.html');}).map(c => c.navigate(new URL('app/',root).href)));
})()));
