// Stays the same between versions: the app only changes when Install is tapped in Settings.
const C='kidsynth-app',F=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(async c=>{if(!await c.match('index.html'))await c.addAll(F.map(u=>new Request(u,{cache:'reload'})))}))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('kidsynth')&&n!==C).map(n=>caches.delete(n))))));
self.addEventListener('fetch',e=>{if(new URL(e.request.url).searchParams.has('fresh'))return;e.respondWith(caches.open(C).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)))});
