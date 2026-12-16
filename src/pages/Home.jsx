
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

// Fixed-date national and state observances only.
// Dasara is not included because its date changes every year.
const kFest = [
  { m: 0, d: 14, f: "Makara Sankranti", kn: "ಮಕರ ಸಂಕ್ರಾಂತಿ" },
  { m: 0, d: 26, f: "Republic Day", kn: "ಗಣರಾಜ್ಯೋತ್ಸವ" },
  { m: 7, d: 15, f: "Independence Day", kn: "ಸ್ವಾತಂತ್ರ್ಯ ದಿನ" },
  { m: 9, d: 2, f: "Gandhi Jayanti", kn: "ಗಾಂಧಿ ಜಯಂತಿ" },
  { m: 10, d: 1, f: "Kannada Rajyotsava", kn: "ಕನ್ನಡ ರಾಜ್ಯೋತ್ಸವ" },
  { m: 10, d: 14, f: "Children's Day", kn: "ಮಕ್ಕಳ ದಿನ" },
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
    const h = (e) => setLg(e.detail || "bi");

    window.addEventListener("langchange", h);
    return () => window.removeEventListener("langchange", h);
  }, []);

  const R = (en, kn) => {
    if (lg === "en") return en;
    if (lg === "kn") return kn;
    return en + " | " + kn;
  };

  const now = new Date();

  // Get current date according to Indian Standard Time.
  const indiaParts = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    hourCycle: "h23",
  }).formatToParts(now);

  const getPart = (type) =>
    Number(indiaParts.find((part) => part.type === type)?.value);

  const indiaYear = getPart("year");
  const indiaMonth = getPart("month") - 1;
  const indiaDay = getPart("day");
  const indiaHour = getPart("hour");

  useEffect(() => {
    setG(
      indiaHour >= 5 && indiaHour < 12
        ? ["Good Morning", "ಶುಭೋದಯ"][lg === "kn" ? 1 : 0]
        : indiaHour >= 12 && indiaHour < 17
        ? ["Good Afternoon", "ಶುಭ ಮಧ್ಯಾಹ್ನ"][lg === "kn" ? 1 : 0]
        : indiaHour >= 17 && indiaHour < 20
        ? ["Good Evening", "ಶುಭ ಸಾಯಂಕಾಲ"][lg === "kn" ? 1 : 0]
        : ["Good Night", "ಶುಭರಾತ್ರಿ"][lg === "kn" ? 1 : 0]
    );

    setD(
      now.toLocaleDateString("en-IN", {
        timeZone: "Asia/Kolkata",
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    );
  }, [lg]);

  // Next Karnataka Rajyotsava.
  const todayUTC = Date.UTC(indiaYear, indiaMonth, indiaDay);
  let nextRajyotsava = new Date(Date.UTC(indiaYear, 10, 1));

  if (nextRajyotsava.getTime() < todayUTC) {
    nextRajyotsava = new Date(Date.UTC(indiaYear + 1, 10, 1));
  }

  const rajyotsavaDate = nextRajyotsava.toLocaleDateString(
    lg === "kn" ? "kn-IN" : "en-IN",
    {
      timeZone: "Asia/Kolkata",
      day: "numeric",
      month: "short",
      year: "numeric",
    }
  );

  const currentDate = now.toLocaleDateString(
    lg === "kn" ? "kn-IN" : "en-IN",
    {
      timeZone: "Asia/Kolkata",
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  );

  const fToday = kFest.filter(
    (f) => f.m === indiaMonth && f.d === indiaDay
  );

  const fName =
    fToday.length > 0
      ? lg === "kn"
        ? fToday[0].kn
        : fToday[0].f
      : "";

  const ql = [
    { t: "Weather", p: "/weather", e: "🌤️" },
    { t: "Govt Services", p: "/govt-services", e: "🏛️" },
    { t: "News", p: "/news", e: "📰" },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 py-5 space-y-5">

      {/* Welcome banner */}
      <section className="bg-gradient-to-br from-orange-500 via-red-500 to-primary-700 rounded-2xl p-6 text-white shadow-lg">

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

        <div className="flex gap-2 mt-3">
          {ql.map((item) => (
            <button
              key={item.p}
              type="button"
              onClick={() => nav(item.p)}
              className="flex-1 bg-white/20 rounded-xl p-2.5 text-center hover:bg-white/30 transition-colors"
            >
              <span className="text-xl">{item.e}</span>
              <p className="text-[10px] text-white mt-1">{item.t}</p>
            </button>
          ))}
        </div>
      </section>

      {/* All services */}
      <section>
        <h3 className="section-title mb-3">
          {R("All Services", "ಎಲ್ಲಾ ಸೇವೆಗಳು")}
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

      {/* Quick Info */}
      <section className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border dark:border-gray-700">

        <div className="flex items-center justify-between">
          <p className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase">
            {R("Quick Info", "ತ್ವರಿತ ಮಾಹಿತಿ")}
          </p>

          <p className="text-[10px] text-gray-400">
            {R("Today", "ಇಂದು")}: {currentDate}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 mt-3 text-xs">

          <div className="bg-amber-50 dark:bg-amber-900/20 rounded-lg p-2.5">
            <p className="text-amber-700 dark:text-amber-300 font-bold">
              {R("Next Karnataka Rajyotsava", "ಮುಂದಿನ ಕನ್ನಡ ರಾಜ್ಯೋತ್ಸವ")}
            </p>

            <p className="text-amber-600 dark:text-amber-400">
              {rajyotsavaDate}
            </p>
          </div>

          <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-2.5">
            <p className="text-green-700 dark:text-green-300 font-bold">
              {R("Karnataka Districts", "ಕರ್ನಾಟಕದ ಜಿಲ್ಲೆಗಳು")}
            </p>

            <p className="text-green-600 dark:text-green-400">31</p>
          </div>

          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-2.5">
            <p className="text-blue-700 dark:text-blue-300 font-bold">
              {R("Population (2011 Census)", "ಜನಸಂಖ್ಯೆ (2011 ಜನಗಣತಿ)")}
            </p>

            <p className="text-blue-600 dark:text-blue-400">
              6.11 Crore
            </p>
          </div>

          <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-2.5">
            <p className="text-purple-700 dark:text-purple-300 font-bold">
              {R("Current Year", "ಪ್ರಸ್ತುತ ವರ್ಷ")}
            </p>

            <p className="text-purple-600 dark:text-purple-400">
              {indiaYear}
            </p>
          </div>

        </div>
      </section>
    </div>
  );
}
