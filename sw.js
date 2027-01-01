const C="slider-v26",F=["./","index.html","slider-icon.png"],X=['https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js', 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js', 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js'];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all([c.addAll(F),c.addAll(X).catch(()=>{})])))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("slider-")&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
// newest version when online, saved copy when offline
self.addEventListener("fetch",e=>{const q=e.request;if(q.method!="GET")return;const own=new URL(q.url).origin==location.origin,lib=X.includes(q.url);if(!own&&!lib)return;
e.respondWith(caches.open(C).then(async c=>{if(lib){const h=await c.match(q);if(h)return h}
try{const r=await fetch(q.url,{cache:"no-store"});if(r.ok)c.put(q,r.clone());return r}catch(x){return(await c.match(q,{ignoreSearch:true}))||Response.error()}}))});
