import { useState, useEffect } from "react";
import { Outlet, NavLink, useLocation, useNavigate } from "react-router-dom";
import { HiHome, HiCloud, HiNewspaper, HiSearch, HiOfficeBuilding } from "react-icons/hi";

const items = [
  { to: "/", icon: HiHome, en: "Home", kn: "ಮುಖಪುಟ" },
  { to: "/weather", icon: HiCloud, en: "Weather", kn: "ಹವಾಮಾನ" },
  { to: "/news", icon: HiNewspaper, en: "News", kn: "ಸುದ್ದಿ" },
  { to: "/govt-services", icon: HiOfficeBuilding, en: "Govt", kn: "ಸರ್ಕಾರ" },
  { to: "/more", icon: HiSearch, en: "More", kn: "ಇನ್ನಷ್ಟು" },
];


const SPECIAL = {
  "01-01": ["New Year", "ಹೊಸ ವರ್ಷ"], "01-12": ["National Youth Day", "ರಾಷ್ಟ್ರೀಯ ಯುವ ದಿನ"],
  "01-15": ["Army Day", "ಸೇನಾ ದಿನ"], "01-26": ["Republic Day", "ಗಣರಾಜ್ಯೋತ್ಸವ"],
  "02-28": ["National Science Day", "ರಾಷ್ಟ್ರೀಯ ವಿಜ್ಞಾನ ದಿನ"], "03-08": ["Women's Day", "ಮಹಿಳಾ ದಿನ"],
  "03-22": ["World Water Day", "ವಿಶ್ವ ಜಲ ದಿನ"], "04-07": ["World Health Day", "ವಿಶ್ವ ಆರೋಗ್ಯ ದಿನ"],
  "04-14": ["Ambedkar Jayanti", "ಅಂಬೇಡ್ಕರ್ ಜಯಂತಿ"], "04-22": ["Earth Day", "ಭೂ ದಿನ"],
  "05-01": ["May Day", "ಕಾರ್ಮಿಕ ದಿನ"], "06-05": ["Environment Day", "ಪರಿಸರ ದಿನ"],
  "06-21": ["Yoga Day", "ಯೋಗ ದಿನ"], "08-15": ["Independence Day", "ಸ್ವಾತಂತ್ರ್ಯ ದಿನ"],
  "09-05": ["Teachers' Day", "ಶಿಕ್ಷಕರ ದಿನ"], "10-02": ["Gandhi Jayanti", "ಗಾಂಧಿ ಜಯಂತಿ"],
  "11-01": ["Karnataka Rajyotsava", "ಕರ್ನಾಟಕ ರಾಜ್ಯೋತ್ಸವ"], "11-14": ["Children's Day", "ಮಕ್ಕಳ ದಿನ"],
  "12-23": ["Kisan Diwas", "ಕಿಸಾನ್ ದಿನ"], "12-25": ["Christmas", "ಕ್ರಿಸ್ಮಸ್"],
};
function specialDay() {
  const n = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
  const key = String(n.getMonth() + 1).padStart(2, "0") + "-" + String(n.getDate()).padStart(2, "0");
  const s = SPECIAL[key];
  return s ? "🎉 " + s[0] + " | " + s[1] : "🌾 " + n.toLocaleDateString("en-IN", { weekday: "long" });
}


