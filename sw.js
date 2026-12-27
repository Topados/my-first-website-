const C="forma-v1";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(["./","manifest.json","icon-192.png"])));});
self.addEventListener("activate",e=>e.waitUntil(clients.claim()));
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;
e.respondWith(fetch(r).then(res=>{if(res.ok||res.type==="opaque"){const copy=res.clone();caches.open(C).then(c=>c.put(r,copy));}return res;}).catch(()=>caches.match(r).then(m=>m||(r.mode==="navigate"?caches.match("./"):Response.error()))));});
