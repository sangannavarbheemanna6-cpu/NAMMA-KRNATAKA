
import { useState, useEffect } from "react";
import { Outlet, NavLink, useLocation } from "react-router-dom";

import {
  HiHome,
  HiCloud,
  HiNewspaper,
  HiSearch,
  HiOfficeBuilding,
  HiTruck,
  HiClock
} from "react-icons/hi";

const items = [
  { to: "/", icon: HiHome, en: "Home", kn: "ಮುಖಪುಟ" },
  { to: "/weather", icon: HiCloud, en: "Weather", kn: "ಹವಾಮಾನ" },
  { to: "/news", icon: HiNewspaper, en: "News", kn: "ಸುದ್ದಿ" },
  { to: "/govt-services", icon: HiOfficeBuilding, en: "Govt", kn: "ಸರ್ಕಾರ" },
  { to: "/live-traffic", icon: HiTruck, en: "Live Traffic", kn: "ನೇರ ಸಂಚಾರ" },
  { to: "/daily-traffic", icon: HiClock, en: "Daily Traffic", kn: "ದೈನಂದಿನ ಸಂಚಾರ" },
  { to: "/more", icon: HiSearch, en: "More", kn: "ಇನ್ನಷ್ಟು" }
];

export default function AppLayout() {
  const [time, setTime] = useState("");
  const [lg, setLg] = useState(() => {
    try {
      return localStorage.getItem("nk_lang") || "bi";
    } catch {
      return "bi";
    }
  });

  const loc = useLocation();

  const R = (en, kn) => {
    if (lg === "en") return en;
    if (lg === "kn") return kn;
    return en + " | " + kn;
  };

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true
        }) +
        ", " +
        now.toLocaleDateString("en-IN", {
          timeZone: "Asia/Kolkata",
          weekday: "short",
          day: "numeric",
          month: "short",
          year: "numeric"
        })
      );
    };

    updateTime();
    const interval = setInterval(updateTime, 30000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleLanguage = (event) => {
      setLg(event.detail || localStorage.getItem("nk_lang") || "bi");
    };

    window.addEventListener("langchange", handleLanguage);
    return () => window.removeEventListener("langchange", handleLanguage);
  }, []);

  const show = [
    "/",
    "/weather",
    "/news",
    "/govt-services",
    "/live-traffic",
    "/daily-traffic",
    "/more"
  ].includes(loc.pathname);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
      <header className="sticky top-0 z-50 bg-white dark:bg-gray-800 border-b border-gray-100 dark:border-gray-700 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center">
              <span className="text-white font-bold text-sm">NK</span>
            </div>

            <div>
              <h1 className="text-base font-bold text-gray-900 dark:text-gray-100">
                NAMMA KARNATAKA
              </h1>
              <p className="text-[10px] text-gray-400 dark:text-gray-500">
                {time}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-700 rounded-lg p-0.5">
            {[
              { v: "en", l: "EN" },
              { v: "kn", l: "ಕನ್ನಡ" },
              { v: "bi", l: "EN+ಕನ್ನಡ" }
            ].map((m) => (
              <button
                key={m.v}
                onClick={() => {
                  setLg(m.v);
                  localStorage.setItem("nk_lang", m.v);
                  window.dispatchEvent(
                    new CustomEvent("langchange", { detail: m.v })
                  );
                }}
                className={
                  "px-2 py-1 rounded-md text-[10px] font-medium " +
                  (lg === m.v
                    ? "bg-white dark:bg-gray-600 text-primary-700 dark:text-primary-300 shadow-sm"
                    : "text-gray-500 dark:text-gray-400")
                }
              >
                {m.l}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="flex-1 pb-24">
        <Outlet />
      </main>

      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white dark:bg-gray-800 border-t border-gray-100 dark:border-gray-700 shadow-lg">
        <div className="max-w-5xl mx-auto grid grid-cols-7 items-center h-16">
          {items.map(({ to, icon: Icon, en, kn }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              className={({ isActive }) =>
                "bottom-nav-item " +
                (isActive ? "active" : "")
              }
            >
              <Icon size={19} />
              <span className="text-[9px] leading-tight text-center">
                {R(en, kn)}
              </span>
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
}
