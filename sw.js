const C='pr-5';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['/assets/app.css','/assets/app.js','/assets/host.woff2'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('message',e=>{if(e.data=='vide')e.waitUntil(Promise.all([caches.delete(C),caches.delete('partage')]))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(u.origin!=location.origin)return;
if(e.request.method=='POST'&&u.pathname=='/partage'){e.respondWith((async()=>{try{const d=await e.request.formData(),c=await caches.open('partage'),t=['title','text','url'].map(k=>d.get(k)).filter(Boolean).join(' '),f=d.get('photo');await c.delete('/x-photo');await c.put('/x-texte',new Response(t));if(f&&f.size)await c.put('/x-photo',new Response(f))}catch{}return Response.redirect('/app#partage',303)})());return}
if(e.request.method!='GET'||!(u.pathname=='/app'||/^\/(assets|media)\//.test(u.pathname)))return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok&&!r.redirected){const k=r.clone();(async()=>{const h=(r.headers.get('content-type')||'').includes('html');if(h&&(u.pathname!='/app'||!(await k.clone().text()).includes('id="cf"')))return;(await caches.open(C)).put(u.pathname,k)})().catch(()=>{})}return r}).catch(async()=>await caches.match(u.pathname)||Response.error()))});
