const C='pocket-dse-v19';
const FILES=['./','index.html','cards.js','bio.js','phrases.js','quiz.js','manifest.webmanifest','pocket-180.png','pocket-192.png','pocket-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim())});
// Network first so new cards appear when online; cached copy when offline.
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  if(!e.request.url.startsWith(self.location.origin))return;
  e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
