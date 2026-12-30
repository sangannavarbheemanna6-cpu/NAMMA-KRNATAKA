import { PushNotifications } from "@capacitor/push-notifications";

export async function initPushNotifications() {
  try {
    let permission = await PushNotifications.checkPermissions();

    if (permission.receive !== "granted") {
      permission = await PushNotifications.requestPermissions();
    }

    if (permission.receive !== "granted") {
      console.log("Push notification permission denied");
      return null;
    }

    await PushNotifications.register();

    await PushNotifications.addListener("registration", (token) => {
      console.log("FCM Device Token:", token.value);
      localStorage.setItem("nk_fcm_token", token.value); fetch("https://namma-krnataka.sangannavarbheemanna6-515.workers.dev/api/subscribe",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({fcm:token.value})});
    });

    await PushNotifications.addListener("registrationError", (error) => {
      console.error("FCM registration error:", error);
    });

    await PushNotifications.addListener(
      "pushNotificationReceived",
      (notification) => {
        console.log("Push notification received:", notification);
      }
    );

    await PushNotifications.addListener(
      "pushNotificationActionPerformed",
      (action) => {
        const u=action.notification?.data?.url; if(u)window.location.href=u;
      }
    );

    return true;
  } catch (error) {
    console.error("Push notification setup failed:", error);
    return null;
  }
}

export async function disablePushNotifications(){
  try{
    const token=localStorage.getItem("nk_fcm_token");
    if(token) await fetch("https://namma-krnataka.sangannavarbheemanna6-515.workers.dev/api/unsubscribe",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({fcm:token})});
    await PushNotifications.unregister();
  }catch(e){}
}
