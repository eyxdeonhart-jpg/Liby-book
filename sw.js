const CACHE_NAME='booknest-v7';
const APP_FILES=['./','./index.html','./manifest.webmanifest','./icon.svg'];
self.addEventListener('install',event=>{
 self.skipWaiting();
 event.waitUntil(caches.open(CACHE_NAME).then(cache=>cache.addAll(APP_FILES).catch(()=>{})));
});
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  const keys=await caches.keys();
  await Promise.all(keys.filter(k=>k!==CACHE_NAME).map(k=>caches.delete(k)));
  await self.clients.claim();
 })());
});
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==self.location.origin)return;
 if(req.mode==='navigate'){
  event.respondWith((async()=>{
   try{return await fetch(req,{cache:'no-store'});}
   catch(e){return (await caches.match(req))||(await caches.match('./index.html'));}
  })());
  return;
 }
 event.respondWith((async()=>{
  const cached=await caches.match(req);
  try{
   const fresh=await fetch(req);
   if(fresh.ok){const cache=await caches.open(CACHE_NAME);cache.put(req,fresh.clone());}
   return fresh;
  }catch(e){return cached||Response.error();}
 })());
});
