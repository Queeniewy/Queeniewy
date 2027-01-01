const C='pocket-dse-v21';
const FILES=['./','index.html','cards.js','bio.js','phrases.js','quiz.js','manifest.webmanifest','pocket-180.png','pocket-192.png','pocket-512.png'];
// Save a fresh copy of every file, then remove copies from older versions.
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('pocket-dse-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// Newest copy first when online; the saved copy when offline or when the signal is very slow.
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  if(!e.request.url.startsWith(self.location.origin))return;
  const saved=()=>caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true}));
  const net=fetch(e.request.url,{cache:'no-cache'}).then(r=>{if(r.ok){const cp=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,cp)))}return r});
  const slow=new Promise(ok=>setTimeout(()=>saved().then(r=>r&&ok(r)),4000));
  e.respondWith(Promise.race([net,slow]).catch(()=>saved().then(r=>r||Response.error())));
});
