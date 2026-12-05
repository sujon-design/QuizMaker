/* PWA service worker — শুধু PWA-র নিজের ফাইল ক্যাশ করে; বাকি সব (index.html, API) ছোঁয় না */
const V='qm-pwa-v1',SHELL=['student.html','pwa-install.html','manifest-student.json','manifest-admin.json','pwa-icon-192.png','pwa-icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).catch(()=>{}));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==location.origin)return;
 const f=u.pathname.split('/').pop();
 if(!SHELL.includes(f))return;
 e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
