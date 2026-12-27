/* Offline copy of the app. Change VERSION with every release, or phones will keep the old files. */
const VERSION = 'polish-3';
const FILES = [
  "./",
  "css/theme.css",
  "css/app.css",
  "css/fonts/josefin-600.woff2",
  "css/fonts/josefin-700.woff2",
  "css/fonts/josefin-600-ext.woff2",
  "css/fonts/josefin-700-ext.woff2",
  "manifest.webmanifest",
  "icons/icon-192.png",
  "icons/icon-180.png",
  "js/theme.js",
  "js/name.js",
  "js/pictures.js",
  "img/warsaw.jpg",
  "img/krakow.jpg",
  "img/tatra.jpg",
  "img/gdansk.jpg",
  "img/copernicus.jpg",
  "img/summer.jpg",
  "js/engine.js",
  "content/vocab.js",
  "content/lexicon.js",
  "content/forms.js",
  "js/store.js",
  "js/forms.js",
  "content/topics/sounds.js",
  "content/topics/byc.js",
  "content/topics/gender.js",
  "content/topics/present.js",
  "content/topics/acc.js",
  "content/topics/ins.js",
  "content/situations.js",
  "content/comprehension.js",
  "content/stories.js",
  "content/audio.js",
  "js/course.js",
  "content/terms.js",
  "shared/link.js",
  "js/sync.js",
  "js/speech.js",
  "js/why.js",
  "js/explain.js",
  "js/words.js",
  "js/allow.js",
  "js/heard.js",
  "js/comp.js",
  "js/app.js"
];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('polish-') && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(VERSION).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
