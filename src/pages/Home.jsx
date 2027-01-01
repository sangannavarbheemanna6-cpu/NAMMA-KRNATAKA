
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getAuth, signOut } from "firebase/auth";
import app from "../firebase";
import {
  HiCloud,
  HiNewspaper,
  HiAcademicCap,
  HiHeart,
  HiSwitchHorizontal,
  HiLightBulb,
  HiSearch,
  HiCog,
  HiOfficeBuilding,
  HiExclamation,
  HiGlobe,
  HiChartBar,
} from "react-icons/hi";
import { MdLocalHospital } from "react-icons/md";

const feats = [
  {
    label: [["Weather", "ಹವಾಮಾನ"]],
    icon: HiCloud,
    path: "/weather",
    color: "bg-sky-50 text-sky-600 dark:bg-sky-900/30 dark:text-sky-300",
  },
  {
    label: [["Govt Services", "ಸರ್ಕಾರಿ ಸೇವೆ"]],
    icon: HiOfficeBuilding,
    path: "/govt-services",
    color: "bg-orange-50 text-orange-600 dark:bg-orange-900/30 dark:text-orange-300",
  },
  {
    label: [["Traffic Alert", "ಟ್ರಾಫಿಕ್ ಎಚ್ಚರಿಕೆ"]],
    icon: HiExclamation,
    path: "/traffic",
    color: "bg-amber-50 text-amber-600 dark:bg-amber-900/30 dark:text-amber-300",
  },
  {
    label: [["Tourism", "ಪ್ರವಾಸೋದ್ಯಮ"]],
    icon: HiGlobe,
    path: "/tourism",
    color: "bg-teal-50 text-teal-600 dark:bg-teal-900/30 dark:text-teal-300",
  },
  {
    label: [["News", "ಸುದ್ದಿ"]],
    icon: HiNewspaper,
    path: "/news",
    color: "bg-rose-50 text-rose-600 dark:bg-rose-900/30 dark:text-rose-300",
  },
  {
    label: [["Emergency", "ತುರ್ತು"]],
    icon: MdLocalHospital,
    path: "/emergency-services",
    color: "bg-red-50 text-red-600 dark:bg-red-900/30 dark:text-red-300",
  },
  {
    label: [["Health", "ಆರೋಗ್ಯ"]],
    icon: HiHeart,
    path: "/health",
    color: "bg-pink-50 text-pink-600 dark:bg-pink-900/30 dark:text-pink-300",
  },
  {
    label: [["Education", "ಶಿಕ್ಷಣ"]],
    icon: HiAcademicCap,
    path: "/education",
    color: "bg-cyan-50 text-cyan-600 dark:bg-cyan-900/30 dark:text-cyan-300",
  },
  {
    label: [["Education Finder", "ಶಿಕ್ಷಣ ಹುಡುಕಿ"]],
    icon: HiAcademicCap,
    path: "/education-finder",
    color: "bg-yellow-50 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-300",
  },
  {
    label: [["Youth Hub", "ಯುವ ಕೇಂದ್ರ"]],
    icon: HiLightBulb,
    path: "/youth-hub",
    color: "bg-purple-50 text-purple-600 dark:bg-purple-900/30 dark:text-purple-300",
  },
  {
    label: [["Bus", "ಬಸ್"]],
    icon: HiSwitchHorizontal,
    path: "/bus",
    color: "bg-indigo-50 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-300",
  },
  {
    label: [["Market Prices", "ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳು"]],
    icon: HiChartBar,
    path: "/market-prices",
    color: "bg-lime-50 text-lime-700 dark:bg-lime-900/30 dark:text-lime-300",
  },
  {
    label: [["Search", "ಹುಡುಕಿ"]],
    icon: HiSearch,
    path: "/search",
    color: "bg-gray-50 text-gray-600 dark:bg-gray-700 dark:text-gray-300",
  },
  {
    label: [["Settings", "ಸೆಟ್ಟಿಂಗ್"]],
    icon: HiCog,
    path: "/settings",
    color: "bg-gray-50 text-gray-600 dark:bg-gray-700 dark:text-gray-300",
  },
];

