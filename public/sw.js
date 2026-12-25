// Shows desktop alerts for B-MART staff. It has no fetch handler, so it never touches how the store loads.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('push', (e) => {
  let a = {};
  try { a = e.data.json(); } catch { /* shown with the text below */ }
  // Open admin tabs show the alert too, in case Windows hides the desktop one.
  const tell = self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((tabs) => tabs.forEach((c) => c.postMessage({ alert: a })));
  e.waitUntil(Promise.all([tell, self.registration.showNotification(a.title || 'B-MART admin', {
    body: a.body || 'Something new needs your attention.', icon: '/logo.png', badge: '/favicon.png',
    tag: a.tag || undefined, renotify: !!a.tag, requireInteraction: true, data: { link: a.link || '/admin' },
  })]));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const url = new URL(e.notification.data.link, self.location.origin);
  if (url.origin !== self.location.origin) return;
  e.waitUntil((async () => {
    const open = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const tab = open.find((c) => new URL(c.url).pathname.startsWith('/admin'));
    if (tab) { await tab.focus(); return tab.navigate(url.href).catch(() => self.clients.openWindow(url.href)); }
    return self.clients.openWindow(url.href);
  })());
});
