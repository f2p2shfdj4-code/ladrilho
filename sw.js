// Guarda o app para abrir sem internet. Nenhum dado seu passa por aqui.
const C='ladrilho';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','icone.png'])).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
e.respondWith((async()=>{const c=await caches.open(C),old=await c.match(r,{ignoreSearch:true})||(r.mode==='navigate'?await c.match('./'):null);
const net=fetch(r,{cache:'no-cache'}).then(x=>{if(x.ok)c.put(r.mode==='navigate'?'./':r,x.clone());return x});
if(!old)return net;return Promise.race([net,new Promise(ok=>setTimeout(()=>ok(old),2500))]).catch(()=>old)})())});
