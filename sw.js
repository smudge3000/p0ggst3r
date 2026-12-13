const CACHE='inaba-web-v090-rc4-release-42';
const ASSETS=['./','./index.html','./data/daily-life.js','./data/late-calendar.js','./data/calendar-date-universe.js','./data/early-calendar-research.js','./data/late-calendar-research.js','./data/social-progression.js','./data/expansion.js','./data/bathhouse.js','./data/persona-index.js','./data/persona-skills.js','./data/persona-fusion.js','./data/may-calendar.js','./data/june-calendar.js','./data/july-calendar.js','./data/august-september-calendar.js','./data/october-november-calendar.js','./data/october-13-category-month-closure-audit.js','./data/november-13-category-month-closure-audit.js','./data/december-13-category-month-closure-audit.js','./data/calendar-coverage-audit.js','./app/strategist.js','./app/coverage.js','./app/social-progression.js','./app/social-plan.js','./lite.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
// Each release precaches a complete asset set. Existing open clients keep their old worker
// until they close, avoiding a worker switch halfway through an active play session.
const base=new URL(self.registration.scope);
const scopePrefix='inaba-release:'+base.pathname+':';
const scopedCache=scopePrefix+CACHE;
const allowed=new Set(ASSETS.map(p=>new URL(p,base).href));
self.addEventListener('install',e=>e.waitUntil(caches.open(scopedCache).then(c=>c.addAll(ASSETS.map(path=>new Request(new URL(path,base),{cache:'reload'})))).catch(async err=>{await caches.delete(scopedCache);throw err;})));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(scopePrefix)&&k!==scopedCache).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==base.origin||!u.pathname.startsWith(base.pathname)||!allowed.has(u.href))return;
 e.respondWith(caches.open(scopedCache).then(async c=>{
  const cached=await c.match(e.request);if(cached)return cached;
  if(e.request.mode==='navigate'){const page=await c.match(new URL('./index.html',base).href);if(page)return page;}
  // A missing static entry is an incomplete release cache, not an invitation to mix release versions.
  return Response.error();
 }));
});

// Read-only health probe: no progress data, no network requests, no activation changes.
self.addEventListener('message',e=>{
 if(e.data?.type!=='inaba-offline-status'||!e.ports?.[0])return;
 const port=e.ports[0];
 e.waitUntil((async()=>{
  let complete=false;
  try{if((await caches.keys()).includes(scopedCache)){const c=await caches.open(scopedCache);const entries=await Promise.all([...allowed].map(u=>c.match(u)));complete=entries.every(r=>!!r&&r.ok);}}catch(err){}
  port.postMessage({release:CACHE,complete});
 })());
});
