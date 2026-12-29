import {precacheAndRoute} from 'workbox-precaching'
precacheAndRoute(self.__WB_MANIFEST)
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch{} e.waitUntil(self.registration.showNotification(d.title||'NAMMA KARNATAKA',{body:d.body||'New update',icon:'/icon-192.png',data:{url:d.url||'/'}}))})
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.openWindow(e.notification.data?.url||'/'))})
self.skipWaiting();self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
