// Shopping Quest - mostra as notificacoes (nao guarda cache do site)
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

self.addEventListener('push', (e) => {
    let d = {};
    try { d = e.data.json(); } catch (err) {}
    const text = d.body || 'Tem novidade no app!';
    let title = d.title || 'Shopping Quest';
    let options = { body: text, icon: 'icon-192.png' };

    // Android: o aviso vira o titulo, com o rosto de quem fez e um coracao na barra.
    // O iPhone continua igual (o iOS ja mostra nome e icone do app).
    if (/Android/i.test(self.navigator.userAgent)) {
        const who = text.startsWith('Grazi') ? 'grazi' : (text.startsWith('Lucas') ? 'lucas' : null);
        title = text;
        options = {
            body: 'Toque para ver',
            icon: who ? `aviso-${who}.png` : 'icon-192.png',
            badge: 'badge.png',
            tag: text,          // avisos iguais se juntam em um so...
            renotify: true      // ...mas tocam de novo
        };
    }
    // Recado (texto livre): titulo proprio e o texto inteiro embaixo; um nao substitui o outro
    if (d.recado) {
        title = d.title;
        options.body = text;
        if (d.recado === 'lucas' || d.recado === 'grazi') options.icon = `aviso-${d.recado}.png`;
        delete options.tag;
        delete options.renotify;
    }
    e.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener('notificationclick', (e) => {
    e.notification.close();
    e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
        const open = list.find((c) => c.url.startsWith(self.registration.scope));
        return open ? open.focus() : self.clients.openWindow(self.registration.scope);
    }));
});
