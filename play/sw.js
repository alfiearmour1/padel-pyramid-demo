// Shows notifications. It does not store pages, so the app is always up to date.
self.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(x){}
e.waitUntil(self.registration.showNotification(d.t||'Padel Pyramid',{body:d.b||'',icon:'../app/icons/icon-192.png',badge:'../app/icons/icon-192.png',data:{u:d.u||'./'}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=new URL(e.notification.data&&e.notification.data.u||'./',self.registration.scope).href;
e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{const c=l.find(x=>x.url.startsWith(self.registration.scope));if(!c)return self.clients.openWindow(u);c.postMessage({go:new URL(u).hash});return c.focus()}))});
