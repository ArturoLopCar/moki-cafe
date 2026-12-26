// Permite abrir el juego sin conexión: la página se pide a la red y, si no hay, se usa la guardada.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.includes('/datos/'))return;
  if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).catch(()=>caches.match('./',{ignoreSearch:true})));return}
  e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)));
});
