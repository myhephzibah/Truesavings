// Saves the app on the device so it opens with no internet.
// When you change any file, change the version so every device picks it up.
const CACHE = 'my-spending-v12';
const FILES = ['./', 'index.html', 'app.js', 'parse.js', 'content.js', 'config.js', 'manifest.json', 'icon-192.png', 'icon-512.png',
  'lib/pdf.min.js', 'lib/pdf.worker.min.js'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('my-spending-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  // Android: "Share" a PDF from your bank app or email to TRUESAVINGS
  if (e.request.method === 'POST' && new URL(e.request.url).pathname.endsWith('/share')) {
    e.respondWith((async () => {
      const files = (await e.request.formData()).getAll('pdf'), c = await caches.open('shared');
      await Promise.all(files.map((f, i) => c.put('shared-' + i, new Response(f, { headers: { 'x-name': encodeURIComponent(f.name || 'statement.pdf') } }))));
      return Response.redirect('./?shared', 303);
    })());
    return;
  }
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  // Rates, prices, greetings and payment settings: newest version when online, saved copy when not
  if (/\/(content|config)\.js$/.test(new URL(e.request.url).pathname)) {
    e.respondWith((async () => {
      const c = await caches.open(CACHE), old = await c.match(e.request);
      const get = fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; });
      if (!old) return get;
      return Promise.race([get.then(r => r.ok ? r : old).catch(() => old), new Promise(ok => setTimeout(() => ok(old), 2500))]);
    })());
    return;
  }
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
});
