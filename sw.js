// Luz Viva: guarda o site no aparelho para funcionar sem internet.
// Páginas do próprio site: tenta a rede primeiro (para receber atualizações) e usa a cópia guardada
// se a rede falhar ou demorar mais de 3 s. Fontes do Google: usa a cópia guardada primeiro.
const C='luzviva-v4';
const BASE=['./','./index.html','./relatorio.html','./vendor/jspdf.umd.min.js','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(BASE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const put=(r,res)=>{const cp=res.clone();caches.open(C).then(c=>c.put(r,cp));return res};
function netFirst(r){
  return new Promise(resolve=>{
    let done=false;const fromCache=()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('./index.html'));
    const t=setTimeout(()=>fromCache().then(m=>{if(m&&!done){done=true;resolve(m)}}),3000);
    fetch(r).then(res=>{clearTimeout(t);if(res.ok)put(r,res);if(!done){done=true;resolve(res)}})
      .catch(()=>{clearTimeout(t);fromCache().then(m=>{if(!done){done=true;resolve(m||Response.error())}})});
  });
}
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(u.origin===self.location.origin){e.respondWith(netFirst(r));return}
  if(u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com')
    e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>put(r,res))));
});
