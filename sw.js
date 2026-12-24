/* Futsal Arena - service worker
   Kalau mengunggah versi baru ke GitHub, naikkan angka VERSI (v1 -> v2). */
const VERSI='v4',CACHE='futsal-arena-'+VERSI,THREE_JS='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
const FILES=['./index.html','./manifest.webmanifest','./cover.webp','./favicon-32.png','./apple-touch-icon.png','./icon-192.png','./icon-512.png','./maskable-192.png','./maskable-512.png',THREE_JS];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>(n.startsWith('futsal-')&&n!==CACHE)).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
// buka dari cache dulu, lalu perbarui diam-diam saat online
self.addEventListener('fetch',e=>{const req=e.request;if(req.method!=='GET')return;
 const key=req.mode==='navigate'?new URL('./index.html',self.location).href:req.url;
 const baru=fetch(req.mode==='navigate'?key:req,{cache:'no-cache'}).then(async r=>{if(r.ok&&!r.redirected)await(await caches.open(CACHE)).put(key,r.clone());return r});
 e.respondWith(caches.open(CACHE).then(c=>c.match(key)).then(h=>h||baru));e.waitUntil(baru.catch(()=>{}))});
