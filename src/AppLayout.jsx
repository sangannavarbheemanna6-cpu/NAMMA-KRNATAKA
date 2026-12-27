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