function upcomingDays() {
  const now = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
  const out = [];
  for (let y = now.getFullYear(); y <= now.getFullYear() + 1 && out.length < 12; y++) {
    for (const key of Object.keys(SPECIAL).sort()) {
      const [m, d] = key.split("-").map(Number);
      const date = new Date(y, m - 1, d);
      const diff = Math.round((date - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 86400000);
      if (diff >= 0 && diff <= 366 && out.length < 12) {
        out.push({ key: y + key, en: SPECIAL[key][0], kn: SPECIAL[key][1], inDays: diff,
          label: date.toLocaleDateString("en-IN", { day: "numeric", month: "short" }) });
      }
    }
  }
  return out.sort((a, b) => a.inDays - b.inDays).slice(0, 12);
}

export default function AppLayout() {
  const [online, setOnline] = useState(navigator.onLine); const [back,setBack]=useState(false);
  useEffect(() => { const on = () => {setOnline(true); setBack(true); setTimeout(()=>setBack(false),3000);}; const off = () => setOnline(false); window.addEventListener("online", on); window.addEventListener("offline", off); return () => { window.removeEventListener("online", on); window.removeEventListener("offline", off); }; }, []);
  const [t, setT] = useState("");
  const [lg, setLg] = useState(() => {
    try { return localStorage.getItem("nk_translate")==="hi"?"hi":(localStorage.getItem("nk_lang") || "bi"); } catch { return "bi"; }
  });
  const loc = useLocation(); const navigate = useNavigate();
   const srcParam=new URLSearchParams(loc.search).get("src"); const srcTitle=new URLSearchParams(loc.search).get("t"); const srcPage=new URLSearchParams(loc.search).get("p");
  const R = (en, kn) => (lg === "en" ? en : lg === "kn" ? kn : en + " | " + kn);
  const [updates,setUpdates]=useState([]);
  useEffect(()=>{ const FEEDS={"/news":"https://www.thehindu.com/news/national/karnataka/feeder/default.rss","/education":"https://timesofindia.indiatimes.com/rssfeeds/913168846.cms","/weather":"https://www.bing.com/news/search?q=Karnataka+weather+rain&format=rss","/traffic":"https://www.bing.com/news/search?q=Karnataka+traffic&format=rss","/govt-services":"https://www.bing.com/news/search?q=Karnataka+government+scheme&format=rss","/health":"https://www.bing.com/news/search?q=Karnataka+health&format=rss","/market-prices":"https://www.bing.com/news/search?q=Karnataka+mandi+price+agriculture+farmer&format=rss","/bus":"https://www.bing.com/news/search?q=KSRTC+BMTC+bus&format=rss","/tourism":"https://www.bing.com/news/search?q=Karnataka+tourism&format=rss","/emergency-services":"https://www.bing.com/news/search?q=Karnataka+emergency+alert&format=rss","/youth-hub":"https://www.bing.com/news/search?q=Karnataka+jobs+exam&format=rss"}; const feed=FEEDS[loc.pathname]; setUpdates([]); if(!feed)return; let live=true; fetch("https://namma-krnataka.sangannavarbheemanna6-515.workers.dev/api/rss?url="+encodeURIComponent(feed)).then(r=>r.json()).then(d=>{ if(live&&d.items)setUpdates(d.items.slice(0,5)); }).catch(()=>{}); return ()=>{live=false;}; },[loc.pathname]);
  const ago=(d)=>{ const s=(Date.now()-new Date(d).getTime())/1000; if(!isFinite(s)||s<0)return ""; if(s<3600)return Math.max(1,Math.round(s/60))+" minutes ago"; if(s<86400)return Math.round(s/3600)+" hours ago"; return Math.round(s/86400)+" days ago"; };
  const realUrl=(u)=>{ try{ const x=new URL((u||"").replace(/&amp;/g,"&")); return x.searchParams.get("url")||u; }catch{ return u; } };

  useEffect(() => {
    const u = () => {
      const n = new Date();
      setT(
        n.toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hour12: true }) +
        ", " +
        n.toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata", weekday: "short", day: "numeric", month: "short", year: "numeric" })
      );
    };
    u();
    const i = setInterval(u, 30000);
    return () => clearInterval(i);
  }, []);

