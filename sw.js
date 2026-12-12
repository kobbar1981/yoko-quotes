const C='yoko-quotes-v7', F=['./','index.html','logo.jpg','manifest.json','icon-192.png','icon-512.png','icon-maskable-512.png','vendor/html2canvas.min.js','vendor/jspdf.umd.min.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k==='quotes-v3'||(k.startsWith('yoko-quotes-')&&k!==C)).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
 e.respondWith((async()=>{
  const c=await caches.open(C);
  try{const r=await fetch(e.request,{cache:'no-cache'});if(r.ok)try{await c.put(e.request,r.clone())}catch(err){}return r;}
  catch(err){return await c.match(e.request)||(e.request.mode==='navigate'?await c.match('index.html'):null)||Response.error();}
 })());
});
