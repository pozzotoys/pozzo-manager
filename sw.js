const PREFIX="pm-",APP_VER="v12",C=PREFIX+"v27";
const FILES=["./","index.html","dashboard.html","dispatch.html","orders.html","all-orders.html","stock.html","manifest.webmanifest","manifest.webmanifest?v=19","logo.png","logo.png?v=19","apple-touch-icon.png","apple-touch-icon.png?v=19","icon-192.png","icon-192.png?v=19","icon-512.png","icon-512.png?v=19","icon-maskable-192.png","icon-maskable-192.png?v=19","icon-maskable-512.png","icon-maskable-512.png?v=19"];
function isHtmlRequest(req){
  if(req.mode==="navigate"||req.destination==="document"||req.destination==="iframe")return true;
  try{
    const p=new URL(req.url).pathname;
    return p==="/"||p.endsWith("/")||/\.html$/i.test(p);
  }catch(err){return false}
}
self.addEventListener("install",e=>{
  e.waitUntil(caches.open(C).then(c=>Promise.all(FILES.map(u=>fetch(new Request(u,{cache:"reload"})).then(r=>r.ok?c.put(u,r):null).catch(()=>c.add(u))))).catch(()=>{}));
  self.skipWaiting();
});
self.addEventListener("activate",e=>{
  e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(PREFIX)&&x!==C).map(x=>caches.delete(x)))));
});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET"||!e.request.url.startsWith("http"))return;
  if(!e.request.url.startsWith(self.location.origin))return;
  if(isHtmlRequest(e.request)){
    e.respondWith(
      caches.open(C).then(cache=>
        fetch(e.request,{cache:"no-cache"}).then(r=>{
          if(r&&r.ok)cache.put(e.request,r.clone()).catch(()=>{});
          return r;
        }).catch(()=>cache.match(e.request,{ignoreSearch:true}))
      )
    );
    return;
  }
  e.respondWith(
    caches.open(C).then(cache=>
      cache.match(e.request,{ignoreSearch:true}).then(hit=>{
        const net=fetch(e.request).then(r=>{
          if(r&&(r.ok||r.type==="opaque"))cache.put(e.request,r.clone()).catch(()=>{});
          return r;
        }).catch(()=>hit);
        if(hit){
          e.waitUntil(net.catch(()=>{}));
          return hit;
        }
        return net;
      })
    )
  );
});
