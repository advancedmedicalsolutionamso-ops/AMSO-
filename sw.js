// يحفظ ملفات الواجهة فقط؛ البيانات تأتي دائمًا من جوجل مباشرة
var C="amso-v2",FILES=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png"];
self.addEventListener("install",function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){return c.addAll(FILES)}))});
self.addEventListener("activate",function(e){e.waitUntil(self.clients.claim())});
self.addEventListener("fetch",function(e){
  var r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
  e.respondWith(fetch(r).then(function(res){if(res.ok){var copy=res.clone();caches.open(C).then(function(c){c.put(r,copy)})}return res}).catch(function(){return caches.match(r)}));
});
