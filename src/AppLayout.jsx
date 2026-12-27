import { useState, useEffect } from "react";
import { Outlet, NavLink, useLocation } from "react-router-dom";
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

export default function AppLayout() {
  const [t, setT] = useState("");
  const [lg, setLg] = useState(() => {
    try { return localStorage.getItem("nk_lang") || "bi"; } catch { return "bi"; }
  });
  const loc = useLocation();
  const R = (en, kn) => (lg === "en" ? en : lg === "kn" ? kn : en + " | " + kn);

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
          <div className="flex items-center gap-1 nk-lang-switch">
            {[{ v: "en", l: "EN" }, { v: "kn", l: "ಕನ್ನಡ" }, { v: "bi", l: "EN+ಕ" }].map((m) => (
              <button
                key={m.v}
                onClick={() => {
                  setLg(m.v);
                  localStorage.setItem("nk_lang", m.v);
                  window.dispatchEvent(new CustomEvent("langchange", { detail: m.v }));
                }}
                className={"nk-lang-btn " + (lg === m.v ? "active" : "")}
              >
                {m.l}
              </button>
            ))}
          </div>
        </div>
        <div className="nk-flag-bar" />
      </header>

      <main className={"flex-1 " + (show ? "pb-24" : "pb-6")}>
        <Outlet />
      </main>


      <footer className="nk-footer">
        <div className="nk-footer-grid">
          <div><div className="nk-footer-v">6.90 {R("crore","ಕೋಟಿ")}</div><div className="nk-footer-l">🟡🔴 {R("Karnataka Population (2026 est.)","ಕರ್ನಾಟಕ ಜನಸಂಖ್ಯೆ (2026 ಅಂದಾಜು)")}</div></div>
          <div><div className="nk-footer-v">142.59 {R("crore","ಕೋಟಿ")}</div><div className="nk-footer-l">🇮🇳 {R("India Population (2026 est.)","ಭಾರತ ಜನಸಂಖ್ಯೆ (2026 ಅಂದಾಜು)")}</div></div>
          <div><div className="nk-footer-v">{specialDay()}</div><div className="nk-footer-l">📅 {t}</div></div>
        </div>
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
