// Shopping Quest - mostra as notificacoes (nao guarda cache do site)
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

self.addEventListener('push', (e) => {
    let d = {};
    try { d = e.data.json(); } catch (err) {}
    e.waitUntil(self.registration.showNotification(d.title || 'Shopping Quest', {
        body: d.body || 'Tem novidade no app!',
        icon: 'icon-192.png'
    }));
});

self.addEventListener('notificationclick', (e) => {
    e.notification.close();
    e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
        const open = list.find((c) => c.url.startsWith(self.registration.scope));
        return open ? open.focus() : self.clients.openWindow(self.registration.scope);
    }));
});
