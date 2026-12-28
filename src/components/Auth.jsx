import { useEffect, useState } from "react";
import {
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  getAuth,
  setPersistence,
  browserLocalPersistence,
  RecaptchaVerifier,
  signInWithPhoneNumber,
  linkWithCredential,
  PhoneAuthProvider,
} from "firebase/auth";
import { getFirestore, doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import app from "../firebase";

const auth = getAuth(app);
setPersistence(auth, browserLocalPersistence).catch(() => {});
const provider = new GoogleAuthProvider();

export default function Auth({ onAuthenticated }) {
  const [step, setStep] = useState("splash");
  const [user, setUser] = useState(null);
  const [error, setError] = useState(""); const [phone,setPhone]=useState(""); const [otp,setOtp]=useState(""); const [confirm,setConfirm]=useState(null);

  useEffect(() => {
    let splashDone = false;
    const timer = setTimeout(() => {
      splashDone = true;
      if (auth.currentUser) {
        onAuthenticated?.();
      } else {
        setStep((s) => (s === "splash" ? "welcome" : s));
      }
    }, 3000);

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser); try { if (currentUser) localStorage.setItem("nk_logged_in","1"); } catch {}
      if (currentUser && splashDone) {
        onAuthenticated?.();
      }
    });

    return () => {
      clearTimeout(timer);
      unsubscribe();
    };
  }, [onAuthenticated]);

  const loginWithGoogle = async () => {
    try {
      setError("");

      const result = await signInWithPopup(auth, provider);

      setUser(result.user); setStep("phone");
    } catch (err) {
      console.error(err);
      setError(err?.message || "Google login failed.");
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      setUser(null);
      setError("");
      setStep("welcome");
    } catch (err) {
      console.error(err);
      setError(err?.message || "Logout failed.");
    }
  };

  if (step === "splash") {
    return (
      <div className="nk-splash">
        <div className="nk-splash-glow" />
        <img src="/namma-karnataka-splash.jpeg" alt="NAMMA KARNATAKA" className="nk-splash-img" />
        <h1 className="nk-splash-title">NAMMA KARNATAKA</h1>
        <p className="nk-splash-sub">ನಮ್ಮ ಕರ್ನಾಟಕ • Karnataka Super App</p>
        <p className="nk-splash-tag">ಮಾಹಿತಿ • ಸೇವೆ • ಅಭಿವೃದ್ಧಿ</p>
        <div className="nk-splash-bar"><span /></div>
      </div>
    );
  }

  if (step === "welcome") {
    return (
      <div className="nk-auth">
        <div className="nk-auth-card">
          <img src="/namma-karnataka-splash.jpeg" alt="NAMMA KARNATAKA" className="nk-auth-logo" /><h1 className="nk-auth-title">
            NAMMA KARNATAKA
          </h1>
          <p className="nk-auth-welcome">
            ಸ್ವಾಗತ 🙏
          </p>
          <p className="nk-auth-sub">
            Welcome 🙏
          </p>
          <p className="nk-auth-text">
            ಈ ಆ್ಯಪ್‌ನಲ್ಲಿ ಎಲ್ಲಾ ಸೇವೆಗಳನ್ನು ಪಡೆಯಿರಿ
          </p>
          <p className="nk-auth-muted">
            Access all services available in this app
          </p>
          <button
            type="button"
            onClick={() => setStep("google")}
            className="nk-auth-btn"
          >
            ಮುಂದುವರಿಸಿ
          </button>
          <p className="nk-auth-muted">
            Continue
          </p>
        </div>
      </div>
    );
  }

  if(step==="phone"){return(<div className="nk-auth"><div className="nk-auth-card"><h1 className="nk-auth-title">Mobile Verification</h1><p className="nk-auth-text">ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಪರಿಶೀಲಿಸಿ</p><div id="recaptcha"></div>{!confirm?<><input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="+91 Mobile Number" className="w-full p-3 rounded-xl mt-3 text-black"/><button className="nk-auth-btn mt-3" onClick={async()=>{try{const v=new RecaptchaVerifier(auth,"recaptcha",{size:"invisible"});const c=await signInWithPhoneNumber(auth,phone.startsWith("+")?phone:"+91"+phone,v);setConfirm(c);}catch(e){setError(e.message)}}}>Send OTP</button></>:<><input value={otp} onChange={e=>setOtp(e.target.value)} placeholder="OTP" className="w-full p-3 rounded-xl mt-3 text-black"/><button className="nk-auth-btn mt-3" onClick={async()=>{try{const cred=PhoneAuthProvider.credential(confirm.verificationId,otp);await linkWithCredential(auth.currentUser,cred);const db=getFirestore(app);const ref=doc(db,"users",auth.currentUser.uid);const snap=await getDoc(ref);if(!snap.exists()){await setDoc(ref,{uid:auth.currentUser.uid,email:auth.currentUser.email,mobile:phone,trialUsed:true,trialStart:serverTimestamp(),trialEnd:new Date(Date.now()+30*864e5),subscriptionStatus:"trial"});}onAuthenticated?.();}catch(e){setError(e.message)}}}>Verify OTP</button></>}{error?<p className="text-red-300 text-sm mt-2">{error}</p>:null}</div></div>);}
  if (step === "google") {
    return (
      <div className="nk-auth">
        <div className="nk-auth-card">
          <img src="/namma-karnataka-splash.jpeg" alt="NAMMA KARNATAKA" className="nk-auth-logo" /><h1 className="nk-auth-title">
            NAMMA KARNATAKA
          </h1>
          <button
            type="button"
            onClick={loginWithGoogle}
            className="nk-auth-btn"
          >
            Google ಮೂಲಕ ಮುಂದುವರಿಸಿ
          </button>
          <p className="nk-auth-muted">
            Continue with Google
          </p>
          {error && (
            <p className="mt-6 text-sm text-red-600 break-words">
              {error}
            </p>
          )}
        </div>
      </div>
    );
  }

  return null;
}