const kFest = [
  { m: 0, d: 14, f: "Makara Sankranti" },
  { m: 0, d: 26, f: "Republic Day" },
  { m: 7, d: 15, f: "Independence Day" },
  { m: 9, d: 2, f: "Gandhi Jayanti" },
  { m: 9, d: 20, f: "Dasara" },
  { m: 10, d: 1, f: "Kannada Rajyotsava" },
  { m: 10, d: 14, f: "Children's Day" },
];

const fks = [
  "ಮಕರ ಸಂಕ್ರಾಂತಿ",
  "ಗಣರಾಜ್ಯೋತ್ಸವ",
  "ಸ್ವಾತಂತ್ರ್ಯ ದಿನ",
  "ಗಾಂಧಿ ಜಯಂತಿ",
  "ದಸರಾ",
  "ಕನ್ನಡ ರಾಜ್ಯೋತ್ಸವ",
  "ಮಕ್ಕಳ ದಿನ",
];

const auth = getAuth(app);

export default function Home() {
  const nav = useNavigate();
  const user = auth.currentUser;
  const [g, setG] = useState("");
  const [d, setD] = useState("");

  const [lg, setLg] = useState(() => {
    try {
      return localStorage.getItem("nk_lang") || "bi";
    } catch {
      return "bi";
    }
  });

  const handleLogout = async () => {
    try {
      await signOut(auth);
      window.location.reload();
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  useEffect(() => {
    const h = (e) => setLg(e.detail);
    window.addEventListener("langchange", h);
    return () => window.removeEventListener("langchange", h);
  }, []);

  const R = (en, kn) => {
    if (lg === "en") return en;
    if (lg === "kn") return kn;
    return en + " | " + kn;
  };

  useEffect(() => {
    const n = new Date();

    const h = parseInt(
      n.toLocaleString("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        hour12: false,
      }),
      10
    );

    setG(
      h >= 5 && h < 12
        ? ["Good Morning", "ಶುಭೋದಯ"][lg === "kn" ? 1 : 0]
        : h >= 12 && h < 17
        ? ["Good Afternoon", "ಶುಭ ಮಧ್ಯಾಹ್ನ"][lg === "kn" ? 1 : 0]
        : h >= 17 && h < 20
        ? ["Good Evening", "ಶುಭ ಸಾಯಂಕಾಲ"][lg === "kn" ? 1 : 0]
        : ["Good Night", "ಶುಭರಾತ್ರಿ"][lg === "kn" ? 1 : 0]
    );

    setD(
      n.toLocaleDateString("en-IN", {
        timeZone: "Asia/Kolkata",
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    );
  }, [lg]);

  const today = new Date();
  const tm = today.getMonth();
  const td = today.getDate();

  const fToday = kFest.filter((f) => f.m === tm && f.d === td);

  const fName =
    fToday.length > 0
      ? lg === "kn"
        ? fks[kFest.indexOf(fToday[0])]
        : fToday[0].f
      : "";

  const [installEvt, setInstallEvt] = useState(null);
  useEffect(() => { const h = (e) => { e.preventDefault(); setInstallEvt(e); }; window.addEventListener("beforeinstallprompt", h); return () => window.removeEventListener("beforeinstallprompt", h); }, []);
  const [live, setLive] = useState({ temp: null, gold: null, silver: null, petrol: null, diesel: null, mandi: null });
  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const w = await fetch("https://api.open-meteo.com/v1/forecast?latitude=12.97&longitude=77.59&current=temperature_2m").then(r => r.json());
        if (alive) setLive(s => ({ ...s, temp: Math.round(w.current.temperature_2m) }));
      } catch {}
      try {
        const f = await fetch("https://namma-krnataka.sangannavarbheemanna6-515.workers.dev/api/fuel").then(r => r.json());
        const petrol = f.records?.find(r => r.item === "Petrol")?.price;
        const diesel = f.records?.find(r => r.item === "Diesel")?.price;
        if (alive) setLive(s => ({ ...s, petrol, diesel }));
      } catch {}
      try {
        const g = await fetch("https://namma-krnataka.sangannavarbheemanna6-515.workers.dev/api/gold").then(r => r.json());
        const gold = g.records?.find(r => r.item === "Gold 24K")?.price;
        const silver = g.records?.find(r => r.item === "Silver")?.price;
        if (alive) setLive(s => ({ ...s, gold, silver }));
      } catch {}
      try {
        const m = await fetch("https://mandi-api.onrender.com/v1/prices?state=Karnataka&limit=200").then(r => r.json());
        const rows = (m.data || []).filter(x => x.modal_price && !["Sheep","Goat","Bull","Ox","Ram"].includes(x.commodity));
        const top = rows.sort((a,b)=>b.modal_price-a.modal_price)[0];
        if (alive && top) setLive(s => ({ ...s, mandi: top }));
      } catch {}
    })();
    return () => { alive = false; };
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 py-5 space-y-5">
      {/* Welcome banner */}
      <h2 className="text-2xl font-extrabold text-white">What can we help you with today?</h2><section className="nk-hero p-6">
        <p className="text-orange-100 text-sm font-medium">{d}</p>

        <div className="mt-3 flex items-center gap-2 bg-white/15 rounded-xl p-2.5 backdrop-blur-sm">
          <div className="min-w-0 flex-1">
            <p className="text-[10px] text-orange-100">Google Account</p>
            <p className="text-xs font-semibold text-white truncate">
              {user?.email || ""}
            </p>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="shrink-0 px-3 py-2 rounded-lg bg-white text-red-600 text-xs font-bold shadow-sm"
          >
            Logout
          </button>
        </div>

        <h2 className="text-2xl font-bold mt-1">{g}</h2>

        <p className="text-orange-100 text-xs mt-1">
          {R("Karnataka Super App", "ಕರ್ನಾಟಕ ಸೂಪರ್ ಆ್ಯಪ್")}
        </p>

        {fName ? (
          <div className="mt-3 bg-white/20 rounded-xl p-3 backdrop-blur-sm">
            <p className="text-xs text-white font-medium">
              🎉 {R("Today", "ಇಂದು")}: {fName}
            </p>
          </div>
        ) : null}

        <p className="text-[11px] font-bold tracking-widest text-yellow-300 mt-4 mb-2">
          {R("TODAY IN KARNATAKA", "ಇಂದು ಕರ್ನಾಟಕ")}
        </p>
        <div className="nk-live-strip">
          <button type="button" className="nk-live-card" onClick={() => nav("/weather")}>
            <div className="v">{live.temp !== null ? live.temp + "°C" : "—"}</div>
            <div className="l">🌤️ {R("Bengaluru", "ಬೆಂಗಳೂರು")}</div>
          </button>
          <button type="button" className="nk-live-card" onClick={() => nav("/market-prices")}>
            <div className="v">{live.gold ? "₹" + live.gold.toLocaleString("en-IN") : "—"}</div>
            <div className="l">🥇 {R("Gold /tola", "ಚಿನ್ನ /ತೊಲ")}</div>
          </button>
          <button type="button" className="nk-live-card" onClick={() => nav("/market-prices")}>
            <div className="v">{live.silver ? "₹" + live.silver.toLocaleString("en-IN") : "—"}</div>
            <div className="l">🥈 {R("Silver /tola", "ಬೆಳ್ಳಿ /ತೊಲ")}</div>
          </button>
          <button type="button" className="nk-live-card" onClick={() => nav("/market-prices")}>
            <div className="v">{live.petrol ? "₹" + live.petrol : "—"}</div>
            <div className="l">⛽ {R("Petrol", "ಪೆಟ್ರೋಲ್")}</div>
          </button>
          <button type="button" className="nk-live-card" onClick={() => nav("/market-prices")}>
            <div className="v">{live.diesel ? "₹" + live.diesel : "—"}</div>
            <div className="l">⛽ {R("Diesel", "ಡೀಸೆಲ್")}</div>
          </button>
        </div>
      </section>

      <div className="flex items-center gap-2 bg-black border border-yellow-400/40 rounded-full px-4 py-3"><input className="flex-1 bg-transparent outline-none text-white" placeholder="Search services, schemes, documents..." /><button type="button" className="text-yellow-400">🎤</button></div><h2 className="text-2xl font-extrabold text-white">What can we help you with today?</h2><section className="nk-hero p-6"><p className="text-yellow-300 text-xs font-bold">FEATURED</p><h2 className="text-3xl font-extrabold mt-2">Karnataka <span className="text-yellow-400">Digital Seva</span></h2><p className="text-sm mt-2">150+ government services at your fingertips.</p><button type="button" onClick={()=>nav("/govt-services")} className="mt-4 px-5 py-3 rounded-full bg-yellow-400 text-black font-extrabold">Explore Now</button></section>{live.mandi ? (
        <button type="button" onClick={() => nav("/market-prices")} className="w-full text-left nk-hero p-5">
          <p className="text-[11px] font-bold tracking-widest text-yellow-300">🌾 {R("TOP MANDI PRICE TODAY","ಇಂದಿನ ಟಾಪ್ ಮಂಡಿ ಬೆಲೆ")}</p>
          <p className="text-xl font-extrabold mt-2">{R(live.mandi.commodity, ({'Black pepper': 'ಕರಿ ಮೆಣಸು', 'Arecanut(Betelnut/Supari)': 'ಅಡಿಕೆ', 'Sheep': 'ಕುರಿ', 'Goat': 'ಮೇಕೆ', 'Bull': 'ಗೂಳಿ', 'Ox': 'ಎತ್ತು', 'Ram': 'ಟಗರು', 'Onion': 'ಈರುಳ್ಳಿ', 'Tomato': 'ಟೊಮೆಟೊ', 'Potato': 'ಆಲೂಗಡ್ಡೆ', 'Dry Chillies': 'ಒಣ ಮೆಣಸಿನಕಾಯಿ', 'Cotton': 'ಹತ್ತಿ', 'Maize': 'ಮೆಕ್ಕೆಜೋಳ', 'Rice': 'ಅಕ್ಕಿ', 'Paddy(Common)': 'ಭತ್ತ', 'Groundnut': 'ಕಡಲೆಕಾಯಿ', 'Coconut': 'ತೆಂಗಿನಕಾಯಿ', 'Banana': 'ಬಾಳೆಹಣ್ಣು', 'Turmeric': 'ಅರಿಶಿನ'})[live.mandi.commodity] || live.mandi.commodity)} — ₹{Number(live.mandi.modal_price).toLocaleString("en-IN")}/{R("quintal","ಕ್ವಿಂಟಾಲ್")}</p>
          <p className="text-sm text-orange-100 mt-1">{live.mandi.market}, {live.mandi.district} • {live.mandi.arrival_date}</p>
        </button>
      ) : null}

      {installEvt ? <button type="button" onClick={async () => { installEvt.prompt(); }} className="w-full py-4 rounded-2xl bg-green-700 text-white font-extrabold shadow-lg">📲 {R("Install App","ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ")}</button> : null}
      <button type="button" onClick={() => { const text = "NAMMA KARNATAKA - Karnataka Super App: https://namma-krnataka.sangannavarbheemanna6-515.workers.dev/"; if (navigator.share) navigator.share({ title: "NAMMA KARNATAKA", text }); else window.open("https://wa.me/?text=" + encodeURIComponent(text), "_blank"); }} className="w-full py-4 rounded-2xl bg-yellow-400 text-black font-extrabold shadow-lg">📤 {R("Share App with Friends","ಗೆಳೆಯರಿಗೆ ಆ್ಯಪ್ ಹಂಚಿಕೊಳ್ಳಿ")}</button>
      {/* All services */}
      <section>
        <h3 className="section-title mb-3">
          {R("Quick Services", "ಎಲ್ಲಾ ಸೇವೆಗಳು")}
        </h3>

        <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 md:grid-cols-5">
          {feats.map(({ label, icon: I, path, color }) => (
            <button
              key={path}
              type="button"
              onClick={() => nav(path)}
              className="feature-card group"
            >
              <div
                className={
                  "w-11 h-11 rounded-xl flex items-center justify-center " +
                  color +
                  " group-hover:scale-110 transition-transform"
                }
              >
                <I size={22} />
              </div>

              <span className="text-[11px] text-gray-700 dark:text-gray-300 font-medium text-center leading-tight">
                {R(label[0][0], label[0][1])}
              </span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
