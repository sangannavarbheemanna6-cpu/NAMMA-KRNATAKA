import { getMessaging, getToken, onMessage } from "firebase/messaging";
import app from "./firebase";

const VAPID_KEY = "BIDbwOF5yu-a4Bs61mtA4IvApZveYrY0tSKFgTDlUDyW6YvcxiuVBJA4MfZDrPNShr1EM71gNIlIHijsiqZ_YtM";

export async function initWebPush(forceFresh) {
  try {
    if (!("Notification" in window)) {
      console.log("Notifications are not supported.");
      return null;
    }

    const permission = await Notification.requestPermission();

    if (permission !== "granted") {
      console.log("Notification permission denied.");
      return null;
    }

    const registration = await navigator.serviceWorker.ready;
    let webOk=false;
    for(let i=0;i<3&&!webOk;i++){ try{ let sub=await registration.pushManager.getSubscription(); if(forceFresh&&sub){try{await sub.unsubscribe();}catch(e){} sub=null;} if(!sub) sub=await registration.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:Uint8Array.from(atob("BM1e42SScVmoP764C82CoxnNwGXb7Epi8_wRVZC-frMIgcwFLvtv4mBfIaAWjjwkYXzrbU1m7G9vxIZU7z6LrVo".replace(/-/g,"+").replace(/_/g,"/")),c=>c.charCodeAt(0))}); const r=await fetch("https://namma-krnataka.sangannavarbheemanna6-515.workers.dev/api/subscribe",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(Object.assign({},sub.toJSON(),{lang:localStorage.getItem("nk_translate")||localStorage.getItem("nk_lang")||"bi"}))}); webOk=r.ok; }catch(e){ window.__nkPushError=e.message; await new Promise(r=>setTimeout(r,800)); } }
    if(webOk) return "web";

    const messaging = getMessaging(app);

    const token = await getToken(messaging, {
      vapidKey: VAPID_KEY,
      serviceWorkerRegistration: registration,
    });

    if (token) {
      console.log("Web FCM Token:", token);
      localStorage.setItem("nk_web_fcm_token", token);
      return token;
    }

    console.log("No FCM token received.");
    return null;
  } catch (error) {
    console.error("Web Push setup failed:", error);
    return null;
  }
}

export function listenForWebPush() {
  try {
    const messaging = getMessaging(app);

    return onMessage(messaging, (payload) => {
      const n=payload.notification||{}; if(localStorage.getItem("nk_notif")!=="off" && Notification.permission==="granted") new Notification(n.title||"NAMMA KARNATAKA",{body:n.body||"",icon:"/icon-192.png",data:payload.data||{}}).onclick=()=>window.open(payload.data?.url||"/","_blank");
    });
  } catch (error) {
    console.error("Web Push listener failed:", error);
    return null;
  }
}

export async function disableWebPush(){
  try{
    const registration=await navigator.serviceWorker.ready;
    const sub=await registration.pushManager.getSubscription();
    if(sub){
      await fetch("/api/unsubscribe",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({endpoint:sub.endpoint})});
      await sub.unsubscribe();
    }
  }catch(e){}
}
