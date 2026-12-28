// 온라인이면 최신 파일을 받고, 오프라인이면 저장해 둔 파일로 연다. 로그인·서버 저장 통신은 건드리지 않는다.
const C='plan-2027-2';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.json','icon-192.png','config.js','firebase.js'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('plan-2027')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url),mine=u.origin===location.origin;
  if(e.request.method!=='GET'||!(mine||u.hostname==='cdn.jsdelivr.net'))return;
  e.respondWith((mine?fetch(e.request.url,{cache:'no-cache'}):fetch(e.request)).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.match(e.request)));
});
