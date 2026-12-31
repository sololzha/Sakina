// Garde l'appli et les textes deja ouverts pour le hors-ligne. Les recitations passent directement par le reseau.
const V='sakina-1',BASE=['./','noms.js','app.js','aq.woff2','manifest.webmanifest','img/i192.png','img/s0.jpg','img/t0.jpg','img/t1.jpg','img/t2.jpg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(BASE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('sakina-')&&x!==V&&x!=='sakina-textes').map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 if(/^api\.(quran\.com|alquran\.cloud)$/.test(u.host)){e.respondWith(caches.open('sakina-textes').then(async c=>{const h=await c.match(r.url);if(h)return h;const n=await fetch(r);if(n.ok)c.put(r.url,n.clone());return n}));return}
 if(u.origin!==location.origin||u.pathname.endsWith('.mp3'))return;
 if(/\.(jpg|png|woff2)$/.test(u.pathname))e.respondWith(caches.match(r).then(h=>h||fetch(r).then(n=>{if(n.ok){const k=n.clone();caches.open(V).then(c=>c.put(r,k))}return n})));
 else e.respondWith(fetch(r).then(n=>{if(n.ok){const k=n.clone();caches.open(V).then(c=>c.put(r,k))}return n}).catch(()=>caches.match(r,{ignoreSearch:true}).then(h=>h||caches.match('./'))))});
