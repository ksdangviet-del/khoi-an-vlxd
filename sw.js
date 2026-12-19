/* Khởi An VLXD Pro — Service Worker for Lock-Screen Web Push */
self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('push', (event) => {
  let payload = {
    title: 'Khởi An VLXD Pro',
    body: 'Có cập nhật mới từ hệ thống.',
    tag: 'ka-vlxd-push',
    url: './'
  };
  try {
    if (event.data) {
      const parsed = event.data.json();
      if (parsed && typeof parsed === 'object') {
        payload = { ...payload, ...parsed };
      }
    }
  } catch (e) {
    try {
      const txt = event.data ? event.data.text() : '';
      if (txt) payload.body = txt;
    } catch (_) {}
  }

  event.waitUntil(
    self.registration.showNotification(payload.title || 'Khởi An VLXD Pro', {
      body: payload.body || '',
      icon: 'apple-touch-icon.png?v=2',
      badge: 'apple-touch-icon.png?v=2',
      tag: payload.tag || 'ka-vlxd-push',
      renotify: true,
      vibrate: [200, 100, 200],
      data: { url: payload.url || './' }
    })
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const targetUrl = (event.notification && event.notification.data && event.notification.data.url) || './';
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ('focus' in client) return client.focus();
      }
      if (self.clients.openWindow) return self.clients.openWindow(targetUrl);
    })
  );
});
