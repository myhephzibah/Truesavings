// Saves the app on the device so it opens with no internet.
// When you change any file, change the version so every device picks it up.
const CACHE = 'my-spending-v77';
const FILES = ['./', 'app.js', 'parse.js', 'content.js', 'config.js', 'manifest.json', 'icon-192.png', 'icon-512.png',
  'pdf.min.js', 'pdf.worker.min.js', 'christmas.png', 'newyear.png'];

importScripts('content.js');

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
  // Opening the app always gets the saved front page, whatever ending the address has
  const front = e.request.mode === 'navigate' && /\/(index(\.html)?)?$/.test(new URL(e.request.url).pathname);
  e.respondWith(caches.match(front ? './' : e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
});

/* Messages outside the app. The words are chosen here, on the device, from content.js */
function words(day) {
  const d = new Date(), md = day || String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'), m = (CONTENT.messages || {})[md] || (!day && d.getDay() === 5 && (CONTENT.messages || {}).friday);
  if (m) return m;
  const v = CONTENT.verses.day, n = Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(2026, 0, 1)) / 864e5) + 1, w = v[((n % v.length) + v.length) % v.length];
  return { title: !w[3] || w[3] === 'Money' ? '{name}, a word for your money today' : '{name}, a word on ' + (w[3] === 'Christ' ? 'Christ' : w[3].toLowerCase()) + ' for you today', body: `“${w[1]}” ${w[0]}.${w[2] ? ' ' + w[2] : ''}` };
}
async function say(m, daily) {
  if (daily) { const c = await caches.open('ts-messages'); await c.put('last', new Response(new Date().toDateString())); }
  const r = await (await caches.open('ts-messages')).match('name'), n = r ? (await r.text()).slice(0, 30) : '';
  let title = m.title.replace('{name}', n); if (!n) { title = m.title.replace(/^\{name\}, /, '').replace(', {name}', ''); title = title[0].toUpperCase() + title.slice(1); }
  return self.registration.showNotification(title, { body: m.body, ...(m.image ? { image: m.image } : {}), icon: 'icon-192.png', badge: 'icon-192.png', tag: 'daily', data: './' });
}
// On the day a weekly savings check is due, and every third day until it is answered, the message asks about it
async function todays() {
  const r = await (await caches.open('ts-messages')).match('check'), d = r && await r.text(), n = d ? Math.floor((Date.now() - Date.parse(d)) / 864e5) : -1;
  try { const u = await (await caches.open('ts-messages')).match('plans'), l = u ? await u.json() : [], z = new Date(), t0 = Date.UTC(z.getFullYear(), z.getMonth(), z.getDate()), p = l.map(x => ({ ...x, n: Math.round((Date.parse(x.by) - t0) / 864e5) })).filter(x => [14, 7, 3, 1, 0, -1, -7].includes(x.n)).sort((a, b) => Math.abs(a.n) - Math.abs(b.n))[0]; if (p) return say({ title: `{name}, ${p.k} ${p.n < 0 ? 'was due ' + (p.n === -1 ? 'yesterday' : 'last week') : 'is due ' + (p.n === 0 ? 'today' : p.n === 1 ? 'tomorrow' : 'in ' + p.n + ' days')}`, body: 'Open TRUESAVINGS to see what is outstanding.' }, true); } catch {}
  try { const u = await (await caches.open('ts-messages')).match('due'), j = u && await u.json(), z = new Date(), t = z.getFullYear() + '-' + String(z.getMonth() + 1).padStart(2, '0') + '-' + String(z.getDate()).padStart(2, '0'); if (j && j.d === t) return say({ title: '{name}, today is your savings day', body: (j.k ? j.k + ' is waiting. ' : '') + 'Open TRUESAVINGS and save before you spend.' }, true); } catch {}
  return say(n >= 0 && n % 3 === 0 ? { title: '{name}, is your savings still there?', body: 'It is time for your weekly savings check. Please do not break it. Open TRUESAVINGS and show it is still there.' } : words(), true);
}
self.addEventListener('push', e => e.waitUntil(todays()));
self.addEventListener('periodicsync', e => {
  if (e.tag === 'daily') e.waitUntil((async () => { const h = new Date().getHours(), r = await (await caches.open('ts-messages')).match('last'); if (h >= 6 && h < 22 && (!r || await r.text() !== new Date().toDateString())) await todays(); })());
});
self.addEventListener('message', e => { if (e.data === 'christmas') e.waitUntil(say(words('12-25'))); else if (e.data === 'hello') e.waitUntil(say({ title: 'Messages are on', body: 'You will get one message a day with a scripture and a saving step.' })); });
self.addEventListener('notificationclick', e => {
  e.notification.close(); e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(l => l.length ? l[0].focus() : clients.openWindow('./')));
});