useEffect(()=>{ const translate=async()=>{ const code=localStorage.getItem("nk_translate"); if(!code||["en","tcy","kfa"].includes(code)){document.querySelectorAll("[data-nk-orig]").forEach(function(e){e.textContent=e.getAttribute("data-nk-orig")});return;} const nodes=[]; const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:function(n){ if(!n.nodeValue.trim()||n.parentElement.closest("script,style"))return NodeFilter.FILTER_REJECT; return NodeFilter.FILTER_ACCEPT; }}); while(walker.nextNode())nodes.push(walker.currentNode); const texts=[...new Set(nodes.map(n=>n.nodeValue.trim()))].filter(x=>x.length<=120).sort((a,b)=>a.length-b.length).slice(0,300); const dict={"All Services": "सभी सेवाएँ", "Weather": "मौसम", "Govt Services": "सरकारी सेवाएँ", "Traffic Alert": "यातायात चेतावनी", "Tourism": "पर्यटन", "News": "समाचार", "Emergency": "आपातकाल", "Health": "स्वास्थ्य", "Education": "शिक्षा", "Education Finder": "शिक्षा खोजक", "Youth Hub": "युवा केंद्र", "Bus": "बस", "Market Prices": "बाज़ार भाव", "Search": "खोजें", "Settings": "सेटिंग्स", "Good Afternoon": "शुभ दोपहर", "Good Morning": "सुप्रभात", "Good Evening": "शुभ संध्या", "Karnataka Super App": "कर्नाटक सुपर ऐप", "Share App with Friends": "दोस्तों के साथ ऐप साझा करें", "Home": "होम", "More": "और", "Back": "वापस", "Language": "भाषा", "Notifications": "सूचनाएँ", "About": "बारे में", "Privacy": "गोपनीयता", "Terms": "नियम", "Logout": "लॉगआउट", "Latest Updates": "नवीनतम अपडेट", "Agriculture": "कृषि", "Emergency Services": "आपातकालीन सेवाएँ", "Bus Services": "बस सेवाएँ", "Health Finder": "स्वास्थ्य खोजक", "Get Directions": "दिशा-निर्देश पाएँ", "Information": "जानकारी", "Categories": "श्रेणियाँ", "All": "सभी", "Call": "कॉल करें", "Explore": "देखें", "Install App": "ऐप इंस्टॉल करें", "TODAY IN KARNATAKA": "आज कर्नाटक में", "TOP MANDI PRICE TODAY": "आज का शीर्ष मंडी भाव", "Google Account": "गूगल खाता", "Population": "जनसंख्या", "Festival": "त्योहार", "District": "ज़िला", "Price": "भाव", "Today": "आज", "Tomorrow": "कल", "Humidity": "नमी", "Wind": "हवा", "Rain": "बारिश", "Temperature": "तापमान", "Jobs": "नौकरियाँ", "Scholarship": "छात्रवृत्ति", "Admission": "प्रवेश", "Fee": "शुल्क", "Hospital": "अस्पताल", "Doctors": "डॉक्टर", "Ambulance": "एम्बुलेंस", "Police": "पुलिस", "Fire": "अग्निशमन", "Hotels": "होटल", "Attractions": "आकर्षण", "Best Time": "सबसे अच्छा समय", "Entry Fee": "प्रवेश शुल्क", "Distance": "दूरी", "Directions": "दिशा-निर्देश", "Available Buses": "उपलब्ध बसें", "Routes": "मार्ग", "Gold": "सोना", "Silver": "चाँदी", "Petrol": "पेट्रोल", "Diesel": "डीज़ल", "Currency": "मुद्रा", "Fertilizer": "उर्वरक", "Crops": "फ़सलें", "Farmer Advisory": "किसान सलाह", "Weather Forecast": "मौसम पूर्वानुमान", "Clear Cache": "कैश साफ़ करें", "Dark": "डार्क", "Light": "लाइट", "Version": "संस्करण", "Contact": "संपर्क", "Disclaimer": "अस्वीकरण", "Data Sources": "डेटा स्रोत", "Install": "इंस्टॉल करें", "Share": "साझा करें", "Favourite": "पसंदीदा", "History": "इतिहास", "Clear": "साफ़ करें", "From": "से", "To": "तक", "All Districts": "सभी ज़िले", "All Categories": "सभी श्रेणियाँ", "College": "कॉलेज", "School": "स्कूल", "Hostel": "छात्रावास", "Clinic": "क्लिनिक", "Pharmacy": "फ़ार्मेसी", "Blood Bank": "ब्लड बैंक", "Karnataka Tourism": "कर्नाटक पर्यटन", "Government Services": "सरकारी सेवाएँ", "Settings | ಸೆಟ್ಟಿಂಗ್ಗಳು": "सेटिंग्स", "Language | ಭಾಷೆ": "भाषा", "Appearance": "दिखावट", "Popular Destinations": "लोकप्रिय स्थान", "Popular Services": "लोकप्रिय सेवाएँ", "Popular Stops": "लोकप्रिय स्टॉप", "Official Portals": "आधिकारिक पोर्टल", "Official Career Portals": "आधिकारिक करियर पोर्टल", "Vegetables": "सब्ज़ियाँ", "Fruits": "फल", "Blood Banks": "ब्लड बैंक", "Hospitals": "अस्पताल", "Refresh": "रिफ्रेश", "Use my location": "मेरा स्थान उपयोग करें", "Showing": "दिखा रहे हैं", "of": "में से", "Visit": "देखें", "Apply": "आवेदन करें", "Check": "जाँचें", "Download": "डाउनलोड", "Upload": "अपलोड", "Name": "नाम", "Address": "पता", "Phone": "फ़ोन", "Email": "ईमेल", "Date": "तारीख़", "Time": "समय", "Location": "स्थान", "Near": "पास", "Far": "दूर", "Open": "खुला", "Closed": "बंद", "Free": "मुफ़्त", "Paid": "सशुल्क", "Government": "सरकार", "Private": "निजी", "State": "राज्य", "Central": "केंद्रीय", "Scheme": "योजना", "Schemes": "योजनाएँ", "Service": "सेवा", "Services": "सेवाएँ", "Details": "विवरण", "More Details": "अधिक विवरण", "Read More": "और पढ़ें", "Loading": "लोड हो रहा है", "Error": "त्रुटि", "Try Again": "फिर कोशिश करें", "No Data": "डेटा नहीं", "Available": "उपलब्ध", "Unavailable": "अनुपलब्ध", "Select": "चुनें", "Selected": "चुना गया", "District News": "ज़िला समाचार", "State News": "राज्य समाचार", "National News": "राष्ट्रीय समाचार", "Sports": "खेल", "Business": "व्यवसाय", "Technology": "तकनीक", "Environment": "पर्यावरण", "Health News": "स्वास्थ्य समाचार", "Education News": "शिक्षा समाचार", "minutes ago": "मिनट पहले", "minute ago": "मिनट पहले", "hours ago": "घंटे पहले", "hour ago": "घंटा पहले", "Latest Updates | ಹೊಸ ಅಪ್ಡೇಟ್ಗಳು": "नवीनतम अपडेट", "ಹೊಸ ಅಪ್ಡೇಟ್ಗಳು": "नवीनतम अपडेट", "मिनट पहले": "ನಿ ಹಿಂದೆ", "घंटे पहले": "ಗಂ ಹಿಂದೆ"}; nodes.forEach(n=>{const k=n.nodeValue.trim(); if(code!=="hi")return; if(dict[k])n.nodeValue=dict[k]; else {let v=n.nodeValue; window.__nkKeys=window.__nkKeys||Object.keys(dict).sort((a,b)=>b.length-a.length); window.__nkKeys.forEach(a=>{if(v.includes(a))v=v.split(a).join(dict[a])}); n.nodeValue=v;}}); const cache=JSON.parse(localStorage.getItem("nk_tr3_"+code)||"{}"); const missing=texts.filter(x=>!cache[x]); for(let i=0;i<missing.length;i+=10){await Promise.all(missing.slice(i,i+10).map(async x=>{try{const r=await fetch("https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl="+code+"&dt=t&q="+encodeURIComponent(x));const d=await r.json();cache[x]=(d[0]||[]).map(y=>y[0]).join("").trim();}catch(e){}}));} localStorage.setItem("nk_tr3_"+code,JSON.stringify(cache)); nodes.forEach(n=>{const k=n.nodeValue.trim(); if(cache[k]&&n.parentElement){if(!n.parentElement.hasAttribute("data-nk-orig"))n.parentElement.setAttribute("data-nk-orig",n.parentElement.textContent); n.nodeValue=cache[k];}}); }; window.__nkTranslate=translate; translate(); setTimeout(translate,1000); setTimeout(translate,3000); setTimeout(translate,6000); const h=()=>{setTimeout(translate,300);setTimeout(translate,1500);setTimeout(translate,4000);setTimeout(translate,8000);}; window.addEventListener("nktranslate",h); const lh=function(e){setLg(e.detail)}; window.addEventListener("langchange",lh); return ()=>window.removeEventListener("nktranslate",h); },[loc.pathname]);
  const show = ["/", "/weather", "/news", "/govt-services", "/more"].includes(loc.pathname);

  return (
    <div className="min-h-screen nk-app-bg flex flex-col">
      <header className="sticky top-0 z-50 nk-header">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="nk-logo"><span>NK</span></div>
            <div>
              <h1 className="nk-brand-title">NAMMA KARNATAKA</h1>
              <p className="nk-brand-sub">{R("Karnataka Super App", "ಕರ್ನಾಟಕ ಸೂಪರ್ ಆ್ಯಪ್")} \u2022 {t}</p>
            </div>
          </div>
          </div>
        <div className="flex items-center gap-1 nk-lang-switch" style={{position:"absolute",right:"16px",top:"70px"}}>{[{v:"en",l:"EN"},{v:"kn",l:"ಕನ್ನಡ"},{v:"bi",l:"EN+ಕ"}].map(m=><button key={m.v} onClick={()=>{setLg(m.v);localStorage.removeItem("nk_translate");localStorage.setItem("nk_lang",m.v);window.dispatchEvent(new CustomEvent("langchange",{detail:m.v}));}} className={"nk-lang-btn "+(lg===m.v?"active":"")}>{m.l}</button>)}<button onClick={()=>{localStorage.setItem("nk_translate","hi");setLg("hi");if(window.__nkTranslate)window.__nkTranslate();}} className={"nk-lang-btn "+(lg==="hi"?"active":"")}>हिन्दी</button></div><div className="nk-flag-bar" />
      </header>

      {!online ? <div className="nk-offline">📴 Internet Issue | ಇಂಟರ್ನೆಟ್ ಸಮಸ್ಯೆ</div> : back ? <div className="nk-online">✅ Back Online | ಇಂಟರ್ನೆಟ್ ಬಂದಿದೆ</div> : null}
      <main className={"flex-1 " + (show ? "pb-24" : "pb-6")}>
        {srcParam ? <a href={srcParam} target="_blank" rel="noreferrer" style={{display:"block",margin:"12px",padding:"16px",borderRadius:"18px",background:"linear-gradient(135deg,#062417,#14532d)",color:"#fff",border:"2px solid #ffd400",textDecoration:"none",boxShadow:"0 8px 24px rgba(0,0,0,.25)"}}><div style={{color:"#ffd400",fontWeight:800,fontSize:"13px"}}>🔔 NAMMA KARNATAKA{srcPage?" • "+srcPage+" Update":""}</div><div style={{fontWeight:700,fontSize:"17px",lineHeight:1.4,margin:"8px 0"}}>{srcTitle||"New Update"}</div><div style={{color:"#ffd400",fontWeight:800}}>👉 Full details nodu | ಪೂರ್ಣ ವಿವರ ನೋಡಿ</div></a> : null}
        <Outlet />
      </main>
      {updates.length ? <section style={{margin:"0 12px 18px",padding:"16px",borderRadius:"18px",background:"linear-gradient(135deg,#062417,#14532d)",border:"2px solid #ffd400",color:"#fff"}}><div style={{color:"#ffd400",fontWeight:800,marginBottom:"10px"}}>🔔 {R("Latest Updates","ಹೊಸ ಅಪ್‌ಡೇಟ್‌ಗಳು")}</div>{updates.map((u,i)=><a key={i} href={realUrl(u.link)} target="_blank" rel="noreferrer" style={{display:"block",color:"#fff",textDecoration:"none",padding:"10px 0",borderTop:i?"1px solid rgba(255,255,255,.18)":"none"}}><div style={{fontWeight:700,lineHeight:1.4}}>{u.title}</div><div style={{color:"#ffd400",fontSize:"13px",marginTop:"4px"}}>{ago(u.pubDate)}</div></a>)}</section> : null}


      <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="fixed right-4 bottom-24 z-50 w-11 h-11 rounded-full bg-yellow-400 text-black font-extrabold shadow-lg">↑</button>
      <footer className="nk-footer">
        <div className="nk-footer-grid">
          <div><div className="nk-footer-v">6.90 {R("crore","ಕೋಟಿ")}</div><div className="nk-footer-l">🟡🔴 {R("Karnataka Population (2026 est.)","ಕರ್ನಾಟಕ ಜನಸಂಖ್ಯೆ (2026 ಅಂದಾಜು)")}</div></div>
          <div><div className="nk-footer-v">142.59 {R("crore","ಕೋಟಿ")}</div><div className="nk-footer-l">🇮🇳 {R("India Population (2026 est.)","ಭಾರತ ಜನಸಂಖ್ಯೆ (2026 ಅಂದಾಜು)")}</div></div>
          <div><div className="nk-footer-v">📅 {t}</div><div className="nk-footer-l">{R("Today","ಇಂದು")}</div></div>
        </div>
        <div className="nk-day-strip">
          {upcomingDays().map((d) => (
            <div key={d.key} className="nk-day-card">
              <div className="nk-day-date">{d.label}</div>
              <div className="nk-day-name">🎉 {d.en}</div>
              <div className="nk-day-kn">{d.kn}</div>
              <div className="nk-day-in">{d.inDays === 0 ? R("Today!","ಇಂದು!") : R("in " + d.inDays + " days", d.inDays + " ದಿನಗಳಲ್ಲಿ")}</div>
            </div>
          ))}
        </div>
        <a href="https://github.com/sangannavarbheemanna6-cpu/NAMMA-KRNATAKA/issues" target="_blank" rel="noopener" className="inline-block mt-3 px-4 py-2 rounded-full bg-yellow-400 text-black text-sm font-extrabold">💬 Feedback | ಅಭಿಪ್ರಾಯ</a>
        <p className="nk-footer-note">NAMMA KARNATAKA • {R("First People, Then Money","ಮೊದಲು ಜನ, ನಂತರ ಹಣ")} • {R("Population: Govt of India projection, 1 Mar 2026","ಜನಸಂಖ್ಯೆ: ಭಾರತ ಸರ್ಕಾರದ ಅಂದಾಜು, 1 ಮಾರ್ಚ್ 2026")}</p>
      </footer>

      {show && (
        <nav className="fixed bottom-3 left-3 right-3 z-50 nk-bottom-nav">
          <div className="max-w-5xl mx-auto flex justify-around items-center h-16">
            {items.map(({ to, icon: I, en, kn }) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                className={({ isActive }) => "bottom-nav-item " + (isActive ? "active" : "")}
              >
                <I size={21} />
                <span>{R(en, kn)}</span>
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </div>
  );
}
