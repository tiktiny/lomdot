/* עבודה בלי אינטרנט: שומר את כל הלומדות בטאבלט, ומתעדכן כשיש רשת */
const CACHE='lomdot-v11';
const FILES=['./','index.html','kids.js','coins.js','readtap.js','tts.js','fit.js','version.js','manifest.json','icon192.png','icon512.png',
 'english/','english/index.html','math/','math/index.html','hebrew/','hebrew/index.html','hebrew/stories.js','abc/','abc/index.html'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  const font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if(u.origin!==location.origin&&!font)return;
  /* קודם רשת (כדי לקבל עדכונים), ואם אין רשת – מהזיכרון של הטאבלט */
  const net=Promise.race([fetch(r),new Promise((_,no)=>setTimeout(()=>no('slow'),6000))]);
  e.respondWith(net.then(res=>{if(res&&(res.ok||res.type==='opaque')){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp))}return res})
    .catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match(u.pathname.endsWith('/')?u.pathname+'index.html':r,{ignoreSearch:true}))));
});
