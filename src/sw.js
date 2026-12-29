import {precacheAndRoute} from 'workbox-precaching'
precacheAndRoute(self.__WB_MANIFEST)
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch{} const n=d.notification||d; e.waitUntil(self.registration.showNotification(n.title||'NAMMA KARNATAKA',{body:n.body||'New update',icon:'/icon-192.png',data:{url:n.navigate||n.url||d.url||'/'}}))})
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.openWindow(e.notification.data?.url||'/'))})
self.skipWaiting();self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
