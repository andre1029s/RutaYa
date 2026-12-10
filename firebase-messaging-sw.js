self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(x){}
 const n=d.notification||d.data||{};
 e.waitUntil(Promise.all([
  self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>cs.forEach(c=>c.postMessage({push:n}))),
  self.registration.showNotification(n.title||'Ruta',{body:n.body||'',icon:'icon-192.png',badge:'icon-192.png',tag:n.tag||undefined,vibrate:[200,100,200]})
 ]))});
self.addEventListener('notificationclick',e=>{e.notification.close();
 e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(c=>c.length?c[0].focus():self.clients.openWindow('./')))});
